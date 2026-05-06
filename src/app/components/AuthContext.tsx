import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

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
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem('auth_token');
      
      if (token) {
        console.log('🔍 Found stored token, verifying...');
        
        try {
          const response = await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c/auth/verify`,
            {
              headers: {
                'Authorization': `Bearer ${token}`,
              },
            }
          );

          if (response.ok) {
            const data = await response.json();
            console.log('✅ Session restored:', data.user?.email);
            setAccessToken(token);
            setUser(data.user);
          } else {
            console.log('❌ Token invalid, clearing...');
            localStorage.removeItem('auth_token');
          }
        } catch (error) {
          console.error('💥 Error checking session:', error);
          localStorage.removeItem('auth_token');
        }
      }
      
      setLoading(false);
    };

    checkSession();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      console.log('🔐 Starting sign in process...');
      console.log('📧 Email:', email);
      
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

      console.log('📡 Response status:', response.status);
      const data = await response.json();

      if (!response.ok) {
        console.error('❌ Sign in failed:', data.error);
        return { error: data.error || 'Login failed' };
      }

      console.log('✅ Sign in successful!');
      console.log('🎫 Token received:', data.session?.token ? 'Yes' : 'No');
      console.log('👤 User:', data.session?.user?.email);

      if (data.session?.token) {
        // Store token in localStorage
        localStorage.setItem('auth_token', data.session.token);
        setAccessToken(data.session.token);
        setUser(data.session.user);
        return {};
      }

      console.error('❌ No session token in response');
      return { error: 'No session created' };
    } catch (error) {
      console.error('💥 Sign in error:', error);
      return { error: 'An unexpected error occurred. Please try again.' };
    }
  };

  const signOut = async () => {
    try {
      console.log('🚪 Signing out...');
      
      if (accessToken) {
        await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c/auth/logout`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
            },
          }
        );
      }

      localStorage.removeItem('auth_token');
      setAccessToken(null);
      setUser(null);
      console.log('✅ Signed out successfully');
    } catch (error) {
      console.error('💥 Sign out error:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, accessToken, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}