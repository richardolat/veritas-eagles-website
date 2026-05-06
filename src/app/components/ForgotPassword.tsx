import { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function ForgotPassword({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [resetToken, setResetToken] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      console.log('🔐 Sending password reset request for:', email);
      
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c/auth/forgot-password`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error('❌ Password reset error:', data.error);
        setError(data.error);
        setLoading(false);
        return;
      }

      console.log('✅ Password reset request successful');
      setSuccess(true);
      setResetToken(data.resetToken || '');
      setLoading(false);
    } catch (err) {
      console.error('💥 Unexpected error:', err);
      setError('An unexpected error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A3D62] via-[#3C6382] to-[#82CCDD] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
            <Mail className="w-8 h-8 text-[#0A3D62]" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Reset Password</h1>
          <p className="text-[#82CCDD]">Veritas-Eagles Communication</p>
        </div>

        {/* Reset Form */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Password Reset Initiated!</h3>
              <p className="text-gray-600 mb-6">
                Password reset token has been generated for <strong>{email}</strong>
              </p>
              {resetToken && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-700 mb-2 font-semibold">🔑 Your Reset Token:</p>
                  <p className="text-xs font-mono bg-white p-3 rounded border break-all">{resetToken}</p>
                  <p className="text-xs text-gray-600 mt-2">Copy this token to use on the reset password page</p>
                </div>
              )}
              <button
                onClick={() => onNavigate('reset-password')}
                className="w-full bg-[#0A3D62] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3C6382] transition-colors mb-3"
              >
                Go to Reset Password Page
              </button>
              <button
                onClick={() => onNavigate('admin-login')}
                className="text-[#0A3D62] hover:text-[#3C6382] font-semibold transition-colors text-sm"
              >
                ← Back to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center mb-6">
                <p className="text-gray-600">
                  Enter your email address and we'll send you instructions to reset your password.
                </p>
              </div>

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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-[#0A3D62] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3C6382] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5" />
                    <span>Send Reset Link</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Footer */}
          {!success && (
            <div className="mt-6 text-center space-y-3">
              <button
                onClick={() => onNavigate('admin-login')}
                className="text-sm text-[#0A3D62] hover:text-[#3C6382] font-medium transition-colors flex items-center justify-center gap-2 mx-auto"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Login
              </button>
            </div>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center text-white text-sm opacity-80">
          <p>💡 Remember your password? <button onClick={() => onNavigate('admin-login')} className="underline">Sign in</button></p>
        </div>
      </div>
    </div>
  );
}