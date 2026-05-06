import { useState, useEffect } from 'react';
import { LayoutDashboard, FileText, LogOut, User, Settings, Home } from 'lucide-react';
import { SimpleAdminAccess } from './SimpleAdminAccess';

export function AdminDashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [hasAccess, setHasAccess] = useState(false);
  const [adminName, setAdminName] = useState('');

  useEffect(() => {
    const access = localStorage.getItem('admin_access') === 'granted';
    const name = localStorage.getItem('admin_name') || 'Admin';
    setHasAccess(access);
    setAdminName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin_access');
    localStorage.removeItem('admin_name');
    localStorage.removeItem('admin_email');
    console.log('🚪 Logged out');
    onNavigate('home');
  };

  if (!hasAccess) {
    return <SimpleAdminAccess onAccessGranted={() => setHasAccess(true)} onNavigate={onNavigate} />;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Cache Refresh Banner */}
          <div className="bg-blue-50 border-l-4 border-blue-500 py-2 px-4 -mx-4 sm:-mx-6 lg:-mx-8">
            <p className="text-sm text-blue-800">
              <strong>💡 Important:</strong> If blog publishing doesn't work, press <kbd className="px-2 py-1 bg-blue-200 rounded text-xs font-mono">Ctrl+Shift+R</kbd> (Windows) or <kbd className="px-2 py-1 bg-blue-200 rounded text-xs font-mono">Cmd+Shift+R</kbd> (Mac) to hard refresh the page.
            </p>
          </div>
          
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#0A3D62] rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#0A3D62]">Admin Dashboard</h1>
                <p className="text-xs text-gray-500">Veritas-Eagles Communication</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-[#F5F7FA] rounded-lg">
                <User className="w-4 h-4 text-[#0A3D62]" />
                <span className="text-sm font-medium text-gray-700">
                  {adminName}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-[#0A3D62] to-[#3C6382] rounded-lg p-8 text-white mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back, {adminName}!</h2>
          <p className="text-[#82CCDD]">Manage your content and settings from your dashboard</p>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Blog Management */}
          <div 
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => onNavigate('blog-management')}
          >
            <div className="w-12 h-12 bg-[#0A3D62] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-[#0A3D62]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Blog Posts</h3>
            <p className="text-gray-600 text-sm mb-4">Create, edit, and manage blog posts</p>
            <button className="text-[#0A3D62] font-semibold hover:text-[#3C6382] transition-colors">
              Manage Posts →
            </button>
          </div>

          {/* View Website */}
          <div 
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="w-12 h-12 bg-[#3C6382] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <Home className="w-6 h-6 text-[#3C6382]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">View Website</h3>
            <p className="text-gray-600 text-sm mb-4">Go to the public website</p>
            <button className="text-[#3C6382] font-semibold hover:text-[#0A3D62] transition-colors">
              Visit Site →
            </button>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-[#82CCDD] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <Settings className="w-6 h-6 text-[#3C6382]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Settings</h3>
            <p className="text-gray-600 text-sm mb-4">Manage site settings and preferences</p>
            <button className="text-[#3C6382] font-semibold hover:text-[#0A3D62] transition-colors">
              Configure →
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Posts</p>
                <p className="text-3xl font-bold text-[#0A3D62]">12</p>
              </div>
              <FileText className="w-10 h-10 text-[#0A3D62] opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Published</p>
                <p className="text-3xl font-bold text-green-600">10</p>
              </div>
              <FileText className="w-10 h-10 text-green-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Drafts</p>
                <p className="text-3xl font-bold text-orange-600">2</p>
              </div>
              <FileText className="w-10 h-10 text-orange-600 opacity-20" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}