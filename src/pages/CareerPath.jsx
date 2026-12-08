import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout, Bar, Loading } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data } from '../api.js';

export default function CareerPath() {
  const { token, profile } = useSession();
  const [plan, setPlan] = useState(null);
  const [job, setJob] = useState(null);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    data.listJobs(token).then((r) => {
      setJobs(r.jobs);
      const best = r.jobs.find((j) => j.kind === 'job') || r.jobs[0];
      if (best) return data.getJob(best.id, token).then((res) => { setJob(res.job); setPlan(res.plan); });
    }).catch(() => {});
  }, [token]);

  if (!plan) return <Layout title="المسار وخطة التعلم"><Loading /></Layout>;

  const total = plan.weeks.length ? plan.weeks[plan.weeks.length - 1].to : 8;

  return (
    <Layout title="المسار وخطة التعلم">
      <div className="page-head">
        <div><h2>المسار وخطة التعلم</h2><p>الطريق من مهاراتك الحالية للوظيفة اللي توافقك أعلى.</p></div>
        <div className="actions"><Link className="btn ghost" to="/profile">عدّل مهاراتك</Link><Link className="btn" to={`/jobs/${job?.id}`}>افتح الوظيفة</Link></div>
      </div>

      <div className="card pad" style={{ background: 'linear-gradient(135deg,#0B1526,#152A4D)', color: '#fff', borderColor: '#0B1526' }}>
        <div className="row wrap between" style={{ gap: 18 }}>
          <div>
            <span className="chip" style={{ background: 'rgba(255,255,255,.1)', borderColor: 'rgba(255,255,255,.15)', color: '#DCE5F5' }}>هدفك</span>
            <h3 style={{ fontSize: 22, marginTop: 10 }}>{plan.target}</h3>
            <div className="small" style={{ color: '#A9B7CE', marginTop: 4 }}>{plan.company} · توافقك الحالي {plan.match}%</div>
          </div>
          <div className="row" style={{ gap: 24 }}>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: 26, fontWeight: 600 }}>{profile.readiness}%</div><div className="xs" style={{ color: '#A9B7CE' }}>جاهزيتك</div></div>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: 26, fontWeight: 600 }}>{total} أسابيع</div><div className="xs" style={{ color: '#A9B7CE' }}>الخطة</div></div>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: 26, fontWeight: 600 }}>{plan.missing.length}</div><div className="xs" style={{ color: '#A9B7CE' }}>مهارات ناقصة</div></div>
          </div>
        </div>
      </div>

      <div className="split mt20">
        <div className="stack">
          <div className="card"><div className="card-h"><h3>خطة الـ{total} أسابيع</h3><span className="more">مبنية على فجواتك</span></div>
            <div style={{ overflow: 'auto' }}>
              <table className="table">
                <thead><tr><th>الأسبوع</th><th>المهارة</th><th>الكورس</th><th>الوقت</th><th>الفجوة</th></tr></thead>
                <tbody>
                  {plan.weeks.map((w) => (
                    <tr key={w.skill}>
                      <td className="b" dir="ltr" style={{ textAlign: 'right' }}>{w.from}–{w.to}</td>
                      <td>{w.skill}</td><td className="muted">{w.course}</td><td className="num">{w.hours} س</td>
                      <td><span className="badge warn" dir="ltr">{w.current} → {w.target}</span></td>
                    </tr>
                  ))}
                  {!plan.weeks.length ? <tr><td colSpan="5" className="muted">مفيش فجوات — مهاراتك كافية للوظيفة دي.</td></tr> : null}
                </tbody>
              </table>
            </div></div>

          <div className="card"><div className="card-h"><h3>مهاراتك مقابل المطلوب</h3></div>
            <div className="card-b stack" style={{ gap: 14 }}>
              {job.requirements.map((r) => {
                const mine = profile.skills.find((s) => s.id === r.id)?.level || 0;
                return (<div key={r.id}>
                  <div className="row between xs" style={{ marginBottom: 5 }}><span>{r.name}</span><span className="muted"><span dir="ltr">{mine} / {r.level}</span></span></div>
                  <Bar v={(mine / r.level) * 100} cls={mine >= r.level ? 'ok' : 'warn'} />
                </div>);
              })}
            </div></div>
        </div>

        <div className="stack">
          <div className="card pad">
            <b style={{ fontSize: 14 }}>خطتك هذا الأسبوع</b>
            <div className="stack mt12" style={{ gap: 9 }}>
              {plan.weeks.slice(0, 3).map((w, i) => (
                <div className="row small" key={w.skill} style={{ gap: 8 }}>
                  <span className={`badge ${i === 0 ? 'ok' : 'grey'}`} style={{ padding: '2px 6px' }}>{i + 1}</span>
                  {w.course}
                </div>
              ))}
            </div>
            <div className="divider" />
            <div className="row between small"><span className="muted">إجمالي الساعات</span><span className="b">{plan.weeks.reduce((a, w) => a + w.hours, 0)}</span></div>
          </div>
          <div className="card"><div className="card-h"><h3>وظائف قريبة منك</h3></div>
            <div className="card-b">
              {jobs.slice(0, 4).map((j) => (
                <div className="row between" key={j.id} style={{ padding: '8px 0' }}>
                  <Link className="small" to={`/jobs/${j.id}`}>{j.title}<div className="xs muted">{j.company}</div></Link>
                  <span className="chip info">{j.match}%</span>
                </div>
              ))}
            </div></div>
        </div>
      </div>
    </Layout>
  );
}
