import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { apiFetch, apiJson, getToken, setToken } from '@/shared/api/client';

export interface User {
  id: string;
  displayName: string;
  email: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (name: string, email?: string, accessCode?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(Boolean(getToken()));

  useEffect(() => {
    if (!getToken()) return;
    apiFetch<User>('/v1/auth/me')
      .then(setUser)
      .catch(() => setToken(null))
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (name: string, email?: string, accessCode?: string) => {
    const r = await apiJson<{ token: string; user: User }>('/v1/auth/login', 'POST', {
      name,
      ...(email?.trim() ? { email: email.trim() } : {}),
      ...(accessCode?.trim() ? { accessCode: accessCode.trim() } : {}),
    });
    setToken(r.token);
    setUser(r.user);
  }, []);

  const logout = useCallback(async () => {
    await apiFetch('/v1/auth/logout', { method: 'POST' }).catch(() => undefined);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading, login, logout]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth fuera de AuthProvider');
  return v;
}
