import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Ico, P, PublicNav, Err } from '../ui.jsx';
import { useSession } from '../session.jsx';
import { SKILL_DICT } from '../api.js';

const POPULAR = ['html', 'js', 'react', 'ts', 'git', 'tailwind', 'rest', 'figma', 'sql', 'test', 'node', 'next'];

export default function Signup() {
  const { signup } = useSession();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', headline: 'مطوّر واجهات أمامية', city: 'القاهرة', goal: '' });
  const [picked, setPicked] = useState(['html', 'js', 'react']);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    try {
      await signup({ ...form, skills: picked.map((id) => ({ id, level: 55 })) });
      nav('/dashboard');
    } catch (ex) {
      setErr(ex.message === 'email_exists' ? 'الإيميل ده متسجل قبل كده — جرّب تدخل.' : 'مش قادر أعمل الحساب. راجع البيانات وجرب تاني.');
    } finally { setBusy(false); }
  };

  return (
    <div className="pub">
      <PublicNav />
      <section style={{ background: 'linear-gradient(180deg,#F7F9FE,#fff)', padding: '36px 20px 64px' }}>
        <div style={{ maxWidth: 620, margin: '0 auto' }}>
          <div className="card" style={{ padding: 28 }}>
            <h2 style={{ fontSize: 22 }}>اعمل حسابك</h2>
            <p className="small muted">دقيقتين، ومجاني. بعدها ارفع سيرتك وشوف توافقك.</p>
            <form onSubmit={submit} className="mt16">
              <div className="form-grid">
                <div className="field"><label>الاسم الكامل</label><input className="input" value={form.name} onChange={set('name')} required /></div>
                <div className="field"><label>البريد الإلكتروني</label><input className="input" type="email" dir="ltr" style={{ textAlign: 'right' }} value={form.email} onChange={set('email')} required /></div>
                <div className="field"><label>كلمة المرور</label><input className="input" type="password" value={form.password} onChange={set('password')} minLength={6} required /></div>
                <div className="field"><label>المسمى المستهدف</label><input className="input" value={form.headline} onChange={set('headline')} /></div>
                <div className="field"><label>المدينة</label>
                  <select className="select" value={form.city} onChange={set('city')}>
                    {['القاهرة', 'الجيزة', 'الإسكندرية', 'عن بُعد'].map((c) => <option key={c}>{c}</option>)}
                  </select></div>
                <div className="field"><label>هدفك (اختياري)</label><input className="input" value={form.goal} onChange={set('goal')} placeholder="مثال: أول وظيفة خلال 4 شهور" /></div>
              </div>
              <div className="divider" />
              <b style={{ fontSize: 14 }}>مهاراتك الحالية</b>
              <p className="xs muted mt8">اختار اللي بتعرفه فعلًا — الاختبارات هتقيس الباقي.</p>
              <div className="row wrap mt12" style={{ gap: 7 }}>
                {POPULAR.map((id) => {
                  const s = SKILL_DICT.find((x) => x.id === id);
                  const on = picked.includes(id);
                  return (
                    <button type="button" key={id} className={`chip ${on ? 'sel' : ''}`}
                      onClick={() => setPicked(on ? picked.filter((x) => x !== id) : [...picked, id])}>{s.name}</button>
                  );
                })}
              </div>
              {err ? <div className="mt16"><Err>{err}</Err></div> : null}
              <button className="btn block mt24" disabled={busy}>{busy ? 'بيتعمل…' : 'إنشاء الحساب'}</button>
              <p className="small muted mt16" style={{ textAlign: 'center' }}>عندك حساب؟ <Link to="/login" style={{ color: 'var(--brand)' }}>ادخل</Link></p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
