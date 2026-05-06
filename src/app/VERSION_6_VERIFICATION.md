# ✅ VERSION 6 - Beautiful Interactive Hero Banner with Sliding Images

## 🎯 What You Should See:

### **Hero Section Features:**
1. **Full-screen hero banner** (takes up entire viewport)
2. **4 sliding images** that automatically transition every 5 seconds
3. **Smooth fade and scale animations** between images
4. **Gradient overlays** on images (navy to teal-blue)
5. **Animated background orbs** (pulsing light blue circles)
6. **Dynamic text content** that changes with each slide:
   - Slide 1: "Strategic Communication - Building Influence"
   - Slide 2: "Professional Excellence - Driving Results"
   - Slide 3: "Digital Innovation - Shaping Narratives"
   - Slide 4: "Team Collaboration - Building Trust"

### **Interactive Controls:**
- **Slide indicators** (horizontal bars at bottom left)
- **Previous/Next arrow buttons** (bottom right, circular with glass effect)
- **Auto-advance** every 5 seconds
- **Manual navigation** by clicking arrows or indicators
- **Animated scroll indicator** (mouse icon at bottom center on desktop)

### **Animations:**
- Images fade in/out with zoom effect
- Text slides up/down between transitions
- Badge slides in from left
- Buttons fade in with delay
- Background orbs pulse continuously

---

## 🔧 Files Required for Version 6:

### **Core Files:**
✅ `/App.tsx` - Main app component
✅ `/main.tsx` - React entry point
✅ `/index.html` - HTML template
✅ `/package.json` - Dependencies
✅ `/vite.config.ts` - Vite configuration
✅ `/tsconfig.json` - TypeScript config
✅ `/postcss.config.js` - PostCSS config

### **Style Files:**
✅ `/styles/globals.css` - Global styles and Tailwind

### **Components:**
✅ `/components/HomePage.tsx` - **VERSION 6 with sliding hero**
✅ `/components/Header.tsx` - Navigation header
✅ `/components/Footer.tsx` - Footer
✅ `/components/AboutPage.tsx` - About page
✅ `/components/ServicesPage.tsx` - Services page
✅ `/components/WorkPage.tsx` - Work/case studies page
✅ `/components/ContactPage.tsx` - Contact page

### **UI Components:**
✅ `/components/ui/button.tsx`
✅ `/components/ui/card.tsx`
✅ `/components/ui/input.tsx`
✅ `/components/ui/textarea.tsx`
✅ `/components/ui/label.tsx`
✅ All other ShadCN UI components

### **Special Components:**
✅ `/components/figma/ImageWithFallback.tsx` - Image component

---

## 📦 Required Dependencies:

```json
{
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
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.6.2",
    "vite": "^5.4.11",
    "tailwindcss": "^4.0.0",
    "postcss": "^8.4.49",
    "autoprefixer": "^10.4.20"
  }
}
```

**Key Dependency:** `motion` (Framer Motion) - Required for all animations

---

## 🚀 How to Start Version 6:

### **Step 1: Verify All Files Exist**
Check that you have all the files listed above in your project.

### **Step 2: Install Dependencies**
```bash
npm install
```

This will install:
- React & React DOM
- Motion (Framer Motion) for animations
- Lucide React for icons
- Tailwind CSS for styling
- Vite for build tooling

### **Step 3: Start Development Server**
```bash
npm run dev
```

### **Step 4: Open in Browser**
Navigate to `http://localhost:5173`

---

## ✨ Expected Behavior:

### **On Page Load:**
1. First image appears with fade-in and slight zoom
2. "Strategic Communication" title and "Building Influence" badge animate in
3. Main headline and description fade in
4. Buttons slide up from bottom
5. Background orbs start pulsing
6. Scroll indicator bounces up and down

### **After 5 Seconds:**
1. Current image fades out and scales down
2. Next image fades in and scales up
3. Text content changes to match new slide
4. Badge text updates
5. Animation repeats

### **On User Interaction:**
- **Clicking arrows:** Immediately changes to next/previous slide
- **Clicking indicators:** Jumps to specific slide
- **Hovering arrows:** Scale up slightly with smooth transition
- **Auto-advance pauses:** When user manually navigates

---

## 🎨 Visual Specifications:

### **Colors Used:**
- Primary Navy: `#0A3D62`
- Secondary Teal-Blue: `#3C6382`
- Accent Light Aqua: `#82CCDD`
- Background: `#F5F7FA`
- White: `#FFFFFF`

### **Fonts:**
- Montserrat (headings)
- Open Sans (body text)

### **Hero Section:**
- Height: Full viewport (`100vh`)
- Min height: 600px (mobile), 700px (desktop)
- Background: Professional office images with gradient overlay
- Overlay opacity: 85-90%

### **Animations:**
- Slide transition: 1 second
- Text fade: 0.6 seconds
- Scale effect: 1.0 to 1.1
- Auto-advance: Every 5 seconds
- Orb pulse: 8-10 seconds loop

---

## 🔍 Troubleshooting:

### **Issue: Hero banner not sliding**
**Check:**
- Is `motion` package installed? Run `npm install motion`
- Open browser console - any errors?
- Check that `HomePage.tsx` has the `useState` and `useEffect` hooks

