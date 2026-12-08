import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout, Stat, Loading } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data } from '../api.js';

const LABEL = { review: ['قيد المراجعة', 'info'], interview: ['مقابلة', 'warn'], rejected: ['مرفوض', 'bad'], seen: ['تم الاطلاع', 'grey'] };

export default function Applications() {
  const { token } = useSession();
  const [apps, setApps] = useState(null);
  const [tab, setTab] = useState('all');
  useEffect(() => { data.applications(token).then((r) => setApps(r.applications)).catch(() => setApps([])); }, [token]);
  if (!apps) return <Layout title="طلباتي"><Loading /></Layout>;

  const count = (s) => apps.filter((a) => a.status === s).length;
  const list = apps.filter((a) => tab === 'all' || a.status === tab);

  return (
    <Layout title="طلباتي">
      <div className="page-head"><div><h2>طلباتي</h2><p>كل طلب قدّمته وحالته.</p></div>
        <div className="actions"><Link className="btn ghost" to="/jobs">وظائف تانية</Link></div></div>

      <div className="grid g4">
        <Stat k="إجمالي الطلبات" v={apps.length} d="آخر 30 يوم" icon="list" />
        <Stat k="قيد المراجعة" v={count('review')} d="في انتظار رد" icon="clock" />
        <Stat k="مقابلات" v={count('interview')} d="مجدولة" icon="check" />
        <Stat k="مرفوض" v={count('rejected')} d="" icon="file" />
      </div>

      <div className="tabs mt20" style={{ marginBottom: 18 }}>
        {[['all', 'الكل', apps.length], ['review', 'قيد المراجعة', count('review')], ['interview', 'مقابلات', count('interview')], ['rejected', 'مرفوض', count('rejected')]].map(([k, l, n]) => (
          <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l} <span className="n">{n}</span></button>
        ))}
      </div>

      <div className="stack">
        {list.length ? list.map((a) => (
          <div className="card pad" key={a.id}>
            <div className="row wrap" style={{ gap: 13 }}>
              <div className="thumb" style={{ background: a.job?.color }}>{a.job?.logo}</div>
              <div style={{ flex: 1, minWidth: 170 }}>
                <Link to={`/jobs/${a.job_id}`} className="b" style={{ fontSize: 14.5 }}>{a.job?.title}</Link>
                <div className="xs muted" style={{ marginTop: 2 }}>{a.job?.company} · {a.job?.city} · {new Date(a.created_at).toLocaleDateString('ar-EG')}</div>
              </div>
              <span className={`badge ${LABEL[a.status]?.[1] || 'grey'}`}>{LABEL[a.status]?.[0] || a.status}</span>
              <Link className="btn ghost sm" to={`/jobs/${a.job_id}`}>تفاصيل</Link>
            </div>
          </div>
        )) : <div className="card pad"><p className="small muted">مفيش طلبات في القسم ده. <Link to="/jobs" style={{ color: 'var(--brand)' }}>شوف وظائف</Link></p></div>}
      </div>
    </Layout>
  );
}
