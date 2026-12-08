import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { ApiError } from '@/shared/api/client';
import { Button } from '@/shared/ui/Button';
import { Logo } from '@/shared/ui/Logo';
import { useAuth } from './AuthContext';

export function LoginPage() {
  const { user, login } = useAuth();
  const [asking, setAsking] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/tienda" replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(name, email, code);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo conectar con el servidor.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col justify-center gap-6 px-6">
      <div className="text-center">
        <Logo />
        <h1 className="mt-3 text-2xl font-bold">Pruébate la ropa antes de comprarla</h1>
        <p className="mt-2 text-sm text-muted">
          Sube tu foto, elige prendas y mira cómo te quedan. Tu asesora de imagen te ayuda a decidir.
        </p>
      </div>
      {!asking ? (
        <Button onClick={() => setAsking(true)}>
          <span aria-hidden="true" className="font-bold">G</span> Continuar con Google
        </Button>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3 rounded-[28px] bg-card p-5 shadow-soft">
          <label htmlFor="name" className="text-sm font-semibold">¿Cómo te llamas?</label>
          <input id="name" required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} autoFocus
            className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm" placeholder="Tu nombre" />
          <label htmlFor="email" className="text-xs text-muted">Correo (opcional)</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm" placeholder="tu@correo.com" />
          <label htmlFor="code" className="text-xs text-muted">Código de acceso (si te lo han dado)</label>
          <input id="code" type="password" autoComplete="off" maxLength={128} value={code} onChange={(e) => setCode(e.target.value)}
            className="min-h-11 rounded-full border border-line bg-bg px-4 text-sm" placeholder="Código de la demo" />
          {error && <p role="alert" className="text-sm text-pink">{error}</p>}
          <button type="submit" disabled={busy || !name.trim()}
            className="min-h-[52px] rounded-full bg-btn text-base font-bold text-plum shadow-btn disabled:opacity-50">
            {busy ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
      )}
      <p className="text-center text-xs text-muted">Demo: el acceso con Google es simulado y no usa ninguna cuenta real.</p>
    </main>
  );
}
