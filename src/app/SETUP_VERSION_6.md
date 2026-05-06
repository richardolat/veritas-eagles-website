# 🚀 Quick Setup for Version 6 - Interactive Hero Banner

## ⚡ Super Fast Setup (5 Minutes)

### Step 1: Verify You Have Node.js
Open your terminal/command prompt and run:
```bash
node --version
```

If you see a version number (like `v18.x.x` or higher), you're good! ✅

If not, download and install from: https://nodejs.org/

---

### Step 2: Navigate to Your Project
```bash
cd path/to/your/veritas-eagles-folder
```

---

### Step 3: Install Everything
```bash
npm install
```

**What this installs:**
- ✅ React (UI library)
- ✅ Motion (animations for the sliding hero)
- ✅ Lucide React (icons)
- ✅ Tailwind CSS (styling)
- ✅ Vite (super-fast dev server)

**Wait 1-2 minutes** for installation to complete.

---

### Step 4: Start the Development Server
```bash
npm run dev
```

You should see:
```
VITE v5.4.11  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

### Step 5: Open in Browser
**Click the link** or open your browser to:
```
http://localhost:5173
```

---

## ✨ What You Should See:

### **Homepage with Sliding Hero Banner:**

1. **Full-screen hero section** with a professional office image
2. **Text animating in:** "Strategic Communication That Builds Influence"
3. **Two buttons:** "Get Started" (aqua) and "Our Services" (white outline)
4. **After 5 seconds:** Image smoothly fades to next slide
5. **Bottom left:** 4 slide indicator bars
6. **Bottom right:** Previous/Next arrow buttons
7. **Background:** Pulsing blue orbs behind the content

### **Try These Interactions:**
- ✅ Wait 5 seconds - image changes automatically
- ✅ Click the arrow buttons - manually change slides
- ✅ Click the indicator bars - jump to specific slide
- ✅ Scroll down - see the rest of the website

---

## ❌ Troubleshooting

### **Problem: "npm: command not found"**
**Solution:** Install Node.js from https://nodejs.org/

### **Problem: Port 5173 already in use**
**Solution:** 
- Kill other Vite processes
- Or Vite will automatically use port 5174

### **Problem: Images not loading**
**Solution:**
- Check your internet connection
- Images load from Unsplash CDN

### **Problem: No animations / Hero not sliding**
**Solution:**
```bash
# Reinstall motion package
npm install motion
```

### **Problem: TypeScript errors**
**Solution:**
```bash
# Install type definitions
npm install --save-dev @types/react @types/react-dom
```

### **Problem: Blank white screen**
**Solution:**
- Open browser console (F12)
- Look for error messages
- Make sure all files exist in correct folders

### **Problem: Styles look broken**
**Solution:**
```bash
# Reinstall Tailwind
npm install tailwindcss postcss autoprefixer
```

---

## 📁 Verify Your File Structure

Your project should look like this:

```
veritas-eagles-website/
├── index.html                          ✅
├── main.tsx                            ✅
├── App.tsx                             ✅
├── package.json                        ✅
├── vite.config.ts                      ✅
├── tsconfig.json                       ✅
├── tsconfig.node.json                  ✅
├── postcss.config.js                   ✅
├── veritas_eagles_logo.svg            ✅
│
├── components/
│   ├── HomePage.tsx                    ✅ (VERSION 6 with sliding hero)
│   ├── AboutPage.tsx                   ✅
│   ├── ServicesPage.tsx                ✅
│   ├── WorkPage.tsx                    ✅
│   ├── ContactPage.tsx                 ✅
│   ├── Header.tsx                      ✅
│   ├── Footer.tsx                      ✅
│   │
│   ├── figma/
│   │   └── ImageWithFallback.tsx       ✅
│   │
│   └── ui/
│       ├── button.tsx                  ✅
│       ├── card.tsx                    ✅
│       ├── input.tsx                   ✅
│       ├── textarea.tsx                ✅
│       ├── label.tsx                   ✅
│       └── ... (other UI components)
│
└── styles/
    └── globals.css                     ✅
