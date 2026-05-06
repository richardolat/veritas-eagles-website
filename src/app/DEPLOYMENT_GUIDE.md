# Veritas-Eagles Website Deployment Guide

## 🚀 How to Deploy Your Website to Vercel

### OPTION 1: Download & Deploy (Recommended)

---

## Step 1: Download All Files

You need to download these files from the current project:

### **Root Files**
- `/App.tsx` - Main app component
- `/index.html` - HTML entry point
- `/package.json` - Dependencies list
- `/tsconfig.json` - TypeScript config
- `/vite.config.ts` - Build configuration
- `/postcss.config.js` - PostCSS config
- `/tailwind.config.ts` - Tailwind config (if exists)

### **Styles**
- `/styles/globals.css` - Global styles and Tailwind

### **Components**
- `/components/HomePage.tsx`
- `/components/AboutPage.tsx`
- `/components/ServicesPage.tsx`
- `/components/WorkPage.tsx`
- `/components/ContactPage.tsx`
- `/components/Header.tsx`
- `/components/Footer.tsx`

### **UI Components (ShadCN)** - Copy the entire `/components/ui` folder
- `/components/ui/button.tsx`
- `/components/ui/card.tsx`
- `/components/ui/input.tsx`
- `/components/ui/textarea.tsx`
- `/components/ui/label.tsx`
- All other UI components

### **Special Components**
- `/components/figma/ImageWithFallback.tsx`

---

## Step 2: Set Up Local Project

### **Prerequisites:**
- Install **Node.js** (v18 or higher): https://nodejs.org/
- Install **Git** (optional but recommended): https://git-scm.com/

### **Create Project Folder:**

```bash
# Create a new folder for your project
mkdir veritas-eagles-website
cd veritas-eagles-website

# Initialize a new project (if starting fresh)
npm init -y
```

---

## Step 3: Create Required Files

### **1. Create `package.json`:**

```json
{
  "name": "veritas-eagles-website",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "latest",
    "motion": "latest",
    "sonner": "^2.0.3",
    "class-variance-authority": "latest",
    "clsx": "latest",
    "tailwind-merge": "latest"
  },
  "devDependencies": {
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.6.2",
    "vite": "^5.4.11",
    "tailwindcss": "^4.0.0",
    "postcss": "^8.4.49",
    "autoprefixer": "^10.4.20"
  }
}
```

### **2. Create `vite.config.ts`:**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
```

### **3. Create `tsconfig.json`:**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["."],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### **4. Create `tsconfig.node.json`:**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

### **5. Create `postcss.config.js`:**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### **6. Create `index.html`:**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Veritas-Eagles Communications & Services Ltd - Strategic PR and Communications Firm in Nigeria" />
    <title>Veritas-Eagles Communications & Services Ltd</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
```

### **7. Create `main.tsx`:**

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

---

## Step 4: Copy All Your Component Files

Copy all the files listed in Step 1 into your project folder, maintaining the same folder structure:

```
veritas-eagles-website/
├── index.html
├── main.tsx
├── App.tsx
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── postcss.config.js
├── components/
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   ├── ServicesPage.tsx
│   ├── WorkPage.tsx
│   ├── ContactPage.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── ... (all other UI components)
└── styles/
    └── globals.css
```

---

## Step 5: Install Dependencies

Open your terminal in the project folder and run:

```bash
npm install
```

This will install all required packages (React, Tailwind, Motion, Lucide icons, etc.)

---

## Step 6: Test Locally

Before deploying, test that everything works:

```bash
npm run dev
```

Open your browser to `http://localhost:5173` and verify the site works correctly.

---

## Step 7: Deploy to Vercel

