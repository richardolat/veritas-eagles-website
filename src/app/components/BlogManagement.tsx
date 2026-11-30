import { useState, useEffect } from 'react';
import { FileText, Plus, ArrowLeft, Edit, Trash2, Eye, RefreshCw, AlertCircle, UploadCloud } from 'lucide-react';
import { BlogPostEditor } from './BlogPostEditor';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useAuth } from './AuthContext';

const API = `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c`;

interface BlogPost {
  id: string;
  title: string;
  content: string;
  category: string;
  excerpt: string;
  imageUrl?: string;
  images?: string[];
  author: string;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

export function BlogManagement({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { user, accessToken } = useAuth();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [migratingId, setMigratingId] = useState<string | null>(null);
  const [localOnlyIds, setLocalOnlyIds] = useState<Set<string>>(new Set());

  // Guard — must be authenticated
  useEffect(() => {
    if (!user || !accessToken) {
      onNavigate('admin-login');
    }
  }, [user, accessToken]);

  useEffect(() => {
    if (user) fetchPosts();
  }, [user]);

  const fetchPosts = async () => {
    setLoading(true);
    setError('');
    try {
      // 1. Gather localStorage posts (both key variants)
      const lsA: BlogPost[] = JSON.parse(localStorage.getItem('blogPosts') || '[]');
      const lsB: BlogPost[] = JSON.parse(localStorage.getItem('blog_posts') || '[]');
      const lsById: Record<string, BlogPost> = {};
      [...lsA, ...lsB].forEach(p => { if (p?.id) lsById[p.id] = p; });
      const localIds = new Set(Object.keys(lsById));

      // 2. Fetch server posts
      let serverPosts: BlogPost[] = [];
      try {
        const res = await fetch(`${API}/blog/posts`, {
          headers: { Authorization: `Bearer ${publicAnonKey}` },
          signal: AbortSignal.timeout(8000),
        });
        const data = await res.json();
        if (data.success) serverPosts = data.posts || [];
      } catch (err) {
        console.warn('Server unreachable, showing localStorage only:', err);
      }

      // 3. Server posts override localStorage posts with same ID
      const serverIds = new Set(serverPosts.map(p => p.id));
      serverPosts.forEach(p => { if (p?.id) lsById[p.id] = p; });

      // 4. Track which posts exist ONLY in localStorage (not yet on server)
      const onlyLocal = new Set([...localIds].filter(id => !serverIds.has(id)));
      setLocalOnlyIds(onlyLocal);

      const merged = Object.values(lsById).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setPosts(merged);
    } catch (err) {
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeleteLoading(true);
    try {
      const res = await fetch(`${API}/blog/posts/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${publicAnonKey}` },
      });
      const data = await res.json();
      if (data.success) {
        setDeleteId(null);
        fetchPosts();
      } else {
        setError(data.error || 'Failed to delete post');
        setDeleteId(null);
      }
    } catch {
      setError('Network error while deleting post');
      setDeleteId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  const migrateToServer = async (post: BlogPost) => {
    setMigratingId(post.id);
    try {
      const res = await fetch(`${API}/blog/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          ...post,
          images: post.images || (post.imageUrl ? [post.imageUrl] : []),
        }),
      });
      const data = await res.json();
      if (data.success) {
        // Remove from localOnly tracking
        const updated = new Set(localOnlyIds);
        updated.delete(post.id);
        setLocalOnlyIds(updated);
      } else {
        setError(`Migration failed: ${data.error}`);
      }
    } catch {
      setError('Network error during migration');
    } finally {
      setMigratingId(null);
    }
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  if (!user) return null;

  if (showEditor || editingPost) {
    return (
      <BlogPostEditor
        post={editingPost || undefined}
        onSave={() => {
          setShowEditor(false);
          setEditingPost(null);
          fetchPosts();
        }}
        onCancel={() => {
          setShowEditor(false);
          setEditingPost(null);
        }}
      />
    );
  }

  const published = posts.filter(p => p.status === 'published').length;
  const drafts = posts.filter(p => p.status === 'draft').length;

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('admin-dashboard')}
                className="flex items-center gap-1.5 text-gray-500 hover:text-[#0A3D62] transition-colors text-sm font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                Dashboard
              </button>
              <div className="w-px h-5 bg-gray-200" />
              <div>
                <h1 className="text-xl font-bold text-[#0A3D62]">Blog Posts</h1>
                <p className="text-xs text-gray-400 mt-0.5">
                  {posts.length} total · {published} published · {drafts} draft{drafts !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchPosts}
                className="flex items-center gap-1.5 px-3 py-2 text-gray-500 hover:text-[#0A3D62] border border-gray-200 rounded-lg hover:border-[#0A3D62]/30 transition-all text-sm"
                title="Refresh"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <button
                onClick={() => setShowEditor(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#0A3D62] text-white rounded-lg hover:bg-[#3C6382] transition-colors text-sm font-semibold shadow-sm"
              >
                <Plus className="w-4 h-4" />
                New Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error */}
        {error && (
          <div className="mb-6 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#0A3D62] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No posts yet</h3>
            <p className="text-gray-400 text-sm mb-6">Create your first Insight Hub article to get started</p>
            <button
              onClick={() => setShowEditor(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A3D62] text-white rounded-lg hover:bg-[#3C6382] transition-colors font-semibold shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Create First Post
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Date</th>
                  <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {/* Thumbnail */}
                        <div className="w-10 h-10 rounded-lg bg-[#0A3D62]/10 flex-shrink-0 overflow-hidden">
                          {post.imageUrl || (post.images && post.images[0]) ? (
                            <img
                              src={post.imageUrl || post.images![0]}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <FileText className="w-4 h-4 text-[#0A3D62]" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 text-sm truncate max-w-xs">{post.title}</p>
                          <p className="text-xs text-gray-400 truncate max-w-xs">{post.excerpt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 hidden md:table-cell">
                      <span className="px-2.5 py-1 bg-[#82CCDD]/20 text-[#3C6382] rounded-full text-xs font-medium">
                        {post.category || '—'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 hidden sm:table-cell">{formatDate(post.createdAt)}</td>
                    <td className="px-6 py-4">
                      {post.status === 'published' ? (
                        <span className="px-2.5 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Published</span>
                      ) : (
                        <span className="px-2.5 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full">Draft</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setEditingPost(post)}
                          className="p-2 text-gray-400 hover:text-[#0A3D62] hover:bg-[#0A3D62]/10 rounded-lg transition-colors"
                          title="Edit post"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteId(post.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        {localOnlyIds.has(post.id) && (
                          <button
                            onClick={() => migrateToServer(post)}
                            className="p-2 text-gray-400 hover:text-[#0A3D62] hover:bg-[#0A3D62]/10 rounded-lg transition-colors"
                            title="Migrate to server"
                          >
                            {migratingId === post.id ? (
                              <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <UploadCloud className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Post?</h3>
            <p className="text-sm text-gray-500 mb-6">This action cannot be undone. The post and all its media will be permanently deleted.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleteLoading}
                className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                disabled={deleteLoading}
                className="flex-1 py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {deleteLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <><Trash2 className="w-4 h-4" /> Delete</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}