```

---

## 🎯 Quick Commands Reference

### **Start development server:**
```bash
npm run dev
```

### **Build for production:**
```bash
npm run build
```

### **Preview production build:**
```bash
npm run preview
```

### **Stop the server:**
Press `Ctrl + C` in the terminal

---

## 🔥 Version 6 Features Checklist

Once the site is running, verify these features:

**Hero Banner:**
- [ ] Full-screen height hero section
- [ ] 4 different professional images
- [ ] Auto-sliding every 5 seconds
- [ ] Smooth fade + zoom transitions
- [ ] Text changes with each slide
- [ ] Gradient overlay on images
- [ ] Pulsing background orbs

**Interactive Controls:**
- [ ] Slide indicators at bottom left (4 bars)
- [ ] Previous arrow button (bottom right)
- [ ] Next arrow button (bottom right)
- [ ] Clicking indicators jumps to slide
- [ ] Clicking arrows navigates slides
- [ ] Scroll indicator (desktop only)

**Text Content:**
- [ ] Slide 1: "Strategic Communication - Building Influence"
- [ ] Slide 2: "Professional Excellence - Driving Results"
- [ ] Slide 3: "Digital Innovation - Shaping Narratives"
- [ ] Slide 4: "Team Collaboration - Building Trust"

**Animations:**
- [ ] Images fade and scale smoothly
- [ ] Text slides up when entering
- [ ] Badge slides from left
- [ ] Buttons fade in with delay
- [ ] Orbs pulse continuously
- [ ] Arrow buttons scale on hover

**Responsive:**
- [ ] Works on desktop
- [ ] Works on tablet
- [ ] Works on mobile
- [ ] Touch-friendly controls

---

## 📝 Important Files Explained

### **`HomePage.tsx`** - The Star of Version 6
This file contains:
- Sliding hero carousel
- All animations
- 4 image slides with different content
- Navigation controls
- Auto-advance logic

**Key code:**
```typescript
const [currentSlide, setCurrentSlide] = useState(0);
const heroImages = [ /* 4 slides */ ];
useEffect(() => { /* auto-advance timer */ });
```

### **`main.tsx`** - Entry Point
Renders the React app and imports global styles.

### **`App.tsx`** - Main Layout
Handles navigation between pages (Home, About, Services, Work, Contact).

### **`globals.css`** - Styling
Contains Tailwind CSS and custom styles.

### **`package.json`** - Dependencies
Lists all required packages including Motion for animations.

---

## 💪 Next Steps After Setup

Once Version 6 is running locally:

1. **Customize Content:**
   - Replace placeholder contact info
   - Add your actual office address
   - Update social media links

2. **Test Everything:**
   - Navigate through all pages
   - Test on different screen sizes
   - Try all interactive elements

3. **Prepare for Deployment:**
   - See `DEPLOYMENT_GUIDE.md`
   - Set up Vercel account
   - Deploy to production

4. **Optional Enhancements:**
   - Add Google Analytics
   - Set up contact form backend
   - Add custom domain

---

## 🎨 Customization Tips

### **Change slide timing:**
In `HomePage.tsx`, line ~52:
```typescript
}, 5000);  // Change 5000 to any milliseconds (e.g., 3000 = 3 seconds)
```

### **Change colors:**
In `HomePage.tsx`, search for:
- `#0A3D62` - Primary navy
- `#3C6382` - Secondary teal
- `#82CCDD` - Accent aqua

### **Add more slides:**
In `HomePage.tsx`, add to the `heroImages` array:
```typescript
{
  url: "your-image-url",
  title: "Your Title",
  subtitle: "Your Subtitle"
}
```

### **Change animation speed:**
Look for `duration:` values and adjust (in seconds).

---

## ✅ Success Indicators

You know Version 6 is working when you see:

✨ **Visual:**
- Full-screen hero with professional image
- Smooth transitions between 4 different images
- Elegant gradient overlays
- Pulsing blue orbs in background
- Clean, modern design

🎬 **Animations:**
- Images zoom slightly on transition
- Text fades up smoothly
- Badge slides from left
- Buttons appear with stagger
- Controls scale on hover

🖱️ **Interactive:**
- Auto-advancing every 5 seconds
- Manual navigation with arrows
- Click indicators to jump to slides
- Smooth scroll between sections
- Responsive on all devices

---

## 🆘 Still Having Issues?

### **Check Browser Console:**
1. Press `F12` in your browser
2. Click "Console" tab
3. Look for red error messages
4. Share those errors for help

### **Verify Installation:**
```bash
# Check if all dependencies installed
npm list motion
npm list react
npm list lucide-react
```

### **Clean Install:**
If nothing works, try a fresh install:
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall everything
npm install

# Start again
npm run dev
```

---

## 🎉 You're All Set!

If you followed these steps, you should now have:
- ✅ Version 6 running locally
- ✅ Beautiful interactive hero banner
- ✅ Sliding images with animations
- ✅ Full website with all pages
- ✅ Ready to deploy to Vercel

**Enjoy your stunning new website!** 🚀

Next step: Read `DEPLOYMENT_GUIDE.md` to put it live on the internet!
