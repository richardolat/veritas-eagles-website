# 🚀 Complete Supabase Setup for Your Website

Your Supabase credentials are now configured! Follow these steps to complete the setup.

---

## ✅ Step 1: Create Database Table (REQUIRED)

**This is the most important step!** Your blog, contact form, and content uploads need this table.

### In Supabase Dashboard:

1. **Go to your Supabase project**: https://supabase.com/dashboard
2. **Click "SQL Editor"** in the left sidebar (looks like `</>`)
3. **Click "New query"** button (top right)
4. **Copy and paste this ENTIRE SQL code**:

```sql
-- Create the main key-value store table for all content
CREATE TABLE IF NOT EXISTS kv_store_fcf30b1c (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster searches
CREATE INDEX IF NOT EXISTS idx_kv_store_key ON kv_store_fcf30b1c(key);

-- Create index for date queries
CREATE INDEX IF NOT EXISTS idx_kv_store_created ON kv_store_fcf30b1c(created_at);

-- Enable Row Level Security
ALTER TABLE kv_store_fcf30b1c ENABLE ROW LEVEL SECURITY;

-- Allow public to READ all data (for visitors viewing blog)
CREATE POLICY "Allow public read access" ON kv_store_fcf30b1c
  FOR SELECT
  TO anon
  USING (true);

-- Allow service role FULL ACCESS (for admin creating blog posts)
CREATE POLICY "Allow service role full access" ON kv_store_fcf30b1c
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Create function to auto-update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_kv_store_updated_at 
  BEFORE UPDATE ON kv_store_fcf30b1c 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();
```

5. **Click "Run"** button (or press F5)
6. **You should see**: ✅ **"Success. No rows returned"**

---

## ✅ Step 2: Set Up Storage for Images/Videos (OPTIONAL)

If you want to store images and videos in Supabase instead of using Base64:

### Create Storage Bucket:

1. Click **"Storage"** in left sidebar
2. Click **"New bucket"** button
3. Configure:
   - **Name**: `blog-media`
   - **Public bucket**: ✅ **ON** (so images can be viewed)
   - **File size limit**: 50MB (good for images/videos)
   - **Allowed MIME types**: Leave empty (allows all)
4. Click **"Create bucket"**

### Set Storage Policies:

1. Click on your `blog-media` bucket
2. Click **"Policies"** tab
3. Click **"New Policy"**
4. Select **"For full customization"**
5. **Policy name**: `Public Read Access`
6. **Policy definition**: 
   ```sql
   (bucket_id = 'blog-media'::text)
   ```
7. **Allowed operations**: Check ✅ **SELECT**
8. **Target roles**: **public**
9. Click **"Review"** then **"Save policy"**

10. Create another policy for uploads:
    - **Policy name**: `Authenticated Upload`
    - **Allowed operations**: Check ✅ **INSERT**, ✅ **UPDATE**, ✅ **DELETE**
    - **Target roles**: **authenticated** (or public if you want anyone to upload)
    - Click **"Save policy"**

---

## ✅ Step 3: Your Website is Ready!

### 🎨 **Admin Access:**
- **URL**: Your website URL + `/#admin`
- **Access Code**: `VERITAS2025`
- **What you can do**:
  - Create blog posts with unlimited images
  - Upload videos
  - Edit existing posts
  - Delete posts
  - Publish/unpublish content

### 📝 **Blog Features:**
- Full rich text editor
- Multiple image uploads per post
- Categories and tags
- Social sharing (WhatsApp, X, LinkedIn, Facebook, Email)
- Unique URLs for each post: `yoursite.com/blogpost/{post-id}`
- Newsletter subscription

### 📧 **Contact Form:**
- Sends emails to: `leadstrategist@veritaseagles.org`
- Stores submissions in database
- Spam protection

---

## 🔍 SEO & Analytics - Already Configured!

### ✅ **Google Analytics**: 
- **Tracking ID**: G-TD4SYRWNZ5 (already in your HTML)
- **Status**: Active and tracking
- **Dashboard**: https://analytics.google.com

