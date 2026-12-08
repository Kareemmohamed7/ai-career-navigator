import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Layout, Ico, P, Bar } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data, SKILL_DICT } from '../api.js';
import { QUESTIONS } from '../questions.js';

export default function Test() {
  const { skill } = useParams();
  const nav = useNavigate();
  const { token, refresh } = useSession();
  const qs = QUESTIONS[skill] || QUESTIONS.react;
  const name = (SKILL_DICT.find((s) => s.id === skill) || {}).name || skill;
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [left, setLeft] = useState(qs.length * 60);

  useEffect(() => { setI(0); setAnswers({}); setResult(null); setLeft(qs.length * 60); }, [skill]);
  useEffect(() => {
    if (result) return;
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [result]);
  useEffect(() => { if (left === 0 && !result) submit(); }, [left]);

  const submit = async () => {
    const arr = qs.map((_, idx) => answers[idx] ?? -1);
    const r = await data.submitTest(skill, qs, arr, token);
    setResult(r.score);
    await refresh();
  };

  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  const answered = Object.keys(answers).length;

  if (result !== null) {
    return (
      <Layout title={`نتيجة اختبار ${name}`} crumb="اختبار">
        <div className="card pad" style={{ maxWidth: 560, margin: '40px auto', textAlign: 'center' }}>
          <div style={{ display: 'grid', placeItems: 'center', gap: 14 }}>
            <div className="ring lg" style={{ '--v': result }}><span>{result}%</span></div>
            <h2 style={{ fontSize: 22 }}>{result >= 80 ? 'مستوى متقدم' : result >= 50 ? 'مستوى متوسط' : 'محتاج تذاكر شوية'}</h2>
            <p className="small muted">جاوبت صح على {Math.round((result / 100) * qs.length)} من {qs.length}. المستوى الجديد ده اتحدّث في ملفك وبيأثر على درجات التوافق.</p>
            <div className="row" style={{ gap: 8 }}>
              <Link className="btn" to="/skills">كل الاختبارات</Link>
              <Link className="btn ghost" to="/jobs">شوف وظائفك</Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const q = qs[i];
  return (
    <Layout title={`اختبار ${name}`} sub={`سؤال ${i + 1} من ${qs.length}`} crumb="اختبار">
      <div className="page-head">
        <div><div className="crumb"><Link to="/skills">اختبارات المهارات</Link><span>/</span><span>{name}</span></div>
          <h2 style={{ fontSize: 22 }}>اختبار {name}</h2></div>
        <div className="actions"><span className="chip"><Ico d={P.clock} /> <span dir="ltr">{mm}:{ss}</span></span></div>
      </div>

      <div className="split">
        <div className="stack">
          <div className="card pad">
            <div className="row between xs" style={{ marginBottom: 8 }}><span className="muted">السؤال {i + 1} من {qs.length}</span><span className="muted">{Math.round(((i + 1) / qs.length) * 100)}%</span></div>
            <Bar v={((i + 1) / qs.length) * 100} />
          </div>
          <div className="card pad">
            <div className="row" style={{ gap: 9 }}><span className="badge info">اختيار من متعدد</span><span className="xs muted">درجة واحدة</span></div>
            <h3 style={{ fontSize: 18, marginTop: 14, lineHeight: 1.7 }}>{q.q}</h3>
            <div className="stack mt20" style={{ gap: 10 }}>
              {q.o.map((opt, idx) => {
                const on = answers[i] === idx;
                return (
                  <button key={idx} onClick={() => setAnswers({ ...answers, [i]: idx })} className="card pad"
                    style={{ textAlign: 'start', display: 'flex', gap: 11, alignItems: 'center', width: '100%', borderColor: on ? '#A9C0F8' : 'var(--line)', background: on ? '#F7FAFF' : '#fff' }}>
                    <span style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${on ? 'var(--brand)' : '#CBD5E4'}`, display: 'grid', placeItems: 'center', flex: '0 0 22px' }}>
                      {on ? <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--brand)' }} /> : null}
                    </span>
                    <span className="small">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="row between">
            <button className="btn ghost" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>السابق</button>
            <div className="row" style={{ gap: 8 }}>
              {i < qs.length - 1 ? <button className="btn" onClick={() => setI(i + 1)}>التالي <Ico d={P.arrow} /></button>
                : <button className="btn" onClick={submit}>تسليم</button>}
            </div>
          </div>
        </div>

        <div className="stack">
          <div className="card"><div className="card-h"><h3>خريطة الأسئلة</h3></div>
            <div className="card-b">
              <div className="grid" style={{ gridTemplateColumns: 'repeat(4,1fr)', gap: 8, justifyItems: 'center' }}>
                {qs.map((_, idx) => (
                  <button key={idx} onClick={() => setI(idx)} style={{
                    width: 34, height: 34, borderRadius: 9, fontSize: 12, fontWeight: 500, border: 0,
                    background: idx === i ? 'var(--brand)' : answers[idx] != null ? 'var(--ok-soft)' : '#F1F4FA',
                    color: idx === i ? '#fff' : answers[idx] != null ? 'var(--ok)' : 'var(--muted)',
                  }}>{idx + 1}</button>
                ))}
              </div>
              <div className="divider" />
              <div className="row between small"><span className="muted">تمت الإجابة</span><span className="b">{answered} / {qs.length}</span></div>
            </div></div>
          <div className="card pad">
            <b style={{ fontSize: 13.5 }}>ملاحظة</b>
            <p className="xs muted mt8">تقدر ترجع لأي سؤال قبل التسليم. النتيجة بتتسجل في ملفك وتغيّر درجة التوافق.</p>
            <button className="btn ghost sm block mt12" onClick={submit}>تسليم الآن</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
