import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Instagram, Clock, Facebook, Send, ArrowRight } from "lucide-react";
import { XIcon } from "./ui/x-icon";
import { toast } from "sonner";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    industry: "",
    engagementType: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const industries = [
    "Government / Public Sector",
    "Corporate / Business",
    "Political Campaign / Office",
    "Non-Governmental Organisation",
    "Sports / Entertainment",
    "Startup / SME",
    "Media / Publishing",
    "Other",
  ];

  const engagementTypes = [
    "Media & Public Relations",
    "Digital & Social Media Management",
    "Crisis & Reputation Management",
    "Political Communications",
    "Branding & Corporate Communication",
    "Startup Advisory & Brand Launch",
    "General Enquiry",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "a6d0ba5a-7075-4a86-ac0d-118ecaf85da8",
          from_name: formData.name,
          email: formData.email,
          subject: `New Enquiry from ${formData.name} — ${formData.engagementType || "General"}`,
          message: `
Name: ${formData.name}
Organization: ${formData.organization}
Industry: ${formData.industry}
Engagement Type: ${formData.engagementType}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}
          `,
          to_email: "leadstrategist@veritaseagles.org",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        toast.success("Message sent. We'll respond within 24 hours.");
        setTimeout(() => {
          setFormData({
            name: "", organization: "", industry: "", engagementType: "",
            email: "", phone: "", message: "",
          });
          setSubmitted(false);
        }, 6000);
      } else {
        toast.error("Failed to send. Please email info@veritaseagles.org directly.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Failed to send. Please email info@veritaseagles.org directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-[#F8F6F1]">

      {/* Hero */}
      <section className="bg-[#0B2A4A] text-white py-24 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#C99A2E]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-5">
            Get in Touch
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight max-w-2xl">
            Contact Us
          </h1>
          <p className="text-[#8FA3B8] text-lg max-w-2xl">
            Let's help you elevate your brand, manage perception, and communicate with impact.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">

            {/* Contact information */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
                  Reach Us
                </p>
                <h2 className="text-2xl md:text-3xl text-[#0B2A4A] font-bold mb-6">
                  Contact Information
                </h2>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: <Phone className="h-4 w-4" />,
                    label: "Phone",
                    lines: [
                      <a key="1" href="tel:+2348146035283" className="block text-[#4A5568] hover:text-[#C99A2E] transition-colors">08146035283</a>,
                      <a key="2" href="tel:+2348060193402" className="block text-[#4A5568] hover:text-[#C99A2E] transition-colors">08060193402</a>,
                      <span key="3" className="block text-[#5A6B7A] text-xs mt-1">Monday – Friday, 9:00 AM – 5:00 PM</span>,
                    ],
                  },
                  {
                    icon: <Mail className="h-4 w-4" />,
                    label: "Email",
                    lines: [
                      <a key="0" href="mailto:info@veritaseagles.org" className="block text-[#4A5568] hover:text-[#C99A2E] transition-colors break-all">info@veritaseagles.org</a>,
                      <a key="1" href="mailto:leadstrategist@veritaseagles.org" className="block text-[#4A5568] hover:text-[#C99A2E] transition-colors break-all">leadstrategist@veritaseagles.org</a>,
                      <a key="2" href="mailto:arin@veritaseagles.org" className="block text-[#4A5568] hover:text-[#C99A2E] transition-colors">arin@veritaseagles.org</a>,
                      <span key="3" className="block text-[#5A6B7A] text-xs mt-1">We respond within 24 hours</span>,
                    ],
                  },
                  {
                    icon: <MapPin className="h-4 w-4" />,
                    label: "Office",
                    lines: [
                      <span key="1" className="block text-[#4A5568]">40 Majekodunmi Street, Off Allen,</span>,
                      <span key="2" className="block text-[#4A5568]">Ikeja, Lagos State, Nigeria</span>,
                    ],
                  },
                  {
                    icon: <Clock className="h-4 w-4" />,
                    label: "Emergency Contact",
                    lines: [
                      <span key="1" className="block text-[#4A5568]">24/7 crisis response available</span>,
                      <a key="2" href="tel:+2348146035283" className="block text-[#4A5568] hover:text-[#C99A2E] transition-colors font-semibold">08146035283</a>,
                    ],
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-[#0B2A4A] flex items-center justify-center text-[#C99A2E] flex-shrink-0 rounded-sm">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[#0B2A4A] font-semibold text-sm mb-1">{item.label}</p>
                      <div className="text-sm">{item.lines}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Company details */}
              <div className="bg-white border border-[#EDE9E0] p-6">
                <h3 className="text-[#0B2A4A] font-bold text-sm mb-4">Company Details</h3>
                <div className="space-y-1.5 text-sm text-[#4A5568]">
                  <p><span className="text-[#0B2A4A] font-semibold">Name:</span> Veritas-Eagles Communications and Services Ltd</p>
                  <p><span className="text-[#0B2A4A] font-semibold">RC Number:</span> 8083874</p>
                  <p><span className="text-[#0B2A4A] font-semibold">Tax ID:</span> TIN 32481332-0001</p>
                </div>
              </div>

              {/* Social links */}
              <div>
                <h3 className="text-[#0B2A4A] font-bold text-sm mb-4">Connect With Us</h3>
                <div className="flex gap-3">
                  {[
                    { href: "https://x.com/vecs_pr", label: "X", icon: <XIcon className="h-4 w-4" /> },
                    { href: "https://www.instagram.com/vecs_pr", label: "Instagram", icon: <Instagram className="h-4 w-4" /> },
                    { href: "https://www.linkedin.com/company/veritas-eagles-communication/", label: "LinkedIn", icon: <Linkedin className="h-4 w-4" /> },
                    { href: "https://www.facebook.com/share/1ANZivwu78/", label: "Facebook", icon: <Facebook className="h-4 w-4" /> },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-10 h-10 bg-[#0B2A4A] flex items-center justify-center text-[#E8D5A0] rounded-sm hover:bg-[#C99A2E] hover:text-[#071828] transition-all duration-200"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Enquiry form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-[#EDE9E0] p-8 md:p-10">
                <div className="mb-8">
                  <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-2">
                    Send a Message
                  </p>
                  <h2 className="text-2xl text-[#0B2A4A] font-bold">Structured Enquiry Form</h2>
                  <p className="text-[#5A6B7A] text-sm mt-2">
                    Tell us about your industry and communication needs so we can respond with precision.
                  </p>
                </div>

                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-[#0B2A4A] rounded-sm flex items-center justify-center text-[#C99A2E] mx-auto mb-5">
                      <Send className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl text-[#0B2A4A] font-bold mb-2">Message Sent</h3>
                    <p className="text-[#5A6B7A] mb-1">
                      Thank you for reaching out. We'll respond within 24 hours.
                    </p>
                    <p className="text-sm text-[#5A6B7A]">
                      Reply to: <strong>{formData.email}</strong>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#0B2A4A] font-semibold text-xs uppercase tracking-wide mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full border border-[#EDE9E0] px-4 py-3 text-sm text-[#0D1B2A] bg-[#F8F6F1] focus:outline-none focus:border-[#C99A2E] transition-colors"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-[#0B2A4A] font-semibold text-xs uppercase tracking-wide mb-2">
                          Organisation
                        </label>
                        <input
                          type="text"
                          name="organization"
                          value={formData.organization}
                          onChange={handleChange}
                          className="w-full border border-[#EDE9E0] px-4 py-3 text-sm text-[#0D1B2A] bg-[#F8F6F1] focus:outline-none focus:border-[#C99A2E] transition-colors"
                          placeholder="Your organisation"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#0B2A4A] font-semibold text-xs uppercase tracking-wide mb-2">
                          Industry / Sector
                        </label>
                        <select
                          name="industry"
                          value={formData.industry}
                          onChange={handleChange}
                          className="w-full border border-[#EDE9E0] px-4 py-3 text-sm text-[#0D1B2A] bg-[#F8F6F1] focus:outline-none focus:border-[#C99A2E] transition-colors"
                        >
                          <option value="">Select your sector</option>
                          {industries.map((ind) => (
                            <option key={ind} value={ind}>{ind}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[#0B2A4A] font-semibold text-xs uppercase tracking-wide mb-2">
                          Engagement Type
                        </label>
                        <select
                          name="engagementType"
                          value={formData.engagementType}
                          onChange={handleChange}
                          className="w-full border border-[#EDE9E0] px-4 py-3 text-sm text-[#0D1B2A] bg-[#F8F6F1] focus:outline-none focus:border-[#C99A2E] transition-colors"
                        >
                          <option value="">Select service area</option>
                          {engagementTypes.map((et) => (
                            <option key={et} value={et}>{et}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#0B2A4A] font-semibold text-xs uppercase tracking-wide mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full border border-[#EDE9E0] px-4 py-3 text-sm text-[#0D1B2A] bg-[#F8F6F1] focus:outline-none focus:border-[#C99A2E] transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label className="block text-[#0B2A4A] font-semibold text-xs uppercase tracking-wide mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full border border-[#EDE9E0] px-4 py-3 text-sm text-[#0D1B2A] bg-[#F8F6F1] focus:outline-none focus:border-[#C99A2E] transition-colors"
                          placeholder="+234 XXX XXX XXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#0B2A4A] font-semibold text-xs uppercase tracking-wide mb-2">
                        Your Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full border border-[#EDE9E0] px-4 py-3 text-sm text-[#0D1B2A] bg-[#F8F6F1] focus:outline-none focus:border-[#C99A2E] transition-colors resize-none"
                        placeholder="Describe your communication needs..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-4 bg-[#0B2A4A] text-[#E8D5A0] font-semibold text-sm tracking-wide hover:bg-[#C99A2E] hover:text-[#071828] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="animate-pulse">Sending…</span>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-center text-[#5A6B7A]">
                      By submitting, you agree to be contacted regarding your enquiry.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 bg-[#071828]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl text-white font-bold mb-5">
            Ready to Partner With Us?
          </h2>
          <p className="text-[#8FA3B8] text-lg mb-4">
            Let's work together to shape your story and grow trust with your audiences.
          </p>
          <p className="text-[#5A6B7A] text-sm">
            Contact us today to schedule a meeting and receive a tailored proposal.
          </p>
        </div>
      </section>
    </div>
  );
}
