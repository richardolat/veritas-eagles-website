import { useState, useEffect } from 'react';
import { Key, CheckCircle } from 'lucide-react';

interface SimpleAdminAccessProps {
  onAccessGranted: () => void;
  onNavigate: (page: string) => void;
}

export function SimpleAdminAccess({ onAccessGranted, onNavigate }: SimpleAdminAccessProps) {
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Check if already has access
  useEffect(() => {
    const hasAccess = localStorage.getItem('admin_access') === 'granted';
    if (hasAccess) {
      onAccessGranted();
    }
  }, [onAccessGranted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // The admin access code (you can change this to anything you want)
    const ADMIN_CODE = 'VERITAS2025';

    if (accessCode.toUpperCase() === ADMIN_CODE) {
      // Grant access
      localStorage.setItem('admin_access', 'granted');
      localStorage.setItem('admin_name', 'Richard Olatunde');
      localStorage.setItem('admin_email', 'leadstrategist@veritaseagles.org');
      
      console.log('✅ Admin access granted!');
      onAccessGranted();
    } else {
      setError('Invalid access code. Please check your code and try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A3D62] via-[#3C6382] to-[#82CCDD] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
            <Key className="w-8 h-8 text-[#0A3D62]" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Access</h1>
          <p className="text-[#82CCDD]">Veritas-Eagles Communication</p>
        </div>

        {/* Access Form */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center mb-4">
              <p className="text-gray-600">Enter your admin access code to continue</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Access Code Field */}
            <div>
              <label htmlFor="accessCode" className="block text-sm font-semibold text-gray-700 mb-2">
                Access Code
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Key className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  id="accessCode"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-colors uppercase"
                  placeholder="Enter your code"
                  required
                  disabled={loading}
                  autoFocus
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Contact the administrator if you need an access code</p>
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
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <Key className="w-5 h-5" />
                  <span>Access Admin Panel</span>
                </>
              )}
            </button>
          </form>

          {/* Info Box */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-semibold mb-1">Your Access Code:</p>
                <p className="font-mono text-lg bg-white px-3 py-2 rounded border border-blue-300 inline-block">
                  VERITAS2025
                </p>
                <p className="text-xs mt-2 text-blue-600">👆 Copy this code and enter it above</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <button
              onClick={() => onNavigate('home')}
              className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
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
