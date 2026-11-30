import { useState, useEffect } from 'react';
import {
  LayoutDashboard, FileText, LogOut, User, Settings, Home,
  Users, Plus, Trash2, Eye, EyeOff, X, CheckCircle, AlertCircle,
  Shield, RefreshCw, Mail, Lock, ChevronRight,
} from 'lucide-react';
import { useAuth } from './AuthContext';
import { projectId, publicAnonKey } from '../utils/supabase/info';

const API = `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c`;

// ─── Types ──────────────────────────────────────────────────────────────────
interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

interface BlogStats {
  total: number;
  published: number;
  drafts: number;
}

// ─── Add Admin Modal ─────────────────────────────────────────────────────────
function AddAdminModal({
  onClose,
  onSuccess,
  accessToken,
}: {
  onClose: () => void;
  onSuccess: () => void;
  accessToken: string;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Generate a strong random password
  const generatePassword = () => {
    const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%';
    let p = '';
    for (let i = 0; i < 16; i++) p += chars[Math.floor(Math.random() * chars.length)];
    setPassword(p);
    setShowPassword(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API}/admin/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password, name: name.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to create admin user');
        setLoading(false);
        return;
      }

      onSuccess();
    } catch (err) {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Modal Header */}
        <div className="bg-[#0A3D62] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#82CCDD]" />
            <h3 className="text-white font-semibold">Add New Admin</h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="admin-name">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="admin-name"
                name="admin-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all text-sm"
                placeholder="e.g. Jane Smith"
                required
                disabled={loading}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="admin-email">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="admin-email"
                name="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all text-sm"
                placeholder="admin@veritaseagles.org"
                required
                disabled={loading}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider" htmlFor="admin-password">
                Password
              </label>
              <button
                type="button"
                onClick={generatePassword}
                className="text-xs text-[#3C6382] hover:text-[#0A3D62] font-medium flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Generate strong password
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="admin-password"
                name="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all text-sm font-mono"
                placeholder="Min. 8 characters"
                required
                minLength={8}
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1">Share the password securely with the new admin.</p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 border border-gray-200 text-gray-600 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 px-4 bg-[#0A3D62] text-white rounded-lg font-semibold hover:bg-[#3C6382] transition-colors text-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Creating...</>
              ) : (
                <><Plus className="w-4 h-4" /> Create Admin</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Main Dashboard ──────────────────────────────────────────────────────────
export function AdminDashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { user, accessToken, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'admins'>('overview');
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [blogStats, setBlogStats] = useState<BlogStats>({ total: 0, published: 0, drafts: 0 });

  // If not authenticated → redirect to login
  if (!user || !accessToken) {
    onNavigate('admin-login');
    return null;
  }

  // Load blog stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${API}/blog/posts`, {
          headers: { Authorization: `Bearer ${publicAnonKey}` },
        });
        const data = await res.json();
        if (data.success) {
          const posts = data.posts || [];
          setBlogStats({
            total: posts.length,
            published: posts.filter((p: any) => p.status === 'published').length,
            drafts: posts.filter((p: any) => p.status === 'draft').length,
          });
        }
      } catch { /* silent */ }
    };
    fetchStats();
  }, []);

  // Load admin users when tab is active
  useEffect(() => {
    if (activeTab === 'admins') fetchAdminUsers();
  }, [activeTab]);

  const fetchAdminUsers = async () => {
    setLoadingUsers(true);
    setUsersError('');
    try {
      const res = await fetch(`${API}/admin/users`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      if (data.success) {
        setAdminUsers(data.users || []);
      } else {
        setUsersError(data.error || 'Failed to load admin users');
      }
    } catch {
      setUsersError('Network error while loading admin users');
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleDeleteUser = async (targetUser: AdminUser) => {
    setDeleteLoading(true);
    try {
      const res = await fetch(`${API}/admin/users/${encodeURIComponent(targetUser.email)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg(`Admin account for ${targetUser.email} has been removed.`);
        setDeleteTarget(null);
        fetchAdminUsers();
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        setUsersError(data.error || 'Failed to delete user');
      }
    } catch {
      setUsersError('Network error while deleting user');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    onNavigate('home');
  };

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch { return '—'; }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">

      {/* ── Top Navigation Bar ─────────────────────────────────────── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#0A3D62] rounded-lg flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-bold text-[#0A3D62] leading-tight">Admin Dashboard</h1>
                <p className="text-xs text-gray-400">Veritas-Eagles Communication</p>
              </div>
            </div>

            {/* Right: user + sign out */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#F5F7FA] rounded-lg border border-gray-100">
                <div className="w-6 h-6 rounded-full bg-[#0A3D62] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-gray-800 leading-tight">{user.name}</p>
                  <p className="text-xs text-gray-400">{user.email}</p>
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-1 -mb-px">
            {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'admins', label: 'Admin Users', icon: Users },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === id
                    ? 'border-[#0A3D62] text-[#0A3D62]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ── Content ──────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Success toast */}
        {successMsg && (
          <div className="mb-6 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            {successMsg}
          </div>
        )}

        {/* ── OVERVIEW TAB ──────────────────────────────────────────── */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-[#0A3D62] to-[#3C6382] rounded-xl p-8 text-white shadow-lg">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Welcome back, {user.name?.split(' ')[0]}!</h2>
                  <p className="text-[#82CCDD] text-sm">Manage your content and site settings from here.</p>
                </div>
                <Shield className="w-12 h-12 text-white/20" />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Total Posts', value: blogStats.total, color: 'text-[#0A3D62]', bg: 'bg-blue-50' },
                { label: 'Published', value: blogStats.published, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Drafts', value: blogStats.drafts, color: 'text-orange-500', bg: 'bg-orange-50' },
              ].map(({ label, value, color, bg }) => (
                <div key={label} className={`${bg} rounded-xl p-5 flex items-center justify-between`}>
                  <div>
                    <p className="text-gray-500 text-sm mb-1">{label}</p>
                    <p className={`text-3xl font-bold ${color}`}>{value}</p>
                  </div>
                  <FileText className={`w-10 h-10 ${color} opacity-20`} />
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Blog Management */}
              <button
                onClick={() => onNavigate('blog-management')}
                className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left group border border-gray-100 hover:border-[#0A3D62]/20"
              >
                <div className="w-11 h-11 bg-[#0A3D62]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#0A3D62]/20 transition-colors">
                  <FileText className="w-6 h-6 text-[#0A3D62]" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Blog Posts</h3>
                <p className="text-sm text-gray-500 mb-3">Create, edit, and manage Insight Hub articles</p>
                <span className="flex items-center gap-1 text-[#0A3D62] text-sm font-semibold">
                  Manage Posts <ChevronRight className="w-4 h-4" />
                </span>
              </button>

              {/* View Website */}
              <button
                onClick={() => onNavigate('home')}
                className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left group border border-gray-100 hover:border-[#3C6382]/20"
              >
                <div className="w-11 h-11 bg-[#3C6382]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#3C6382]/20 transition-colors">
                  <Home className="w-6 h-6 text-[#3C6382]" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">View Website</h3>
                <p className="text-sm text-gray-500 mb-3">Browse the public-facing site</p>
                <span className="flex items-center gap-1 text-[#3C6382] text-sm font-semibold">
                  Visit Site <ChevronRight className="w-4 h-4" />
                </span>
              </button>

              {/* Admin Users */}
              <button
                onClick={() => setActiveTab('admins')}
                className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all text-left group border border-gray-100 hover:border-[#82CCDD]/40"
              >
                <div className="w-11 h-11 bg-[#82CCDD]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#82CCDD]/30 transition-colors">
                  <Users className="w-6 h-6 text-[#3C6382]" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Admin Users</h3>
                <p className="text-sm text-gray-500 mb-3">Manage who has access to this portal</p>
                <span className="flex items-center gap-1 text-[#3C6382] text-sm font-semibold">
                  Manage Access <ChevronRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        )}

        {/* ── ADMIN USERS TAB ───────────────────────────────────────── */}
        {activeTab === 'admins' && (
          <div className="space-y-6">
            {/* Section Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Admin Users</h2>
                <p className="text-sm text-gray-500 mt-0.5">People with access to this dashboard</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 bg-[#0A3D62] text-white px-4 py-2.5 rounded-lg hover:bg-[#3C6382] transition-colors text-sm font-semibold shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Add Admin
              </button>
            </div>

            {/* Error */}
            {usersError && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{usersError}</span>
              </div>
            )}

            {/* Users Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {loadingUsers ? (
                <div className="flex items-center justify-center py-16">
                  <div className="w-8 h-8 border-3 border-[#0A3D62] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : adminUsers.length === 0 ? (
                <div className="py-16 text-center text-gray-400">
                  <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No admin users found</p>
                </div>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Email</th>
                      <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Added</th>
                      <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                      <th className="text-right px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {adminUsers.map((adminUser) => {
                      const isSelf = adminUser.email === user.email;
                      return (
                        <tr key={adminUser.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#0A3D62] flex items-center justify-center flex-shrink-0">
                                <span className="text-white text-xs font-bold">
                                  {adminUser.name?.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800 text-sm">{adminUser.name}</p>
                                <p className="text-xs text-gray-400 sm:hidden">{adminUser.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600 hidden sm:table-cell">{adminUser.email}</td>
                          <td className="px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{formatDate(adminUser.createdAt)}</td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#0A3D62]/10 text-[#0A3D62] text-xs font-semibold rounded-full">
                              <Shield className="w-3 h-3" />
                              {isSelf ? 'You (Admin)' : 'Admin'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            {!isSelf ? (
                              <button
                                onClick={() => setDeleteTarget(adminUser)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-xs font-medium"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            ) : (
                              <span className="text-xs text-gray-300 pr-2">—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>

            {/* Security notice */}
            <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
              <Shield className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">
                <strong>Security note:</strong> Only grant admin access to trusted individuals. Each admin has full access to create and manage blog content. You cannot remove your own account.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* ── Add Admin Modal ───────────────────────────────────────── */}
      {showAddModal && (
        <AddAdminModal
          accessToken={accessToken}
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            setSuccessMsg('New admin account created successfully.');
            fetchAdminUsers();
            setTimeout(() => setSuccessMsg(''), 4000);
          }}
        />
      )}

      {/* ── Delete Confirmation Modal ─────────────────────────────── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Remove Admin</h3>
            <p className="text-sm text-gray-500 mb-1">
              Are you sure you want to remove <strong>{deleteTarget.name}</strong>?
            </p>
            <p className="text-xs text-gray-400 mb-6">
              {deleteTarget.email} will lose all admin access immediately.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-2.5 px-4 border border-gray-200 text-gray-600 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
                disabled={deleteLoading}
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteUser(deleteTarget)}
                disabled={deleteLoading}
                className="flex-1 py-2.5 px-4 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {deleteLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <><Trash2 className="w-4 h-4" /> Remove</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}