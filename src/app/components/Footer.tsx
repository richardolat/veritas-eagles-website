import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";
import { XIcon } from "./ui/x-icon";
import logo from "../../imports/veritas_logo_p.jpeg";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Services", id: "services" },
    { name: "Our Work", id: "work" },
    { name: "Insight Hub", id: "blog" },
    { name: "Contact", id: "contact" },
  ];

  const services = [
    "Media & Public Relations",
    "Digital & Social Media",
    "Political Communications",
    "Crisis & Reputation Management",
    "Branding & Corporate Comms",
    "Startup Advisory",
  ];

  return (
    <footer className="bg-[#071828] text-white">
      {/* Gold accent top rule */}
      <div className="h-[3px] bg-gradient-to-r from-[#071828] via-[#C99A2E] to-[#071828]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div
              className="inline-block bg-white rounded px-3 py-2 mb-5 cursor-pointer"
              onClick={() => onNavigate("home")}
            >
              <img
                src={logo}
                alt="Veritas-Eagles Communication"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.2em] uppercase mb-4">
              Driving Visibility, Building Trust
            </p>
            <p className="text-[#8FA3B8] text-sm leading-relaxed mb-5">
              Nigeria's strategic communications partner for institutions, corporate clients, and leaders. Committed to clarity, credibility, and measurable impact.
            </p>
            <div className="text-[#5A7A96] text-xs space-y-1 mb-6">
              <p>RC: 8083874 &nbsp;·&nbsp; TIN: 32481332-0001</p>
              <p>Incorporated: 20th November 2024</p>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { href: "https://x.com/vecs_pr", label: "X", icon: <XIcon className="h-3.5 w-3.5" /> },
                { href: "https://www.linkedin.com/company/veritas-eagles-communication/", label: "LinkedIn", icon: <Linkedin className="h-3.5 w-3.5" /> },
                { href: "https://www.instagram.com/vecs_pr", label: "Instagram", icon: <Instagram className="h-3.5 w-3.5" /> },
                { href: "https://www.facebook.com/share/1ANZivwu78/", label: "Facebook", icon: <Facebook className="h-3.5 w-3.5" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-sm bg-[#0B2A4A] border border-[#C99A2E]/20 flex items-center justify-center text-[#8FA3B8] hover:bg-[#C99A2E] hover:text-[#071828] hover:border-[#C99A2E] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.2em] uppercase mb-5 pb-2 border-b border-[#C99A2E]/20">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-[#8FA3B8] hover:text-[#C99A2E] transition-colors text-sm text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.2em] uppercase mb-5 pb-2 border-b border-[#C99A2E]/20">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => onNavigate("services")}
                    className="text-[#8FA3B8] hover:text-[#C99A2E] transition-colors text-sm text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.2em] uppercase mb-5 pb-2 border-b border-[#C99A2E]/20">
              Contact
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+2348146035283" className="text-[#8FA3B8] hover:text-[#C99A2E] transition-colors block">
                    08146035283
                  </a>
                  <a href="tel:+2348060193402" className="text-[#8FA3B8] hover:text-[#C99A2E] transition-colors block">
                    08060193402
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                <div>
                  <a href="mailto:info@veritaseagles.org" className="text-[#8FA3B8] hover:text-[#C99A2E] transition-colors block break-all">
                    info@veritaseagles.org
                  </a>
                  <a href="mailto:leadstrategist@veritaseagles.org" className="text-[#8FA3B8] hover:text-[#C99A2E] transition-colors block break-all">
                    leadstrategist@veritaseagles.org
                  </a>
                  <a href="mailto:arin@veritaseagles.org" className="text-[#8FA3B8] hover:text-[#C99A2E] transition-colors block">
                    arin@veritaseagles.org
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                <p className="text-[#8FA3B8] leading-relaxed">
                  40 Majekodunmi Street,<br />
                  Off Allen, Ikeja,<br />
                  Lagos State, Nigeria
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#0B2A4A] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#3D5A73]">
          <p>© {new Date().getFullYear()} Veritas-Eagles Communications and Services Ltd. All rights reserved.</p>
          <p>Strategic PR &amp; Communications · Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
