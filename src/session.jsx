import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { data } from './api.js';

const Ctx = createContext(null);

export function SessionProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('aicn_token'));
  const [profile, setProfile] = useState(null);
  const [ready, setReady] = useState(false);

  const setSession = useCallback((t) => {
    if (t) localStorage.setItem('aicn_token', t); else localStorage.removeItem('aicn_token');
    setToken(t);
  }, []);

  useEffect(() => {
    let alive = true;
    if (!token) { setProfile(null); setReady(true); return; }
    setReady(false);
    data.me(token)
      .then((r) => { if (alive) setProfile(r.profile); })
      .catch(() => { if (alive) setSession(null); })
      .finally(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, [token, setSession]);

  const signup = async (p) => { const r = await data.signup(p); setProfile(r.profile); setSession(r.token); return r; };
  const login = async (p) => { const r = await data.login(p); setProfile(r.profile); setSession(r.token); return r; };
  const logout = () => { setSession(null); setProfile(null); };
  const refresh = async () => { if (!token) return null; const r = await data.me(token); setProfile(r.profile); return r.profile; };

  return <Ctx.Provider value={{ token, profile, setProfile, ready, signup, login, logout, refresh }}>{children}</Ctx.Provider>;
}

export const useSession = () => useContext(Ctx);
