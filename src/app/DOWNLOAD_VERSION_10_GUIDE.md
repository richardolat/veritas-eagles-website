# Download Version 10 - Complete Website Files

This guide will help you download ALL Version 10 files to your laptop with everything intact.

---

## Method 1: Download All Files as ZIP (Recommended - Easiest)

### Step 1: Create a GitHub Repository (Fastest Way)

1. **Go to GitHub**: https://github.com
2. **Create a new repository**:
   - Click the "+" icon → "New repository"
   - Name: `veritas-eagles-website`
   - Make it **Private** (recommended) or Public
   - Click "Create repository"

3. **In Figma Make**:
   - Look for an **Export** or **Download** button (usually in the top right)
   - Or look for **"Push to GitHub"** option
   - Connect your GitHub account
   - Select your new repository
   - Click "Push" or "Export"

4. **On GitHub**:
   - Go to your repository
   - Click the green **"Code"** button
   - Click **"Download ZIP"**
   - Extract the ZIP file on your laptop

---

## Method 2: Manual Download (If Export Not Available)

If you don't see an export button, you'll need to download files manually. I'll provide you with a complete file structure.

### Complete File Structure for Version 10

```
veritas-eagles-website/
├── public/
│   └── (images will be handled differently)
├── src/
│   ├── components/
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   ├── ui/
│   │   │   ├── accordion.tsx
│   │   │   ├── alert.tsx
│   │   │   ├── alert-dialog.tsx
│   │   │   ├── aspect-ratio.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── breadcrumb.tsx
│   │   │   ├── button.tsx
│   │   │   ├── calendar.tsx
│   │   │   ├── card.tsx
│   │   │   ├── carousel.tsx
│   │   │   ├── chart.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── collapsible.tsx
│   │   │   ├── command.tsx
│   │   │   ├── context-menu.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── drawer.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── form.tsx
│   │   │   ├── hover-card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── input-otp.tsx
│   │   │   ├── label.tsx
│   │   │   ├── menubar.tsx
│   │   │   ├── navigation-menu.tsx
│   │   │   ├── pagination.tsx
│   │   │   ├── popover.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── radio-group.tsx
│   │   │   ├── resizable.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   ├── select.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── slider.tsx
│   │   │   ├── sonner.tsx
│   │   │   ├── switch.tsx
│   │   │   ├── table.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── toggle.tsx
│   │   │   ├── toggle-group.tsx
│   │   │   ├── tooltip.tsx
│   │   │   ├── use-mobile.ts
│   │   │   └── utils.ts
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HomePage.tsx
│   │   ├── ServicesPage.tsx
│   │   └── WorkPage.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── postcss.config.js
├── AWS_EC2_DEPLOYMENT_GUIDE.md
├── DEPLOYMENT_GUIDE.md
├── FILES_CHECKLIST.md
├── QUICK_START.md
└── README.md
```

---

## Method 3: Copy-Paste All Files (Step by Step)

I'll help you recreate the entire project structure on your laptop.

### Step 1: Create Project Folder

**On your laptop**:

1. **Create a new folder**:
   ```
   veritas-eagles-website
   ```

2. **Open a terminal/command prompt** in that folder

3. **Initialize npm project**:
   ```bash
   npm init -y
   ```

### Step 2: Download Files from Figma Make

In your current Figma Make environment, I'll provide you with download links for each critical file.

**IMPORTANT FILES TO DOWNLOAD (In Order of Priority):**

#### Core Configuration Files (MUST HAVE):
1. ✅ `package.json` - Dependencies list
2. ✅ `vite.config.ts` - Build configuration
3. ✅ `tsconfig.json` - TypeScript configuration
4. ✅ `index.html` - Entry HTML file
5. ✅ `postcss.config.js` - CSS processing

#### Source Files (MUST HAVE):
6. ✅ `main.tsx` - Application entry point
7. ✅ `App.tsx` - Main app component
8. ✅ `styles/globals.css` - Global styles with brand colors

#### Page Components (MUST HAVE):
9. ✅ `components/HomePage.tsx` - Homepage with hero slider
10. ✅ `components/AboutPage.tsx` - About page with Lead Strategist
11. ✅ `components/ContactPage.tsx` - Contact page with phone numbers
12. ✅ `components/ServicesPage.tsx` - Services page
13. ✅ `components/WorkPage.tsx` - Work/Portfolio page
14. ✅ `components/Header.tsx` - Navigation header with logo
15. ✅ `components/Footer.tsx` - Footer component

#### UI Components (MUST HAVE):
16. ✅ All files in `components/ui/` folder (40+ files)
17. ✅ `components/figma/ImageWithFallback.tsx`

#### Images (MUST HAVE):
18. ✅ Your VCCS Logo (figma:asset/af7243a8bb118d19d6c09d9337453130706d26af.png)
19. ✅ Richard Olatunde Photo (figma:asset/4cafa67dc6638c1f954fb42a211d68744246dd81.png)