### **Issue: Images not loading**
**Check:**
- Internet connection (images load from Unsplash)
- Browser console for 404 errors
- `ImageWithFallback.tsx` exists in `/components/figma/`

### **Issue: No animations**
**Check:**
- `motion` package is installed
- Import statement: `import { motion, AnimatePresence } from "motion/react";`
- No JavaScript errors in console

### **Issue: Styling looks wrong**
**Check:**
- `globals.css` is imported in `main.tsx`
- Tailwind CSS is installed: `npm install tailwindcss postcss autoprefixer`
- `postcss.config.js` exists

### **Issue: TypeScript errors**
**Check:**
- All type definitions installed: `npm install @types/react @types/react-dom`
- `tsconfig.json` exists
- Run `npm run build` to see specific errors

---

## 📸 4 Hero Images Used:

1. **African Business Team Office**
   - URL: `https://images.unsplash.com/photo-1738938744238-0f79909b742a`
   - Slide: "Strategic Communication - Building Influence"

2. **Professional Office Meeting**
   - URL: `https://images.unsplash.com/photo-1642522029693-20b2ab875b19`
   - Slide: "Professional Excellence - Driving Results"

3. **Digital Marketing Team**
   - URL: `https://images.unsplash.com/photo-1522071820081-009f0129c71c`
   - Slide: "Digital Innovation - Shaping Narratives"

4. **Business Collaboration**
   - URL: `https://images.unsplash.com/photo-1758518731457-5ef826b75b3b`
   - Slide: "Team Collaboration - Building Trust"

---

## 🎯 Hero Section Code Structure:

```typescript
export function HomePage({ onNavigate }: HomePageProps) {
  // State for current slide
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Array of hero images with titles
  const heroImages = [ /* 4 slides */ ];
  
  // Auto-advance timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  
  // Navigation functions
  const nextSlide = () => { /* ... */ };
  const prevSlide = () => { /* ... */ };
  
  return (
    <section className="relative h-screen">
      {/* Image Carousel with AnimatePresence */}
      {/* Animated Background Orbs */}
      {/* Content with Motion animations */}
      {/* Navigation Controls (arrows + indicators) */}
      {/* Scroll Indicator */}
    </section>
  );
}
```

---

## ✅ Verification Checklist:

Run through this checklist to confirm Version 6 is working:

- [ ] Hero section is full-screen height
- [ ] You can see 4 different professional office images
- [ ] Images automatically change every 5 seconds
- [ ] Smooth fade and zoom animation between images
- [ ] Text content changes with each slide
- [ ] Badge shows different subtitle for each slide
- [ ] Gradient overlay visible on images (navy/teal)
- [ ] Pulsing background orbs visible (light blue)
- [ ] Slide indicators visible at bottom left
- [ ] Previous/Next arrow buttons at bottom right
- [ ] Clicking arrows changes slides
- [ ] Clicking indicators jumps to specific slide
- [ ] Scroll indicator bouncing at bottom center (desktop)
- [ ] "Get Started" button has aqua background
- [ ] "Our Services" button has white outline
- [ ] Responsive on mobile (stacks properly)

---

## 🎬 Motion/Animation Details:

### **Image Transitions:**
- `initial={{ opacity: 0, scale: 1.1 }}`
- `animate={{ opacity: 1, scale: 1 }}`
- `exit={{ opacity: 0, scale: 0.95 }}`
- Duration: 1 second

### **Text Animations:**
- Subtitle badge: Slides from left
- Main title: Fades up from bottom
- Description: Fades in
- Buttons: Fade and slide up
- Staggered delays: 0.2s, 0.3s, 0.4s, 0.6s, 0.8s

### **Background Orbs:**
- Scale: 1 → 1.2 → 1 (infinite loop)
- Opacity: 0.1 → 0.2 → 0.1
- Duration: 8-10 seconds

### **Control Buttons:**
- Hover: Scale 1.1
- Tap: Scale 0.95

---

## 🌐 Browser Compatibility:

Version 6 works on:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

**Note:** Older browsers may not support all animations but will still display content.

---

## 📱 Responsive Behavior:

### **Desktop (lg and up):**
- Full-screen hero with all animations
- Scroll indicator visible
- Side-by-side layout for content sections

### **Tablet (md):**
- Full-screen hero maintained
- Slightly smaller text
- Controls remain visible

### **Mobile (sm and below):**
- Hero height adjusts to viewport
- Text scales down appropriately
- Navigation controls stack/resize
- Scroll indicator hidden
- Touch-friendly controls

---

## 💡 Performance Notes:

- Images are lazy-loaded from Unsplash CDN
- Animations use GPU acceleration (transform, opacity)
- Auto-advance timer cleans up on unmount
- Optimized re-renders with React keys
- Smooth 60fps animations

---

## 🚀 Ready to Deploy?

Once you verify all the above features are working:
1. Run `npm run build` to create production build
2. Deploy to Vercel (see DEPLOYMENT_GUIDE.md)
3. Your beautiful sliding hero banner will be live!

---

**This is Version 6 - The ultimate interactive hero experience for Veritas-Eagles Communications!** 🎉
