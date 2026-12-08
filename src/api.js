import { parseCV, matchJob, buildPlan, scoreTest, readiness, SKILL_DICT } from './engine.js';
import { JOBS } from './jobs.js';

const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const isRemote = !!API;

const KEY = 'aicn_v1';
const blank = () => ({ users: [], skills: {}, apps: [], tests: [], plans: {}, seq: 1, session: null });
const load = () => { try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return blank(); } };
const save = (db) => localStorage.setItem(KEY, JSON.stringify(db));
const hash = (pw, salt) => btoa(unescape(encodeURIComponent(salt + '::' + pw))).slice(0, 32);

const skillsOf = (db, uid) => (db.skills[uid] || []).map((s) => ({ ...s, name: (SKILL_DICT.find((d) => d.id === s.id) || {}).name || s.id }));
const profileOf = (db, u) => ({
  id: u.id, name: u.name, email: u.email, headline: u.headline || '', city: u.city || '', years: u.years || 0,
  links: u.links || {}, goal: u.goal || '', skills: skillsOf(db, u.id),
  cv: u.cv ? { score: u.cv.score, quality: u.cv.quality, parsed: u.cv.parsed } : null,
  readiness: readiness(skillsOf(db, u.id)),
});
const putSkills = (db, uid, list, source) => {
  const cur = db.skills[uid] || [];
  for (const s of list) {
    const found = cur.find((x) => x.id === s.id);
    if (found) found.level = Math.max(found.level, s.level);
    else cur.push({ id: s.id, level: s.level, source });
  }
  db.skills[uid] = cur;
};

async function call(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(API + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'request_failed');
  return data;
}

const remote = {
  signup: (p) => call('/api/auth/signup', { method: 'POST', body: p }),
  login: (p) => call('/api/auth/login', { method: 'POST', body: p }),
  me: (token) => call('/api/me', { token }),
  updateProfile: (patch, token) => call('/api/profile', { method: 'PUT', body: patch, token }),
  uploadCV: (text, token) => call('/api/cv', { method: 'POST', body: { text }, token }),
  listJobs: (token) => call('/api/jobs', { token }),
  getJob: (id, token) => call('/api/jobs/' + id, { token }),
  apply: (jobId, token) => call('/api/applications', { method: 'POST', body: { jobId }, token }),
  applications: (token) => call('/api/applications', { token }),
  tests: (token) => call('/api/tests', { token }),
  submitTest: (skillId, questions, answers, token) => call(`/api/tests/${skillId}/submit`, { method: 'POST', body: { questions, answers }, token }),
  companyApplicants: () => call('/api/company/applicants'),
};

