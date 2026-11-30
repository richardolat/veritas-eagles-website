import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as auth from "./auth.tsx";

// Veritas-Eagles Communication & Services Ltd — Backend v4
// Storage-based KV: blog posts persisted as JSON files in Supabase Storage
// (kv_store table bypassed — permission denied on new project)
// Project: cwujpuocgfzdefvwcqiu | Updated: 2026-05-09

const app = new Hono();

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
);

// ══════════════════════════════════════════════════════════
// STORAGE-BASED KV STORE
// Each key maps to a JSON file in make-fcf30b1c-blog-data
// e.g. "blog:posts:list"  →  blog/posts/list.json
//      "blog:post:abc123" →  blog/post/abc123.json
// ══════════════════════════════════════════════════════════

const DATA_BUCKET = "make-fcf30b1c-blog-data";

function keyToPath(key: string): string {
  return key.replace(/:/g, "/") + ".json";
}

// Lazy bucket initialisation — runs once, then cached
let _bucketReady = false;
async function ensureBucket(): Promise<void> {
  if (_bucketReady) return;
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    if (!buckets?.some((b) => b.name === DATA_BUCKET)) {
      const { error } = await supabase.storage.createBucket(DATA_BUCKET, { public: false });
      if (error && !error.message?.includes("already exists")) {
        console.error("Failed to create data bucket:", error.message);
      } else {
        console.log(`✅ Created bucket: ${DATA_BUCKET}`);
      }
    }
  } catch (err) {
    console.error("ensureBucket error:", err);
  }
  _bucketReady = true;
}

// kvGet: any error (missing file, missing bucket, parse fail) returns null
async function kvGet(key: string): Promise<any> {
  try {
    await ensureBucket();
    const { data, error } = await supabase.storage
      .from(DATA_BUCKET)
      .download(keyToPath(key));
    if (error || !data) return null;
    const text = await (data as Blob).text();
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function kvSet(key: string, value: any): Promise<void> {
  await ensureBucket();
  const blob = new Blob([JSON.stringify(value)], { type: "application/json" });
  const { error } = await supabase.storage
    .from(DATA_BUCKET)
    .upload(keyToPath(key), blob, { contentType: "application/json", upsert: true });
  if (error) throw new Error(`Storage set error [${key}]: ${error.message}`);
}

async function kvDel(key: string): Promise<void> {
  try {
    await ensureBucket();
    await supabase.storage.from(DATA_BUCKET).remove([keyToPath(key)]);
  } catch {
    // Ignore delete errors — idempotent
  }
}

// ══════════════════════════════════════════════════════════
// STARTUP
// ══════════════════════════════════════════════════════════

async function initializeBuckets() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();

    for (const name of [
      "make-fcf30b1c-blog-images",
      "make-fcf30b1c-blog-videos",
    ]) {
      if (!buckets?.some((b) => b.name === name)) {
        await supabase.storage.createBucket(name, { public: false });
        console.log(`✅ Created bucket: ${name}`);
      }
    }

    console.log("✅ Storage buckets ready");
  } catch (error) {
    console.error("Error initializing buckets:", error);
  }
}

initializeBuckets(); // media buckets — fire and forget is fine
auth.seedAdminUser(); // no-op — credentials are hardcoded in auth.tsx

// ══════════════════════════════════════════════════════════
// MIDDLEWARE
// ══════════════════════════════════════════════════════════

app.use("*", logger(console.log));

app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  })
);

// ══════════════════════════════════════════════════════════
// HEALTH
// ══════════════════════════════════════════════════════════

app.get("/make-server-fcf30b1c/health", (c) => {
  return c.json({ status: "ok", project: "cwujpuocgfzdefvwcqiu", storage: "enabled" });
});

// ══════════════════════════════════════════════════════════
// AUTH ROUTES
// ══════════════════════════════════════════════════════════

app.post("/make-server-fcf30b1c/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    if (!email || !password) return c.json({ error: "Email and password are required" }, 400);
    const result = await auth.createUser(email, password, name || "Admin");
    if (!result.success) return c.json({ error: result.error }, 400);
    return c.json({ success: true, message: "Account created.", user: { email: result.user?.email, id: result.user?.id, name: result.user?.name } });
  } catch (error) {
    console.error("💥 Signup error:", error);
    return c.json({ error: "Internal server error during signup" }, 500);
  }
});

