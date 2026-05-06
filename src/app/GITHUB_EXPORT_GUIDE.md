# GitHub Export Guide - Veritas Eagles Website

## 📋 Quick Overview
This guide will help you export your complete Veritas Eagles Communication & Services Ltd website to GitHub.

## 🚀 Step-by-Step Export Process

### Option 1: Using GitHub Desktop (Easiest)

1. **Download Your Project Files**
   - Download all project files from Figma Make to your local computer
   - Keep the folder structure intact

2. **Install GitHub Desktop**
   - Download from: https://desktop.github.com/
   - Install and sign in with your GitHub account

3. **Create New Repository**
   - Open GitHub Desktop
   - Click "File" → "New Repository"
   - Repository Name: `veritas-eagles-website`
   - Description: `Professional website for Veritas-Eagles Communication & Services Ltd`
   - Local Path: Choose where to save your repository
   - Check "Initialize this repository with a README"
   - Click "Create Repository"

4. **Copy Your Files**
   - Copy all your downloaded project files into the newly created repository folder
   - GitHub Desktop will automatically detect the changes

5. **Commit and Push**
   - In GitHub Desktop, you'll see all your files listed
   - Add a commit message: "Initial commit - Veritas Eagles website"
   - Click "Commit to main"
   - Click "Publish repository" to push to GitHub
   - Choose whether to make it public or private
   - Click "Publish Repository"

### Option 2: Using Command Line (Advanced)

1. **Download Your Project Files**
   - Download all files to a folder (e.g., `veritas-eagles-website`)

2. **Open Terminal/Command Prompt**
   - Navigate to your project folder:
     ```bash
     cd path/to/veritas-eagles-website
     ```

3. **Initialize Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Veritas Eagles website"
   ```

4. **Create GitHub Repository**
   - Go to https://github.com/new
   - Repository name: `veritas-eagles-website`
   - Description: `Professional website for Veritas-Eagles Communication & Services Ltd`
   - Choose Public or Private
   - DO NOT initialize with README (you already have files)
   - Click "Create repository"

5. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/veritas-eagles-website.git
   git branch -M main
   git push -u origin main
   ```

## 📁 Essential Files Included

### Core Application Files
- `/App.tsx` - Main application component with routing
- `/main.tsx` - Application entry point
- `/index.html` - HTML template

### Page Components
- `/components/HomePage.tsx` - Landing page with hero carousel
- `/components/AboutPage.tsx` - About us page
- `/components/ServicesPage.tsx` - Services showcase
- `/components/WorkPage.tsx` - Case studies and client work
- `/components/BlogPage.tsx` - Insight Hub blog platform
- `/components/ContactPage.tsx` - Contact form
- `/components/Header.tsx` - Navigation header
- `/components/Footer.tsx` - Footer with links

### Blog System (localStorage-based)
- `/components/BlogPostView.tsx` - Individual blog post viewer
- `/components/BlogPostEditor.tsx` - Blog post creation/editing
- `/components/BlogManagement.tsx` - Admin blog management
- `/utils/seedBlogPosts.ts` - Blog post seeding utility
- `/utils/publishNCUStory.ts` - NCU story data

### Admin/Auth Components
- `/components/AdminLoginPage.tsx` - Admin login
- `/components/AdminDashboard.tsx` - Admin dashboard
- `/components/AdminSignup.tsx` - Admin registration
- `/components/SimpleAdminAccess.tsx` - Access control
- `/components/AuthContext.tsx` - Authentication context
- `/components/ForgotPassword.tsx` - Password recovery
- `/components/ResetPassword.tsx` - Password reset

### UI Components (from shadcn/ui)
- `/components/ui/` - Complete UI component library
- Custom icons: `x-icon.tsx`, `whatsapp-icon.tsx`

### Configuration Files
- `/package.json` - Dependencies and scripts
- `/tsconfig.json` - TypeScript configuration
- `/vite.config.ts` - Vite build configuration
- `/postcss.config.js` - PostCSS configuration
- `/styles/globals.css` - Global styles and Tailwind config

### SEO & Public Files
- `/public/robots.txt` - Search engine directives
- `/public/sitemap.xml` - Site structure for SEO
- `/veritas_eagles_logo.svg` - Company logo

### Documentation
- Multiple setup and deployment guides
- Blog platform documentation
- SEO optimization guides
- Contact form setup instructions

