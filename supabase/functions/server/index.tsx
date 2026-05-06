import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Initialize Supabase client with service role key for admin operations
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize storage buckets on startup
async function initializeStorage() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const blogImagesBucket = 'make-fcf30b1c-blog-images';
    const blogVideosBucket = 'make-fcf30b1c-blog-videos';

    const imagesBucketExists = buckets?.some(bucket => bucket.name === blogImagesBucket);
    const videosBucketExists = buckets?.some(bucket => bucket.name === blogVideosBucket);

    if (!imagesBucketExists) {
      console.log('Creating blog images bucket...');
      await supabase.storage.createBucket(blogImagesBucket, { public: false });
    }

    if (!videosBucketExists) {
      console.log('Creating blog videos bucket...');
      await supabase.storage.createBucket(blogVideosBucket, { public: false });
    }

    console.log('✅ Storage buckets initialized');
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
}

// Initialize storage on startup
initializeStorage();

// Health check endpoint
app.get("/make-server-fcf30b1c/health", (c) => {
  return c.json({ status: "ok" });
});

// ==================== BLOG POST ROUTES ====================

// Create a new blog post
app.post("/make-server-fcf30b1c/blog/posts", async (c) => {
  try {
    const body = await c.req.json();
    const { title, content, category, excerpt, author, status, images, videos } = body;

    const postId = `post-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const post = {
      id: postId,
      title,
      content,
      category,
      excerpt,
      author,
      status: status || 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      images: images || [],
      videos: videos || [],
    };

    await kv.set(`blog:post:${postId}`, post);

    // Update posts list
    const postsList = await kv.get('blog:posts:list') || [];
    postsList.push(postId);
    await kv.set('blog:posts:list', postsList);

    console.log(`✅ Created blog post: ${postId}`);
    return c.json({ success: true, post });
  } catch (error) {
    console.error('Error creating blog post:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get all blog posts
app.get("/make-server-fcf30b1c/blog/posts", async (c) => {
  try {
    const postsList = await kv.get('blog:posts:list') || [];
    const posts = [];

    for (const postId of postsList) {
      const post = await kv.get(`blog:post:${postId}`);
      if (post) {
        posts.push(post);
      }
    }

    // Sort by date (newest first)
    posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return c.json({ success: true, posts });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get a single blog post
app.get("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  try {
    const postId = c.req.param('id');
    const post = await kv.get(`blog:post:${postId}`);

    if (!post) {
      return c.json({ success: false, error: 'Post not found' }, 404);
    }

    return c.json({ success: true, post });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Update a blog post
app.put("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  try {
    const postId = c.req.param('id');
    const body = await c.req.json();

    const existingPost = await kv.get(`blog:post:${postId}`);
    if (!existingPost) {
      return c.json({ success: false, error: 'Post not found' }, 404);
    }

    const updatedPost = {
      ...existingPost,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    await kv.set(`blog:post:${postId}`, updatedPost);

    console.log(`✅ Updated blog post: ${postId}`);
    return c.json({ success: true, post: updatedPost });
  } catch (error) {
    console.error('Error updating blog post:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Delete a blog post
app.delete("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  try {
    const postId = c.req.param('id');

    const post = await kv.get(`blog:post:${postId}`);
    if (!post) {
      return c.json({ success: false, error: 'Post not found' }, 404);
    }

    // Delete the post
    await kv.del(`blog:post:${postId}`);

    // Update posts list
    const postsList = await kv.get('blog:posts:list') || [];
    const updatedList = postsList.filter(id => id !== postId);
    await kv.set('blog:posts:list', updatedList);

    console.log(`✅ Deleted blog post: ${postId}`);
    return c.json({ success: true });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Upload an image file
app.post("/make-server-fcf30b1c/blog/upload/image", async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return c.json({ success: false, error: 'No file provided' }, 400);
    }

    const fileName = `${Date.now()}-${file.name}`;
    const fileBuffer = await file.arrayBuffer();

    const { data, error } = await supabase.storage
      .from('make-fcf30b1c-blog-images')
      .upload(fileName, fileBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error('Upload error:', error);
      return c.json({ success: false, error: error.message }, 500);
    }

    // Create signed URL that expires in 10 years (for public blog posts)
    const { data: urlData } = await supabase.storage
      .from('make-fcf30b1c-blog-images')
      .createSignedUrl(fileName, 315360000); // 10 years in seconds

    console.log(`✅ Uploaded image: ${fileName}`);
    return c.json({
      success: true,
      fileName,
      url: urlData?.signedUrl
    });
  } catch (error) {
    console.error('Error uploading image:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Upload a video file
app.post("/make-server-fcf30b1c/blog/upload/video", async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return c.json({ success: false, error: 'No file provided' }, 400);
    }

    const fileName = `${Date.now()}-${file.name}`;
    const fileBuffer = await file.arrayBuffer();

    const { data, error } = await supabase.storage
      .from('make-fcf30b1c-blog-videos')
      .upload(fileName, fileBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error('Upload error:', error);
      return c.json({ success: false, error: error.message }, 500);
    }

    // Create signed URL that expires in 10 years (for public blog posts)
    const { data: urlData } = await supabase.storage
      .from('make-fcf30b1c-blog-videos')
      .createSignedUrl(fileName, 315360000); // 10 years in seconds

    console.log(`✅ Uploaded video: ${fileName}`);
    return c.json({
      success: true,
      fileName,
      url: urlData?.signedUrl
    });
  } catch (error) {
    console.error('Error uploading video:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Delete an image file
app.delete("/make-server-fcf30b1c/blog/delete/image/:fileName", async (c) => {
  try {
    const fileName = c.req.param('fileName');

    const { error } = await supabase.storage
      .from('make-fcf30b1c-blog-images')
      .remove([fileName]);

    if (error) {
      console.error('Delete error:', error);
      return c.json({ success: false, error: error.message }, 500);
    }

    console.log(`✅ Deleted image: ${fileName}`);
    return c.json({ success: true });
  } catch (error) {
    console.error('Error deleting image:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Delete a video file
app.delete("/make-server-fcf30b1c/blog/delete/video/:fileName", async (c) => {
  try {
    const fileName = c.req.param('fileName');

    const { error } = await supabase.storage
      .from('make-fcf30b1c-blog-videos')
      .remove([fileName]);

    if (error) {
      console.error('Delete error:', error);
      return c.json({ success: false, error: error.message }, 500);
    }

    console.log(`✅ Deleted video: ${fileName}`);
    return c.json({ success: true });
  } catch (error) {
    console.error('Error deleting video:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);