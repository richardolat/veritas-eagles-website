# Deploy Veritas Eagles Website - Make It Live! 🚀

## ⚠️ Error Explained

**"The connection for this site is not secure" / "uses an unsupported protocol"**

This means:
- Your domain `veritaseagles.org` is registered
- BUT the website files are NOT deployed to a web server yet
- The domain doesn't know where to find your website

## ✅ Solution: Deploy Your Website (Step-by-Step)

You need to:
1. Deploy your website to a hosting service (Vercel or Netlify)
2. Connect your domain to the hosting service
3. SSL certificate will be automatically added (HTTPS/secure)

---

## 🎯 DEPLOYMENT METHOD 1: Vercel (Recommended - Easiest)

### Step 1: Push to GitHub First
Follow the `/GITHUB_EXPORT_GUIDE.md` to push your code to GitHub.

### Step 2: Deploy to Vercel

#### A. Create Vercel Account
1. Go to: https://vercel.com/signup
2. Click **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub

#### B. Deploy Your Website
1. Click **"Add New..."** → **"Project"**
2. Click **"Import Git Repository"**
3. Find and select: `veritas-eagles-website`
4. Click **"Import"**

#### C. Configure Build Settings
Vercel will auto-detect Vite. Verify these settings:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

5. Click **"Deploy"**
6. Wait 2-3 minutes for deployment to complete ✨

#### D. Your Site is Live! (Temporary URL)
You'll get a URL like: `veritas-eagles-website.vercel.app`

**Test it first** - Click the URL to verify everything works!

### Step 3: Connect Your Custom Domain (veritaseagles.org)

#### A. Add Domain in Vercel
1. In your Vercel project, go to **"Settings"** → **"Domains"**
2. Enter: `veritaseagles.org`
3. Click **"Add"**
4. Also add: `www.veritaseagles.org` (repeat process)

#### B. Get DNS Configuration
Vercel will show you the DNS records you need to add. It will look like:

**For veritaseagles.org:**
```
Type: A
Name: @
Value: 76.76.19.19
```

**For www.veritaseagles.org:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### C. Update DNS Records at Your Domain Registrar

**Where did you buy veritaseagles.org?** (Common registrars: Namecheap, GoDaddy, Cloudflare, Google Domains)

1. **Login to your domain registrar** (where you bought veritaseagles.org)
2. Find **"DNS Management"** or **"DNS Settings"**
3. **Delete any existing A or CNAME records** for @ and www
4. **Add the new records** Vercel provided:

   **Record 1:**
   - Type: `A`
   - Host/Name: `@` (or leave blank)
   - Value: `76.76.19.19`
   - TTL: `3600` (or automatic)

   **Record 2:**
   - Type: `CNAME`
   - Host/Name: `www`
   - Value: `cname.vercel-dns.com`
   - TTL: `3600` (or automatic)

5. **Save changes**

#### D. Wait for DNS Propagation
- **Initial wait**: 5-10 minutes
- **Full propagation**: Up to 48 hours (usually much faster)
- Check status: https://www.whatsmydns.net/#A/veritaseagles.org

#### E. SSL Certificate (Automatic!)
- Vercel automatically creates FREE SSL certificate
- Your site will have HTTPS (secure padlock 🔒)
- This happens automatically once DNS is verified

### Step 4: Verify It's Working

After DNS propagates, visit:
- ✅ `https://veritaseagles.org` - Should work!
- ✅ `https://www.veritaseagles.org` - Should work!
- ✅ Secure padlock 🔒 in browser

---

## 🎯 DEPLOYMENT METHOD 2: Netlify (Alternative)

### Step 1: Push to GitHub First
Follow the `/GITHUB_EXPORT_GUIDE.md`

### Step 2: Deploy to Netlify

#### A. Create Netlify Account
1. Go to: https://app.netlify.com/signup
2. Click **"GitHub"** to sign up with GitHub
3. Authorize Netlify

#### B. Deploy Your Site
1. Click **"Add new site"** → **"Import an existing project"**
2. Click **"GitHub"**
3. Find and select: `veritas-eagles-website`
4. Configure build settings:

```
Build command: npm run build
Publish directory: dist
```

5. Click **"Deploy site"**
6. Wait 2-3 minutes ✨

#### C. Your Site is Live! (Temporary URL)
You'll get a URL like: `random-name-123456.netlify.app`

### Step 3: Connect Custom Domain

#### A. Add Domain in Netlify
1. Go to **"Site settings"** → **"Domain management"**
2. Click **"Add custom domain"**
3. Enter: `veritaseagles.org`
4. Click **"Verify"**
5. Click **"Add domain"**

#### B. Configure DNS
Netlify will provide DNS records:

**Option 1: Use Netlify DNS (Recommended)**
1. Click **"Set up Netlify DNS"**
2. Netlify will show nameservers like:
   ```
   dns1.p03.nsone.net
   dns2.p03.nsone.net
   dns3.p03.nsone.net
   dns4.p03.nsone.net
   ```
3. Go to your domain registrar
4. Find **"Nameservers"** settings
5. Replace existing nameservers with Netlify's
6. Save changes

**Option 2: External DNS**
Add these records at your domain registrar:
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: [your-site].netlify.app
```

#### C. SSL Certificate (Automatic!)
- Netlify automatically provisions FREE SSL
- HTTPS enabled automatically
- Wait 1-2 minutes after DNS verification

### Step 4: Verify
Visit `https://veritaseagles.org` - Should work! 🎉