## 🔒 Important: Create .gitignore File

Before pushing to GitHub, create a `.gitignore` file in your project root:

```gitignore
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Production
dist/
build/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Cache
.cache/
*.tsbuildinfo
```

## 📝 Recommended README.md Content

Create a `README.md` file in your project root:

```markdown
# Veritas-Eagles Communication & Services Ltd

Professional website for Veritas-Eagles Communication & Services Ltd, a leading Nigerian PR and strategic communications firm.

## 🌟 Features

- **Comprehensive Service Showcase**: Media relations, digital/social media management, political communications, crisis management, and startup advisory
- **Insight Hub Blog Platform**: Full-featured blog with social sharing, comments, and newsletter subscription
- **Client Portfolio**: Showcasing work with Nigerian America Flag Football (NAFA)
- **Admin Dashboard**: Secure admin panel for blog management
- **SEO Optimized**: Complete meta tags, sitemap, and robots.txt
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Brand Consistency**: Professional design using brand colors and typography

## 🎨 Brand Colors

- Navy Blue: #0A3D62
- Teal Blue: #3C6382
- Light Aqua: #82CCDD
- Neutral: #F5F7FA

## 🚀 Quick Start

1. Clone the repository
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Build for production: `npm run build`

## 🔐 Admin Access

Admin panel accessible at:
- `/admin-login` - Admin login
- `/blog-management` - Blog management (requires authentication)

Access code: VERITAS2025

## 📧 Contact

Email: leadstrategist@veritaseagles.org
Website: https://veritaseagles.org

## 📄 License

Copyright © 2024 Veritas-Eagles Communication & Services Ltd. All rights reserved.
```

## ✅ Pre-Push Checklist

Before pushing to GitHub, verify:

- [ ] All files are downloaded
- [ ] `.gitignore` file is created
- [ ] `README.md` is created
- [ ] No sensitive data (API keys, passwords) in code
- [ ] `package.json` has correct project name and description
- [ ] All documentation files are included
- [ ] Images and assets are included

## 🌐 After Pushing to GitHub

### Deploy to Vercel (Recommended)

1. Go to https://vercel.com/
2. Sign in with your GitHub account
3. Click "New Project"
4. Import your `veritas-eagles-website` repository
5. Configure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add environment variables (if any)
7. Click "Deploy"
8. Your site will be live at: `your-project.vercel.app`
9. Add custom domain: `veritaseagles.org`

### Deploy to Netlify (Alternative)

1. Go to https://netlify.com/
2. Sign in with your GitHub account
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub and select your repository
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"
7. Add custom domain in site settings

## 🔄 Making Updates After Initial Push

### Using GitHub Desktop
1. Make changes to your files
2. Open GitHub Desktop
3. Review changes
4. Add commit message describing changes
5. Click "Commit to main"
6. Click "Push origin"

### Using Command Line
```bash
git add .
git commit -m "Description of changes"
git push origin main
```

## 📚 Additional Resources

- [GitHub Documentation](https://docs.github.com/)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

## 🆘 Troubleshooting

### Issue: Git not installed
**Solution**: Download and install Git from https://git-scm.com/

### Issue: GitHub authentication failed
**Solution**: 
- Use GitHub Desktop for easier authentication
- Or set up SSH key: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### Issue: Files too large
**Solution**: 
- Make sure `.gitignore` excludes `node_modules/`
- Use Git LFS for large files: https://git-lfs.github.com/

## ✨ Project Structure

```
veritas-eagles-website/
├── components/          # React components
│   ├── ui/             # UI component library
│   └── figma/          # Figma-specific components
├── utils/              # Utility functions
├── styles/             # Global styles
├── public/             # Static assets
├── supabase/           # Supabase configuration
├── imports/            # Imported assets
├── App.tsx             # Main app component
├── main.tsx            # Entry point
├── index.html          # HTML template
└── package.json        # Dependencies

```

## 🎯 Next Steps

1. Export to GitHub following this guide
2. Deploy to Vercel/Netlify
3. Configure custom domain (veritaseagles.org)
4. Set up Google Search Console
5. Monitor site performance
6. Regular content updates to Insight Hub

---

**Need Help?** 
- GitHub Support: https://support.github.com/
- Vercel Support: https://vercel.com/support
- Netlify Support: https://www.netlify.com/support/
