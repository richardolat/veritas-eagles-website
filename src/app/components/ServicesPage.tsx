import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

const SERVICES = [
  {
    id: "media-pr",
    number: "01",
    title: "Media & Public Relations",
    description:
      "We develop and implement strategic media relations solutions that place your brand at the centre of public conversation.",
    deliverables: [
      "Press release writing and distribution",
      "Press conferences and media briefings",
      "Media monitoring and analysis",
      "Media training for executives",
      "Crisis communication",
      "Reputation management",
      "Media advisory services",
    ],
    outcomes:
      "Increased media coverage, enhanced brand visibility, stronger media relationships, improved public perception.",
  },
  {
    id: "branding",
    number: "02",
    title: "Branding & Corporate Communication",
    description:
      "Your brand story deserves clarity and consistency. We help you craft compelling narratives that resonate.",
    deliverables: [
      "Corporate identity development",
      "Brand messaging and positioning",
      "Corporate storytelling",
      "Speechwriting and content development",
      "Internal communication strategy",
      "Annual reports and publications",
      "Executive communication",
    ],
    outcomes:
      "Clear brand identity, consistent messaging, improved stakeholder engagement, stronger organisational culture.",
  },
  {
    id: "digital",
    number: "03",
    title: "Digital & Social Media Management",
    description:
      "We help brands and leaders build visibility, credibility, and influence in the digital space. This is our specialty.",
    deliverables: [
      "Social media strategy and management",
      "Content creation (graphics, video, copy)",
      "Community management",
      "Online reputation management",
      "Digital advertising campaigns",
      "Analytics and growth strategy",
      "Influencer engagement",
    ],
    outcomes:
      "Increased online engagement, growing follower base, enhanced digital presence, measurable ROI on digital campaigns.",
  },
  {
    id: "political",
    number: "04",
    title: "Political Communications",
    description:
      "We design communication systems for political office holders, campaign organisations, and public officials.",
    deliverables: [
      "Campaign messaging and strategy",
      "Political media relations",
      "Digital political communication",
      "Candidate reputation management",
      "Stakeholder mapping and engagement",
      "Speechwriting and op-eds",
      "Constituency communication",
    ],
    outcomes:
      "Enhanced political visibility, improved voter perception, effective campaign messaging, crisis mitigation.",
  },
  {
    id: "crisis",
    number: "05",
    title: "Crisis & Reputation Management",
    description:
      "24/7 rapid response to protect and restore your reputation during critical incidents.",
    deliverables: [
      "Crisis communication planning",
      "24/7 rapid response team",
      "Stakeholder briefings",
      "Media statement preparation",
      "Crisis monitoring and assessment",
      "Post-crisis reputation restoration",
      "Social media crisis management",
    ],
    outcomes:
      "Minimized reputational damage, controlled narrative, stakeholder confidence, swift resolution.",
  },
  {
    id: "startup",
    number: "06",
    title: "Startup Advisory & Brand Launch",
    description:
      "For new brands and entrepreneurs launching into the market — from zero to visible.",
    deliverables: [
      "Launch communication strategy",
      "Brand positioning and messaging",
      "Media launch events",
      "Promotional campaigns",
      "Digital rollout plans",
      "Go-to-market strategy",
      "Investor communication",
    ],
    outcomes:
      "Successful market entry, strong initial visibility, investor interest, customer acquisition momentum.",
  },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="bg-[#F8F6F1]">

      {/* Hero */}
      <section className="bg-[#0B2A4A] text-white py-24 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#C99A2E]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-5">
            Our Capabilities
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight max-w-2xl">
            Services
          </h1>
          <p className="text-[#8FA3B8] text-lg max-w-2xl">
            Comprehensive communication solutions tailored to your unique needs — from media relations and digital strategy to crisis management and political communications.
          </p>
        </div>
      </section>

      {/* Service grid */}
      <section className="py-20 md:py-28 bg-[#EDE9E0]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D4CFC4]">
            {SERVICES.map((s) => (
              <div key={s.id} className="bg-white p-8">
                <p className="text-[#C99A2E] text-xs font-bold tracking-[0.2em] mb-4">{s.number}</p>
                <h3 className="text-[#0B2A4A] font-bold text-lg mb-3 leading-snug">{s.title}</h3>
                <p className="text-[#5A6B7A] text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion detail */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4 text-center">
            Service Details
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-12 text-center">
            What's Included
          </h2>

          <div className="space-y-2">
            {SERVICES.map((s) => (
              <div key={s.id} className="border border-[#EDE9E0] bg-[#F8F6F1]">
                <button
                  onClick={() => setOpenId(openId === s.id ? null : s.id)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[#C99A2E] text-xs font-bold tracking-widest">{s.number}</span>
                    <span className="text-[#0B2A4A] font-bold text-base">{s.title}</span>
                  </div>
                  {openId === s.id
                    ? <ChevronUp className="h-4 w-4 text-[#C99A2E] flex-shrink-0" />
                    : <ChevronDown className="h-4 w-4 text-[#5A6B7A] flex-shrink-0" />
                  }
                </button>

                {openId === s.id && (
                  <div className="px-6 pb-8 border-t border-[#EDE9E0]">
                    <p className="text-[#4A5568] leading-relaxed mt-5 mb-6">{s.description}</p>

                    <h4 className="text-[#0B2A4A] font-bold text-sm uppercase tracking-wider mb-4">
                      Key Deliverables
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-[#4A5568]">
                          <CheckCircle2 className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>

                    <div className="bg-[#0B2A4A] p-5">
                      <h4 className="text-[#C99A2E] font-semibold text-xs uppercase tracking-wider mb-2">
                        Expected Outcomes
                      </h4>
                      <p className="text-[#C0CDD8] text-sm leading-relaxed">{s.outcomes}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-20 md:py-28 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4 text-center">
            How We Engage
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-12 text-center">How We Work</h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Retainer */}
            <div className="bg-white border border-[#EDE9E0] p-8">
              <div className="w-8 h-[2px] bg-[#C99A2E] mb-6" />
              <h3 className="text-[#0B2A4A] font-bold text-xl mb-2">Retainer Packages</h3>
              <p className="text-[#5A6B7A] text-sm mb-8">Ongoing partnership for sustained communication excellence</p>

              {[
                {
                  tier: "Bronze",
                  items: ["Social media management (2 platforms)", "Monthly press releases", "Media monitoring"],
                },
                {
                  tier: "Silver",
                  items: ["All Bronze services", "Content creation & campaigns", "Quarterly media events"],
                },
                {
                  tier: "Gold",
                  items: ["All Silver services", "24/7 crisis response", "Full-service PR & digital"],
                },
              ].map((pkg) => (
                <div key={pkg.tier} className="mb-6 last:mb-0">
                  <p className="text-[#0B2A4A] font-semibold text-sm mb-2">{pkg.tier} Package</p>
                  <ul className="space-y-1.5">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#5A6B7A]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="text-xs text-[#5A6B7A] italic mt-6 pt-4 border-t border-[#EDE9E0]">
                Pricing available upon request
              </p>
            </div>

            {/* Project */}
            <div className="bg-white border border-[#EDE9E0] p-8">
              <div className="w-8 h-[2px] bg-[#C99A2E] mb-6" />
              <h3 className="text-[#0B2A4A] font-bold text-xl mb-2">Project Engagements</h3>
              <p className="text-[#5A6B7A] text-sm mb-8">Scoped deliverables for specific initiatives</p>

              {[
                {
                  title: "Product/Service Launch",
                  body: "Complete launch communication package including media events, digital campaigns, and press coverage.",
                },
                {
                  title: "Political Campaign",
                  body: "End-to-end campaign communication, messaging, media relations, and digital strategy.",
                },
                {
                  title: "Crisis Response",
                  body: "Immediate crisis management, stakeholder communication, and reputation restoration.",
                },
                {
                  title: "Digital Transformation",
                  body: "Social media audit, strategy development, content calendar, and 3–6 month implementation.",
                },
              ].map((item) => (
                <div key={item.title} className="mb-6 last:mb-0 pb-5 border-b border-[#EDE9E0] last:border-0 last:pb-0">
                  <p className="text-[#0B2A4A] font-semibold text-sm mb-1">{item.title}</p>
                  <p className="text-[#5A6B7A] text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
              <p className="text-xs text-[#5A6B7A] italic mt-2">
                Custom proposals based on scope and timeline
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#071828]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl text-white font-bold mb-5 leading-tight">
            Ready to Get Started?
          </h2>
          <p className="text-[#8FA3B8] text-lg mb-10">
            Contact us to schedule a meeting and receive a tailored proposal for your communication needs.
          </p>
          <button
            onClick={() => onNavigate("contact")}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C99A2E] text-[#071828] font-semibold text-sm tracking-wide rounded-sm hover:bg-[#E8D5A0] transition-all duration-200 group"
          >
            Contact Us Today
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
}
