import { lazy, Suspense, useState, useEffect, startTransition } from "react";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}
import { AuthProvider } from "./components/AuthContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

// HomePage loads eagerly — it's the entry point every visitor sees
import { HomePage } from "./components/HomePage";

// Everything else is code-split: only downloaded when the user navigates to that page
const AboutPage     = lazy(() => import("./components/AboutPage").then(m => ({ default: m.AboutPage })));
const ServicesPage  = lazy(() => import("./components/ServicesPage").then(m => ({ default: m.ServicesPage })));
const WorkPage      = lazy(() => import("./components/WorkPage").then(m => ({ default: m.WorkPage })));
const BlogPage      = lazy(() => import("./components/BlogPage").then(m => ({ default: m.BlogPage })));
const ContactPage   = lazy(() => import("./components/ContactPage").then(m => ({ default: m.ContactPage })));

// Admin pages — very rarely visited, always lazy
const AdminLoginPage  = lazy(() => import("./components/AdminLoginPage").then(m => ({ default: m.AdminLoginPage })));
const AdminDashboard  = lazy(() => import("./components/AdminDashboard").then(m => ({ default: m.AdminDashboard })));
const BlogManagement  = lazy(() => import("./components/BlogManagement").then(m => ({ default: m.BlogManagement })));
const PublishUtility  = lazy(() => import("./components/PublishUtility").then(m => ({ default: m.PublishUtility })));
const ForgotPassword  = lazy(() => import("./components/ForgotPassword").then(m => ({ default: m.ForgotPassword })));
const ResetPassword   = lazy(() => import("./components/ResetPassword").then(m => ({ default: m.ResetPassword })));

function PageFallback() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-[#F8F6F1]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-[#0B2A4A] border-t-[#C99A2E] rounded-full animate-spin" />
        <p className="text-[#5A6B7A] text-sm tracking-wide">Loading…</p>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash.slice(1);
    if (hash.startsWith("blog/")) return "blog";
    if (window.location.pathname.match(/\/blogpost\/([^\/]+)/)) return "blog";
    if (hash === "admin-login") return "admin-login";
    return hash || "home";
  });

  const [selectedBlogPostId, setSelectedBlogPostId] = useState<string | null>(() => {
    const hash = window.location.hash.slice(1);
    if (hash.startsWith("blog/")) return hash.slice(5);
    const blogPostMatch = window.location.pathname.match(/\/blogpost\/([^\/]+)/);
    if (blogPostMatch) {
      const postId = blogPostMatch[1];
      window.history.replaceState(null, "", `${window.location.pathname}#blog/${postId}`);
      return postId;
    }
    return null;
  });

  // Non-blocking Google Fonts — loads after initial paint, never blocks rendering
  useEffect(() => {
    const preconnect1 = document.createElement("link");
    preconnect1.rel = "preconnect";
    preconnect1.href = "https://fonts.googleapis.com";
    document.head.appendChild(preconnect1);

    const preconnect2 = document.createElement("link");
    preconnect2.rel = "preconnect";
    preconnect2.href = "https://fonts.gstatic.com";
    preconnect2.setAttribute("crossorigin", "anonymous");
    document.head.appendChild(preconnect2);

    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,700&family=Inter:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(fontLink);
  }, []);

  // Prefetch the next most likely pages once the home page has settled
  useEffect(() => {
    if (currentPage !== "home") return;
    const timer = setTimeout(() => {
      import("./components/AboutPage");
      import("./components/ServicesPage");
      import("./components/ContactPage");
    }, 3000);
    return () => clearTimeout(timer);
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    startTransition(() => {
      setCurrentPage(page);
      if (page !== "blog") setSelectedBlogPostId(null);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    // GA4 page_view event — tracks every navigation as a virtual page view
    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_title: page,
        page_location: `${window.location.origin}#${page}`,
      });
    }
  };

  const handleBlogPostSelect = (postId: string | null) => {
    startTransition(() => setSelectedBlogPostId(postId));
    if (postId) {
      window.history.pushState(null, "", `#blog/${postId}`);
    } else {
      window.history.pushState(null, "", `#blog`);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === "A") {
        e.preventDefault();
        setCurrentPage("admin-login");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.slice(1);
      if (hash.startsWith("blog/")) {
        setCurrentPage("blog");
        setSelectedBlogPostId(hash.slice(5));
      } else {
        setCurrentPage(hash || "home");
        setSelectedBlogPostId(null);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (currentPage === "blog" && hash.startsWith("blog/")) return;
    window.history.pushState(null, "", `#${currentPage}`);
  }, [currentPage]);

  useEffect(() => {
    const pageTitles: Record<string, string> = {
      home: "Veritas-Eagles Communications and Services Ltd | Fast Rising PR Firm Nigeria",
      about: "About Us - Veritas-Eagles Communication | Richard Olatunde - Lead Strategist",
      services: "Our Services - Veritas-Eagles Communication | PR & Strategic Communications",
      work: "Our Work & Case Studies - Veritas-Eagles Communication",
      blog: "Insight Hub - Veritas-Eagles Communication",
      contact: "Contact Us - Veritas-Eagles Communication | Lagos PR Firm",
      "admin-login": "Admin Login - Veritas-Eagles Communication",
      "admin-dashboard": "Admin Dashboard - Veritas-Eagles Communication",
      "forgot-password": "Reset Password - Veritas-Eagles Communication",
      "reset-password": "Set New Password - Veritas-Eagles Communication",
    };
    document.title = pageTitles[currentPage] || pageTitles.home;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "about":
        return <AboutPage />;
      case "services":
        return <ServicesPage onNavigate={handleNavigate} />;
      case "work":
        return <WorkPage />;
      case "blog":
        return <BlogPage initialPostId={selectedBlogPostId} onPostSelect={handleBlogPostSelect} />;
      case "contact":
        return <ContactPage />;
      case "admin-login":
        return <AdminLoginPage onNavigate={handleNavigate} />;
      case "admin-dashboard":
        return <AdminDashboard onNavigate={handleNavigate} />;
      case "blog-management":
        return <BlogManagement onNavigate={handleNavigate} />;
      case "publish-utility":
        return <PublishUtility />;
      case "forgot-password":
        return <ForgotPassword onNavigate={handleNavigate} />;
      case "reset-password":
        return <ResetPassword onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  const isAdminPage = [
    "admin-login", "admin-dashboard",
    "blog-management", "forgot-password", "reset-password",
  ].includes(currentPage);

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        {!isAdminPage && <Header currentPage={currentPage} onNavigate={handleNavigate} />}
        <main className={!isAdminPage ? "flex-grow" : ""}>
          <Suspense fallback={<PageFallback />}>
            {renderPage()}
          </Suspense>
        </main>
        {!isAdminPage && <Footer onNavigate={handleNavigate} />}
      </div>
    </AuthProvider>
  );
}
