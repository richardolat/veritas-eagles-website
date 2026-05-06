import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X, Shield } from "lucide-react";
import { useAuth } from "./AuthContext";
import logo from "figma:asset/af7243a8bb118d19d6c09d9337453130706d26af.png";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Work", id: "work" },
    { name: "Blog", id: "blog" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => onNavigate("home")}>
            <img src={logo} alt="Veritas-Eagles Communication" className="h-28 w-auto" />
            <p className="text-[#3C6382] text-sm font-medium mt-0.5">
              Driving Visibility, Building Trust
            </p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`transition-colors ${
                  currentPage === item.id
                    ? "text-[#0A3D62]"
                    : "text-[#0B1B2B] hover:text-[#0A3D62]"
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            {user && (
              <button
                onClick={() => onNavigate("admin-dashboard")}
                className="flex items-center gap-2 px-3 py-2 bg-[#F5F7FA] text-[#0A3D62] rounded-lg hover:bg-[#82CCDD]/20 transition-colors"
              >
                <Shield className="w-4 h-4" />
                <span className="text-sm font-medium">Admin</span>
              </button>
            )}
            <Button 
              onClick={() => onNavigate("contact")}
              className="bg-[#0A3D62] hover:bg-[#3C6382]"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded transition-colors ${
                  currentPage === item.id
                    ? "bg-[#82CCDD]/20 text-[#0A3D62]"
                    : "text-[#0B1B2B] hover:bg-[#F5F7FA]"
                }`}
              >
                {item.name}
              </button>
            ))}
            {user && (
              <button
                onClick={() => {
                  onNavigate("admin-dashboard");
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-2 bg-[#F5F7FA] text-[#0A3D62] rounded hover:bg-[#82CCDD]/20 transition-colors"
              >
                <Shield className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </button>
            )}
            <div className="px-4 pt-2">
              <Button 
                onClick={() => {
                  onNavigate("contact");
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#0A3D62] hover:bg-[#3C6382]"
              >
                Get Started
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}