### **Method A: Using Vercel CLI (Fastest)**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **veritas-eagles-website**
- In which directory is your code? **./**
- Want to modify settings? **N**

4. **Deploy to Production:**
```bash
vercel --prod
```

---

### **Method B: Using Vercel Dashboard (Easier for Beginners)**

1. **Push to GitHub:**
   - Create a new repository on GitHub
   - Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/veritas-eagles-website.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to https://vercel.com
   - Sign up/Login (use GitHub account)
   - Click **"Add New Project"**
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project
   - Click **"Deploy"**

3. **Done!** Vercel will build and deploy your site automatically

---

## Step 8: Custom Domain (Optional)

### **After Deployment:**

1. Go to your project in Vercel Dashboard
2. Click **"Settings"** → **"Domains"**
3. Add your custom domain (e.g., `veritaseagles.com`)
4. Follow Vercel's instructions to update your DNS settings
5. Common DNS providers: Namecheap, GoDaddy, Cloudflare

---

## 🔌 BACKEND REQUIREMENTS

### **Current Status: No Backend Needed!**

Your website is currently **100% frontend** and doesn't need a backend. However:

### **What Works Without Backend:**
✅ All pages and navigation
✅ Image sliders and animations
✅ Responsive design
✅ All content display

### **What Needs Backend:**
❌ Contact form submissions (currently won't send emails)
❌ Data storage
❌ User authentication (if you add it later)

---

## 📧 Adding Contact Form Backend (Optional)

### **Option 1: Vercel Contact Form (Free & Easy)**

Use **Formspree** or **Getform**:

**In `/components/ContactPage.tsx`, update form:**

```typescript
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <input type="text" name="name" required />
  <input type="email" name="email" required />
  <textarea name="message" required></textarea>
  <button type="submit">Send</button>
</form>
```

**Setup:**
1. Go to https://formspree.io (free plan available)
2. Create a form
3. Get your form ID
4. Replace `YOUR_FORM_ID` in the code above

---

### **Option 2: Vercel Serverless Functions**

Create `/api/contact.ts`:

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  // Add your email sending logic here using:
  // - SendGrid
  // - Resend
  // - Nodemailer with Gmail

  return res.status(200).json({ success: true });
}
```

---

### **Option 3: Use Supabase (Database + Auth)**

If you need to store form submissions:

1. Create account at https://supabase.com
2. Create a new project
3. Create a table for form submissions
4. Use Supabase client in your React app

---

## 📝 IMPORTANT: Before Going Live

### **1. Replace Placeholder Content:**
- [ ] Add your actual phone number
- [ ] Add your email address
- [ ] Add your office address
- [ ] Add social media links
- [ ] Add emergency hotline number

### **2. Update SEO:**

In `index.html`:
```html
<title>Veritas-Eagles Communications | Strategic PR Firm Nigeria</title>
<meta name="description" content="Leading PR and Strategic Communications firm in Nigeria. Media relations, digital marketing, crisis management." />
<meta name="keywords" content="PR firm Nigeria, communications Nigeria, media relations, Richard Olatunde" />
```

### **3. Add Analytics:**

Add Google Analytics to track visitors:
```html
<!-- Add to index.html <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### **4. Test Everything:**
- [ ] All navigation links work
- [ ] All buttons function correctly
- [ ] Images load properly
- [ ] Forms work (if backend added)
- [ ] Mobile responsive
- [ ] Page load speed is good

---

## 🆘 Troubleshooting

### **Build Fails on Vercel:**
- Check that all imports are correct
- Ensure all dependencies are in `package.json`
- Make sure TypeScript has no errors: `npm run build`

### **Images Not Loading:**
- Verify Unsplash URLs are accessible
- Check image component imports
- Ensure `ImageWithFallback.tsx` exists

### **Styling Issues:**
- Verify `globals.css` is imported in `main.tsx`
- Check that Tailwind CSS is properly configured
- Ensure all UI components exist in `/components/ui`

### **Contact Form:**
- Set up Formspree or alternative
- Or remove form temporarily and just show contact info

---

## 💰 Costs Breakdown

### **Free:**
- Vercel hosting (free tier is generous)
- GitHub repository (public)
- Formspree (100 submissions/month)
- Unsplash images

### **Paid (Optional):**
- Custom domain: ~$10-15/year
- Formspree Pro: $10/month (unlimited submissions)
- Vercel Pro: $20/month (if you need more)
- Email service (SendGrid, etc.): Varies

---

## ✅ Quick Start Checklist

- [ ] Install Node.js
- [ ] Create project folder
- [ ] Copy all files from Figma Make
- [ ] Create `package.json` and config files
- [ ] Run `npm install`
- [ ] Test with `npm run dev`
- [ ] Push to GitHub
- [ ] Deploy to Vercel
- [ ] Add custom domain (optional)
- [ ] Set up contact form backend
- [ ] Replace placeholder content
- [ ] Add analytics
- [ ] Go live! 🚀

---

## 📚 Helpful Resources

- **Vercel Docs:** https://vercel.com/docs
- **Vite Docs:** https://vitejs.dev
- **React Docs:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com
- **Formspree:** https://formspree.io
- **Supabase:** https://supabase.com

---

## 🎉 You're Ready to Deploy!

Follow these steps and your beautiful Veritas-Eagles website will be live on the internet. If you run into any issues, check the troubleshooting section or consult the documentation links above.

**Your website will be accessible at:**
- `your-project-name.vercel.app` (free Vercel subdomain)
- Or your custom domain once configured

Good luck! 🚀