app.post("/make-server-fcf30b1c/auth/login", async (c) => {
  try {
    const { email, password } = await c.req.json();
    console.log("🔐 Login attempt:", email);
    if (!email || !password) return c.json({ error: "Email and password are required" }, 400);

    const result = await auth.authenticateUser(email, password);
    if (!result.success) return c.json({ error: result.error }, 401);

    console.log("✅ Login successful:", email);
    return c.json({
      success: true,
      message: "Login successful!",
      session: {
        token: result.session?.token,
        user: {
          id: result.session?.userId,
          email: result.session?.email,
          name: result.session?.name,
          role: "admin",
        },
      },
    });
  } catch (error) {
    console.error("💥 Login error:", error);
    return c.json({ error: "Internal server error during login" }, 500);
  }
});

app.get("/make-server-fcf30b1c/auth/verify", async (c) => {
  try {
    const token = c.req.header("Authorization")?.split(" ")[1];
    if (!token) return c.json({ error: "No token provided" }, 401);
    const result = await auth.verifySession(token);
    if (!result.success) return c.json({ error: result.error }, 401);
    return c.json({ success: true, user: result.user });
  } catch (error) {
    console.error("💥 Verify error:", error);
    return c.json({ error: "Internal server error during verification" }, 500);
  }
});

app.post("/make-server-fcf30b1c/auth/logout", async (c) => {
  try {
    const token = c.req.header("Authorization")?.split(" ")[1];
    if (token) await auth.logout(token);
    return c.json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    console.error("💥 Logout error:", error);
    return c.json({ error: "Internal server error during logout" }, 500);
  }
});

