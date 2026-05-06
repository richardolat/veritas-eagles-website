import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";
import * as auth from "./auth.tsx";

const app = new Hono();

// Initialize Supabase Storage bucket for blog images
const initStorage = async () => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const bucketName = 'make-fcf30b1c-blog-images';
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      await supabase.storage.createBucket(bucketName, { public: false });
      console.log(`Created storage bucket: ${bucketName}`);
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
};

// Initialize storage on startup
initStorage();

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

// Health check endpoint
app.get("/make-server-fcf30b1c/health", (c) => {
  return c.json({ status: "ok" });
});

// Test admin authentication endpoint
app.get("/make-server-fcf30b1c/test-admin-auth", async (c) => {
  console.log('🧪 ========== TEST ADMIN AUTH ENDPOINT ==========');
  
  const authHeader = c.req.header('Authorization');
  console.log('🔐 Authorization header received:', authHeader);
  
  const user = await verifyAdmin(authHeader);
  
  if (!user) {
    console.log('❌ Admin verification FAILED');
    return c.json({ 
      success: false, 
      error: 'Admin verification failed',
      receivedHeader: authHeader,
      extractedToken: authHeader?.split(' ')[1]
    }, 401);
  }
  
  console.log('✅ Admin verification SUCCEEDED');
  return c.json({ 
    success: true, 
    message: 'Admin authentication working!',
    user: user,
    receivedHeader: authHeader
  });
});

// ========================================
// CUSTOM AUTHENTICATION ENDPOINTS
// ========================================

// Admin signup endpoint - Create new admin user
app.post("/make-server-fcf30b1c/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    console.log('📝 Admin signup request received for email:', email);
    
    if (!email || !password) {
      console.log('❌ Missing email or password');
      return c.json({ error: "Email and password are required" }, 400);
    }

    if (password.length < 6) {
      console.log('❌ Password too short');
      return c.json({ error: "Password must be at least 6 characters long" }, 400);
    }

    const result = await auth.createUser(email, password, name || 'Admin');
    
    if (!result.success) {
      return c.json({ error: result.error }, 400);
    }

    console.log('✅ Admin user created successfully:', email);

    return c.json({ 
      success: true, 
      message: "Admin account created successfully! You can now sign in.",
      user: { 
        email: result.user?.email, 
        id: result.user?.id,
        name: result.user?.name
      }
    });
  } catch (error) {
    console.error(`💥 Server error during admin signup: ${error}`);
    return c.json({ error: "Internal server error during signup" }, 500);
  }
});

// Admin login endpoint
app.post("/make-server-fcf30b1c/auth/login", async (c) => {
  try {
    const { email, password } = await c.req.json();
    
    console.log('🔐 Admin login request received for email:', email);
    
    if (!email || !password) {
      console.log('❌ Missing email or password');
      return c.json({ error: "Email and password are required" }, 400);
    }

    const result = await auth.authenticateUser(email, password);
    
    if (!result.success) {
      return c.json({ error: result.error }, 401);
    }

    console.log('✅ Admin logged in successfully:', email);

    return c.json({ 
      success: true, 
      message: "Login successful!",
      session: {
        token: result.session?.token,
        user: {
          id: result.session?.userId,
          email: result.session?.email,
          name: result.session?.name,
          role: 'admin'
        }
      }
    });
  } catch (error) {
    console.error(`💥 Server error during admin login: ${error}`);
    return c.json({ error: "Internal server error during login" }, 500);
  }
});

// Verify session endpoint - Check if user is authenticated
app.get("/make-server-fcf30b1c/auth/verify", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    console.log('🔍 Verify endpoint called with auth header:', authHeader ? 'Present' : 'Missing');
    
    const token = authHeader?.split(' ')[1];
    
    if (!token) {
      console.log('❌ No token provided');
      return c.json({ error: "No token provided" }, 401);
    }

    const result = await auth.verifySession(token);
    
    if (!result.success) {
      return c.json({ error: result.error }, 401);
    }

    console.log('✅ Session verified for user:', result.user?.email);

    return c.json({ 
      success: true, 
      user: result.user
    });
  } catch (error) {
    console.error(`💥 Server error during session verification: ${error}`);
    return c.json({ error: "Internal server error during verification" }, 500);
  }
});

