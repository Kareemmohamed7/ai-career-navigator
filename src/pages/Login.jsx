import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PublicNav, Err } from '../ui.jsx';
import { useSession } from '../session.jsx';

export default function Login() {
  const { login } = useSession();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try { await login(form); nav(params.get('next') || '/dashboard'); }
    catch { setErr('الإيميل أو كلمة المرور غلط.'); }
    finally { setBusy(false); }
  };

  return (
    <div className="pub">
      <PublicNav />
      <section style={{ background: 'linear-gradient(180deg,#F7F9FE,#fff)', padding: '48px 20px 80px', minHeight: '70vh' }}>
        <div className="card" style={{ maxWidth: 440, margin: '0 auto', padding: 28 }}>
          <h2 style={{ fontSize: 21 }}>دخول</h2>
          <p className="small muted">ادخل عشان تشوف توافقك وطلباتك.</p>
          <form onSubmit={submit} className="mt20">
            <div className="field"><label>البريد الإلكتروني</label><input className="input" type="email" dir="ltr" style={{ textAlign: 'right' }} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div className="field mt12"><label>كلمة المرور</label><input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></div>
            {err ? <div className="mt16"><Err>{err}</Err></div> : null}
            <button className="btn block mt20" disabled={busy}>{busy ? 'بيدخل…' : 'دخول'}</button>
          </form>
          <p className="small muted mt16" style={{ textAlign: 'center' }}>مفيش حساب؟ <Link to="/signup" style={{ color: 'var(--brand)' }}>اعمل واحد</Link></p>
        </div>
      </section>
    </div>
  );
}
