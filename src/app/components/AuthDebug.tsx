import { useState } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function AuthDebug() {
  const [email, setEmail] = useState('tundeolabode20@gmail.com');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('Richard Olatunde');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const checkUser = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c/auth/debug/user/${encodeURIComponent(email)}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );
      const data = await response.json();
      setResult({ type: 'check', data });
    } catch (error) {
      setResult({ type: 'error', error: String(error) });
    }
    setLoading(false);
  };

  const signup = async () => {
    setLoading(true);
    try {
      console.log('📝 Attempting signup...');
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c/auth/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email, password, name }),
        }
      );
      const data = await response.json();
      console.log('📦 Signup response:', data);
      setResult({ type: 'signup', status: response.status, data });
    } catch (error) {
      console.error('💥 Signup error:', error);
      setResult({ type: 'error', error: String(error) });
    }
    setLoading(false);
  };

  const login = async () => {
    setLoading(true);
    try {
      console.log('🔐 Attempting login...');
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email, password }),
        }
      );
      const data = await response.json();
      console.log('📦 Login response:', data);
      setResult({ type: 'login', status: response.status, data });
    } catch (error) {
      console.error('💥 Login error:', error);
      setResult({ type: 'error', error: String(error) });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🔧 Auth Debug Tool</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">User Details</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="debug-email">Email</label>
              <input
                id="debug-email"
                name="debug-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="debug-password">Password</label>
              <input
                id="debug-password"
                name="debug-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded"
                placeholder="Enter password"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="debug-name">Name</label>
              <input
                id="debug-name"
                name="debug-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Actions</h2>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={checkUser}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              1️⃣ Check If User Exists
            </button>
            
            <button
              onClick={signup}
              disabled={loading || !password}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
              2️⃣ Sign Up
            </button>
            
            <button
              onClick={login}
              disabled={loading || !password}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
            >
              3️⃣ Login
            </button>
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            <p><strong>Step 1:</strong> Check if user exists</p>
            <p><strong>Step 2:</strong> If user doesn't exist, sign up</p>
            <p><strong>Step 3:</strong> Try to login</p>
          </div>
        </div>

        {result && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Result</h2>
            <div className="bg-gray-50 p-4 rounded border overflow-auto">
              <pre className="text-sm">{JSON.stringify(result, null, 2)}</pre>
            </div>
          </div>
        )}

        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h3 className="font-bold mb-2">📋 Instructions:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Enter your email and password above</li>
            <li>Click "Check If User Exists" to see if account is created</li>
            <li>If user doesn't exist, click "Sign Up" to create account</li>
            <li>After signup, click "Login" to test login</li>
            <li>Check browser console (F12) for detailed logs</li>
          </ol>
        </div>
      </div>
    </div>
  );
}