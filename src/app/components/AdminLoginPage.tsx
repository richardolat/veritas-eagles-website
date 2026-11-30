import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { Lock, Mail, Eye, EyeOff, LogIn, Shield, Wifi, WifiOff, AlertTriangle } from 'lucide-react';
import logoImg from '../../imports/veritas_logo_p.jpeg';
import { projectId, publicAnonKey } from '../utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c`;

type ServerStatus = 'checking' | 'online' | 'offline';

export function AdminLoginPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { signIn, user, serverOnline } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [serverStatus, setServerStatus] = useState<ServerStatus>('checking');

  // Redirect if already authenticated
  useEffect(() => {
    if (user) onNavigate('admin-dashboard');
  }, [user]);

  // Live server health check
  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      try {
        const res = await fetch(`${API_BASE}/health`, {
          headers: { Authorization: `Bearer ${publicAnonKey}` },
          signal: AbortSignal.timeout(15000),
        });
        if (!cancelled) setServerStatus(res.ok ? 'online' : 'offline');
      } catch {
        if (!cancelled) setServerStatus('offline');
      }
    };
    check();
    const interval = setInterval(check, 30000);
    return () => { cancelled = true; clearInterval(interval); }
  }, []);

  if (user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (serverStatus === 'offline') {
      // Try anyway — the health check may have timed out on cold start
      setServerStatus('checking');
    }

    const result = await signIn(email.trim().toLowerCase(), password);

    if (result.error) {
      setError('Invalid credentials. Please check your email and password and try again.');
      setLoading(false);
    } else {
      onNavigate('admin-dashboard');
    }
  };

  const statusColor = {
    checking: 'bg-yellow-400',
    online:   'bg-green-400',
    offline:  'bg-red-400',
  }[serverStatus];

  const statusLabel = {
    checking: 'Connecting…',
    online:   'Backend online',
    offline:  'Backend unreachable',
  }[serverStatus];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A3D62] via-[#3C6382] to-[#82CCDD] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">

        {/* ── Logo / Brand ─────────��────────────────────────────── */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4 shadow-lg overflow-hidden">
            <img src={logoImg} alt="Veritas-Eagles Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1 tracking-wide">Admin Portal</h1>
          <p className="text-[#82CCDD] text-sm">Veritas-Eagles Communications and Services Ltd</p>
        </div>

        {/* ── Offline warning banner ────────────────────────────── */}
        {serverStatus === 'offline' && (
          <div className="mb-4 flex items-start gap-3 bg-yellow-900/80 border border-yellow-400/40 text-yellow-100 px-4 py-3 rounded-xl text-sm backdrop-blur-sm">
            <WifiOff className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-0.5">Server health check timed out</p>
              <p className="text-yellow-200 text-xs">
                The server may still be starting up. <strong>You can still try to log in</strong> — click Sign In below. If it fails, wait 30 seconds and try again.
              </p>
            </div>
          </div>
        )}

        {/* ── Card ──────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Card Header */}
          <div className="bg-[#0A3D62] px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#82CCDD]" />
              <span className="text-[#82CCDD] text-sm font-medium tracking-wider uppercase">Secure Login</span>
            </div>
            {/* Live server status */}
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${statusColor} ${serverStatus === 'checking' ? 'animate-pulse' : ''}`} />
              <span className="text-white/60 text-xs">{statusLabel}</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 py-8 space-y-5">

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                <Lock className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all text-sm"
                  placeholder="your@email.com"
                  required
                  disabled={loading}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-11 pr-12 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all text-sm"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  tabIndex={-1}
                  disabled={loading}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#0A3D62] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3C6382] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Signing In…</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </>
              )}
            </button>

            {/* Forgot password */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-xs text-gray-400 hover:text-[#3C6382] transition-colors"
              >
                Forgot your password?
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="border-t border-gray-100 px-8 py-4 text-center">
            <button
              onClick={() => onNavigate('home')}
              className="text-sm text-[#3C6382] hover:text-[#0A3D62] font-medium transition-colors"
            >
              ← Back to Website
            </button>
          </div>
        </div>

        {/* Security badge */}
        <div className="mt-5 text-center flex items-center justify-center gap-2 text-white/60 text-xs">
          <Lock className="w-3 h-3" />
          <span>256-bit encrypted · Authorised access only</span>
        </div>
      </div>
    </div>
  );
}