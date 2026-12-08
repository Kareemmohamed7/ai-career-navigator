import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Layout, Ico, P, Ring, Bar, JobCard, Loading, Err } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data } from '../api.js';

export default function JobDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { token, profile } = useSession();
  const [res, setRes] = useState(null);
  const [err, setErr] = useState('');
  const [applied, setApplied] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => { data.getJob(id, token).then(setRes).catch(() => setErr('الوظيفة مش موجودة.')); }, [id, token]);

  if (err) return <Layout title="الوظيفة"><Err>{err}</Err></Layout>;
  if (!res) return <Layout title="الوظيفة"><Loading /></Layout>;

  const { job: j, match, plan } = res;
  const apply = async () => {
    try { await data.apply(j.id, token); setApplied(true); }
    catch (e) { setErr(e.message === 'already_applied' ? 'قدّمت على الوظيفة دي قبل كده.' : 'مش قادر أقدّم دلوقتي.'); }
  };
  const reqs = j.requirements.map((r) => {
    const mine = profile.skills.find((s) => s.id === r.id);
    return { ...r, mine: mine?.level || 0, ok: (mine?.level || 0) >= r.level };
  });

  return (
    <Layout title={j.title} sub={`${j.company} · ${j.city}`} crumb="الوظيفة">
      <div className="page-head">
        <div>
          <div className="row" style={{ gap: 13, alignItems: 'flex-start' }}>
            <div className="thumb" style={{ background: j.color, width: 58, height: 58, borderRadius: 15, fontSize: 21 }}>{j.logo}</div>
            <div>
              <h2 style={{ fontSize: 23 }}>{j.title}</h2>
              <div className="row wrap mt8" style={{ gap: 7 }}>
                <span className="chip">{j.company}</span><span className="chip">{Ico({ d: P.pin, size: 14 })} {j.city}</span>
                <span className="chip">{j.mode}</span><span className="chip">{j.type}</span><span className="chip">{j.level}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="actions">
          {applied ? <span className="chip ok">تم التقديم</span> : <button className="btn" onClick={apply}>قدّم الآن</button>}
        </div>
      </div>

      <div className="split">
        <div className="stack">
          <div className="card"><div className="card-h"><h3>الوصف الوظيفي</h3><span className="more">{j.posted}</span></div>
            <div className="card-b small" style={{ lineHeight: 1.9, color: 'var(--ink-2)' }}>{j.about}</div></div>

          <div className="card"><div className="card-h"><h3>المسؤوليات</h3></div>
            <div className="card-b small" style={{ lineHeight: 2, color: 'var(--ink-2)' }}>{j.duties.map((d) => <div key={d}>• {d}</div>)}</div></div>

          <div className="card"><div className="card-h"><h3>المتطلبات</h3><span className="more">{reqs.filter((r) => r.ok).length} من {reqs.length} عندك</span></div>
            <div className="card-b" style={{ paddingTop: 4 }}>
              {reqs.map((r) => (
                <div className="row between" key={r.id} style={{ padding: '10px 0', borderTop: '1px solid var(--line-2)' }}>
                  <span className="small">{r.name} <span className="xs muted">· مطلوب {r.level}% · عندك {r.mine}%</span></span>
                  <span className={`badge ${r.ok ? 'ok' : 'warn'}`}>{r.ok ? 'عندك' : 'ناقصة'}</span>
                </div>
              ))}
            </div></div>

          <div className="card"><div className="card-h"><h3>المزايا</h3></div>
            <div className="card-b row wrap" style={{ gap: 8 }}><span className="chip">{j.salary}</span>{j.perks.map((p) => <span className="chip" key={p}>{p}</span>)}</div></div>

          {plan?.weeks?.length ? (
            <div className="card"><div className="card-h"><h3>خطة الوصول للوظيفة دي</h3><Link className="more" to="/career-path">كل الخطة</Link></div>
              <div className="card-b">
                {plan.weeks.map((w) => (
                  <div className="row between" key={w.skill} style={{ padding: '8px 0', borderTop: '1px solid var(--line-2)' }}>
                    <span className="small">الأسبوع <span dir="ltr">{w.from}–{w.to}</span> · {w.skill}</span>
                    <span className="xs muted">{w.course} · {w.hours} ساعات</span>
                  </div>
                ))}
              </div></div>) : null}
        </div>

        <div className="stack">
          <div className="card pad" style={{ position: 'sticky', top: 86 }}>
            <div className="row between"><b style={{ fontSize: 14 }}>درجة التوافق</b><Ring v={match.total} /></div>
            <div className="stack mt16" style={{ gap: 11 }}>
              <div><div className="row between xs" style={{ marginBottom: 4 }}><span>المهارات</span><span className="muted">{match.skills}%</span></div><Bar v={match.skills} /></div>
              <div><div className="row between xs" style={{ marginBottom: 4 }}><span>الخبرة</span><span className="muted">{match.experience}%</span></div><Bar v={match.experience} /></div>
              <div><div className="row between xs" style={{ marginBottom: 4 }}><span>المدينة</span><span className="muted">{match.location}%</span></div><Bar v={match.location} cls="ok" /></div>
            </div>
            <div className="divider" />
            <div className="xs muted" style={{ marginBottom: 7 }}>مهاراتك المطابقة</div>
            <div className="row wrap" style={{ gap: 6 }}>{match.matched.map((m) => <span className="chip ok" key={m.id}>{m.name}</span>)}</div>
            {match.missing.length ? (<><div className="xs muted mt16" style={{ marginBottom: 7 }}>ناقصك</div>
              <div className="row wrap" style={{ gap: 6 }}>{match.missing.map((m) => <span className="chip warn" key={m.id}>{m.name}</span>)}</div></>) : null}
            <div className="divider" />
            <div className="field"><label>رسالة للشركة (اختياري)</label><textarea className="textarea" value={note} onChange={(e) => setNote(e.target.value)} placeholder="سطرين عن أقرب مشروع ليك…" /></div>
            <button className="btn block mt12" onClick={apply} disabled={applied}>{applied ? 'تم التقديم ✓' : 'قدّم بملفك'}</button>
            <p className="xs muted mt8" style={{ textAlign: 'center' }}>هيتبعت ملفك ومهاراتك مع الطلب.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