---

## 🔍 TROUBLESHOOTING

### Issue: "Site can't be reached" or "DNS_PROBE_FINISHED_NXDOMAIN"
**Solution:**
- DNS records not updated yet
- Wait 10-30 minutes and try again
- Check DNS propagation: https://www.whatsmydns.net/

### Issue: "Not Secure" warning persists
**Solution:**
- Wait for SSL certificate provisioning (5-10 minutes)
- Force HTTPS in Vercel/Netlify settings
- Clear browser cache

### Issue: Vercel/Netlify says "Domain already in use"
**Solution:**
- Domain might be configured on another account
- Check if you have multiple Vercel/Netlify accounts
- Remove domain from old project first

### Issue: Website shows 404 or blank page
**Solution:**
- Check build logs in Vercel/Netlify
- Ensure `dist` is the output directory
- Verify `npm run build` works locally

### Issue: Blog posts missing after deployment
**Solution:**
- Blog posts are stored in browser localStorage
- They won't transfer between devices
- You need to recreate them on the live site
- Go to `/blog-management` on live site and re-add posts

### Issue: Contact form not working
**Solution:**
- Web3Forms should work automatically
- Check browser console for errors
- Verify form access key in code

---

## 📋 DEPLOYMENT CHECKLIST

Before deploying:
- [ ] Code pushed to GitHub
- [ ] `.gitignore` file in place (excludes node_modules)
- [ ] Build works locally (`npm run build`)
- [ ] All pages work locally

During deployment:
- [ ] Hosting service selected (Vercel or Netlify)
- [ ] Repository imported
- [ ] Build settings configured correctly
- [ ] Deployment successful (test temp URL)

After deployment:
- [ ] Custom domain added in hosting service
- [ ] DNS records updated at domain registrar
- [ ] DNS propagation verified
- [ ] SSL certificate active (HTTPS works)
- [ ] All pages accessible
- [ ] Blog posts re-created on live site
- [ ] Contact form tested
- [ ] Mobile responsiveness checked

---

## 🎯 QUICK START (If You Haven't Used GitHub Yet)

### Don't have GitHub account?

**FASTEST METHOD - Direct Deploy to Netlify (No GitHub needed):**

1. **Download your project files** from Figma Make
2. **Create Netlify account**: https://app.netlify.com/signup
3. **Drag & Drop Deploy**:
   - Go to: https://app.netlify.com/drop
   - Drag your `dist` folder (after running `npm run build` locally)
   - Your site is live instantly!
4. **Add custom domain** (follow Step 3 above)

**Note:** This method requires rebuilding and re-uploading for updates. GitHub method is better for ongoing changes.

---

## 🌍 WHERE TO BUY DOMAIN (If you don't have veritaseagles.org yet)

Popular domain registrars:
- **Namecheap**: https://www.namecheap.com (Recommended)
- **Google Domains**: https://domains.google
- **Cloudflare**: https://www.cloudflare.com/products/registrar/
- **GoDaddy**: https://www.godaddy.com

**Cost:** Usually $10-15/year for .org domains

---

## ⚡ AFTER YOUR SITE IS LIVE

### Re-add Blog Posts
Since blog posts are in localStorage, you need to recreate them on the live site:

1. Visit `https://veritaseagles.org/admin-login`
2. Enter access code: `VERITAS2025`
3. Go to "Blog Management"
4. Create the 3 blog posts again:
   - New City University Holds Maiden Matriculation
   - From Headline to Historic
   - Grassroots Meets Loyalists
5. Upload images for each post

### Enable Google Search Console
1. Go to: https://search.google.com/search-console
2. Add property: `veritaseagles.org`
3. Verify ownership (Vercel/Netlify can help with this)
4. Submit sitemap: `https://veritaseagles.org/sitemap.xml`

### Test Everything
- [ ] All navigation links work
- [ ] Hero carousel rotates
- [ ] Services page displays correctly
- [ ] About page shows team info
- [ ] Work page shows NAFA case study
- [ ] Blog posts load and share correctly
- [ ] Contact form sends emails
- [ ] Footer links work
- [ ] Mobile responsive
- [ ] HTTPS/SSL active

---

## 🆘 NEED HELP?

### Vercel Support
- Documentation: https://vercel.com/docs
- Support: https://vercel.com/support
- Discord: https://vercel.com/discord

### Netlify Support
- Documentation: https://docs.netlify.com
- Support: https://www.netlify.com/support/
- Community: https://answers.netlify.com

### Domain Registrar Support
Check your registrar's help center for DNS configuration guides.

---

## 🎉 SUCCESS!

Once deployed, your website will be:
- ✅ Live at `https://veritaseagles.org`
- ✅ Secure with SSL/HTTPS (padlock icon)
- ✅ Fast and globally accessible
- ✅ Automatically backed up
- ✅ Easy to update (push to GitHub = auto-deploy)

**Your professional PR firm website is now live for the world to see!** 🌟

---

**Need to make changes?**
1. Edit files locally or in GitHub
2. Commit and push changes
3. Vercel/Netlify auto-deploys in 2-3 minutes
4. Changes are live!

**Total time from start to live website: 30-60 minutes** ⚡