const local = {
  signup({ name, email, password, headline = '', city = '', goal = '', skills = [] }) {
    const db = load();
    email = (email || '').toLowerCase();
    if (!name || !email || !password) throw new Error('missing_fields');
    if (db.users.some((u) => u.email === email)) throw new Error('email_exists');
    const salt = Math.random().toString(36).slice(2, 10);
    const u = { id: db.seq++, name, email, salt, passHash: hash(password, salt), headline, city, goal, years: 0, links: {}, cv: null };
    db.users.push(u);
    putSkills(db, u.id, skills, 'signup');
    db.session = u.id;
    save(db);
    return { token: 'local.' + u.id, profile: profileOf(db, u) };
  },
  login({ email, password }) {
    const db = load();
    const u = db.users.find((x) => x.email === (email || '').toLowerCase());
    if (!u || u.passHash !== hash(password || '', u.salt)) throw new Error('wrong_credentials');
    db.session = u.id;
    save(db);
    return { token: 'local.' + u.id, profile: profileOf(db, u) };
  },
  me(token) {
    const db = load();
    const id = +(token || '').split('.')[1] || db.session;
    const u = db.users.find((x) => x.id === id);
    if (!u) throw new Error('unauthorized');
    return { profile: profileOf(db, u) };
  },
  updateProfile(patch, token) {
    const db = load();
    const id = +(token || '').split('.')[1];
    const u = db.users.find((x) => x.id === id);
    if (!u) throw new Error('unauthorized');
    Object.assign(u, Object.fromEntries(Object.entries(patch).filter(([k, v]) => v !== undefined && k !== 'skills')));
    if (patch.skills) putSkills(db, id, patch.skills, 'manual');
    save(db);
    return { profile: profileOf(db, u) };
  },
  uploadCV(text, token) {
    const db = load();
    const id = +(token || '').split('.')[1];
    const u = db.users.find((x) => x.id === id);
    if (!u) throw new Error('unauthorized');
    if (!text || text.trim().length < 40) throw new Error('cv_text_too_short');
    const p = parseCV(text);
    u.cv = { score: p.score, quality: p.quality, parsed: { name: p.name, email: p.email, phone: p.phone, city: p.city, links: p.links, experience: p.experience, education: p.education, years: p.years, suggestions: p.suggestions, skills: p.skills } };
    if (p.city && !u.city) u.city = p.city;
    if (p.years) u.years = Math.max(u.years, p.years);
    putSkills(db, id, p.skills, 'cv');
    save(db);
    return { profile: profileOf(db, u), parsed: p };
  },
  listJobs(token) {
    const db = load();
    const id = token ? +(token || '').split('.')[1] : db.session;
    const u = db.users.find((x) => x.id === id);
    const list = JOBS.map((j) => {
      if (!u) return { ...j, match: null };
      const m = matchJob({ skills: skillsOf(db, u.id), years: u.years, city: u.city }, j);
      return { ...j, match: m.total, breakdown: { skills: m.skills, experience: m.experience, location: m.location }, matched: m.matched.map((x) => x.name), missing: m.missing.map((x) => x.name) };
    }).sort((a, b) => (b.match ?? 0) - (a.match ?? 0));
    return { jobs: list, count: list.length };
  },
  getJob(jobId, token) {
    const db = load();
    const id = token ? +(token || '').split('.')[1] : db.session;
    const u = db.users.find((x) => x.id === id);
    const j = JOBS.find((x) => x.id === jobId);
    if (!j) throw new Error('not_found');
    if (!u) return { job: j, match: null };
    const prof = { skills: skillsOf(db, u.id), years: u.years, city: u.city };
    const plan = buildPlan(prof, j);
    db.plans[u.id] = { jobId, plan };
    save(db);
    return { job: j, match: matchJob(prof, j), plan };
  },
  apply(jobId, token) {
    const db = load();
    const id = +(token || '').split('.')[1];
    if (db.apps.some((a) => a.user_id === id && a.job_id === jobId)) throw new Error('already_applied');
    db.apps.push({ id: db.seq++, user_id: id, job_id: jobId, status: 'review', created_at: new Date().toISOString() });
    save(db);
    return { ok: true };
  },
  applications(token) {
    const db = load();
    const id = +(token || '').split('.')[1];
    return { applications: db.apps.filter((a) => a.user_id === id).map((a) => ({ ...a, job: JOBS.find((j) => j.id === a.job_id) })) };
  },
  tests(token) {
    const db = load();
    const id = +(token || '').split('.')[1];
    const mine = db.tests.filter((t) => t.user_id === id);
    return { tests: SKILL_DICT.map((s) => { const best = mine.filter((t) => t.skill_id === s.id).sort((a, b) => b.score - a.score)[0]; return { id: s.id, name: s.name, score: best ? best.score : 0, taken_at: best ? best.taken_at : null }; }) };
  },
  submitTest(skillId, questions, answers, token) {
    const db = load();
    const id = +(token || '').split('.')[1];
    const score = scoreTest(questions, answers);
    db.tests.push({ user_id: id, skill_id: skillId, score, taken_at: new Date().toISOString() });
    const cur = db.skills[id] || [];
    const found = cur.find((s) => s.id === skillId);
    if (found) { found.level = score; found.source = 'test'; } else cur.push({ id: skillId, level: score, source: 'test' });
    db.skills[id] = cur;
    save(db);
    return { score };
  },
  companyApplicants() {
    const db = load();
    return {
      applicants: db.apps.map((a) => {
        const u = db.users.find((x) => x.id === a.user_id) || {};
        const job = JOBS.find((j) => j.id === a.job_id) || {};
        const m = u.id ? matchJob({ skills: skillsOf(db, u.id), years: u.years, city: u.city }, job) : { total: 0 };
        return { id: a.id, name: u.name || '—', headline: u.headline || '', city: u.city || '', years: u.years || 0, job_id: a.job_id, status: a.status, created_at: a.created_at, match: m.total, job };
      }),
    };
  },
};

const asAsync = (o) => Object.fromEntries(Object.entries(o).map(([k, fn]) => [k, (...a) => Promise.resolve().then(() => fn(...a))]));
export const data = isRemote ? remote : asAsync(local);
export { JOBS, SKILL_DICT };
