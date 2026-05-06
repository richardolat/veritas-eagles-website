import { useState, useEffect } from 'react';
import { FileText, Plus, ArrowLeft, Edit, Trash2, Eye } from 'lucide-react';
import { BlogPostEditor } from './BlogPostEditor';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { SimpleAdminAccess } from './SimpleAdminAccess';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  category: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

export function BlogManagement({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [hasAccess, setHasAccess] = useState(false);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    console.log('📋 BlogManagement component mounted');
    console.log('🔑 Checking localStorage admin_access:', localStorage.getItem('admin_access'));
    
    const access = localStorage.getItem('admin_access') === 'granted';
    console.log('✅ Has access?', access);
    
    setHasAccess(access);
    if (access) {
      console.log('📥 Fetching posts...');
      fetchPosts();
    } else {
      console.log('❌ No access - showing access code screen');
    }
  }, []);

  const getAccessToken = () => {
    // For simple access code system, we use a dummy token
    return localStorage.getItem('admin_access') === 'granted' ? 'admin-access-granted' : null;
  };

  // Fetch posts from localStorage
  const fetchPosts = () => {
    console.log('📚 Fetching posts from localStorage...');
    try {
      const postsJson = localStorage.getItem('blog_posts');
      const allPosts = postsJson ? JSON.parse(postsJson) : [];
      console.log('📊 Total posts found:', allPosts.length);
      
      // Sort by date (newest first)
      const sortedPosts = allPosts.sort((a: any, b: any) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      
      setPosts(sortedPosts);
      setLoading(false);
    } catch (error) {
      console.error('❌ Error fetching posts:', error);
      setError('Failed to load posts');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) {
      return;
    }

    console.log('🗑️ Deleting post:', id);
    
    try {
      const postsJson = localStorage.getItem('blog_posts');
      const allPosts = postsJson ? JSON.parse(postsJson) : [];
      
      const filteredPosts = allPosts.filter((p: any) => p.id !== id);
      
      localStorage.setItem('blog_posts', JSON.stringify(filteredPosts));
      console.log('✅ Post deleted successfully');
      
      fetchPosts();
    } catch (error) {
      console.error('❌ Error deleting post:', error);
      alert('Failed to delete post');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (!hasAccess) {
    return <SimpleAdminAccess onAccessGranted={() => setHasAccess(true)} onNavigate={onNavigate} />;
  }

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

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#0A3D62]">Blog Posts</h1>
              <p className="text-gray-600 mt-1">Manage your blog content</p>
            </div>
            <button
              onClick={() => setShowEditor(true)}
              className="flex items-center gap-2 px-6 py-3 bg-[#0A3D62] text-white rounded-lg hover:bg-[#3C6382] transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>New Post</span>
            </button>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-[#0A3D62] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts yet</h3>
            <p className="text-gray-600 mb-6">
              Create your first blog post to get started
            </p>
            <button
              onClick={() => setShowEditor(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A3D62] text-white rounded-lg hover:bg-[#3C6382] transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Create First Post</span>
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-6 p-6">
                  {/* Image */}
                  {post.imageUrl ? (
                    <div className="flex-shrink-0 w-48 h-32 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex-shrink-0 w-48 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-12 h-12 text-gray-300" />
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-grow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-xl font-bold text-gray-900">{post.title}</h3>
                          {post.status === 'draft' ? (
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded">
                              Draft
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                              Published
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500">
                          {post.category} • By {post.author} • {formatDate(post.createdAt)}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setEditingPost(post)}
                        className="flex items-center gap-2 px-4 py-2 bg-[#F5F7FA] text-[#0A3D62] rounded-lg hover:bg-[#82CCDD]/20 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}