import React from 'react';
import { Link } from 'react-router-dom';
import { Ico, P, PublicNav } from '../ui.jsx';

const FEATURES = [
  ['file', 'تحليل السيرة الذاتية', 'ارفع CV بصيغة PDF أو اكتبه جوه المنصة، والنظام يستخرج المهارات والخبرة والتعليم.'],
  ['target', 'درجة توافق لكل وظيفة', 'نسبة محسوبة من مهاراتك الفعلية مقابل متطلبات الوظيفة، وإيه اللي ناقصك بالاسم.'],
  ['route', 'مسار وظيفي وخطة تعلّم', 'خطة أسبوع بأسبوع مبنية على فجواتك الحقيقية، بكورس لكل مهارة.'],
  ['chart', 'اختبارات مهارات', 'اختبر نفسك، والنتيجة بتغيّر مستواك في الملف ودرجات التوافق.'],
  ['brief', 'وظائف وتدريبات', 'وظائف مرتبة بنسبة توافقك، مع فلترة بالمدينة ونوع الدوام.'],
  ['building', 'لوحة للشركات', 'المتقدمون مرتبين بدرجة التوافق، وكل طلب بيوصل للوحة على طول.'],
];

export default function Landing() {
  return (
    <div className="pub">
      <PublicNav />
      <section className="hero">
        <div className="hero-in">
          <div>
            <span className="eyebrow"><span className="dot" /> مدعوم بالذكاء الاصطناعي · نسخة تجريبية</span>
            <h1>اعرف وظيفتك الجاية،<br />واعرف <em>إيه اللي ناقصك</em> للوصول لها</h1>
            <p className="lead">AI Career Navigator بيقرا سيرتك الذاتية، يحسب توافقك مع كل وظيفة وتدريب، ويبني لك خطة تعلّم أسبوع بأسبوع — لحد ما تتوظف.</p>
            <div className="hero-cta">
              <Link className="btn lg" to="/signup">ابدأ مجانًا <Ico d={P.arrow} /></Link>
              <Link className="btn ghost lg" to="/jobs">شوف الوظائف</Link>
            </div>
            <div className="hero-meta">
              <div><b>8</b> وظائف وتدريبات</div>
              <div><b>15</b> مهارة محسوبة</div>
              <div><b>4</b> مراحل مسار</div>
            </div>
          </div>
          <div className="mock">
            <div className="mock-top"><div className="dots"><i /><i /><i /></div><span className="u">درجة التوافق</span></div>
            <div className="mock-card">
              <div className="row between" style={{ paddingBottom: 10 }}>
                <div><div style={{ fontSize: 12, fontWeight: 600 }}>وظائف مقترحة لك</div><div style={{ fontSize: 10.5, color: 'var(--muted)' }}>محسوبة على مهاراتك</div></div>
                <span className="chip info" style={{ height: 22, fontSize: 10 }}>مباشر</span>
              </div>
              {[['مطوّر واجهات (React)', 'نواة التقنية · القاهرة', 92], ['React Developer', 'سمارت هب · الجيزة', 88], ['Front-End (React/TS)', 'بنك مصر الرقمي', 81]].map(([t, s, v]) => (
                <div className="mock-row" key={t}>
                  <div className="mock-ring" style={{ '--v': v }}><span>{v}</span></div>
                  <div className="l"><b>{t}</b><span>{s}</span></div>
                  <span className="chip ok" style={{ height: 22, fontSize: 10 }}>مطابق</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="features" style={{ paddingTop: 40 }}>
        <h2>كل حاجة محتاجها في مكان واحد</h2>
        <p className="sub">من قراءة السيرة الذاتية لحد المقابلة.</p>
        <div className="grid g3 mt24">
          {FEATURES.map(([icon, t, d]) => (
            <div className="feature" key={t}><div className="fi"><Ico d={P[icon]} size={21} /></div><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="sec" id="how">
        <h2>بيشتغل إزاي؟</h2>
        <div className="grid g3 mt24">
          {[['1', 'ارفع سيرتك', 'PDF أو نص. النظام يستخرج المهارات والخبرة والتعليم ويحسب جودة السيرة.'], ['2', 'شوف التوافق', 'كل وظيفة بتاخد درجة من مهاراتك + خبرتك + موقعك، وتشوف الناقص بالاسم.'], ['3', 'ابدأ خطتك', 'خطة 8 أسابيع من الفجوات، واختبارات تقيس تقدمك.']].map(([n, t, d]) => (
            <div className="card pad" key={n}>
              <div className="row" style={{ gap: 11 }}><div className="step-num">{n}</div><h3 style={{ fontSize: 15.5 }}>{t}</h3></div>
              <p className="small muted mt12">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="band">
          <div><h3>شركة؟ انشر وظيفتك وشوف المتقدمين مرتبين بالتوافق</h3>
            <p>كل متقدم بيوصل بدرجة توافق محسوبة من مهاراته الفعلية.</p></div>
          <Link className="btn ghost lg" to="/company" style={{ background: 'rgba(255,255,255,.1)', borderColor: 'rgba(255,255,255,.2)', color: '#fff' }}>لوحة الشركة</Link>
        </div>
      </section>

      <footer className="pfoot">
        <span>AI Career Navigator — مشروع تخرج 2026</span>
        <div className="links"><Link to="/signup">إنشاء حساب</Link><Link to="/jobs">الوظائف</Link><Link to="/company">للشركات</Link></div>
      </footer>
    </div>
  );
}
