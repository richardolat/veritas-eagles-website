import { useState } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import {
  Save, Upload, Image as ImageIcon, Eye, ArrowLeft,
  CheckCircle, AlertCircle, X, Loader2,
} from 'lucide-react';

const API = `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c`;

interface BlogPost {
  id?: string;
  title: string;
  content: string;
  category: string;
  excerpt: string;
  imageUrl?: string;
  images?: string[];
  author?: string;
  status: 'draft' | 'published';
  createdAt?: string;
}

interface BlogPostEditorProps {
  post?: BlogPost;
  onSave: () => void;
  onCancel: () => void;
}

const CATEGORIES = [
  'Media Relations',
  'Digital & Social Media',
  'Political Communications',
  'Crisis Management',
  'Startup Advisory',
  'PR Insights',
  'Industry News',
  'Updates',
];

export function BlogPostEditor({ post, onSave, onCancel }: BlogPostEditorProps) {
  const [formData, setFormData] = useState<BlogPost>(
    post || {
      title: '',
      content: '',
      category: 'PR Insights',
      excerpt: '',
      imageUrl: '',
      images: [],
      status: 'draft',
    }
  );
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>(
    post?.images || (post?.imageUrl ? [post.imageUrl] : [])
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // ── Image Upload (real server upload) ──────────────────────────────────
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setErrorMessage('');
    setSuccessMessage('');

    const newUrls: string[] = [];

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setErrorMessage(`${file.name} is not an image. Skipped.`);
        continue;
      }

      try {
        const fd = new FormData();
        fd.append('file', file);

        const res = await fetch(`${API}/blog/upload/image`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${publicAnonKey}` },
          body: fd,
        });

        const data = await res.json();

        if (data.success && data.url) {
          newUrls.push(data.url);
          console.log('✅ Uploaded:', file.name, '→', data.url);
        } else {
          console.error('❌ Upload failed:', data.error);
          setErrorMessage(`Failed to upload ${file.name}: ${data.error || 'unknown error'}`);
        }
      } catch (err) {
        console.error('💥 Upload error:', err);
        setErrorMessage(`Network error uploading ${file.name}`);
      }
    }

    if (newUrls.length > 0) {
      const allUrls = [...uploadedImageUrls, ...newUrls];
      setUploadedImageUrls(allUrls);
      setFormData((prev) => ({
        ...prev,
        imageUrl: allUrls[0],
        images: allUrls,
      }));
      setSuccessMessage(`${newUrls.length} image(s) uploaded successfully!`);
    }

    setUploading(false);
    // Reset file input
    e.target.value = '';
  };

  const removeImage = (idx: number) => {
    const updated = uploadedImageUrls.filter((_, i) => i !== idx);
    setUploadedImageUrls(updated);
    setFormData((prev) => ({
      ...prev,
      imageUrl: updated[0] || '',
      images: updated,
    }));
  };

  // ── Save Post ───────────────────────────────────────────────────────────
  const handleSave = async (status: 'draft' | 'published') => {
    setErrorMessage('');
    setSuccessMessage('');

    if (!formData.title.trim()) { setErrorMessage('Please enter a post title.'); return; }
    if (!formData.content.trim()) { setErrorMessage('Please enter some content.'); return; }

    setSaving(true);

    const payload = {
      ...formData,
      status,
      images: uploadedImageUrls,
      imageUrl: uploadedImageUrls[0] || '',
      author: formData.author || 'Richard Olatunde',
      excerpt: formData.excerpt.trim() || formData.content.slice(0, 160) + '…',
    };

    try {
      let res: Response;

      if (post?.id) {
        // Update existing
        res = await fetch(`${API}/blog/posts/${post.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(payload),
        });
      } else {
        // Create new
        res = await fetch(`${API}/blog/posts`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();

      if (data.success) {
        setSuccessMessage(
          status === 'published' ? '🎉 Post published successfully!' : '💾 Draft saved!'
        );
        setTimeout(() => onSave(), 1200);
      } else {
        setErrorMessage(data.error || 'Failed to save post');
        setSaving(false);
      }
    } catch (err) {
      console.error('💥 Save error:', err);
      setErrorMessage('Network error — could not reach the server. Please try again.');
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onCancel}
              className="flex items-center gap-1.5 text-gray-500 hover:text-[#0A3D62] transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <div className="w-px h-5 bg-gray-200 hidden sm:block" />
            <h1 className="text-lg font-bold text-[#0A3D62] hidden sm:block">
              {post ? 'Edit Post' : 'New Post'}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleSave('draft')}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>Save Draft</span>
            </button>
            <button
              onClick={() => handleSave('published')}
              disabled={saving}
              className="flex items-center gap-2 px-5 py-2 bg-[#0A3D62] text-white rounded-lg hover:bg-[#3C6382] transition-colors text-sm font-semibold disabled:opacity-50 shadow-sm"
            >
              {saving ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</>
              ) : (
                <><Eye className="w-4 h-4" /> Publish</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Form Body */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">

          {/* Messages */}
          {successMessage && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
              <CheckCircle className="w-4 h-4 flex-shrink-0" />
              {successMessage}
            </div>
          )}
          {errorMessage && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {errorMessage}
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2" htmlFor="post-title">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              id="post-title"
              name="post-title"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all text-lg font-semibold"
              placeholder="Enter a compelling headline…"
            />
          </div>

          {/* Category + Author */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2" htmlFor="post-category">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                id="post-category"
                name="post-category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2" htmlFor="post-author">
                Author
              </label>
              <input
                id="post-author"
                name="post-author"
                type="text"
                value={formData.author || 'Richard Olatunde'}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all"
                placeholder="Richard Olatunde"
              />
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2" htmlFor="post-excerpt">
              Excerpt <span className="text-gray-400 font-normal">(auto-generated if blank)</span>
            </label>
            <textarea
              id="post-excerpt"
              name="post-excerpt"
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all resize-none"
              rows={3}
              placeholder="A short summary shown in the blog listing…"
            />
          </div>

          {/* Images */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Featured Images
            </label>

            {/* Uploaded image thumbnails */}
            {uploadedImageUrls.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
                {uploadedImageUrls.map((url, idx) => (
                  <div key={idx} className="relative rounded-lg overflow-hidden aspect-video bg-gray-100 group">
                    <img src={url} alt={`Image ${idx + 1}`} className="w-full h-full object-cover" />
                    {idx === 0 && (
                      <span className="absolute bottom-1.5 left-1.5 bg-[#0A3D62] text-white text-xs px-2 py-0.5 rounded">
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1.5 right-1.5 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F5F7FA] border border-gray-200 text-[#0A3D62] rounded-lg hover:bg-[#82CCDD]/20 hover:border-[#82CCDD] transition-colors cursor-pointer text-sm font-medium">
              <input
                id="post-images"
                name="post-images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploading}
              />
              {uploading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Uploading to server…</>
              ) : (
                <><Upload className="w-4 h-4" /> Upload Images</>
              )}
            </label>
            <p className="text-xs text-gray-400 mt-2">Images are stored securely in Supabase Storage.</p>
          </div>

          {/* Content */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2" htmlFor="post-content">
              Content <span className="text-red-500">*</span>
            </label>
            <textarea
              id="post-content"
              name="post-content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none transition-all resize-none font-mono text-sm leading-relaxed"
              rows={20}
              placeholder="Write your article here…

Use double line breaks for paragraphs.
HTML tags like <strong>, <em>, <a href='...'>, <h2>, <h3>, <ul>, <li> are supported."
            />
            <p className="text-xs text-gray-400 mt-1">
              Supports basic HTML tags for rich formatting.
            </p>
          </div>

          {/* Bottom action bar */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onCancel}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Cancel
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleSave('draft')}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium disabled:opacity-50"
              >
                <Save className="w-4 h-4" /> Save Draft
              </button>
              <button
                onClick={() => handleSave('published')}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#0A3D62] text-white rounded-lg hover:bg-[#3C6382] transition-colors text-sm font-semibold disabled:opacity-50 shadow-sm"
              >
                {saving ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</>
                ) : (
                  <><Eye className="w-4 h-4" /> Publish</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}