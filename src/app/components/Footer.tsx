import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";
import { XIcon } from "./ui/x-icon";
import logo from "figma:asset/a554bf6d297c29ae773d9d6ecbd67856c86b83c8.png";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0A3D62] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <img src={logo} alt="Veritas-Eagles" className="h-10 mb-4 brightness-0 invert" />
            <p className="text-[#82CCDD] mb-2 italic">
              Driving Visibility, Building Trust
            </p>
            <p className="text-[#82CCDD] mb-4">
              Strategic communications & media relations for institutions and leaders.
            </p>
            <p className="text-sm">
              RC: 8083874 | TIN: 32481332-0001
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#82CCDD] mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate("home")} className="hover:text-[#82CCDD] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("about")} className="hover:text-[#82CCDD] transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("services")} className="hover:text-[#82CCDD] transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("work")} className="hover:text-[#82CCDD] transition-colors">
                  Our Work
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("blog")} className="hover:text-[#82CCDD] transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("contact")} className="hover:text-[#82CCDD] transition-colors">
                  Contact
                </button>
              </li>
              <li className="pt-2 border-t border-[#3C6382] mt-2">
                <button onClick={() => onNavigate("admin-login")} className="hover:text-[#82CCDD] transition-colors text-sm opacity-70">
                  Admin Login
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[#82CCDD] mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+2348146035283" className="hover:text-[#82CCDD] transition-colors block">
                    08146035283
                  </a>
                  <a href="tel:+2348060193402" className="hover:text-[#82CCDD] transition-colors block">
                    08060193402
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="mailto:leadstrategist@veritaseagles.org" className="hover:text-[#82CCDD] transition-colors block">
                    leadstrategist@veritaseagles.org
                  </a>
                  <a href="mailto:arin@veritaseagles.org" className="hover:text-[#82CCDD] transition-colors block">
                    arin@veritaseagles.org
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                <span>
                  40 Majekodunmi Street, Off Allen,<br />
                  Ikeja, Lagos State
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a href="https://x.com/vecs_pr" target="_blank" rel="noopener noreferrer" className="hover:text-[#82CCDD] transition-colors" aria-label="Twitter/X">
                <XIcon className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/veritas-eagles-communication/" target="_blank" rel="noopener noreferrer" className="hover:text-[#82CCDD] transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/vecs_pr" target="_blank" rel="noopener noreferrer" className="hover:text-[#82CCDD] transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com/share/1ANZivwu78/" target="_blank" rel="noopener noreferrer" className="hover:text-[#82CCDD] transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#3C6382] mt-8 pt-8 text-center text-sm">
          <p>© 2025 Veritas-Eagles Communication & Services Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}