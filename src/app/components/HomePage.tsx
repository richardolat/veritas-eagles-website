import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState, useEffect } from "react";
import { ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";
import teamPhoto from "../../imports/WhatsApp_Image_2026-07-27_at_9.51.20_PM-1.jpeg";
import slide1 from "../../imports/4.4.jpeg";
import slide2 from "../../imports/3.3.jpeg";
import slide3 from "../../imports/2.2.jpeg";
import slide4 from "../../imports/12.jpeg";
import slide5 from "../../imports/for_the_portfolio.jpeg";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const HERO_SLIDES = [
  {
    url: slide1,
    alt: "Veritas-Eagles Communications",
  },
  {
    url: teamPhoto,
    alt: "Veritas-Eagles creative team in strategy session",
  },
  {
    url: slide2,
    alt: "Veritas-Eagles Communications",
  },
  {
    url: slide3,
    alt: "Veritas-Eagles Communications",
  },
  {
    url: slide4,
    alt: "Veritas-Eagles Communications",
  },
  {
    url: slide5,
    alt: "Veritas-Eagles Communications",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Media & Public Relations",
    description:
      "Strategic media relations that place your brand at the centre of public conversation — press releases, briefings, media monitoring, and executive media training.",
  },
  {
    number: "02",
    title: "Branding & Corporate Communication",
    description:
      "Compelling brand narratives built for clarity and consistency — corporate identity, messaging, speechwriting, and internal communication strategy.",
  },
  {
    number: "03",
    title: "Digital & Social Media Management",
    description:
      "End-to-end digital strategy, content creation, community management, and analytics to build visibility and credibility across every platform.",
  },
  {
    number: "04",
    title: "Political Communications",
    description:
      "Integrated communication systems for political office holders, campaigns, and public officials — messaging, constituency engagement, and crisis mitigation.",
  },
  {
    number: "05",
    title: "Crisis & Reputation Management",
    description:
      "24/7 rapid response to protect and restore your reputation during critical incidents — monitoring, stakeholder briefings, and post-crisis restoration.",
  },
  {
    number: "06",
    title: "Startup Advisory & Brand Launch",
    description:
      "Market-entry communication for new brands — launch strategy, positioning, media events, and go-to-market digital rollout.",
  },
];

const TRUST_SECTORS = [
  "Government Institutions",
  "Corporate Organisations",
  "Political Leaders",
  "Sports Associations",
  "Startups & SMEs",
  "Public Figures",
  "NGOs & Civil Society",
  "Professional Bodies",
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#F8F6F1]">

      {/* ── HERO ── */}
      {/* min-height: 100vh is the universal fallback; 100svh overrides on browsers that support it */}
      <section
        className="relative flex items-center overflow-hidden min-h-screen"
        style={{ minHeight: "100svh" }}
      >
        {/* Carousel — CSS opacity transitions, no animation library */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((heroSlide, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                opacity: i === slide ? 1 : 0,
                transition: "opacity 1.2s ease-in-out",
              }}
            >
              <img
                src={heroSlide.url}
                alt={heroSlide.alt}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </div>
          ))}
          {/* Navy overlay */}
          <div className="absolute inset-0 bg-[#071828]/75" />
          {/* Gold-tinted bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#071828] to-transparent" />
          {/* Thin gold vertical accent */}
          <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-[#C99A2E]" />
        </div>

        {/* Hero content */}
        <style>{`@keyframes heroFadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 md:py-40">
          <div style={{ animation: "heroFadeUp 0.9s ease-out 0.3s both" }}>
            <p className="text-[#C99A2E] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-wide uppercase mb-4 leading-tight drop-shadow-lg">
              Veritas-Eagles Communication & Services Ltd
            </p>

            <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 max-w-4xl">
              Driving Visibility,{" "}
              <span className="text-[#C99A2E] italic">Building Trust</span>
            </h1>

            <p className="text-[#C0CDD8] text-base md:text-lg lg:text-xl max-w-2xl mb-10 leading-relaxed font-light">
              Nigeria's strategic communications partner for institutions, corporate clients, and leaders. We shape narratives, manage reputations, and deliver measurable results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate("contact")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C99A2E] text-[#071828] font-semibold text-sm tracking-wide rounded-sm hover:bg-[#E8D5A0] transition-all duration-200 group"
              >
                Engage Us
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate("work")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/30 text-white font-medium text-sm tracking-wide rounded-sm hover:border-[#C99A2E] hover:text-[#C99A2E] transition-all duration-200"
              >
                View Our Work
              </button>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-10 left-6 lg:left-8 z-10 flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`h-[2px] transition-all duration-300 rounded-full ${
                i === slide ? "w-8 bg-[#C99A2E]" : "w-4 bg-white/30"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ── WHO WE ARE + STAT TILES ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
                Who We Are
              </p>
              <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-6 leading-tight">
                Strategic Communication<br />Built on Truth
              </h2>
              <div className="w-12 h-[2px] bg-[#C99A2E] mb-8" />
              <p className="text-[#4A5568] leading-relaxed mb-5">
                <strong className="text-[#0D1B2A]">Veritas-Eagles Communication and Services Ltd</strong> is a fast rising PR and Strategic Communication firm committed to shaping public perception, growing brand visibility, and driving high-level engagement for clients across Nigeria.
              </p>
              <p className="text-[#4A5568] leading-relaxed mb-5">
                We deliver communication solutions backed by research, creativity, data, and media intelligence.
              </p>
              <p className="text-[#4A5568] leading-relaxed mb-8">
                Our clients include government institutions, private organisations, startups, political leaders, and public figures who trust us to manage their reputation and amplify their message.
              </p>
              <button
                onClick={() => onNavigate("about")}
                className="inline-flex items-center gap-2 text-[#0B2A4A] font-semibold text-sm tracking-wide border-b-2 border-[#C99A2E] pb-0.5 hover:text-[#C99A2E] transition-colors group"
              >
                Our story
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Stat tiles — drawn from documented VECS strategic comms cases */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  label: "90-Day Brand Rollout",
                  sub: "\"Infinite Impact\" campaign deployed across TV, radio, billboards, and print in three cities simultaneously",
                },
                {
                  label: "6-State Radio Reach",
                  sub: "University enrolment campaign built across six states via radio partnerships, jingles, and sponsored programmes",
                },
                {
                  label: "12-Month Market Strategy",
                  sub: "Indigenous HR and payroll software repositioned against foreign brands with a full KPI-tracked campaign",
                },
                {
                  label: "2 Days In. 6 Months On.",
                  sub: "Public sector training programme for all LGA press secretaries, followed by six months of peer webinars and advisory",
                },
              ].map((tile, i) => (
                <div
                  key={i}
                  className="border border-[#EDE9E0] p-7 rounded-sm bg-[#F8F6F1] hover:border-[#C99A2E] hover:bg-white transition-all duration-200"
                >
                  <p className="text-[#0B2A4A] font-bold text-base mb-2 leading-snug">
                    {tile.label}
                  </p>
                  <p className="text-[#5A6B7A] text-sm leading-relaxed">
                    {tile.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 md:py-28 bg-[#EDE9E0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
                Our Capabilities
              </p>
              <h2 className="text-3xl md:text-4xl text-[#0B2A4A] leading-tight">
                What We Do
              </h2>
            </div>
            <button
              onClick={() => onNavigate("services")}
              className="inline-flex items-center gap-2 text-[#0B2A4A] font-semibold text-sm tracking-wide border-b-2 border-[#C99A2E] pb-0.5 hover:text-[#C99A2E] transition-colors group self-start md:self-auto"
            >
              All services
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D4CFC4]">
            {SERVICES.map((s) => (
              <div
                key={s.number}
                className="bg-white p-8 hover:bg-[#0B2A4A] group transition-all duration-300 cursor-pointer"
                onClick={() => onNavigate("services")}
              >
                <p className="text-[#C99A2E] text-xs font-bold tracking-[0.2em] mb-4 group-hover:text-[#E8D5A0]">
                  {s.number}
                </p>
                <h3 className="text-[#0B2A4A] text-lg font-bold mb-3 group-hover:text-white transition-colors leading-snug">
                  {s.title}
                </h3>
                <p className="text-[#5A6B7A] text-sm leading-relaxed group-hover:text-[#8FA3B8] transition-colors">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CASE STUDY HIGHLIGHTS ── */}
      <section className="py-20 md:py-28 bg-[#0B2A4A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
              Selected Work
            </p>
            <h2 className="text-3xl md:text-4xl text-white leading-tight">
              Results That Speak
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Case 1: Infinite Impact — Corporate Brand Campaign */}
            <div className="bg-[#071828] border border-[#C99A2E]/20 p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 border border-[#C99A2E]/40 rounded-sm">
                  Corporate Brand Campaign
                </span>
                <span className="text-[#5A7A96] text-xs">90-day phased rollout</span>
              </div>
              <h3 className="text-white text-xl md:text-2xl font-bold mb-2 leading-snug">
                "Infinite Impact" — Facility Management Firm
              </h3>
              <p className="text-[#5A7A96] text-sm mb-6">Client name withheld — NDA</p>

              <div>
                <p className="text-[#8FA3B8] text-[10px] uppercase tracking-widest mb-2 font-semibold">The Challenge</p>
                <p className="text-[#C0CDD8] text-sm leading-relaxed mb-5">
                  A facility management firm needed to stand out in a crowded, loosely regulated sector and become the first call for C-suite buyers across maritime, oil and gas, telecoms, and healthcare.
                </p>
                <p className="text-[#8FA3B8] text-[10px] uppercase tracking-widest mb-2 font-semibold">Our Approach</p>
                <p className="text-[#C0CDD8] text-sm leading-relaxed mb-6">
                  Built the "Infinite Impact" campaign around an infinity loop visual identity — TV scripting and deployment, billboards, radio and print across three cities, landing page, SEO, conference sponsorships, guerrilla installations, and a CSR youth training activation.
                </p>
                <p className="text-[#8FA3B8] text-[10px] uppercase tracking-widest mb-3 font-semibold">What Was Delivered</p>
                <ul className="space-y-2.5">
                  {[
                    "TV, billboard, radio, and print campaign live across three cities simultaneously",
                    "Landing page, SEO, whitepapers, and LinkedIn polls deployed for inbound lead generation",
                    "Conference sponsorships and executive presentations in maritime, oil and gas, healthcare",
                    "Guerrilla installations and urban murals in high-traffic commercial areas",
                    "CSR youth maintenance training anchored the brand in local communities",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                      <span className="text-[#C0CDD8] text-sm leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-6 border-t border-[#163D5B] flex flex-wrap gap-2">
                {["Brand Campaign", "TV & Radio", "Digital Strategy", "CSR Activation"].map((tag) => (
                  <span key={tag} className="text-[#5A7A96] text-[10px] border border-[#C99A2E]/20 px-2 py-1 rounded-sm uppercase tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Case 2: Radio-First Political Campaign */}
            <div className="bg-[#071828] border border-[#C99A2E]/20 p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.2em] uppercase px-3 py-1 border border-[#C99A2E]/40 rounded-sm">
                  Political Communications
                </span>
                <span className="text-[#5A7A96] text-xs">Full campaign period</span>
              </div>
              <h3 className="text-white text-xl md:text-2xl font-bold mb-2 leading-snug">
                Radio-First Grassroots Re-election Campaign
              </h3>
              <p className="text-[#5A7A96] text-sm mb-6">Re-election Campaign · Client name withheld — NDA</p>

              <div>
                <p className="text-[#8FA3B8] text-[10px] uppercase tracking-widest mb-2 font-semibold">The Challenge</p>
                <p className="text-[#C0CDD8] text-sm leading-relaxed mb-5">
                  The campaign needed to reach everyday voters during their daily routines — in communities where radio in local languages carried far more credibility than any national platform.
                </p>
                <p className="text-[#8FA3B8] text-[10px] uppercase tracking-widest mb-2 font-semibold">Our Approach</p>
                <p className="text-[#C0CDD8] text-sm leading-relaxed mb-6">
                  Radio-first strategy with morning, midday, and evening slots in local languages. Trusted community figures recruited and trained as on-air presenters. Weekly scripted briefing packs with verified achievements and counter-FAQs distributed throughout.
                </p>
                <p className="text-[#8FA3B8] text-[10px] uppercase tracking-widest mb-3 font-semibold">What Was Delivered</p>
                <ul className="space-y-2.5">
                  {[
                    "Morning, midday, and evening local language slots secured and programmed throughout the campaign",
                    "Community voices recruited, trained, and deployed as on-air presenters for grassroots credibility",
                    "Weekly briefing packs with verified achievements and prepared counter-FAQs delivered consistently",
                    "Senior officials placed on regional and community stations for direct-to-voter messaging",
                    "Call-in formats with live fact-checking and counter-narrative protocols deployed",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                      <span className="text-[#C0CDD8] text-sm leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-6 border-t border-[#163D5B] flex flex-wrap gap-2">
                {["Political Communications", "Radio Strategy", "Grassroots Outreach", "Message Management"].map((tag) => (
                  <span key={tag} className="text-[#5A7A96] text-[10px] border border-[#C99A2E]/20 px-2 py-1 rounded-sm uppercase tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => onNavigate("work")}
              className="inline-flex items-center gap-2 border border-[#C99A2E]/40 text-[#C99A2E] px-8 py-3.5 text-sm font-semibold tracking-wide rounded-sm hover:bg-[#C99A2E] hover:text-[#071828] transition-all duration-200"
            >
              View All Case Studies
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="py-16 bg-white border-y border-[#EDE9E0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#5A6B7A] text-[10px] font-semibold tracking-[0.25em] uppercase text-center mb-8">
            Trusted across Nigeria's public and private sectors
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {TRUST_SECTORS.map((sector) => (
              <span
                key={sector}
                className="px-4 py-2 border border-[#EDE9E0] text-[#0B2A4A] text-xs font-medium tracking-wide rounded-sm bg-[#F8F6F1]"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FROM THE CASE FILES ── */}
      <section className="py-20 bg-[#F8F6F1]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="w-10 h-[2px] bg-[#C99A2E] mx-auto mb-4" />
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-2 text-center">
            From the Case Files
          </p>
          <h2 className="text-[#0B2A4A] font-bold text-2xl md:text-3xl text-center mb-10 leading-tight">
            Real Work. Documented Outcomes.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#EDE9E0] p-6 hover:border-[#C99A2E] transition-colors">
              <div className="w-6 h-[2px] bg-[#C99A2E] mb-4" />
              <p className="text-[#0B2A4A] font-bold text-sm mb-2">"Infinite Impact" — Facility Management</p>
              <p className="text-[#5A6B7A] text-sm leading-relaxed mb-4">
                A 90-day brand campaign built around an infinity loop identity — TV, radio, billboards, and print deployed across three cities simultaneously, targeting maritime, oil and gas, telecoms, and healthcare.
              </p>
              <p className="text-[#C99A2E] text-[10px] font-semibold tracking-widest uppercase">
                Corporate Brand Campaign
              </p>
            </div>
            <div className="bg-white border border-[#EDE9E0] p-6 hover:border-[#C99A2E] transition-colors">
              <div className="w-6 h-[2px] bg-[#C99A2E] mb-4" />
              <p className="text-[#0B2A4A] font-bold text-sm mb-2">University Enrolment — Six States</p>
              <p className="text-[#5A6B7A] text-sm leading-relaxed mb-4">
                A new private university needed a steady enrolment pipeline. Radio partnerships, school visits, influencer outreach, and social content were coordinated across six states to build credibility and drive applications.
              </p>
              <p className="text-[#C99A2E] text-[10px] font-semibold tracking-widest uppercase">
                Education Communications
              </p>
            </div>
            <div className="bg-white border border-[#EDE9E0] p-6 hover:border-[#C99A2E] transition-colors">
              <div className="w-6 h-[2px] bg-[#C99A2E] mb-4" />
              <p className="text-[#0B2A4A] font-bold text-sm mb-2">Radio-First Re-election Campaign</p>
              <p className="text-[#5A6B7A] text-sm leading-relaxed mb-4">
                Local language radio slots secured across morning, midday, and evening — trusted community voices trained as on-air presenters, weekly scripted briefings distributed, and call-in formats run with live fact-checking throughout.
              </p>
              <p className="text-[#C99A2E] text-[10px] font-semibold tracking-widest uppercase">
                Political Communications
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="py-20 md:py-28 bg-[#071828] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full border border-[#C99A2E] translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full border border-[#C99A2E] -translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-5">
            Let's Work Together
          </p>
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Ready to shape<br />your narrative?
          </h2>
          <p className="text-[#8FA3B8] text-base md:text-lg mb-10 leading-relaxed">
            Contact us to schedule a meeting and receive a tailored proposal for your communication needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C99A2E] text-[#071828] font-semibold text-sm tracking-wide rounded-sm hover:bg-[#E8D5A0] transition-all duration-200 group"
            >
              Get in Touch
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate("services")}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-medium text-sm rounded-sm hover:border-[#C99A2E] hover:text-[#C99A2E] transition-all duration-200"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
