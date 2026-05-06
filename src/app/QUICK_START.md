# 🚀 Quick Start - Deploy in 10 Minutes

## The Fastest Way to Get Your Site Live

### Step 1: Download Everything (2 minutes)

**Right-click and "Save As" on each file in Figma Make, or copy the content:**

**Essential Files:**
1. `App.tsx`
2. `index.html`
3. `main.tsx`
4. `package.json` (create using the template below)
5. All files in `/components` folder
6. All files in `/components/ui` folder
7. `/components/figma/ImageWithFallback.tsx`
8. `/styles/globals.css`

---

### Step 2: Quick Setup (3 minutes)

**Open your terminal/command prompt:**

```bash
# 1. Create folder
mkdir veritas-eagles
cd veritas-eagles

# 2. Copy all your downloaded files here

# 3. Create package.json (copy content below)
```

**Create `package.json`:**
```json
{
  "name": "veritas-eagles",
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

**Create `vite.config.ts`:**
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()]
});
```

**Create `tsconfig.json`:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true
  },
  "include": ["."]
}
```

```bash
# 4. Install everything
npm install
```

---

### Step 3: Test Locally (1 minute)

```bash
npm run dev
```

Open http://localhost:5173 - Your site should be running! ✨

---

### Step 4: Deploy to Vercel (4 minutes)

**Option A: Using GitHub (Recommended)**

```bash
# 1. Initialize git
git init
git add .
git commit -m "Initial commit"

# 2. Create repo on GitHub (github.com/new)

# 3. Push code
git remote add origin https://github.com/YOUR_USERNAME/veritas-eagles.git
git push -u origin main
```

**Then:**
1. Go to https://vercel.com/signup (sign up with GitHub)
2. Click "Add New Project"
3. Import your GitHub repo
4. Click "Deploy" ✅

**Done!** Your site is live at `your-project.vercel.app`

---

**Option B: Vercel CLI (Even Faster)**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

**Done!** 🎉

---

## ✏️ Don't Forget:

1. **Replace placeholder text** in `/components/ContactPage.tsx`:
   - Phone number
   - Email address
   - Office address
   - Social media links

2. **Set up contact form:**
   - Use Formspree (https://formspree.io) - Free
   - Or just display contact info without form submission

3. **Add custom domain** (optional):
   - In Vercel dashboard → Settings → Domains
   - Add your domain (e.g., veritaseagles.com)
   - Update DNS as instructed

---

## 🎯 That's It!

You now have a live, professional website with:
- ✅ Beautiful animated hero slider
- ✅ Responsive design
- ✅ Professional branding
- ✅ Fast loading times
- ✅ Free hosting

**Your URL:** `https://your-project-name.vercel.app`

---

## 🆘 Need Help?

**If build fails:**
- Make sure all files are in the right folders
- Check that `package.json` is correct
- Ensure you ran `npm install`

**If styles are broken:**
- Verify `globals.css` exists in `/styles` folder
- Check that `main.tsx` imports it

**If images don't load:**
- Images use Unsplash - they should work
- Check internet connection
- Verify `ImageWithFallback.tsx` is in `/components/figma/`

---

## 📦 Backend Not Required!

Your site is **100% frontend** and works perfectly without a backend.

**Only add backend if you want:**
- Contact form to send emails
- User accounts/authentication
- Database storage
- Payment processing

For now, you can show contact info without a working form, or use Formspree (free & easy).

---

**Questions?** Check the full `DEPLOYMENT_GUIDE.md` for detailed instructions!
