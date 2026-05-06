import { projectId, publicAnonKey } from '../../utils/supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-fcf30b1c`;

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  category: string;
  excerpt: string;
  author: string;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
  images: Array<{ fileName: string; url: string }>;
  videos: Array<{ fileName: string; url: string }>;
}

export interface BlogPostInput {
  title: string;
  content: string;
  category: string;
  excerpt: string;
  author: string;
  status: 'draft' | 'published';
  images?: Array<{ fileName: string; url: string }>;
  videos?: Array<{ fileName: string; url: string }>;
}

// Create a new blog post
export async function createBlogPost(post: BlogPostInput): Promise<BlogPost> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: JSON.stringify(post),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to create blog post');
    }

    console.log('✅ Blog post created successfully:', data.post.id);
    return data.post;
  } catch (error) {
    console.error('❌ Error creating blog post:', error);
    throw error;
  }
}

// Get all blog posts
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/posts`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch blog posts');
    }

    console.log('✅ Fetched blog posts:', data.posts.length);
    return data.posts;
  } catch (error) {
    console.error('❌ Error fetching blog posts:', error);
    throw error;
  }
}

// Get a single blog post by ID
export async function getBlogPost(id: string): Promise<BlogPost> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/posts/${id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch blog post');
    }

    console.log('✅ Fetched blog post:', data.post.id);
    return data.post;
  } catch (error) {
    console.error('❌ Error fetching blog post:', error);
    throw error;
  }
}

// Update a blog post
export async function updateBlogPost(id: string, updates: Partial<BlogPostInput>): Promise<BlogPost> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/posts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: JSON.stringify(updates),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to update blog post');
    }

    console.log('✅ Blog post updated successfully:', data.post.id);
    return data.post;
  } catch (error) {
    console.error('❌ Error updating blog post:', error);
    throw error;
  }
}

// Delete a blog post
export async function deleteBlogPost(id: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/posts/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to delete blog post');
    }

    console.log('✅ Blog post deleted successfully:', id);
  } catch (error) {
    console.error('❌ Error deleting blog post:', error);
    throw error;
  }
}

// Upload an image file
export async function uploadImage(file: File): Promise<{ fileName: string; url: string }> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/blog/upload/image`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: formData,
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to upload image');
    }

    console.log('✅ Image uploaded successfully:', data.fileName);
    return { fileName: data.fileName, url: data.url };
  } catch (error) {
    console.error('❌ Error uploading image:', error);
    throw error;
  }
}

// Upload a video file
export async function uploadVideo(file: File): Promise<{ fileName: string; url: string }> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/blog/upload/video`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: formData,
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to upload video');
    }

    console.log('✅ Video uploaded successfully:', data.fileName);
    return { fileName: data.fileName, url: data.url };
  } catch (error) {
    console.error('❌ Error uploading video:', error);
    throw error;
  }
}

// Delete an image file
export async function deleteImage(fileName: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/delete/image/${fileName}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to delete image');
    }

    console.log('✅ Image deleted successfully:', fileName);
  } catch (error) {
    console.error('❌ Error deleting image:', error);
    throw error;
  }
}

// Delete a video file
export async function deleteVideo(fileName: string): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/blog/delete/video/${fileName}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to delete video');
    }

    console.log('✅ Video deleted successfully:', fileName);
  } catch (error) {
    console.error('❌ Error deleting video:', error);
    throw error;
  }
}
