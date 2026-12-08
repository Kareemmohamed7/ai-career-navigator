import React, { useEffect, useMemo, useState } from 'react';
import { Layout, Ico, P, JobCard, Loading } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data } from '../api.js';

export default function Jobs() {
  const { token } = useSession();
  const [jobs, setJobs] = useState(null);
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [tab, setTab] = useState('all');
  const [minMatch, setMinMatch] = useState(0);
  const [sort, setSort] = useState('match');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => { data.listJobs(token).then((r) => setJobs(r.jobs)).catch(() => setJobs([])); }, [token]);

  const list = useMemo(() => {
    if (!jobs) return [];
    let out = jobs.filter((j) => {
      if (q && !(j.title + ' ' + j.company + ' ' + (j.tags || []).join(' ')).toLowerCase().includes(q.toLowerCase())) return false;
      if (city && j.city !== city) return false;
      if (type && j.type !== type) return false;
      if (minMatch && (j.match ?? 0) < minMatch) return false;
      if (tab === 'job' && j.kind !== 'job') return false;
      if (tab === 'training' && j.kind !== 'training') return false;
      if (tab === 'remote' && j.mode !== 'عن بُعد' && j.city !== 'عن بُعد') return false;
      return true;
    });
    out = [...out].sort((a, b) => (sort === 'match' ? (b.match ?? 0) - (a.match ?? 0) : String(b.posted).localeCompare(String(a.posted))));
    return out;
  }, [jobs, q, city, type, tab, minMatch, sort]);

  if (!jobs) return <Layout title="الوظائف والتدريبات"><Loading /></Layout>;

  return (
    <Layout title="الوظائف والتدريبات" sub={`${jobs.length} إعلان`}>
      <div className="page-head">
        <div><h2>الوظائف والتدريبات</h2><p>{list.length} نتيجة، مرتبة بنسبة توافقك.</p></div>
        <div className="actions">
          <button className="btn ghost sm only-mobile" onClick={() => setShowFilters((v) => !v)}>{showFilters ? 'إخفاء الفلاتر' : 'تصفية'}</button>
          <select className="select" style={{ width: 170, height: 40 }} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="match">الأعلى توافقًا</option><option value="new">الأحدث</option>
          </select>
        </div>
      </div>

      <div className="tabs" style={{ marginBottom: 18 }}>
        {[['all', 'الكل', jobs.length], ['job', 'وظائف', jobs.filter((j) => j.kind === 'job').length], ['training', 'تدريبات', jobs.filter((j) => j.kind === 'training').length], ['remote', 'عن بُعد', jobs.filter((j) => j.mode === 'عن بُعد' || j.city === 'عن بُعد').length]].map(([k, l, n]) => (
          <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l} <span className="n">{n}</span></button>
        ))}
      </div>

      <div className="split-l">
        <div className="stack">
          <div className={'card pad filters' + (showFilters ? ' open' : '')}>
            <b style={{ fontSize: 14 }}>تصفية النتائج</b>
            <div className="field mt16"><label>كلمة بحث</label><input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="مثال: React" /></div>
            <div className="field mt12"><label>المدينة</label>
              <select className="select" value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="">كل المدن</option>{[...new Set(jobs.map((j) => j.city))].map((c) => <option key={c}>{c}</option>)}
              </select></div>
            <div className="field mt12"><label>نوع الدوام</label>
              <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">كل الأنواع</option>{[...new Set(jobs.map((j) => j.type))].map((t) => <option key={t}>{t}</option>)}
              </select></div>
            <div className="small muted mt16" style={{ marginBottom: 8 }}>أقل توافق: {minMatch}%</div>
            <input type="range" min="0" max="90" step="10" value={minMatch} onChange={(e) => setMinMatch(+e.target.value)} style={{ width: '100%', accentColor: '#1F5AE0' }} />
            <button className="btn ghost block sm mt16" onClick={() => { setQ(''); setCity(''); setType(''); setMinMatch(0); }}>مسح الفلاتر</button>
          </div>
        </div>
        <div className="stack">
          {list.length ? list.map((j) => <JobCard j={j} key={j.id} />) : <div className="card pad"><p className="small muted">مفيش نتائج بالفلاتر دي.</p></div>}
        </div>
      </div>
    </Layout>
  );
}
