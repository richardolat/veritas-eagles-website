// Custom Authentication Module
// This provides secure authentication without relying on Supabase Auth

import * as kv from "./kv_store.tsx";

// Simple password hashing using Web Crypto API
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

// Generate secure session token
function generateSessionToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// Generate secure reset token
function generateResetToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
  role: string;
}

export interface Session {
  token: string;
  userId: string;
  email: string;
  name: string;
  createdAt: string;
  expiresAt: string;
}

export interface ResetToken {
  token: string;
  userId: string;
  email: string;
  createdAt: string;
  expiresAt: string;
}

// Create a new user
export async function createUser(email: string, password: string, name: string): Promise<{ success: boolean; error?: string; user?: User }> {
  try {
    console.log('🔐 Creating user:', email);
    
    // Check if user already exists
    const existingUser = await kv.get(`auth:user:${email}`);
    if (existingUser) {
      console.log('❌ User already exists:', email);
      return { success: false, error: 'This email is already registered. Please use the login page.' };
    }

    // Hash password
    const passwordHash = await hashPassword(password);
    
    // Create user object
    const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const user: User = {
      id: userId,
      email,
      name,
      passwordHash,
      createdAt: new Date().toISOString(),
      role: 'admin',
    };

    // Save user to KV store
    await kv.set(`auth:user:${email}`, user);
    await kv.set(`auth:userid:${userId}`, email); // For reverse lookup
    
    console.log('✅ User created successfully:', email);
    return { success: true, user };
  } catch (error) {
    console.error('💥 Error creating user:', error);
    return { success: false, error: 'Failed to create user' };
  }
}

// Authenticate user and create session
export async function authenticateUser(email: string, password: string): Promise<{ success: boolean; error?: string; session?: Session }> {
  try {
    console.log('🔐 Authenticating user:', email);
    
    // Get user from KV store
    const user = await kv.get(`auth:user:${email}`);
    if (!user) {
      console.log('❌ User not found:', email);
      return { success: false, error: 'Invalid email or password' };
    }

    // Verify password
    const passwordHash = await hashPassword(password);
    if (passwordHash !== user.passwordHash) {
      console.log('❌ Invalid password for user:', email);
      return { success: false, error: 'Invalid email or password' };
    }

    // Generate session token
    const sessionToken = generateSessionToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days
    
    const session: Session = {
      token: sessionToken,
      userId: user.id,
      email: user.email,
      name: user.name,
      createdAt: new Date().toISOString(),
      expiresAt,
    };

    // Save session
    await kv.set(`auth:session:${sessionToken}`, session);
    
    console.log('✅ User authenticated successfully:', email);
    return { success: true, session };
  } catch (error) {
    console.error('💥 Error authenticating user:', error);
    return { success: false, error: 'Authentication failed' };
  }
}

// Verify session token
export async function verifySession(token: string): Promise<{ success: boolean; error?: string; user?: { id: string; email: string; name: string; role: string } }> {
  try {
    if (!token) {
      return { success: false, error: 'No token provided' };
    }

    console.log('🔍 Verifying session token...');
    
    // Get session from KV store
    const session = await kv.get(`auth:session:${token}`);
    if (!session) {
      console.log('❌ Session not found');
      return { success: false, error: 'Invalid or expired session' };
    }

    // Check if session is expired
    const expiresAt = new Date(session.expiresAt);
    if (expiresAt < new Date()) {
      console.log('❌ Session expired');
      await kv.del(`auth:session:${token}`);
      return { success: false, error: 'Session expired. Please login again.' };
    }

    console.log('✅ Session verified for user:', session.email);
    return { 
      success: true, 
      user: { 
        id: session.userId, 
        email: session.email, 
        name: session.name,
        role: 'admin'
      } 
    };
  } catch (error) {
    console.error('💥 Error verifying session:', error);
    return { success: false, error: 'Session verification failed' };
  }
}

// Logout (delete session)
export async function logout(token: string): Promise<{ success: boolean }> {
  try {
    console.log('🚪 Logging out user...');
    await kv.del(`auth:session:${token}`);
    console.log('✅ User logged out successfully');
    return { success: true };
  } catch (error) {
    console.error('💥 Error logging out:', error);
    return { success: false };
  }
}

// Create password reset token
export async function createResetToken(email: string): Promise<{ success: boolean; error?: string; token?: string }> {
  try {
    console.log('🔐 Creating reset token for:', email);
    
    // Check if user exists
    const user = await kv.get(`auth:user:${email}`);
    if (!user) {
      console.log('❌ User not found:', email);
      // Return success even if user doesn't exist (security best practice)
      return { success: true };
    }

    // Generate reset token
    const resetToken = generateResetToken();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour
    
    const reset: ResetToken = {
      token: resetToken,
      userId: user.id,
      email: user.email,
      createdAt: new Date().toISOString(),
      expiresAt,
    };

    // Save reset token
    await kv.set(`auth:reset:${resetToken}`, reset);
    
    console.log('✅ Reset token created for:', email);
    return { success: true, token: resetToken };
  } catch (error) {
    console.error('💥 Error creating reset token:', error);
    return { success: false, error: 'Failed to create reset token' };
  }
}

// Reset password using token
export async function resetPassword(token: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('🔐 Resetting password with token...');
    
    // Get reset token from KV store
    const reset = await kv.get(`auth:reset:${token}`);
    if (!reset) {
      console.log('❌ Reset token not found');
      return { success: false, error: 'Invalid or expired reset token' };
    }

    // Check if token is expired
    const expiresAt = new Date(reset.expiresAt);
    if (expiresAt < new Date()) {
      console.log('❌ Reset token expired');
      await kv.del(`auth:reset:${token}`);
      return { success: false, error: 'Reset token has expired. Please request a new one.' };
    }

    // Get user
    const user = await kv.get(`auth:user:${reset.email}`);
    if (!user) {
      console.log('❌ User not found:', reset.email);
      return { success: false, error: 'User not found' };
    }

    // Update password
    const passwordHash = await hashPassword(newPassword);
    user.passwordHash = passwordHash;
    await kv.set(`auth:user:${reset.email}`, user);

    // Delete reset token (one-time use)
    await kv.del(`auth:reset:${token}`);
    
    console.log('✅ Password reset successfully for:', reset.email);
    return { success: true };
  } catch (error) {
    console.error('💥 Error resetting password:', error);
    return { success: false, error: 'Failed to reset password' };
  }
}

// Change password (authenticated user)
export async function changePassword(sessionToken: string, currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
  try {
    console.log('🔐 Changing password...');
    
    // Verify session
    const sessionResult = await verifySession(sessionToken);
    if (!sessionResult.success || !sessionResult.user) {
      return { success: false, error: 'Unauthorized' };
    }

    // Get user
    const user = await kv.get(`auth:user:${sessionResult.user.email}`);
    if (!user) {
      return { success: false, error: 'User not found' };
    }

    // Verify current password
    const currentPasswordHash = await hashPassword(currentPassword);
    if (currentPasswordHash !== user.passwordHash) {
      console.log('❌ Current password is incorrect');
      return { success: false, error: 'Current password is incorrect' };
    }

    // Update password
    const newPasswordHash = await hashPassword(newPassword);
    user.passwordHash = newPasswordHash;
    await kv.set(`auth:user:${user.email}`, user);
    
    console.log('✅ Password changed successfully for:', user.email);
    return { success: true };
  } catch (error) {
    console.error('💥 Error changing password:', error);
    return { success: false, error: 'Failed to change password' };
  }
}
