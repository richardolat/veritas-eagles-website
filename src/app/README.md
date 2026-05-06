# Veritas-Eagles Communication & Services Ltd

Professional website for Veritas-Eagles Communication & Services Ltd, a fast-rising Nigerian PR and strategic communications firm.

## 🌟 Features

### Core Website
- **Comprehensive Service Showcase**: Media relations, digital/social media management, political communications, crisis management, and startup advisory
- **About Us**: Meet Richard Olatunde (Lead Strategist) and learn about our mission
- **Client Portfolio**: Showcasing our work with Nigerian America Flag Football (NAFA)
- **Contact Form**: Working contact form sending to leadstrategist@veritaseagles.org
- **SEO Optimized**: Complete meta tags, sitemap, and robots.txt for veritaseagles.org
- **Responsive Design**: Mobile-first approach with professional UI

### Insight Hub - Blog Platform
- **Full Blog Management**: Create, edit, delete blog posts with admin authentication
- **Multiple Image Support**: Upload unlimited images per post using Base64 encoding
- **Social Sharing**: WhatsApp, X (Twitter), LinkedIn, Facebook, Email sharing with direct post URLs
- **Newsletter Subscription**: Visitor email collection for updates
- **Comments & Engagement**: Like and comment system for readers
- **Blog Categories**: Organized content with category filtering
- **Search Functionality**: Find articles by keyword
- **localStorage-based**: No database required, works immediately

### Admin Features
- **Secure Admin Panel**: Access code protected (VERITAS2025)
- **Blog Management**: Full CRUD operations for blog posts
- **Admin URLs**:
  - `/admin-login` - Admin authentication
  - `/blog-management` - Blog post management

### Current Blog Content
1. **New City University Holds Maiden Matriculation** - Full story with 4 strategic images
2. **From Headline to Historic** - Political communications analysis
3. **Grassroots Meets Loyalists** - Campaign strategy insights

## 🎨 Brand Identity

### Colors
- **Navy Blue**: #0A3D62 (Primary)
- **Teal Blue**: #3C6382 (Secondary)
- **Light Aqua**: #82CCDD (Accent)
- **Neutral**: #F5F7FA (Background)

### Typography
- **Headings**: Montserrat
- **Body Text**: Open Sans

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/veritas-eagles-website.git

# Navigate to project directory
cd veritas-eagles-website

# Install dependencies
npm install

# Run development server
npm run dev
```

The website will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
veritas-eagles-website/
├── components/              # React components
│   ├── HomePage.tsx        # Landing page with hero carousel
│   ├── AboutPage.tsx       # About us page
│   ├── ServicesPage.tsx    # Services showcase
│   ├── WorkPage.tsx        # Case studies
│   ├── BlogPage.tsx        # Insight Hub main page
│   ├── BlogPostView.tsx    # Individual blog post viewer
│   ├── BlogPostEditor.tsx  # Blog post creation/editing
│   ├── BlogManagement.tsx  # Admin blog management
│   ├── ContactPage.tsx     # Contact form
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer
│   ├── AdminLoginPage.tsx  # Admin authentication
│   ├── SimpleAdminAccess.tsx # Access control
│   └── ui/                 # UI component library
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── x-icon.tsx      # X (Twitter) icon
│       ├── whatsapp-icon.tsx # WhatsApp icon
│       └── ...             # Other UI components
├── utils/
│   ├── seedBlogPosts.ts    # Blog post seeding
│   ├── publishNCUStory.ts  # NCU story data
│   └── supabase/           # Supabase configuration
├── styles/
│   └── globals.css         # Global styles & Tailwind config
├── public/
│   ├── robots.txt          # SEO directives
│   └── sitemap.xml         # Site structure
├── App.tsx                 # Main application component
├── main.tsx                # Entry point
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.ts          # Vite configuration
└── tsconfig.json           # TypeScript configuration
```

## 🔐 Admin Access

### Blog Management
- **URL**: `/blog-management`
- **Access Code**: `VERITAS2025`
- **Capabilities**:
  - Create new blog posts
  - Upload multiple images per post
  - Edit existing posts
  - Delete posts
  - Preview posts before publishing

### Blog Post URLs
Blog posts are accessible via:
- Direct URL: `https://veritaseagles.org/blogpost/{post-id}`
- Example: `https://veritaseagles.org/blogpost/post-ncu-matriculation`

## 📧 Contact Information

- **Email**: leadstrategist@veritaseagles.org
- **Website**: https://veritaseagles.org
- **Social Media**: Links available in footer

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com/)
3. Import your repository
4. Configure:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Deploy and add custom domain

### Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com/)
3. Import your repository
4. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy and configure domain

## 🔧 Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Routing**: Hash-based routing with URL path support
- **Storage**: Browser localStorage (no backend required)
- **Email**: Web3Forms API for contact form

## 📱 Features in Detail

### Contact Form
- Sends emails to: leadstrategist@veritaseagles.org
- Built with Web3Forms (no backend needed)
- Field validation
- Success/error messaging

### Blog Platform
- **localStorage-based**: All blog data stored in browser localStorage
- **No database required**: Works immediately without server setup
- **Image handling**: Base64 encoding for unlimited images
- **Social sharing**: Direct links to blog posts
- **SEO-friendly URLs**: `/blogpost/{post-id}` format
- **Newsletter**: Email collection for subscribers

### Navigation
- Smooth hash-based routing
- Mobile-responsive menu
- Active page highlighting
- Logo navigation to home

## 🎯 SEO Optimization

- Complete meta tags for all pages
- Open Graph tags for social sharing
- Twitter Card support
- XML sitemap at `/sitemap.xml`
- Robots.txt at `/robots.txt`
- Optimized for Google Search Console
- Structured data ready

## 🆘 Troubleshooting

### Blog posts not showing
- Check browser localStorage: DevTools → Application → Local Storage
- Run seed script: Posts are auto-seeded on first load

### Images not loading
- Figma assets use `figma:asset/` import scheme
- Blog post images are Base64 encoded in localStorage
- Check browser console for errors

### Admin access issues
- Ensure access code is exactly: `VERITAS2025`
- Check browser localStorage for admin session

## 📄 License

Copyright © 2024 Veritas-Eagles Communication & Services Ltd. All rights reserved.

## 🤝 Contributing

This is a proprietary website for Veritas-Eagles Communication & Services Ltd. For any questions or support, please contact leadstrategist@veritaseagles.org

---

**Built with ❤️ by Veritas-Eagles Communication & Services Ltd**

*Fast Rising PR Firm in Nigeria*
