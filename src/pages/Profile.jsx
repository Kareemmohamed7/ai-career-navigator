import React, { useState } from 'react';
import { Layout, Ico, P, Bar, Ring } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data, SKILL_DICT } from '../api.js';

export default function Profile() {
  const { profile, token, setProfile } = useSession();
  const [form, setForm] = useState({ name: profile.name, headline: profile.headline, city: profile.city, years: profile.years, github: profile.links?.github || '', linkedin: profile.links?.linkedin || '' });
  const [skills, setSkills] = useState(profile.skills);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    const r = await data.updateProfile({ ...form, years: +form.years || 0, links: { github: form.github, linkedin: form.linkedin }, skills }, token);
    setProfile(r.profile); setSaved(true); setBusy(false);
    setTimeout(() => setSaved(false), 2500);
  };

  const setLevel = (id, level) => setSkills(skills.map((s) => (s.id === id ? { ...s, level: +level } : s)));
  const missing = SKILL_DICT.filter((d) => !skills.some((s) => s.id === d.id)).slice(0, 6);

  return (
    <Layout title="ملفي الشخصي">
      <div className="page-head">
        <div><h2>ملفي الشخصي</h2><p>البيانات دي بتحدد درجة التوافق مع كل وظيفة.</p></div>
        <div className="actions">
          {saved ? <span className="chip ok">اتحفظ</span> : null}
          <button className="btn" onClick={save} disabled={busy}>{busy ? 'بيتحفظ…' : 'حفظ التغييرات'}</button>
        </div>
      </div>

      <div className="card pad">
        <div className="row wrap" style={{ gap: 18, alignItems: 'flex-start' }}>
          <div className="avatar" style={{ width: 76, height: 76, fontSize: 27, flex: '0 0 76px' }}>{profile.name.slice(0, 1)}</div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <h3 style={{ fontSize: 20 }}>{profile.name}</h3>
            <div className="small muted">{profile.headline} · {profile.city || 'مدينة غير محددة'}</div>
            <div className="row wrap mt12" style={{ gap: 7 }}>
              <span className="chip">{Ico({ d: P.pin, size: 14 })} {profile.city || '—'}</span>
              <span className="chip">{profile.years || 0} سنة خبرة</span>
              <span className="chip ok">جاهزية {profile.readiness}%</span>
            </div>
          </div>
          <div style={{ minWidth: 190 }}>
            <div className="row between small" style={{ marginBottom: 6 }}><span>قوة الملف</span><span className="b">{Math.round(profile.readiness)}%</span></div>
            <Bar v={profile.readiness} />
            <div className="xs muted mt8">{profile.skills.length} مهارة · {profile.cv ? 'سيرة محللة' : 'مفيش سيرة'}</div>
          </div>
        </div>
      </div>

      <div className="split mt20">
        <div className="stack">
          <div className="card"><div className="card-h"><h3>البيانات الأساسية</h3></div>
            <div className="card-b">
              <div className="form-grid">
                <div className="field"><label>الاسم</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                <div className="field"><label>المسمى</label><input className="input" value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} /></div>
                <div className="field"><label>المدينة</label>
                  <select className="select" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
                    {['القاهرة', 'الجيزة', 'الإسكندرية', 'عن بُعد', ''].map((c) => <option key={c} value={c}>{c || '—'}</option>)}
                  </select></div>
                <div className="field"><label>سنين الخبرة</label><input className="input" type="number" min="0" max="30" value={form.years} onChange={(e) => setForm({ ...form, years: e.target.value })} /></div>
                <div className="field"><label>GitHub</label><input className="input" dir="ltr" style={{ textAlign: 'right' }} value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} placeholder="github.com/username" /></div>
                <div className="field"><label>LinkedIn</label><input className="input" dir="ltr" style={{ textAlign: 'right' }} value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} placeholder="linkedin.com/in/username" /></div>
              </div>
            </div></div>

          <div className="card"><div className="card-h"><h3>مهاراتك</h3><span className="more">{skills.length} مهارة</span></div>
            <div className="card-b">
              {skills.length ? skills.map((s) => (
                <div key={s.id} style={{ marginBottom: 14 }}>
                  <div className="row between small" style={{ marginBottom: 5 }}><span>{s.name}</span><span className="muted">{s.level}%</span></div>
                  <input type="range" min="0" max="100" value={s.level} onChange={(e) => setLevel(s.id, e.target.value)} style={{ width: '100%', accentColor: '#1F5AE0' }} />
                </div>
              )) : <p className="small muted">ضيف مهارات من تحت.</p>}
              {missing.length ? (
                <><div className="divider" /><div className="xs muted" style={{ marginBottom: 8 }}>أضف مهارة</div>
                  <div className="row wrap" style={{ gap: 7 }}>
                    {missing.map((m) => <button key={m.id} className="chip" onClick={() => setSkills([...skills, { id: m.id, name: m.name, level: 40 }])}>+ {m.name}</button>)}
                  </div></> ) : null}
            </div></div>
        </div>

        <div className="stack">
          <div className="card pad">
            <b style={{ fontSize: 14 }}>السيرة الذاتية</b>
            {profile.cv ? (<><div className="small muted mt8">جودة {profile.cv.score}/100 · {profile.cv.parsed.skills?.length || 0} مهارة مستخرجة</div>
              <div className="mt12"><Bar v={profile.cv.score} /></div></>) : <p className="small muted mt8">لسه ما رفعتش سيرتك.</p>}
            <a className="btn ghost sm block mt16" href="/cv">افتح صفحة السيرة</a>
          </div>
          <div className="card"><div className="card-h"><h3>مهارات ناقصة</h3></div>
            <div className="card-b small muted">المهارات دي مطلوبة في وظائف كتير ولسه مش في ملفك. ضيفها لو بتعرفها، أو اختبرها الأول.</div></div>
        </div>
      </div>
    </Layout>
  );
}
