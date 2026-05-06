# 🚀 SIMPLE DOWNLOAD INSTRUCTIONS - Version 10

## **EASIEST METHOD: Look for the Download/Export Button**

### In your Figma Make interface, look for ONE of these options:

1. **Top-right corner**: Look for these buttons:
   - 📥 **"Download"** button
   - 📤 **"Export"** button
   - 📦 **"Download ZIP"** button
   - <svg> **Menu icon (☰)** → then "Export" or "Download"

2. **Click it** and save the ZIP file to your laptop

3. **Extract the ZIP file** on your laptop

4. **Done!** You have all Version 10 files.

---

## After Extracting Files:

### Step 1: Open Terminal/Command Prompt

**Windows**: Press `Win + R`, type `cmd`, press Enter

**Mac**: Press `Cmd + Space`, type "terminal", press Enter

### Step 2: Navigate to Your Project Folder

```bash
cd Downloads/veritas-eagles-website
```

(Replace with your actual folder path)

### Step 3: Install Everything

```bash
npm install
```

Wait 2-3 minutes for installation to complete.

### Step 4: Run Your Website Locally

```bash
npm run dev
```

### Step 5: Open Browser

Go to: **http://localhost:5173**

**You should see your complete Veritas-Eagles website! 🎉**

---

## ⚠️ IF YOU DON'T SEE A DOWNLOAD BUTTON

**Option 1: Ask me to show you the complete code**

I can provide you with the exact code for every file. Just say:

- "Show me all the files I need to create"
- "Give me the complete code to copy-paste"

**Option 2: Create GitHub Repository**

1. Go to: https://github.com
2. Create account (if you don't have one)
3. Click "+" → "New repository"
4. Name it: `veritas-eagles-website`
5. In Figma Make, look for "Push to GitHub" option
6. Connect and push your code
7. Then download from GitHub

---

## What You Should See After npm run dev:

✅ VCCS Logo in header  
✅ Hero section with "VERITAS-EAGLES COMMUNICATIONS" title  
✅ 4 sliding background images (modern architecture)  
✅ Home, About, Services, Work, Contact navigation  
✅ About page with Richard as "Lead Strategist" with his photo  
✅ Contact page with phone numbers: 08146035283, 08060193402  
✅ Nigerian America Flag Football mentioned  
✅ Brand story about "Veritas" and "Eagles"

---

## Complete File List You Need (66 files total):

### Root Files (9 files):

1. `package.json`
2. `tsconfig.json`
3. `tsconfig.node.json`
4. `vite.config.ts`
5. `postcss.config.js`
6. `index.html`
7. `App.tsx`
8. `main.tsx`
9. `README.md`

### Styles (1 file):

10. `styles/globals.css`

### Main Components (7 files):

11. `components/Header.tsx` - With VCCS logo
12. `components/Footer.tsx`
13. `components/HomePage.tsx` - With hero slider
14. `components/AboutPage.tsx` - With Lead Strategist & brand story
15. `components/ContactPage.tsx` - With phone numbers
16. `components/ServicesPage.tsx`
17. `components/WorkPage.tsx`

### Figma Components (1 file):

18. `components/figma/ImageWithFallback.tsx`

### UI Components (48 files):

19-66. All components in `components/ui/` folder

### Images (2 files):

- VCCS Logo
- Richard Olatunde Photo

---

## Quick Commands Cheat Sheet

```bash
# Navigate to project
cd veritas-eagles-website

# Install dependencies (first time only)
npm install

# Run development server
npm run dev

# Stop server (in terminal)
Ctrl + C  (or Cmd + C on Mac)

# Build for production
npm run build

# Check everything is working
npm run preview
```

---

## Need Help Right Now?

**Tell me which method you prefer:**

1. **"I found the download button"** - Great! Follow the steps above after extracting

2. **"I can't find a download button"** - I'll give you all the code to copy-paste manually

3. **"Give me the GitHub method"** - I'll guide you through setting up GitHub

4. **"Just give me all the code"** - I'll provide every file's complete content

---

## File Size Check

After extracting, your folder should contain:

- **Before `npm install`**: ~5-10 MB (just source code)
- **After `npm install`**: ~500 MB - 1 GB (includes node_modules)

If it's much smaller, something is missing.

---

## Critical Files Checklist

Make sure you have these files (minimum):

```
✅ package.json
✅ vite.config.ts
✅ index.html
✅ main.tsx
✅ App.tsx
✅ components/HomePage.tsx (with hero slider)
✅ components/Header.tsx (with logo)
✅ components/AboutPage.tsx (with Lead Strategist)
✅ components/ContactPage.tsx (with phone numbers)
✅ styles/globals.css (with brand colors)
```

If you have these 10 files, you have the core of Version 10!

---

## Next Steps After Download

1. ✅ Verify locally (`npm run dev`)
2. ✅ Test all pages and features
3. ✅ Create backups (ZIP + Cloud storage)
4. ✅ Set up GitHub repository
5. ✅ Deploy to AWS EC2 or Vercel

---

**Ready to download? Which method are you using?**

1. Download button in Figma Make
2. GitHub export
3. Manual copy-paste (I'll provide code)
4. Other method

**Just tell me and I'll help you through it!**