app.post("/make-server-fcf30b1c/auth/forgot-password", async (c) => {
  try {
    const { email } = await c.req.json();
    if (!email) return c.json({ error: "Email is required" }, 400);
    const result = await auth.createResetToken(email);
    if (!result.success) return c.json({ error: result.error }, 400);
    return c.json({ success: true, message: "If that email exists, a reset link has been sent.", resetToken: result.token });
  } catch (error) {
    console.error("💥 Forgot password error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.post("/make-server-fcf30b1c/auth/reset-password", async (c) => {
  try {
    const { token, newPassword } = await c.req.json();
    if (!token || !newPassword) return c.json({ error: "Token and new password are required" }, 400);
    const result = await auth.resetPassword(token, newPassword);
    if (!result.success) return c.json({ error: result.error }, 400);
    return c.json({ success: true, message: "Password reset successfully." });
  } catch (error) {
    console.error("💥 Reset password error:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.get("/make-server-fcf30b1c/auth/debug/user/:email", (c) => {
  return c.json({ exists: true, user: { email: "leadstrategist@veritaseagles.org", name: "Richard Olatunde", hasPassword: true } });
});

// ══════════════════════════════════════════════════════════
// ADMIN USER MANAGEMENT
// ══════════════════════════════════════════════════════════

async function requireAdmin(c: any): Promise<{ user: any } | null> {
  const token = c.req.header("Authorization")?.split(" ")[1];
  if (!token) return null;
  const result = await auth.verifySession(token);
  if (!result.success || !result.user) return null;
  return { user: result.user };
}

app.get("/make-server-fcf30b1c/admin/users", async (c) => {
  try {
    const admin = await requireAdmin(c);
    if (!admin) return c.json({ error: "Unauthorized" }, 401);
    return c.json({
      success: true,
      users: [{ id: "admin_001", email: "leadstrategist@veritaseagles.org", name: "Richard Olatunde", role: "admin", createdAt: "2025-01-01T00:00:00Z" }],
    });
  } catch (error) {
    console.error("💥 Error listing admin users:", error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

app.post("/make-server-fcf30b1c/admin/users", async (c) => {
  const admin = await requireAdmin(c);
  if (!admin) return c.json({ error: "Unauthorized" }, 401);
  return c.json({ error: "Additional admin accounts must be configured server-side." }, 400);
});

app.delete("/make-server-fcf30b1c/admin/users/:email", async (c) => {
  const admin = await requireAdmin(c);
  if (!admin) return c.json({ error: "Unauthorized" }, 401);
  return c.json({ error: "User deletion is managed server-side." }, 400);
});

// ══════════════════════════════════════════════════════════
// BLOG POST ROUTES  (all backed by Supabase Storage JSON)
// ══════════════════════════════════════════════════════════

app.post("/make-server-fcf30b1c/blog/posts", async (c) => {
  try {
    const { title, content, category, excerpt, author, status, images, videos } = await c.req.json();

    const postId = `post-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const post = {
      id: postId,
      title,
      content,
      category,
      excerpt,
      author,
      status: status || "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      images: images || [],
      videos: videos || [],
    };

    await kvSet(`blog:post:${postId}`, post);

    const postsList: string[] = (await kvGet("blog:posts:list")) || [];
    postsList.push(postId);
    await kvSet("blog:posts:list", postsList);

    console.log(`✅ Created blog post: ${postId}`);
    return c.json({ success: true, post });
  } catch (error) {
    console.error("Error creating blog post:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.get("/make-server-fcf30b1c/blog/posts", async (c) => {
  try {
    const postsList: string[] = (await kvGet("blog:posts:list")) || [];
    const posts = [];

    for (const postId of postsList) {
      const post = await kvGet(`blog:post:${postId}`);
      if (post) posts.push(post);
    }

    posts.sort((a: any, b: any) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return c.json({ success: true, posts });
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.get("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  try {
    const postId = c.req.param("id");
    const post = await kvGet(`blog:post:${postId}`);
    if (!post) return c.json({ success: false, error: "Post not found" }, 404);
    return c.json({ success: true, post });
  } catch (error) {
    console.error("Error fetching blog post:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.put("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  try {
    const postId = c.req.param("id");
    const body = await c.req.json();

    const existingPost = await kvGet(`blog:post:${postId}`);
    if (!existingPost) return c.json({ success: false, error: "Post not found" }, 404);

    const updatedPost = { ...existingPost, ...body, updatedAt: new Date().toISOString() };
    await kvSet(`blog:post:${postId}`, updatedPost);

    console.log(`✅ Updated blog post: ${postId}`);
    return c.json({ success: true, post: updatedPost });
  } catch (error) {
    console.error("Error updating blog post:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-fcf30b1c/blog/posts/:id", async (c) => {
  try {
    const postId = c.req.param("id");
    const post = await kvGet(`blog:post:${postId}`);
    if (!post) return c.json({ success: false, error: "Post not found" }, 404);

    await kvDel(`blog:post:${postId}`);

    const postsList: string[] = (await kvGet("blog:posts:list")) || [];
    await kvSet("blog:posts:list", postsList.filter((id) => id !== postId));

    console.log(`✅ Deleted blog post: ${postId}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting blog post:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ══════════════════════════════════════════════════════════
// FILE UPLOAD / DELETE ROUTES
// ══════════════════════════════════════════════════════════

app.post("/make-server-fcf30b1c/blog/upload/image", async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get("file") as File;
    if (!file) return c.json({ success: false, error: "No file provided" }, 400);

    const fileName = `${Date.now()}-${file.name}`;
    const { error } = await supabase.storage
      .from("make-fcf30b1c-blog-images")
      .upload(fileName, await file.arrayBuffer(), { contentType: file.type, upsert: false });

    if (error) return c.json({ success: false, error: error.message }, 500);

    const { data: urlData } = await supabase.storage
      .from("make-fcf30b1c-blog-images")
      .createSignedUrl(fileName, 315360000);

    console.log(`✅ Uploaded image: ${fileName}`);
    return c.json({ success: true, fileName, url: urlData?.signedUrl });
  } catch (error) {
    console.error("Error uploading image:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-fcf30b1c/blog/upload/video", async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get("file") as File;
    if (!file) return c.json({ success: false, error: "No file provided" }, 400);

    const fileName = `${Date.now()}-${file.name}`;
    const { error } = await supabase.storage
      .from("make-fcf30b1c-blog-videos")
      .upload(fileName, await file.arrayBuffer(), { contentType: file.type, upsert: false });

    if (error) return c.json({ success: false, error: error.message }, 500);

    const { data: urlData } = await supabase.storage
      .from("make-fcf30b1c-blog-videos")
      .createSignedUrl(fileName, 315360000);

    console.log(`✅ Uploaded video: ${fileName}`);
    return c.json({ success: true, fileName, url: urlData?.signedUrl });
  } catch (error) {
    console.error("Error uploading video:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-fcf30b1c/blog/delete/image/:fileName", async (c) => {
  try {
    const fileName = c.req.param("fileName");
    const { error } = await supabase.storage.from("make-fcf30b1c-blog-images").remove([fileName]);
    if (error) return c.json({ success: false, error: error.message }, 500);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-fcf30b1c/blog/delete/video/:fileName", async (c) => {
  try {
    const fileName = c.req.param("fileName");
    const { error } = await supabase.storage.from("make-fcf30b1c-blog-videos").remove([fileName]);
    if (error) return c.json({ success: false, error: error.message }, 500);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);