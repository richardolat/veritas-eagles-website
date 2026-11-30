import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c`;

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  serverOnline: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Full-screen branded splash shown while session is being restored
function AuthLoader() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A3D62] via-[#3C6382] to-[#82CCDD] flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      <p className="text-white/80 text-sm font-medium tracking-wide">Veritas-Eagles · Initialising…</p>
    </div>
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [serverOnline, setServerOnline] = useState(true);

  // ── Check server health & restore existing session on mount ──────────
  useEffect(() => {
    const init = async () => {
      // 1. Ping health endpoint
      try {
        const health = await fetch(`${API_BASE}/health`, {
          headers: { Authorization: `Bearer ${publicAnonKey}` },
          signal: AbortSignal.timeout(10000),
        });
        setServerOnline(health.ok);
      } catch {
        setServerOnline(false);
        console.warn('⚠️ Backend health check failed — server may be offline');
      }

      // 2. Restore session from localStorage
      const token = localStorage.getItem('auth_token');
      if (token) {
        try {
          const res = await fetch(`${API_BASE}/auth/verify`, {
            headers: { Authorization: `Bearer ${token}` },
            signal: AbortSignal.timeout(8000),
          });

          if (res.ok) {
            const data = await res.json();
            console.log('✅ Session restored:', data.user?.email);
            setAccessToken(token);
            setUser(data.user);
          } else {
            console.log('❌ Stored token is no longer valid — clearing');
            localStorage.removeItem('auth_token');
          }
        } catch (err) {
          console.error('💥 Session restore error:', err);
          localStorage.removeItem('auth_token');
        }
      }

      setLoading(false);
    };

    init();
  }, []);

  // ── Sign In ────────────────────────────────────────────────────────────
  const signIn = async (email: string, password: string): Promise<{ error?: string }> => {
    try {
      console.log('🔐 Attempting sign-in for:', email);

      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password }),
        signal: AbortSignal.timeout(10000),
      });

      console.log('📡 Login response status:', res.status);
      const data = await res.json();

      if (!res.ok) {
        console.error('❌ Login failed:', data.error);
        return { error: data.error || 'Login failed' };
      }

      if (!data.session?.token) {
        console.error('❌ No token in response');
        return { error: 'No session returned — please try again' };
      }

      localStorage.setItem('auth_token', data.session.token);
      setAccessToken(data.session.token);
      setUser(data.session.user);
      setServerOnline(true);
      console.log('✅ Signed in:', data.session.user?.email);
      return {};
    } catch (err: any) {
      if (err.name === 'TimeoutError') {
        console.error('💥 Login request timed out');
        return { error: 'Request timed out — check your connection and try again' };
      }
      console.error('💥 Login exception:', err);
      return { error: 'Network error — please check your connection' };
    }
  };

  // ── Sign Out ───────────────────────────────────────────────────────────
  const signOut = async () => {
    try {
      if (accessToken) {
        await fetch(`${API_BASE}/auth/logout`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${accessToken}` },
          signal: AbortSignal.timeout(5000),
        }).catch(() => {}); // fire-and-forget — don't block UI
      }
    } finally {
      localStorage.removeItem('auth_token');
      setAccessToken(null);
      setUser(null);
      console.log('✅ Signed out');
    }
  };

  if (loading) return <AuthLoader />;

  return (
    <AuthContext.Provider value={{ user, accessToken, signIn, signOut, serverOnline }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}