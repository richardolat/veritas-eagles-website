import { useState } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { Save, Upload, Image as ImageIcon, Eye, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

interface BlogPost {
  id?: string;
  title: string;
  content: string;
  category: string;
  excerpt: string;
  imageUrl: string;
  images?: string[]; // Multiple images
  status: 'draft' | 'published';
}

interface BlogPostEditorProps {
  post?: BlogPost;
  onSave: () => void;
  onCancel: () => void;
}

export function BlogPostEditor({ post, onSave, onCancel }: BlogPostEditorProps) {
  // LOCALSTORAGE VERSION - NO SERVER CALLS
  console.log('🔧 BlogPostEditor v2.0 - LOCALSTORAGE MODE');
  
  const [formData, setFormData] = useState<BlogPost>(
    post || {
      title: '',
      content: '',
      category: 'News',
      excerpt: '',
      imageUrl: '',
      images: [],
      status: 'draft',
    }
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(post?.imageUrl || '');
  const [imagePreviews, setImagePreviews] = useState<string[]>(post?.images || []);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const categories = ['Updates'];

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Clear messages
    setSuccessMessage('');
    setErrorMessage('');

    setUploading(true);
    console.log(`📤 Converting ${files.length} image(s) to Base64...`);

    try {
      const base64Images: string[] = [];
      
      // Process each file
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Validate file type
        if (!file.type.startsWith('image/')) {
          setErrorMessage(`File ${file.name} is not an image. Skipping...`);
          continue;
        }

        console.log(`📁 Processing: ${file.name}, Size: ${(file.size / 1024 / 1024).toFixed(2)} MB`);

        // Convert to Base64
        const base64String = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          
          reader.onload = (event) => {
            resolve(event.target?.result as string);
          };
          
          reader.onerror = () => {
            reject(new Error(`Failed to read ${file.name}`));
          };
          
          reader.readAsDataURL(file);
        });

        base64Images.push(base64String);
        console.log(`✅ Converted: ${file.name}`);
      }

      if (base64Images.length === 0) {
        setErrorMessage('No valid images were selected.');
        setUploading(false);
        return;
      }

      // If this is the first image, set it as the main image
      if (!formData.imageUrl && base64Images.length > 0) {
        setFormData((prev) => ({ 
          ...prev, 
          imageUrl: base64Images[0],
          images: base64Images
        }));
        setImagePreview(base64Images[0]);
      } else {
        // Add to existing images
        const allImages = [...(formData.images || []), ...base64Images];
        setFormData((prev) => ({ 
          ...prev, 
          images: allImages
        }));
      }
      
      setImagePreviews([...imagePreviews, ...base64Images]);
      setSuccessMessage(`✅ ${base64Images.length} image(s) loaded successfully! Ready to publish.`);
      setUploading(false);
      
    } catch (error) {
      console.error('❌ Error processing images:', error);
      setErrorMessage('Failed to process images: ' + error);
      setUploading(false);
    }
  };

  const handleSavePost = async (status: 'draft' | 'published') => {
    console.log(`💾 Saving post as: ${status}`);
    console.log('📋 Post data:', formData);

    // Validation
    if (!formData.title.trim()) {
      setErrorMessage('Please enter a post title');
      return;
    }

    if (!formData.content.trim()) {
      setErrorMessage('Please enter post content');
      return;
    }

    if (!formData.category) {
      setErrorMessage('Please select a category');
      return;
    }

    setSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      console.log('💾 ========== SAVING TO LOCALSTORAGE ==========');
      
      // Get existing posts from localStorage
      const existingPostsJson = localStorage.getItem('blog_posts');
      const existingPosts = existingPostsJson ? JSON.parse(existingPostsJson) : [];
      console.log('📚 Existing posts count:', existingPosts.length);

      // Create or update post
      const postData = {
        ...formData,
        id: post?.id || `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        status,
        author: 'Richard Olatunde',
        authorId: 'admin',
        createdAt: post?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      console.log('📝 Post ID:', postData.id);
      console.log('📝 Status:', postData.status);
      console.log('📝 Images count:', postData.images?.length || 0);

      // Update or add post
      const postIndex = existingPosts.findIndex((p: any) => p.id === postData.id);
      if (postIndex >= 0) {
        console.log('✏️ Updating existing post at index:', postIndex);
        existingPosts[postIndex] = postData;
      } else {
        console.log('➕ Adding new post');
        existingPosts.push(postData);
      }

      // Save to localStorage
      console.log('💾 Saving to localStorage...');
      localStorage.setItem('blog_posts', JSON.stringify(existingPosts));
      
      // Verify save
      const savedPosts = JSON.parse(localStorage.getItem('blog_posts') || '[]');
      const savedPost = savedPosts.find((p: any) => p.id === postData.id);
      
      if (savedPost) {
        console.log('✅ Post verified in localStorage!');
        console.log('🎉 ========== POST SAVED SUCCESSFULLY ==========');
        
        setSuccessMessage(
          status === 'published'
            ? '🎉 Post published successfully!'
            : '💾 Draft saved successfully!'
        );
        
        setSaving(false);
        
        // Redirect after short delay
        setTimeout(() => {
          onSave();
        }, 1500);
      } else {
        console.error('❌ Post not found after save');
        setErrorMessage('Failed to verify post save');
        setSaving(false);
      }
      
    } catch (error) {
      console.error('💥 ========== ERROR SAVING POST ==========');
      console.error('Error:', error);
      setErrorMessage(`Failed to save post: ${error}`);
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-bold text-[#0A3D62]">
            {post ? 'Edit Post' : 'Create New Post'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSavePost('draft')}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>Save Draft</span>
          </button>
          <button
            onClick={() => handleSavePost('published')}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2 bg-[#0A3D62] text-white rounded-lg hover:bg-[#3C6382] transition-colors disabled:opacity-50"
          >
            <Eye className="w-4 h-4" />
            <span>{saving ? 'Publishing...' : 'Publish'}</span>
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
        {/* Success/Error Messages */}
        {successMessage && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <p className="text-green-800 font-semibold">{successMessage}</p>
            </div>
          </div>
        )}
        
        {errorMessage && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <p className="text-red-800 font-semibold">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none"
            placeholder="Enter post title..."
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Excerpt
          </label>
          <textarea
            value={formData.excerpt}
            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none resize-none"
            rows={3}
            placeholder="Brief description (optional - auto-generated if left empty)..."
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Featured Images (Multiple)
          </label>
          <div className="space-y-4">
            {/* Image Previews Grid */}
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {imagePreviews.map((img, idx) => (
                  <div key={idx} className="relative w-full h-48 rounded-lg overflow-hidden bg-gray-100 group">
                    <img
                      src={img}
                      alt={`Preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => {
                        const newPreviews = imagePreviews.filter((_, i) => i !== idx);
                        const newImages = (formData.images || []).filter((_, i) => i !== idx);
                        setImagePreviews(newPreviews);
                        setFormData({ 
                          ...formData, 
                          images: newImages,
                          imageUrl: newImages[0] || ''
                        });
                        if (idx === 0) {
                          setImagePreview(newImages[0] || '');
                        }
                      }}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-2 left-2 bg-[#0A3D62] text-white text-xs px-2 py-1 rounded">
                        Main Image
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 px-4 py-2 bg-[#F5F7FA] text-[#0A3D62] rounded-lg hover:bg-[#82CCDD]/20 transition-colors cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={uploading}
                />
                {uploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#0A3D62] border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    <span>Upload Images (Multiple)</span>
                  </>
                )}
              </label>
              {imagePreviews.length > 0 && (
                <button
                  onClick={() => {
                    setFormData({ ...formData, imageUrl: '', images: [] });
                    setImagePreview('');
                    setImagePreviews([]);
                  }}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Remove All
                </button>
              )}
            </div>
            <p className="text-sm text-gray-500">
              Upload multiple images - first image will be the featured image. All images stored directly in post.
            </p>
          </div>
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Content <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0A3D62] focus:border-[#0A3D62] outline-none resize-none font-mono text-sm"
            rows={20}
            placeholder="Write your post content here..."
          />
          <p className="text-sm text-gray-500 mt-2">
            Tip: Use simple HTML tags like &lt;p&gt;, &lt;h2&gt;, &lt;strong&gt;, &lt;em&gt;, &lt;ul&gt;, &lt;li&gt; for formatting
          </p>
        </div>
      </div>
    </div>
  );
}