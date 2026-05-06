# GitHub & Deployment Guide

## ✅ Git Repository Setup - COMPLETED

Your code is now in a Git repository with:
- ✓ Initial commit created
- ✓ Branch: `main`
- ✓ .gitignore configured
- ✓ Deployment configs added (Vercel & Netlify)

## 📋 Next Steps

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and log in
2. Click the **+** icon in the top-right corner
3. Select **New repository**
4. Configure your repository:
   - **Repository name**: `veritas-eagles-website`
   - **Description**: "Professional website for Veritas-Eagles Communication & Services Ltd"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **Create repository**

### Step 2: Push Your Code to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
# Add the GitHub remote (replace YOUR-USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR-USERNAME/veritas-eagles-website.git

# Push your code to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/veritaseagles/veritas-eagles-website.git
git push -u origin main
```

You'll be prompted for your GitHub credentials. If you have 2FA enabled, you'll need to use a [Personal Access Token](https://github.com/settings/tokens) instead of your password.

### Step 3: Deploy to Vercel (Recommended)

#### Why Vercel?
- Free tier with custom domain support
- Automatic HTTPS/SSL certificates
- Automatic deployments from GitHub
- Easy domain configuration
- Fast global CDN

#### Deployment Steps:

1. **Sign up/Login to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up or log in with your GitHub account

2. **Import Your Repository**
   - Click **Add New Project**
   - Click **Import Git Repository**
   - Select your `veritas-eagles-website` repository
   - Click **Import**

3. **Configure Project**
   - **Framework Preset**: Vite
   - **Build Command**: `pnpm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `pnpm install`
   - Leave environment variables empty (none needed)
   - Click **Deploy**

4. **Wait for Deployment**
   - Vercel will build and deploy your site (takes 1-2 minutes)
   - You'll get a temporary URL like: `veritas-eagles-website.vercel.app`

### Step 4: Connect Your Custom Domain (veritaseagles.org)

#### In Vercel:

1. Go to your project dashboard
2. Click **Settings** → **Domains**
3. Enter `veritaseagles.org` and click **Add**
4. Also add `www.veritaseagles.org` (recommended)
5. Vercel will show you DNS records to add

#### In Your Domain Registrar (where you bought veritaseagles.org):

**Option A: Using A Records (Recommended)**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

**Option B: Using CNAME (Alternative)**
```
Type: CNAME
Name: @
Value: cname.vercel-dns.com
TTL: 3600

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

**Note**: DNS changes can take 24-48 hours to propagate, but usually complete within 1-2 hours.

### Step 5: Verify SSL Certificate

- Vercel automatically provisions SSL certificates
- Once DNS is configured, your site will be accessible at `https://veritaseagles.org`
- The "connection not secure" error will be resolved

---

## Alternative: Deploy to Netlify

If you prefer Netlify over Vercel:

1. Go to [netlify.com](https://netlify.com)
2. Sign up/login with GitHub
3. Click **Add new site** → **Import an existing project**
4. Select GitHub and authorize Netlify
5. Choose your `veritas-eagles-website` repository
6. Configuration (auto-detected):
   - **Build command**: `pnpm run build`
   - **Publish directory**: `dist`
7. Click **Deploy**
8. For custom domain: **Site settings** → **Domain management** → **Add custom domain**

---

## 🔄 Automatic Deployments

Both Vercel and Netlify support automatic deployments:
- Every time you push to the `main` branch, your site automatically rebuilds and deploys
- No manual intervention needed
- Usually completes in 1-2 minutes

---

## 🚀 Making Updates

After your initial deployment, to update your website:

```bash
# Make your changes to the code
# Stage your changes
git add .

# Commit your changes
git commit -m "Description of your changes"

# Push to GitHub (triggers automatic deployment)
git push origin main
```

---

## 📝 Quick Reference Commands

```bash
# Check repository status
git status

# View commit history
git log --oneline

# Create a new branch for testing
git checkout -b feature-branch-name

# Switch back to main branch
git checkout main

# Pull latest changes (if working with a team)
git pull origin main
```

---

## ✅ Deployment Checklist

- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel/Netlify account created
- [ ] Project deployed
- [ ] Custom domain added in Vercel/Netlify
- [ ] DNS records updated at domain registrar
- [ ] SSL certificate verified (HTTPS working)
- [ ] Test all pages and functionality on live site
- [ ] Test contact form submission
- [ ] Test blog creation and viewing
- [ ] Test admin authentication

---

## 🆘 Troubleshooting

### Issue: "Permission denied" when pushing to GitHub
**Solution**: Generate a Personal Access Token at https://github.com/settings/tokens and use it as your password.

### Issue: DNS not resolving after 24 hours
**Solution**: Check your DNS settings at your domain registrar. Ensure you're editing the correct domain and the records match Vercel's requirements.

### Issue: Build fails on Vercel/Netlify
**Solution**: Check the build logs. Most common issue is missing dependencies. Ensure `pnpm-lock.yaml` is committed to Git.

### Issue: 404 errors on page refresh
**Solution**: This is already handled by `vercel.json` and `netlify.toml` redirect rules. If still occurring, verify these files are committed.

### Issue: Environment variables
**Solution**: This project doesn't require any environment variables for basic functionality. The Supabase connection is already configured.

---

## 📞 Support

If you encounter any issues:
1. Check the build logs in Vercel/Netlify
2. Review the troubleshooting section above
3. Contact your domain registrar for DNS-specific issues

---

**Ready to go live!** Follow the steps above to get veritaseagles.org online with HTTPS. 🚀
