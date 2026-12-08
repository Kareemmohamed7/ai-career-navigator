import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout, Stat, Ring, Ico, P, Loading } from '../ui.jsx';
import { data } from '../api.js';

export default function Company() {
  const [apps, setApps] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [tab, setTab] = useState('people');
  useEffect(() => {
    data.companyApplicants().then((r) => setApps(r.applicants)).catch(() => setApps([]));
    data.listJobs().then((r) => setJobs(r.jobs)).catch(() => {});
  }, []);
  if (!apps) return <Layout title="لوحة الشركة"><Loading /></Layout>;

  const byJob = (id) => apps.filter((a) => a.job_id === id).length;
  const avg = (id) => {
    const l = apps.filter((a) => a.job_id === id && a.match != null);
    return l.length ? Math.round(l.reduce((s, a) => s + a.match, 0) / l.length) : 0;
  };
  const sorted = [...apps].sort((a, b) => (b.match ?? 0) - (a.match ?? 0));

  return (
    <Layout title="لوحة الشركة" sub="نواة التقنية">
      <div className="page-head">
        <div>
          <div className="row" style={{ gap: 13 }}>
            <div className="thumb" style={{ background: '#1F5AE0', width: 52, height: 52, borderRadius: 14, fontSize: 20 }}>ن</div>
            <div><h2 style={{ fontSize: 22 }}>نواة التقنية</h2><div className="small muted">{jobs.length} وظيفة منشورة · {apps.length} متقدم</div></div>
          </div>
        </div>
        <div className="actions"><Link className="btn ghost" to="/">صفحة الموقع</Link><button className="btn">{Ico({ d: P.plus })} نشر وظيفة</button></div>
      </div>

      <div className="grid g4">
        <Stat k="وظائف منشورة" v={jobs.length} d={`${jobs.filter((j) => j.kind === 'job').length} وظيفة`} icon="brief" />
        <Stat k="متقدمون" v={apps.length} d="كل الطلبات" icon="users" />
        <Stat k="قيد المراجعة" v={apps.filter((a) => a.status === 'review').length} d="في انتظار قرار" icon="clock" />
        <Stat k="مقابلات" v={apps.filter((a) => a.status === 'interview').length} d="مجدولة" icon="check" />
      </div>

      <div className="tabs mt20" style={{ marginBottom: 18 }}>
        <button className={tab === 'jobs' ? 'on' : ''} onClick={() => setTab('jobs')}>الوظائف</button>
        <button className={tab === 'people' ? 'on' : ''} onClick={() => setTab('people')}>المتقدمون <span className="n">{apps.length}</span></button>
      </div>

      {tab === 'jobs' ? (
        <div className="card"><div className="card-h"><h3>وظائفك</h3><span className="more">مرتبة بالجديد</span></div>
          <div style={{ overflow: 'auto' }}>
            <table className="table">
              <thead><tr><th>الوظيفة</th><th>النوع</th><th>متقدمون</th><th>متوسط التوافق</th><th></th></tr></thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id}>
                    <td><b>{j.title}</b><div className="xs muted">{j.company} · {j.city}</div></td>
                    <td><span className="badge grey">{j.kind === 'job' ? 'وظيفة' : 'تدريب'}</span></td>
                    <td className="num">{byJob(j.id)}</td>
                    <td className="num">{avg(j.id)}%</td>
                    <td><Link className="btn ghost sm" to={`/jobs/${j.id}`}>عرض</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div></div>
      ) : (
        <div className="card">
          <div className="card-h"><h3>المتقدمون</h3><span className="more">مرتبين بدرجة التوافق</span></div>
          {sorted.length ? sorted.map((a) => (
            <div className="list-row" key={a.id}>
              <div className="avatar">{a.name.slice(0, 1)}</div>
              <div className="t" style={{ flex: 1 }}><b>{a.name}</b><span>{a.headline || '—'} · {a.job?.title}</span></div>
              <div style={{ textAlign: 'center', minWidth: 56 }}>{a.match != null ? <><Ring v={a.match} size="sm" /><div className="xs muted">توافق</div></> : null}</div>
              <span className={`badge ${a.status === 'review' ? 'info' : a.status === 'interview' ? 'warn' : 'grey'}`}>{a.status === 'review' ? 'قيد المراجعة' : a.status === 'interview' ? 'مقابلة' : a.status}</span>
            </div>
          )) : <div className="card-b"><p className="small muted">مفيش متقدمين لسه. لما حد يقدّم من الموقع هيظهر هنا بدرجة توافقه.</p></div>}
        </div>
      )}
    </Layout>
  );
}
