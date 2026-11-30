import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import logo from "../../imports/veritas_logo_p.jpeg";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Our Work", id: "work" },
    { name: "Insight Hub", id: "blog" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <>
      {/* Utility bar */}
      <div className="bg-[#071828] hidden md:block border-b border-[#C99A2E]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-2 text-xs">
            <div className="flex items-center gap-6">
              <a
                href="tel:+2348146035283"
                className="flex items-center gap-1.5 text-[#E8D5A0]/80 hover:text-[#C99A2E] transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span>08146035283</span>
              </a>
              <a
                href="mailto:leadstrategist@veritaseagles.org"
                className="flex items-center gap-1.5 text-[#E8D5A0]/80 hover:text-[#C99A2E] transition-colors"
              >
                <Mail className="w-3 h-3" />
                <span>leadstrategist@veritaseagles.org</span>
              </a>
            </div>
            <div className="flex items-center gap-4 text-[#E8D5A0]/40 text-[11px] tracking-widest uppercase">
              <span>RC 8083874</span>
              <span className="text-[#C99A2E]/30">·</span>
              <span>Lagos, Nigeria</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`bg-white sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-[0_2px_20px_rgba(11,42,74,0.12)]" : "shadow-sm"
        }`}
      >
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0B2A4A] via-[#C99A2E] to-[#0B2A4A]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-32 md:h-44 lg:h-56">

            {/* Logo block */}
            <div
              className="flex-shrink-0 cursor-pointer flex items-center gap-4"
              onClick={() => onNavigate("home")}
            >
              <img
                src={logo}
                alt="Veritas-Eagles Communications and Services Ltd"
                className="h-28 md:h-40 lg:h-52 w-auto object-contain"
              />
              <div className="hidden md:block pl-4 border-l-2 border-[#0B2A4A]/20">
                <p className="text-[#0B2A4A] text-[11px] font-bold tracking-[0.2em] uppercase leading-snug">
                  Driving Visibility
                </p>
                <p className="text-[#C99A2E] text-[11px] font-bold tracking-[0.2em] uppercase leading-snug">
                  Building Trust
                </p>
              </div>
            </div>

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 group ${
                    currentPage === item.id
                      ? "text-[#0B2A4A]"
                      : "text-[#5A6B7A] hover:text-[#0B2A4A]"
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[2px] bg-[#C99A2E] transition-transform duration-200 origin-left ${
                      currentPage === item.id
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </button>
              ))}
            </nav>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate("contact")}
                className="hidden lg:inline-flex items-center px-5 py-2.5 bg-[#0B2A4A] text-[#E8D5A0] text-[13px] font-semibold tracking-wide rounded-sm hover:bg-[#C99A2E] hover:text-[#071828] transition-all duration-200"
              >
                Engage Us
              </button>
              <button
                className="lg:hidden p-2 rounded text-[#0B2A4A] hover:bg-[#F8F6F1] transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-0.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? "bg-[#0B2A4A]/5 text-[#0B2A4A] border-l-2 border-[#C99A2E]"
                      : "text-[#5A6B7A] hover:bg-[#F8F6F1] hover:text-[#0B2A4A]"
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-3 border-t border-gray-100">
                <button
                  onClick={() => { onNavigate("contact"); setMobileMenuOpen(false); }}
                  className="w-full py-3 bg-[#0B2A4A] text-[#E8D5A0] text-sm font-semibold rounded-sm tracking-wide"
                >
                  Engage Us
                </button>
              </div>
              <div className="pt-3 border-t border-gray-50 space-y-2 text-xs text-[#5A6B7A]">
                <a href="tel:+2348146035283" className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5" /> 08146035283
                </a>
                <a href="mailto:leadstrategist@veritaseagles.org" className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" /> leadstrategist@veritaseagles.org
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
