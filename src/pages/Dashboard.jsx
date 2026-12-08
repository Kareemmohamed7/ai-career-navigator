import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout, Ico, P, Ring, Bar, JobCard, Loading } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data } from '../api.js';

export default function Dashboard() {
  const { profile, token } = useSession();
  const [jobs, setJobs] = useState(null);
  const [apps, setApps] = useState([]);
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    if (!token) return;
    data.listJobs(token).then((r) => setJobs(r.jobs)).catch(() => setJobs([]));
    data.applications(token).then((r) => setApps(r.applications)).catch(() => {});
    data.getJob('nabta', token).then((r) => setPlan(r.plan)).catch(() => {});
  }, [token]);

  if (!profile || !jobs) return <Layout title="الرئيسية"><Loading /></Layout>;

  const missing = [
    !profile.cv && 'ارفع سيرتك الذاتية',
    !profile.links?.github && 'أضف رابط GitHub',
    profile.skills.length < 5 && 'أضف مهاراتك',
    !profile.years && 'اكتب سنين خبرتك',
  ].filter(Boolean);
  const completion = Math.max(20, Math.round(100 - missing.length * 18));
  const missingLabel = !missing.length ? 'ملفك مكتمل'
    : missing.length === 1 ? 'خطوة واحدة ناقصة'
    : missing.length === 2 ? 'خطوتان ناقصتان'
    : missing.length <= 10 ? `${missing.length} خطوات ناقصة`
    : `${missing.length} خطوة ناقصة`;
  const top = jobs.slice(0, 3);

  return (
    <Layout title="الرئيسية">
      <div className="page-head">
        <div><h2>أهلًا {profile.name.split(' ')[0]}</h2>
          <p>{jobs.filter((j) => (j.match ?? 0) >= 80).length} وظائف توافقك 80%+ من {jobs.length} إعلان.</p></div>
        <div className="actions"><Link className="btn ghost" to="/cv"><Ico d={P.upload} /> تحليل السيرة</Link><Link className="btn" to="/jobs"><Ico d={P.brief} /> ابحث عن وظيفة</Link></div>
      </div>

      <div className="grid g3">
        <div className="card pad">
          <div className="row between"><div className="row" style={{ gap: 14 }}><Ring v={completion} /><div><b style={{ fontSize: 14 }}>ملفك الشخصي</b><div className="xs muted">{missingLabel}</div></div></div></div>
          <div className="stack mt16" style={{ gap: 8 }}>
            {missing.slice(0, 4).map((m) => <div className="row small" key={m} style={{ gap: 8 }}><span className="badge grey" style={{ padding: '2px 6px' }}>•</span>{m}</div>)}
            {!missing.length ? <div className="row small" style={{ gap: 8 }}><span className="badge ok">{icoCheck()}</span> ملفك مكتمل</div> : null}
          </div>
          <Link className="btn soft sm block mt16" to="/profile">افتح ملفك</Link>
        </div>

        <div className="card pad">
          <div className="row between"><b style={{ fontSize: 14 }}>جاهزيتك للسوق</b><span className="chip ok">{profile.readiness}%</span></div>
          <div className="mt12"><Bar v={profile.readiness} /></div>
          <div className="stack mt16" style={{ gap: 9 }}>
            {profile.skills.slice(0, 4).map((s) => (
              <div key={s.id}><div className="row between xs" style={{ marginBottom: 4 }}><span>{s.name}</span><span className="muted">{s.level}%</span></div><Bar v={s.level} cls={s.level >= 80 ? 'ok' : ''} /></div>
            ))}
          </div>
          <Link className="btn soft sm block mt16" to="/skills">اختبر مهاراتك</Link>
        </div>

        <div className="card pad">
          <div className="row between"><b style={{ fontSize: 14 }}>خطة التعلّم</b>{plan ? <span className="chip info">{plan.weeks.length} أسابيع</span> : null}</div>
          {plan ? (
            <>
              <div className="small muted mt8">الهدف: {plan.target}</div>
              <div className="stack mt12" style={{ gap: 8 }}>
                {plan.weeks.slice(0, 3).map((w) => (
                  <div className="row between small" key={w.skill}><span>الأسبوع <span dir="ltr">{w.from}–{w.to}</span> · {w.skill}</span><span className="xs muted">{w.hours} س</span></div>
                ))}
              </div>
            </>
          ) : <p className="small muted mt12">افتح وظيفة عشان نبني خطتك.</p>}
          <Link className="btn soft sm block mt16" to="/career-path">افتح الخطة</Link>
        </div>
      </div>

      <div className="split mt20">
        <div className="stack">
          <div className="row between"><h3 style={{ fontSize: 17 }}>وظائف مقترحة لك</h3><Link className="small" to="/jobs" style={{ color: 'var(--brand)' }}>كل الوظائف</Link></div>
          {top.map((j) => <JobCard j={j} key={j.id} />)}
        </div>
        <div className="stack">
          <div className="card"><div className="card-h"><h3>طلباتي</h3><Link className="more" to="/applications">الكل</Link></div>
            <div className="card-b">
              {apps.length ? apps.slice(0, 4).map((a) => (
                <div className="row between" key={a.id} style={{ padding: '7px 0' }}>
                  <div className="small">{a.job?.title}<div className="xs muted">{a.job?.company}</div></div>
                  <span className={`badge ${a.status === 'review' ? 'info' : 'ok'}`}>{a.status === 'review' ? 'قيد المراجعة' : 'مقابلة'}</span>
                </div>
              )) : <p className="small muted">لسه ما قدّمتش على حاجة.</p>}
            </div></div>
          <div className="card"><div className="card-h"><h3>آخر تحديث</h3></div>
            <div className="card-b">
              <div className="timeline">
                {profile.cv ? <div className="tl-item done"><b>تحليل السيرة</b><span>جودة <span dir="ltr">{profile.cv.score}/100</span></span></div> : null}
                <div className="tl-item done"><b>ملفك اتعمل</b><span>{profile.skills.length} مهارة مسجلة</span></div>
                <div className="tl-item"><b>ارفع سيرتك</b><span>عشان نحسب توافق أدق</span></div>
              </div>
            </div></div>
        </div>
      </div>
    </Layout>
  );
}
const icoCheck = () => <Ico d={P.check} size={12} />;
