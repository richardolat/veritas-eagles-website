import { useState } from 'react';
import { useAuth } from './AuthContext';
import { Lock, Mail, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function AdminLoginPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { signIn, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [debugInfo, setDebugInfo] = useState<any>(null);

  const checkUserExists = async () => {
    try {
      console.log('🔍 Checking if user exists:', email);
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c/auth/debug/user/${encodeURIComponent(email)}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );
      const data = await response.json();
      console.log('📦 User check result:', data);
      setDebugInfo(data);
    } catch (err) {
      console.error('💥 Error checking user:', err);
      setDebugInfo({ error: String(err) });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setDebugInfo(null);
    setLoading(true);

    console.log('🔐 LOGIN ATTEMPT');
    console.log('📧 Email:', email);
    console.log('🔑 Password length:', password.length);

    const result = await signIn(email, password);
    
    if (result.error) {
      console.error('❌ LOGIN FAILED:', result.error);
      setError(result.error);
      setLoading(false);
      
      // Auto-check if user exists when login fails
      await checkUserExists();
    } else {
      console.log('✅ LOGIN SUCCESS');
      // Redirect to admin dashboard
      onNavigate('admin-dashboard');
    }
  };

  // If already logged in, redirect to dashboard
  if (user) {
    onNavigate('admin-dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A3D62] via-[#3C6382] to-[#82CCDD] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
            <Lock className="w-8 h-8 text-[#0A3D62]" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
          <p className="text-[#82CCDD]">Veritas-Eagles Communication</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-colors"
                  placeholder="admin@veritaseagles.org"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-colors"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  disabled={loading}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#0A3D62] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3C6382] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>

            {/* Forgot Password Link */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-sm text-[#3C6382] hover:text-[#0A3D62] font-medium transition-colors"
              >
                Forgot your password?
              </button>
            </div>
          </form>

          {/* Debug Info */}
          {debugInfo && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-semibold text-blue-900 mb-2">Debug Information:</h4>
                  {debugInfo.exists ? (
                    <div className="text-sm text-blue-800 space-y-1">
                      <p>✅ User account exists</p>
                      <p>📧 Email: {debugInfo.user?.email}</p>
                      <p>👤 Name: {debugInfo.user?.name}</p>
                      <p>🔑 Has password: {debugInfo.user?.hasPassword ? 'Yes' : 'No'}</p>
                      <p className="text-red-600 font-semibold mt-2">⚠️ Password you entered doesn't match. Try again or reset your password.</p>
                    </div>
                  ) : (
                    <div className="text-sm text-blue-800 space-y-1">
                      <p>❌ No account found for this email</p>
                      <p className="mt-2">➡️ Please <button onClick={() => onNavigate('admin-signup')} className="font-semibold underline">create an account first</button></p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 text-center space-y-3">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => onNavigate('admin-signup')}
                className="text-[#0A3D62] hover:text-[#3C6382] font-semibold transition-colors"
              >
                Sign up here
              </button>
            </p>
            <button
              onClick={() => onNavigate('home')}
              className="text-sm text-[#0A3D62] hover:text-[#3C6382] font-medium transition-colors"
            >
              ← Back to Website
            </button>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 text-center text-white text-sm opacity-80">
          <p>🔒 Secure admin access only</p>
        </div>
      </div>
    </div>
  );
}