---

## Method 4: Request Download Bundle

**Ask the Figma Make interface for a download option:**

Look for these buttons in your Figma Make interface:
- **"Download"** button
- **"Export Project"** button  
- **"Download ZIP"** button
- **"Push to GitHub"** button
- **Menu icon (☰)** → "Download" or "Export"

---

## After Download: Setup on Your Laptop

Once you have all files downloaded:

### Step 1: Extract Files (if ZIP)

```bash
# Navigate to your downloads folder
cd ~/Downloads

# Extract the ZIP
unzip veritas-eagles-website.zip

# Move to the extracted folder
cd veritas-eagles-website
```

### Step 2: Install Dependencies

```bash
# Install all required packages
npm install
```

This will install:
- React
- Vite
- Tailwind CSS
- Motion (Framer Motion)
- Lucide Icons
- All UI components
- And more...

### Step 3: Handle Image Assets

The `figma:asset` images need special handling:

**Option A: Keep Using Figma Assets (Recommended)**
- If your images still reference `figma:asset/...`, they should work when deployed
- Figma Make handles these automatically

**Option B: Convert to Regular Images**
1. Download the logo and Richard's photo separately
2. Save them to a `public/images/` folder:
   - `public/images/vccs-logo.png`
   - `public/images/richard-olatunde.jpg`
3. Update imports in `Header.tsx` and `AboutPage.tsx`:
   ```tsx
   // Change from:
   import logo from "figma:asset/af7243a8bb118d19d6c09d9337453130706d26af.png";
   
   // To:
   const logo = "/images/vccs-logo.png";
   ```

### Step 4: Test Locally

```bash
# Start development server
npm run dev
```

Open your browser to: `http://localhost:5173`

You should see your complete Veritas-Eagles website with:
- ✅ VCCS Logo in header
- ✅ Hero slider with 4 beautiful images
- ✅ Company name "VERITAS-EAGLES COMMUNICATIONS" prominent
- ✅ All pages working
- ✅ Contact page with phone numbers: 08146035283, 08060193402
- ✅ About page with Richard as Lead Strategist
- ✅ Nigerian America Flag Football mentioned

### Step 5: Build for Production

```bash
# Create production build
npm run build
```

This creates a `dist` folder with all optimized files ready for deployment.

---

## Verify Your Download is Complete

**Run this checklist:**

- [ ] All TypeScript files (.tsx) are present
- [ ] `package.json` exists
- [ ] `node_modules` folder exists (after npm install)
- [ ] `dist` folder exists (after npm run build)
- [ ] Can run `npm run dev` without errors
- [ ] Website opens in browser at localhost:5173
- [ ] Logo appears in header
- [ ] Hero slider works with 4 images
- [ ] All navigation links work
- [ ] Contact page shows correct phone numbers
- [ ] About page shows Richard's photo and "Lead Strategist" title

---

## Backup Your Version 10

**Create a backup immediately:**

1. **Compress the entire folder**:
   ```bash
   # On Mac/Linux
   tar -czf veritas-eagles-v10-backup-$(date +%Y%m%d).tar.gz veritas-eagles-website/
   
   # On Windows (PowerShell)
   Compress-Archive -Path veritas-eagles-website -DestinationPath veritas-eagles-v10-backup.zip
   ```

2. **Save to multiple locations**:
   - External hard drive
   - Cloud storage (Google Drive, Dropbox, OneDrive)
   - GitHub (private repository)

---

## Quick Command Reference

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run type-check
```

---

## File Sizes Reference

Your complete project should be approximately:

- **With node_modules**: ~500MB - 1GB
- **Without node_modules**: ~5-10MB
- **Built dist folder**: ~2-5MB

If your download is much smaller, you might be missing node_modules (which is fine - run `npm install`).

---

## Troubleshooting

### "Module not found" errors

```bash
npm install
```

### Images not loading

Check that image paths are correct and files exist in the expected locations.

### Build fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port 5173 already in use

```bash
# Kill the process
npx kill-port 5173

# Or change port in vite.config.ts
```

---

## Next Steps After Download

1. ✅ **Verify everything works locally** (`npm run dev`)
2. ✅ **Create a GitHub repository** for version control
3. ✅ **Push your code to GitHub**
4. ✅ **Deploy to AWS EC2** (use AWS_EC2_DEPLOYMENT_GUIDE.md)
5. ✅ **Or deploy to Vercel** (easier alternative)

---

## Need the Files as Text?

If you need me to provide the complete code for any file, just ask:
- "Show me the complete package.json"
- "Show me the complete HomePage.tsx"
- "Show me the complete vite.config.ts"

I can provide any file's complete content for you to copy-paste.

---

**Your Version 10 is ready to download! Follow the method that works best for your setup.**
