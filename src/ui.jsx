import React, { useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSession } from './session.jsx';

export const Ico = ({ d, size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: d }} />
);

export const P = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5S20 17 20 21"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A2.5 2.5 0 0 1 11.5 3h1A2.5 2.5 0 0 1 15 5.5V7"/><path d="M3 12h18"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
  route: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/><path d="M10 21v-3h4v3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10.5 20a2 2 0 0 0 3 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m4 12.5 5 5L20 6.5"/>',
  arrow: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.5 2"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 3-5.8 6.5-5.8s6.5 2.2 6.5 5.8"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6"/><path d="M17.5 14.6c2.4.5 4 2.3 4 5.4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
  play: '<path d="M8 5.5v13l11-6.5z"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/>',
  logout: '<path d="M14 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3"/><path d="M9 12h12"/><path d="m18 8 3 4-3 4"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
};

export const Ring = ({ v = 0, size = '' }) => (
  <div className={`ring ${size}`} style={{ '--v': v }}><span>{v}%</span></div>
);
export const Bar = ({ v = 0, cls = '' }) => (<div className={`bar ${cls}`}><i style={{ width: `${Math.max(0, Math.min(100, v))}%` }} /></div>);
export const Stat = ({ k, v, d, icon = 'chart' }) => (
  <div className="card stat">
    <div className="row between"><div className="k">{k}</div><div className="ico"><Ico d={P[icon]} /></div></div>
    <div className="v">{v}</div>{d ? <div className="d muted">{d}</div> : null}
  </div>
);

const NAV = [
  ['/dashboard', 'الرئيسية', 'home'],
  ['/profile', 'ملفي الشخصي', 'user'],
  ['/cv', 'سيرتي الذاتية', 'file'],
  ['/jobs', 'الوظائف والتدريبات', 'brief'],
  ['/applications', 'طلباتي', 'list'],
  ['/career-path', 'المسار وخطة التعلم', 'route'],
  ['/skills', 'اختبارات المهارات', 'chart'],
];

function Sidebar({ active }) {
  const { profile, logout } = useSession();
  return (
    <aside className="sidebar" id="sidebar">
      <Link to="/" className="brand">
        <div className="brand-mark"><Ico d={P.route} size={21} /></div>
        <div className="brand-txt"><b>Career Navigator</b><span>المسار المهني الذكي</span></div>
      </Link>
      <div className="side-label">مساحة الطالب</div>
      <nav className="snav">
        {NAV.map(([to, label, icon]) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'on' : '')}>
            <Ico d={P[icon]} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="side-label">للشركات</div>
      <nav className="snav">
        <NavLink to="/company" className={({ isActive }) => (isActive ? 'on' : '')}><Ico d={P.building} /><span>لوحة الشركة</span></NavLink>
      </nav>
      <div className="side-user" style={{ marginTop: 'auto' }}>
        <div className="avatar">{(profile?.name || '؟').slice(0, 1)}</div>
        <div><b>{profile?.name || 'زائر'}</b><span>{profile?.headline || 'مستخدم جديد'}</span></div>
        <button onClick={logout} aria-label="خروج" style={{ marginInlineStart: 'auto', background: 'none', border: 0, color: '#7E8DA8' }}><Ico d={P.logout} /></button>
      </div>
    </aside>
  );
}

export function Layout({ title, sub, crumb, children }) {
  const { profile } = useSession();
  useEffect(() => () => document.body.classList.remove('nav-open'), []);
  return (
    <div className="shell">
      <Sidebar />
      <div className="scrim" onClick={() => document.body.classList.remove('nav-open')} />
      <div className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => document.body.classList.toggle('nav-open')} aria-label="القائمة"><Ico d={P.menu} /></button>
          <div><h1>{title}</h1>{sub ? <div className="sub">{sub}</div> : null}</div>
          <div className="grow" />
          <label className="search"><Ico d={P.search} size={16} /><input placeholder="ابحث عن وظيفة أو مهارة" /></label>
          <button className="icon-btn keep" aria-label="الإشعارات"><Ico d={P.bell} /><span className="dot" /></button>
          <div className="top-user"><div className="avatar">{(profile?.name || '؟').slice(0, 1)}</div><div><b>{profile?.name || ''}</b><span>{profile?.headline || ''}</span></div></div>
        </header>
        <div className="page">
          {crumb ? <div className="crumb"><Link to="/dashboard">الرئيسية</Link><span>/</span><span>{crumb}</span></div> : null}
          {children}
        </div>
        <div className="foot-inline">AI Career Navigator · نسخة تجريبية · البيانات بتتحفظ في المتصفح</div>
      </div>
    </div>
  );
}

export function PublicNav() {
  return (
    <div className="wrap-nav"><nav className="pnav">
      <Link className="brand" to="/">
        <div className="brand-mark"><Ico d={P.route} size={21} /></div>
        <div className="brand-txt"><b>AI Career Navigator</b><span>المسار المهني الذكي</span></div>
      </Link>
      <div className="grow" />
      <div className="links"><a href="/#features">المميزات</a><a href="/#how">كيف يعمل</a><Link to="/company">للشركات</Link></div>
      <div className="row" style={{ gap: 8 }}>
        <Link className="btn ghost sm hide-sm" to="/login">دخول</Link>
        <Link className="btn sm" to="/signup">ابدأ مجانًا</Link>
      </div>
    </nav></div>
  );
}

export const JobCard = ({ j, onOpen }) => (
  <article className="card pad">
    <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
      <div className="thumb" style={{ background: j.color }}>{j.logo}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="row wrap" style={{ gap: 8 }}>
          <Link to={`/jobs/${j.id}`} className="b" style={{ fontSize: 15.5 }}>{j.title}</Link>
          {j.match >= 85 ? <span className="badge ok">توافق عالي</span> : null}
        </div>
        <div className="small muted" style={{ marginTop: 3 }}>{j.company} · {j.city} · {j.mode}</div>
        <div className="row wrap" style={{ gap: 6, marginTop: 11 }}>{(j.tags || []).map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        {j.match == null ? <span className="chip">سجّل دخول</span> : <><Ring v={j.match} size="sm" /><div className="xs muted" style={{ marginTop: 3 }}>توافق</div></>}
      </div>
    </div>
    <div className="row between" style={{ marginTop: 15, paddingTop: 13, borderTop: '1px solid var(--line-2)' }}>
      <div className="xs muted">{j.salary} · {j.type}</div>
      <Link className="btn ghost sm" to={`/jobs/${j.id}`}>التفاصيل <Ico d={P.arrow} /></Link>
    </div>
  </article>
);

export const Loading = ({ text = 'بيحمّل…' }) => (
  <div style={{ display: 'grid', placeItems: 'center', padding: '80px 20px', gap: 12 }}>
    <div className="spinner" />
    <div className="small muted">{text}</div>
  </div>
);

export const Err = ({ children }) => (<div className="card pad" style={{ borderColor: '#F7D6D6', background: '#FDF5F5' }}><div className="small" style={{ color: 'var(--bad)' }}>{children}</div></div>);
