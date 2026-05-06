import { AdminLoginPage } from "./components/AdminLoginPage";
import { AdminDashboard } from "./components/AdminDashboard";
import { AdminSignup } from "./components/AdminSignup";
import { BlogManagement } from "./components/BlogManagement";
import { ForgotPassword } from "./components/ForgotPassword";
import { ResetPassword } from "./components/ResetPassword";
import { AuthProvider } from "./components/AuthContext";
import { AuthDebug } from "./components/AuthDebug";
import { PublishUtility } from "./components/PublishUtility";
import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { ServicesPage } from "./components/ServicesPage";
import { WorkPage } from "./components/WorkPage";
import { BlogPage } from "./components/BlogPage";
import { ContactPage } from "./components/ContactPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    // Check for /blogpost/ URL path first
    const pathname = window.location.pathname;
    if (pathname.includes('/blogpost/')) {
      return 'blog';
    }
    // Otherwise initialize from URL hash
    const hash = window.location.hash.slice(1);
    return hash || "home";
  });

  const [selectedBlogPostId, setSelectedBlogPostId] = useState<string | null>(() => {
    // Extract blog post ID from URL if present
    const pathname = window.location.pathname;
    const blogPostMatch = pathname.match(/\/blogpost\/([^\/]+)/);
    return blogPostMatch ? blogPostMatch[1] : null;
  });

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.hash.slice(1) || "home";
      setCurrentPage(path);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Update URL when page changes
  useEffect(() => {
    window.history.pushState(null, "", `#${currentPage}`);
  }, [currentPage]);

  // Update page title dynamically based on current page
  useEffect(() => {
    const pageTitles: Record<string, string> = {
      home: "Veritas-Eagles Communication & Services Ltd | Fast Rising PR Firm Nigeria",
      about: "About Us - Veritas-Eagles Communication | Richard Olatunde - Lead Strategist",
      services: "Our Services - Veritas-Eagles Communication | PR & Strategic Communications",
      work: "Our Work & Case Studies - Veritas-Eagles Communication",
      blog: "Blog & Insights - Veritas-Eagles Communication",
      contact: "Contact Us - Veritas-Eagles Communication | Lagos PR Firm",
      "admin-login": "Admin Login - Veritas-Eagles Communication",
      "admin-dashboard": "Admin Dashboard - Veritas-Eagles Communication",
      "admin-signup": "Create Admin Account - Veritas-Eagles Communication",
      "forgot-password": "Reset Password - Veritas-Eagles Communication",
      "reset-password": "Set New Password - Veritas-Eagles Communication",
      "auth-debug": "Auth Debug Tool - Veritas-Eagles Communication",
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
        return <BlogPage initialPostId={selectedBlogPostId} />;
      case "contact":
        return <ContactPage />;
      case "admin-login":
        return <AdminLoginPage onNavigate={handleNavigate} />;
      case "admin-dashboard":
        return <AdminDashboard onNavigate={handleNavigate} />;
      case "admin-signup":
        return <AdminSignup onNavigate={handleNavigate} />;
      case "blog-management":
        return <BlogManagement onNavigate={handleNavigate} />;
      case "publish-utility":
        return <PublishUtility />;
      case "forgot-password":
        return <ForgotPassword onNavigate={handleNavigate} />;
      case "reset-password":
        return <ResetPassword onNavigate={handleNavigate} />;
      case "auth-debug":
        return <AuthDebug />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  // Check if current page is admin page
  const isAdminPage = currentPage === "admin-login" || currentPage === "admin-dashboard" || currentPage === "admin-signup" || currentPage === "blog-management" || currentPage === "forgot-password" || currentPage === "reset-password" || currentPage === "auth-debug";

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        {!isAdminPage && <Header currentPage={currentPage} onNavigate={handleNavigate} />}
        <main className={!isAdminPage ? "flex-grow" : ""}>
          {renderPage()}
        </main>
        {!isAdminPage && <Footer onNavigate={handleNavigate} />}
      </div>
    </AuthProvider>
  );
}