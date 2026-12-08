import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout, Ring, Bar, Loading } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data } from '../api.js';
import { QUESTIONS } from '../questions.js';

export default function Skills() {
  const { token, profile } = useSession();
  const [tests, setTests] = useState(null);
  useEffect(() => { data.tests(token).then((r) => setTests(r.tests)).catch(() => setTests([])); }, [token]);
  if (!tests) return <Layout title="اختبارات المهارات"><Loading /></Layout>;

  const withQ = tests.filter((t) => QUESTIONS[t.id]);
  const done = withQ.filter((t) => t.score > 0).length;
  return (
    <Layout title="اختبارات المهارات" sub={`${withQ.length} اختبار متاح`}>
      <div className="page-head">
        <div><h2>اختبارات المهارات</h2><p>النتيجة بتغيّر مستواك في الملف ودرجات التوافق على طول.</p></div>
        <div className="actions"><Link className="btn" to={`/test/${withQ[0]?.id || 'react'}`}>ابدأ اختبار</Link></div>
      </div>

      <div className="card pad" style={{ background: 'linear-gradient(135deg,#0B1526,#152A4D)', color: '#fff', borderColor: '#0B1526' }}>
        <div className="row wrap between" style={{ gap: 18 }}>
          <div><div className="small" style={{ color: '#A9B7CE' }}>مستوى جاهزيتك للسوق</div>
            <div style={{ fontSize: 32, fontWeight: 600, marginTop: 4 }}>{profile.readiness}%</div>
            <div className="xs" style={{ color: '#A9B7CE' }}>محسوب من مهاراتك ونتايج الاختبارات</div></div>
          <div className="row" style={{ gap: 24 }}>
            <div><div style={{ fontSize: 20, fontWeight: 600 }}>{done}</div><div className="xs" style={{ color: '#A9B7CE' }}>اختبارات مكتملة</div></div>
            <div><div style={{ fontSize: 20, fontWeight: 600 }}>{withQ.length - done}</div><div className="xs" style={{ color: '#A9B7CE' }}>متبقية</div></div>
          </div>
        </div>
      </div>

      <div className="grid g3 mt20">
        {withQ.map((t) => (
          <div className="card pad" key={t.id}>
            <div className="row between"><b style={{ fontSize: 15 }}>{t.name}</b>
              <span className={`chip ${t.score >= 80 ? 'ok' : t.score > 0 ? 'info' : ''}`}>{t.score >= 80 ? 'متقدم' : t.score >= 50 ? 'متوسط' : t.score > 0 ? 'مبتدئ' : 'لسه'}</span></div>
            <div className="row mt16" style={{ gap: 14, alignItems: 'center' }}>
              <Ring v={t.score} size="sm" />
              <div style={{ flex: 1 }}><div className="xs muted">آخر اختبار</div><div className="small">{t.taken_at ? new Date(t.taken_at).toLocaleDateString('ar-EG') : '—'}</div></div>
            </div>
            <div className="row between xs mt16" style={{ marginBottom: 5 }}><span className="muted">مستواك</span><span>{t.score}%</span></div>
            <Bar v={t.score} cls={t.score >= 80 ? 'ok' : t.score > 0 && t.score < 50 ? 'warn' : ''} />
            <div className="row between mt16">
              <span className="xs muted">{QUESTIONS[t.id].length} أسئلة</span>
              <Link className="btn ghost sm" to={`/test/${t.id}`}>{t.score ? 'أعد الاختبار' : 'ابدأ'}</Link>
            </div>
          </div>
        ))}
      </div>
      <div className="card pad mt20" style={{ background: '#FAFBFE' }}>
        <div className="small muted">الاختبارات الحالية: {withQ.map((t) => t.name).join('، ')}.</div>
      </div>
    </Layout>
  );
}