### ✅ **SEO Features Already Set Up**:
1. **Meta Tags**: Title, description, keywords
2. **Open Graph**: Facebook, LinkedIn previews
3. **Twitter Cards**: X (Twitter) previews
4. **Structured Data**: JSON-LD for Google
5. **Sitemap**: `/public/sitemap.xml`
6. **Robots.txt**: `/public/robots.txt`
7. **Canonical URLs**: Prevents duplicate content
8. **Geographic Tags**: Set for Lagos, Nigeria

### 📊 **To View Analytics**:
1. Go to https://analytics.google.com
2. Select your property
3. View real-time traffic, page views, user behavior

---

## 🎥 **How to Upload Videos**

### Option 1: YouTube Embed (Recommended)
1. Upload video to YouTube
2. Click "Share" → "Embed"
3. Copy the embed code
4. Paste in blog post editor

### Option 2: Supabase Storage
1. Go to Supabase → Storage → `blog-media`
2. Click "Upload file"
3. Select your video
4. After upload, click the "..." menu → "Get URL"
5. Copy the public URL
6. Use in your blog post with HTML:
   ```html
   <video controls width="100%">
     <source src="YOUR_VIDEO_URL" type="video/mp4">
   </video>
   ```

### Option 3: External Services
- **Vimeo**: Upload → Share → Embed
- **Wistia**: Better for business videos
- **Cloudinary**: Video hosting with transformations

---

## 🧪 **Test Your Setup**

### Test 1: Create a Blog Post
1. Go to `/#admin`
2. Enter access code: `VERITAS2025`
3. Click "Create New Post"
4. Add title, content, images
5. Click "Publish"
6. View on blog page

### Test 2: Check Database
1. Go to Supabase → Table Editor
2. Select `kv_store_fcf30b1c` table
3. You should see your blog post data

### Test 3: Contact Form
1. Go to Contact page
2. Fill out form
3. Submit
4. Check your email: leadstrategist@veritaseagles.org

### Test 4: Social Sharing
1. Open a blog post
2. Click any social share button
3. Verify it opens correct platform with your content

---

## 📱 **Mobile Responsiveness**

Your website is already mobile-optimized:
- ✅ Responsive design (works on all screen sizes)
- ✅ Touch-friendly navigation
- ✅ Mobile menu
- ✅ Optimized images
- ✅ Fast loading

---

## 🔐 **Security Features**

Already configured:
- ✅ Row Level Security (RLS) on database
- ✅ Admin authentication
- ✅ HTTPS ready
- ✅ XSS protection
- ✅ SQL injection prevention

---

## 📈 **SEO Optimization Checklist**

### ✅ Already Done:
- [x] Google Analytics installed
- [x] Meta tags configured
- [x] Open Graph tags
- [x] Twitter Cards
- [x] Structured Data (JSON-LD)
- [x] Sitemap.xml
- [x] Robots.txt
- [x] Mobile responsive
- [x] Fast loading
- [x] Clean URLs
- [x] Alt text for images

### 🎯 What You Should Do:
1. **Submit sitemap to Google**:
   - Go to https://search.google.com/search-console
   - Add your website
   - Submit sitemap: `yoursite.com/sitemap.xml`

2. **Create quality content**:
   - Regular blog posts
   - Use relevant keywords
   - Add images with alt text
   - Internal linking

3. **Social media integration**:
   - Share blog posts on social media
   - Encourage engagement
   - Build backlinks

---

## 🆘 **Troubleshooting**

### Issue: Can't create blog posts
**Solution**: 
1. Check SQL ran successfully
2. Verify table exists in Supabase → Table Editor
3. Clear browser cache

### Issue: Images not uploading
**Solution**:
1. Check file size (max 5MB for Base64)
2. Use storage bucket for larger files
3. Check browser console for errors

### Issue: Contact form not sending
**Solution**:
1. Verify email: leadstrategist@veritaseagles.org
2. Check spam folder
3. View submissions in database

---

## 🎉 **You're All Set!**

Your website now has:
- ✅ Supabase database connected
- ✅ Admin panel working
- ✅ Blog platform with images/videos
- ✅ Contact form
- ✅ SEO optimized
- ✅ Google Analytics tracking
- ✅ Mobile responsive
- ✅ Social sharing

### 🚀 **Next Steps:**
1. Run the SQL to create the database table
2. Test admin login with `VERITAS2025`
3. Create your first blog post
4. Share on social media!

---

**Need Help?** Check the Supabase dashboard logs: Settings → Logs