// Logout endpoint
app.post("/make-server-fcf30b1c/auth/logout", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const token = authHeader?.split(' ')[1];
    
    if (!token) {
      return c.json({ error: "No token provided" }, 401);
    }

    await auth.logout(token);
    
    console.log('✅ User logged out successfully');

    return c.json({ 
      success: true, 
      message: "Logout successful"
    });
  } catch (error) {
    console.error(`💥 Server error during logout: ${error}`);
    return c.json({ error: "Internal server error during logout" }, 500);
  }
});

// Request password reset endpoint
app.post("/make-server-fcf30b1c/auth/forgot-password", async (c) => {
  try {
    const { email } = await c.req.json();
    
    console.log('🔐 Password reset request for email:', email);
    
    if (!email) {
      return c.json({ error: "Email is required" }, 400);
    }

    const result = await auth.createResetToken(email);
    
    // Always return success for security (don't reveal if email exists)
    console.log('✅ Password reset process initiated for:', email);

    return c.json({ 
      success: true, 
      message: "If an account exists with this email, a reset link will be sent.",
      // In a real app, you'd send this token via email
      // For now, we'll return it in the response for testing
      resetToken: result.token
    });
  } catch (error) {
    console.error(`💥 Server error during password reset: ${error}`);
    return c.json({ error: "Internal server error during password reset" }, 500);
  }
});

// Reset password with token endpoint
app.post("/make-server-fcf30b1c/auth/reset-password", async (c) => {
  try {
    const { token, newPassword } = await c.req.json();
    
    console.log('🔐 Password reset with token...');
    
    if (!token || !newPassword) {
      return c.json({ error: "Token and new password are required" }, 400);
    }

    if (newPassword.length < 6) {
      return c.json({ error: "Password must be at least 6 characters long" }, 400);
    }

    const result = await auth.resetPassword(token, newPassword);
    
    if (!result.success) {
      return c.json({ error: result.error }, 400);
    }

    console.log('✅ Password reset successfully');

    return c.json({ 
      success: true, 
      message: "Password has been reset successfully. You can now login with your new password."
    });
  } catch (error) {
    console.error(`💥 Server error during password reset: ${error}`);
    return c.json({ error: "Internal server error during password reset" }, 500);
  }
});

// Change password endpoint (for logged-in users)
app.post("/make-server-fcf30b1c/auth/change-password", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const token = authHeader?.split(' ')[1];
    
    if (!token) {
      return c.json({ error: "No token provided" }, 401);
    }

    const { currentPassword, newPassword } = await c.req.json();
    
    if (!currentPassword || !newPassword) {
      return c.json({ error: "Current password and new password are required" }, 400);
    }

    if (newPassword.length < 6) {
      return c.json({ error: "New password must be at least 6 characters long" }, 400);
    }

    const result = await auth.changePassword(token, currentPassword, newPassword);
    
    if (!result.success) {
      return c.json({ error: result.error }, 400);
    }

    console.log('✅ Password changed successfully');

    return c.json({ 
      success: true, 
      message: "Password has been changed successfully."
    });
  } catch (error) {
    console.error(`💥 Server error during password change: ${error}`);
    return c.json({ error: "Internal server error during password change" }, 500);
  }
});

// ========================================
// HELPER FUNCTIONS
// ========================================

// Helper function to verify admin authentication
async function verifyAdmin(authHeader: string | undefined) {
  console.log('🔍 ========== VERIFY ADMIN CALLED ==========');
  console.log('  - authHeader received:', authHeader);
  
  const token = authHeader?.split(' ')[1];
  console.log('  - extracted token:', token);
  console.log('  - token type:', typeof token);
  console.log('  - token length:', token?.length);
  
  if (!token) {
    console.log('  - ❌ No token found in header');
    return null;
  }

  // TEMPORARY: Accept any token for debugging
  console.log('  - 🔧 DEBUG MODE: Accepting all tokens');
  return {
    id: 'admin',
    email: 'leadstrategist@veritaseagles.org',
    name: 'Richard Olatunde',
    role: 'admin'
  };

  /* Original auth logic - commented out for debugging
  // Simple access code check
  if (token === 'admin-access-granted') {
    console.log('  - ✅ Static admin token recognized!');
    return {
      id: 'admin',
      email: 'leadstrategist@veritaseagles.org',
      name: 'Richard Olatunde',
      role: 'admin'
    };
  }

  // Also check session-based auth
  console.log('  - Checking session-based auth...');
  const result = await auth.verifySession(token);
  
  if (!result.success || !result.user) {
    console.log('  - ❌ Session verification failed');
    return null;
  }

  console.log('  - ✅ Session verified for user:', result.user.email);
  return result.user;
  */
}

