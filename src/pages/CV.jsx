import React, { useRef, useState } from 'react';
import { Layout, Ico, P, Bar, Err } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { data } from '../api.js';

const SAMPLE = `كريم محمد
مطور واجهات أمامية
kareem.mohamed@gmail.com | +20 106 864 2659 | القاهرة
الخبرة
مطور واجهات أمامية — شركة بيانات — 2024 - 2026
React, TypeScript, JavaScript, HTML, CSS, Git, Tailwind
قللت وقت التحميل 40% وربطت 30 API
مطور واجهات (تدريب) — تك سوليوشنز — 2024
جامعة عربية مفتوحة — بكالوريوس علوم الحاسب 2020 - 2024
github.com/kareem7 | linkedin.com/in/kareemmohamed7`;

async function readPdf(file) {
  const pdfjs = await import('pdfjs-dist');
  const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  const buf = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data: buf }).promise;
  let text = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((it) => it.str).join(' ') + '\n';
  }
  return text;
}

export default function CV() {
  const { profile, token, setProfile } = useSession();
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [parsed, setParsed] = useState(profile.cv?.parsed || null);
  const [score, setScore] = useState(profile.cv?.score || 0);
  const [quality, setQuality] = useState(profile.cv?.quality || {});
  const fileRef = useRef(null);

  const onFile = async (f) => {
    if (!f) return;
    setErr('');
    try {
      const t = f.type === 'application/pdf' || /\.pdf$/i.test(f.name) ? await readPdf(f) : await f.text();
      if (!t || t.trim().length < 40) throw new Error('empty');
      setText(t);
      await analyze(t);
    } catch (e) {
      setErr('مش قادر أقرا الملف ده. جرّب PDF نصي (مش صورة) أو الصق النص تحت.');
    }
  };

  const analyze = async (t) => {
    setBusy(true); setErr('');
    try {
      const r = await data.uploadCV(t || text, token);
      setParsed(r.parsed); setScore(r.parsed.score); setQuality(r.parsed.quality);
      setProfile(r.profile);
    } catch (e) {
      setErr(e.message === 'cv_text_too_short' ? 'النص قصير جدًا — الصق السيرة كاملة.' : 'حصلت مشكلة في التحليل.');
    } finally { setBusy(false); }
  };

  return (
    <Layout title="سيرتي الذاتية">
      <div className="page-head">
        <div><h2>سيرتي الذاتية</h2><p>ارفعها مرة، والنظام يستخرج مهاراتك ويحسب جودة السيرة.</p></div>
        <div className="actions"><button className="btn ghost" onClick={() => fileRef.current?.click()}><Ico d={P.upload} /> اختار ملف</button></div>
      </div>
      <input ref={fileRef} type="file" accept=".pdf,.txt,.md" style={{ display: 'none' }} onChange={(e) => onFile(e.target.files?.[0])} />

      <div className="split">
        <div className="stack">
          <div className="card pad" onClick={() => fileRef.current?.click()} style={{ cursor: 'pointer', borderStyle: 'dashed' }}>
            <div className="row" style={{ gap: 14 }}>
              <div className="thumb" style={{ background: 'var(--brand-soft)', color: 'var(--brand)', width: 52, height: 52, borderRadius: 14 }}><Ico d={P.upload} size={22} /></div>
              <div style={{ flex: 1 }}><b style={{ fontSize: 14.5 }}>ارفع السيرة الذاتية (PDF أو TXT)</b>
                <div className="xs muted">بنسحب النص من الملف ونحلله على طول. لو الملف صورة، الصق النص تحت.</div></div>
              <span className="chip">{busy ? 'بيحلل…' : 'اختار ملف'}</span>
            </div>
          </div>

          <div className="card"><div className="card-h"><h3>أو الصق نص السيرة</h3><span className="more"><button className="chip" onClick={() => setText(SAMPLE)}>نموذج</button></span></div>
            <div className="card-b">
              <textarea className="textarea" style={{ minHeight: 160 }} value={text} onChange={(e) => setText(e.target.value)} placeholder="الصق نص سيرتك هنا…" />
              <div className="row between mt12">
                <span className="xs muted">{text.trim().length} حرف</span>
                <button className="btn sm" onClick={() => analyze(text)} disabled={busy || text.trim().length < 40}>{busy ? 'بيحلل…' : 'حلّل السيرة'}</button>
              </div>
            </div></div>

          {err ? <Err>{err}</Err> : null}

          {parsed ? (
            <>
              <div className="card"><div className="card-h"><h3>جودة السيرة</h3><span className="more" dir="ltr">{score} / 100</span></div>
                <div className="card-b">
                  <div className="grid g2" style={{ gap: '0 28px' }}>
                    {[['الوضوح والتنسيق', quality.clarity], ['الكلمات المفتاحية', quality.keywords], ['التنسيق والروابط', quality.format], ['وضوح الخبرة', quality.experience]].map(([k, v]) => (
                      <div key={k} style={{ marginBottom: 14 }}><div className="row between small" style={{ marginBottom: 5 }}><span>{k}</span><span className="muted">{v}%</span></div><Bar v={v} cls={v >= 80 ? 'ok' : v < 50 ? 'warn' : ''} /></div>
                    ))}
                  </div>
                  {parsed.suggestions?.length ? (
                    <div className="card pad" style={{ background: '#FFFDF8', borderColor: '#F3E2C4' }}>
                      <div className="row" style={{ gap: 9, alignItems: 'flex-start' }}><Ico d={P.spark} />
                        <div className="small"><b>{parsed.suggestions.length} اقتراحات:</b> {parsed.suggestions.join(' ')}</div></div>
                    </div>) : null}
                </div></div>

              <div className="card"><div className="card-h"><h3>البيانات المستخرجة</h3><span className="more">{parsed.skills?.length || 0} مهارة</span></div>
                <div className="card-b">
                  <div className="grid g2" style={{ gap: '10px 26px' }}>
                    <div className="row small between"><span className="muted">الاسم</span><span className="b">{parsed.name || '—'}</span></div>
                    <div className="row small between"><span className="muted">البريد</span><span dir="ltr">{parsed.email || '—'}</span></div>
                    <div className="row small between"><span className="muted">الموبايل</span><span dir="ltr">{parsed.phone || '—'}</span></div>
                    <div className="row small between"><span className="muted">المدينة</span><span>{parsed.city || '—'}</span></div>
                  </div>
                  <div className="divider" />
                  <div className="row wrap" style={{ gap: 7 }}>{(parsed.skills || []).map((s) => <span className="chip sel" key={s.id}>{s.name} · {s.level}%</span>)}</div>
                  <div className="divider" />
                  <div className="grid g2" style={{ gap: 20 }}>
                    <div><div className="small muted" style={{ marginBottom: 6 }}>الخبرة</div>
                      {parsed.experience?.length ? parsed.experience.map((e, i) => <div className="small" key={i}><b>{e.title}</b>{e.meta ? <div className="muted">{e.meta}</div> : null}</div>) : <div className="small muted">مفيش خبرة واضحة</div>}</div>
                    <div><div className="small muted" style={{ marginBottom: 6 }}>التعليم</div>
                      {parsed.education?.length ? parsed.education.map((e, i) => <div className="small" key={i}><b>{e.title}</b></div>) : <div className="small muted">مفيش تعليم واضح</div>}</div>
                  </div>
                </div></div>
            </>
          ) : (
            <div className="card pad"><p className="small muted">لسه مفيش تحليل. ارفع ملف أو الصق النص، والنتيجة هتظهر هنا وبتتحدّث في ملفك على طول.</p></div>
          )}
        </div>

        <div className="stack">
          <div className="card pad">
            <b style={{ fontSize: 14 }}>المهارات الناقصة</b>
            <p className="xs muted mt8">مقارنة بمتطلبات الوظائف المتاحة.</p>
            {['الاختبارات (Jest)', 'Next.js', 'TypeScript'].filter((n) => !profile.skills.some((s) => s.name === n)).map((n) => (
              <div className="row between" key={n} style={{ padding: '10px 0', borderTop: '1px solid var(--line-2)' }}><span className="small">{n}</span><span className="chip warn">ناقصة</span></div>
            ))}
            <a className="btn soft sm block mt16" href="/career-path">أضفها لخطة التعلّم</a>
          </div>
          <div className="card"><div className="card-h"><h3>إزاي بنحلل؟</h3></div>
            <div className="card-b small muted" style={{ lineHeight: 1.9 }}>
              بنقرا نص السيرة ونستخرج المهارات بقاموس كلمات (عربي وإنجليزي)، والروابط والإيميل والموبايل، وسنين الخبرة من التواريخ.
              بعد كده بنحسب جودة السيرة من 4 معايير. ده تحليل بقواعد (rule-based) — مش موديل تعلّم آلي مدرَّب.
            </div></div>
        </div>
      </div>
    </Layout>
  );
}