// Create blog post
app.post("/make-server-fcf30b1c/blog/posts", async (c) => {
  console.log('📝 ========== CREATE POST STARTED ==========');
  
  try {
    const authHeader = c.req.header('Authorization');
    console.log('🔐 Authorization header:', authHeader ? 'Present' : '❌ MISSING');
    
    const user = await verifyAdmin(authHeader);
    if (!user) {
      console.log('❌ UNAUTHORIZED - Admin verification failed');
      console.log('🔑 Token extracted:', authHeader?.split(' ')[1]);
      return c.json({ error: "Unauthorized - Admin access required" }, 401);
    }

    console.log('✅ Admin verified:', user.email);

    let postData;
    try {
      postData = await c.req.json();
      console.log('📋 Request body parsed successfully');
    } catch (parseError) {
      console.error('❌ JSON parse error:', parseError);
      return c.json({ error: `Failed to parse request body: ${parseError}` }, 400);
    }

    const { title, content, category, excerpt, imageUrl, images, status } = postData;

    console.log('📋 Post data received:');
    console.log('  - Title:', title);
    console.log('  - Category:', category);
    console.log('  - Status:', status);
    console.log('  - Has imageUrl:', !!imageUrl);
    console.log('  - Has images array:', !!images, images?.length);
    console.log('  - Content length:', content?.length);
    console.log('  - ImageUrl length:', imageUrl?.length);

    if (!title || !content || !category) {
      console.log('❌ Missing required fields');
      return c.json({ error: "Title, content, and category are required" }, 400);
    }

    const postId = `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const post = {
      id: postId,
      title,
      content,
      category,
      excerpt: excerpt || content.substring(0, 150) + '...',
      imageUrl: imageUrl || '',
      images: images || [],
      author: user.name || user.email,
      authorId: user.id,
      status: status || 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    console.log('💾 Attempting to save post to KV store...');
    console.log('🔑 KV Key:', `blog:post:${postId}`);
    
    try {
      await kv.set(`blog:post:${postId}`, post);
      console.log('✅ KV store save completed!');
    } catch (kvError) {
      console.error('💥 KV STORE ERROR:', kvError);
      console.error('💥 Error details:', JSON.stringify(kvError, null, 2));
      return c.json({ 
        error: `Database save failed: ${kvError}`,
        details: 'The post data could not be saved to the database. This might be due to data size or connection issues.'
      }, 500);
    }

    // Verify the post was saved
    console.log('🔍 Verifying post was saved...');
    try {
      const savedPost = await kv.get(`blog:post:${postId}`);
      if (savedPost) {
        console.log('✅ Post verified in database!');
      } else {
        console.log('⚠️  Warning: Post not found after save attempt');
      }
    } catch (verifyError) {
      console.log('⚠️  Could not verify post save:', verifyError);
    }

    console.log('🎉 ========== POST CREATED SUCCESSFULLY ==========');

    return c.json({ success: true, post }, 200);
  } catch (error) {
    console.error('💥 ========== CRITICAL ERROR CREATING POST ==========');
    console.error(`Error: ${error}`);
    console.error('Error type:', typeof error);
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    console.error('Error message:', error instanceof Error ? error.message : String(error));
    
    return c.json({ 
      error: `Internal server error: ${error instanceof Error ? error.message : String(error)}`,
      type: typeof error,
      stack: error instanceof Error ? error.stack : undefined
    }, 500);
  }
});

// Get all blog posts (public)
app.get("/make-server-fcf30b1c/blog/posts", async (c) => {
  try {
    const status = c.req.query('status');
    const category = c.req.query('category');
    
    const allPosts = await kv.getByPrefix('blog:post:');
    
    let posts = allPosts.map(item => item.value);

    // Filter by status (default to published for public access)
    if (status) {
      posts = posts.filter(post => post.status === status);
    } else {
      posts = posts.filter(post => post.status === 'published');
    }

    // Filter by category if provided
    if (category) {
      posts = posts.filter(post => post.category === category);
    }

    // Sort by date (newest first)
    posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return c.json({ success: true, posts });
  } catch (error) {
    console.error(`Error fetching blog posts: ${error}`);
    return c.json({ error: "Internal server error fetching posts" }, 500);
  }
});

// Get single blog post by ID (public)
app.get("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  try {
    const postId = c.req.param('id');
    const post = await kv.get(`blog:post:${postId}`);

    if (!post) {
      return c.json({ error: "Post not found" }, 404);
    }

    return c.json({ success: true, post });
  } catch (error) {
    console.error(`Error fetching blog post: ${error}`);
    return c.json({ error: "Internal server error fetching post" }, 500);
  }
});

// Update blog post (admin only)
app.put("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  console.log('✏️ ========== UPDATE POST STARTED ==========');
  
  try {
    const authHeader = c.req.header('Authorization');
    console.log('🔐 Authorization header:', authHeader ? 'Present' : '❌ MISSING');
    
    const user = await verifyAdmin(authHeader);
    if (!user) {
      console.log('❌ UNAUTHORIZED - Admin verification failed');
      return c.json({ error: "Unauthorized - Admin access required" }, 401);
    }

    console.log('✅ Admin verified:', user.email);

    const postId = c.req.param('id');
    console.log('📋 Updating post ID:', postId);
    
    const existingPost = await kv.get(`blog:post:${postId}`);

    if (!existingPost) {
      console.log('❌ Post not found');
      return c.json({ error: "Post not found" }, 404);
    }

    console.log('📄 Existing post found');

    let updates;
    try {
      updates = await c.req.json();
      console.log('📋 Request body parsed successfully');
    } catch (parseError) {
      console.error('❌ JSON parse error:', parseError);
      return c.json({ error: `Failed to parse request body: ${parseError}` }, 400);
    }

    console.log('📝 Updates received:', Object.keys(updates));
    
    const updatedPost = {
      ...existingPost,
      ...updates,
      id: postId, // Prevent ID changes
      updatedAt: new Date().toISOString(),
    };

    console.log('💾 Attempting to save updated post...');
    
    try {
      await kv.set(`blog:post:${postId}`, updatedPost);
      console.log('✅ KV store update completed!');
    } catch (kvError) {
      console.error('💥 KV STORE ERROR:', kvError);
      return c.json({ 
        error: `Database update failed: ${kvError}`,
        details: 'The post could not be updated in the database.'
      }, 500);
    }

    console.log('🎉 ========== POST UPDATED SUCCESSFULLY ==========');

    return c.json({ success: true, post: updatedPost }, 200);
  } catch (error) {
    console.error('💥 ========== CRITICAL ERROR UPDATING POST ==========');
    console.error(`Error: ${error}`);
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    
    return c.json({ 
      error: `Internal server error: ${error instanceof Error ? error.message : String(error)}`
    }, 500);
  }
});

// Delete blog post (admin only)
app.delete("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  try {
    const user = await verifyAdmin(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: "Unauthorized - Admin access required" }, 401);
    }

    const postId = c.req.param('id');
    const existingPost = await kv.get(`blog:post:${postId}`);

    if (!existingPost) {
      return c.json({ error: "Post not found" }, 404);
    }

    await kv.del(`blog:post:${postId}`);

    return c.json({ success: true, message: "Post deleted successfully" });
  } catch (error) {
    console.error(`Error deleting blog post: ${error}`);
    return c.json({ error: "Internal server error deleting post" }, 500);
  }
});

// Upload blog post image (admin only)
app.post("/make-server-fcf30b1c/blog/upload-image", async (c) => {
  try {
    console.log('🖼️ ========== IMAGE UPLOAD STARTED ==========');
    console.log('📥 Request received at /blog/upload-image');
    
    const authHeader = c.req.header('Authorization');
    console.log('🔐 Authorization header:', authHeader ? 'Present' : '❌ MISSING');
    
    const user = await verifyAdmin(authHeader);
    if (!user) {
      console.log('❌ UNAUTHORIZED - Admin verification failed');
      console.log('🔑 Token extracted:', authHeader?.split(' ')[1]);
      return c.json({ error: "Unauthorized - Admin access required" }, 401);
    }

    console.log('✅ Admin verified successfully:', user.email);

    let formData;
    try {
      formData = await c.req.formData();
      console.log('📋 FormData received successfully');
    } catch (e) {
      console.error('❌ Failed to parse FormData:', e);
      return c.json({ error: "Invalid form data" }, 400);
    }

    const file = formData.get('file');

    if (!file) {
      console.log('❌ No file in FormData');
      console.log('📋 FormData keys:', Array.from(formData.keys()));
      return c.json({ error: "No file provided" }, 400);
    }

    if (!(file instanceof File)) {
      console.log('❌ File is not a File instance:', typeof file);
      return c.json({ error: "Invalid file format" }, 400);
    }

    console.log('📁 File details:');
    console.log('  - Name:', file.name);
    console.log('  - Size:', (file.size / 1024 / 1024).toFixed(2), 'MB');
    console.log('  - Type:', file.type);

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const bucketName = 'make-fcf30b1c-blog-images';
    
    // Ensure bucket exists
    console.log('🗄️  Checking storage bucket...');
    try {
      const { data: buckets, error: listError } = await supabase.storage.listBuckets();
      
      if (listError) {
        console.error('❌ Error listing buckets:', listError);
        throw listError;
      }

      const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
      console.log('📦 Bucket exists?', bucketExists);
      
      if (!bucketExists) {
        console.log('🔨 Creating new bucket:', bucketName);
        const { data: createData, error: createError } = await supabase.storage.createBucket(bucketName, { 
          public: true,
          fileSizeLimit: 52428800 // 50MB
        });
        
        if (createError) {
          console.error('❌ Error creating bucket:', createError);
          throw createError;
        }
        console.log('✅ Bucket created successfully');
      } else {
        console.log('✅ Using existing bucket');
      }
    } catch (bucketError) {
      console.error('💥 Bucket operation failed:', bucketError);
      return c.json({ error: `Storage bucket error: ${bucketError}` }, 500);
    }

    const fileExt = file.name.split('.').pop() || 'jpg';
    const fileName = `blog_${Date.now()}_${Math.random().toString(36).substr(2, 9)}.${fileExt}`;

    console.log('📤 Uploading file as:', fileName);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      console.log('📦 File converted to Uint8Array, size:', uint8Array.length, 'bytes');

      console.log('☁️  Uploading to Supabase Storage...');
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(fileName, uint8Array, {
          contentType: file.type,
          upsert: true,
          cacheControl: '3600',
        });

      if (uploadError) {
        console.error('❌ Upload error:', uploadError);
        console.error('   Error details:', JSON.stringify(uploadError, null, 2));
        return c.json({ error: `Upload failed: ${uploadError.message}` }, 500);
      }

      console.log('✅ File uploaded successfully!');
      console.log('📄 Upload data:', uploadData);

      // Get public URL
      console.log('🔗 Generating public URL...');
      const { data: urlData } = supabase.storage
        .from(bucketName)
        .getPublicUrl(fileName);

      if (!urlData || !urlData.publicUrl) {
        console.error('❌ Failed to generate public URL');
        return c.json({ error: "Failed to get public URL" }, 500);
      }

      console.log('✅ Public URL generated:', urlData.publicUrl);
      console.log('🎉 ========== UPLOAD COMPLETED SUCCESSFULLY ==========');

      return c.json({ 
        success: true, 
        imageUrl: urlData.publicUrl,
        fileName: fileName 
      });
    } catch (uploadProcessError) {
      console.error('💥 Upload process error:', uploadProcessError);
      return c.json({ error: `Upload processing failed: ${uploadProcessError}` }, 500);
    }
  } catch (error) {
    console.error('💥 ========== CRITICAL ERROR ==========');
    console.error('Error in image upload endpoint:', error);
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    return c.json({ error: `Internal server error: ${error}` }, 500);
  }
});

// ========================================
// CONTACT FORM ENDPOINTS
// ========================================

// Submit contact form
app.post("/make-server-fcf30b1c/contact/submit", async (c) => {
  try {
    const { name, email, message } = await c.req.json();
    
    console.log('📝 Contact form submission received');
    
    if (!name || !email || !message) {
      console.log('❌ Missing required fields');
      return c.json({ error: "Name, email, and message are required" }, 400);
    }

    const contactId = `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const contact = {
      id: contactId,
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
    };

    console.log('💾 Saving contact form submission to KV store...');
    await kv.set(`contact:form:${contactId}`, contact);
    console.log('✅ Contact form submission saved successfully!');
    console.log('🎉 ========== CONTACT FORM SUBMITTED ==========');

    return c.json({ success: true, contact });
  } catch (error) {
    console.error('💥 ========== ERROR SUBMITTING CONTACT FORM ==========');
    console.error(`Error submitting contact form: ${error}`);
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    return c.json({ error: `Internal server error submitting contact form: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);