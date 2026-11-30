import { CheckCircle2, Quote } from "lucide-react";

const CASE_STUDIES = [
  {
    id: "nafa",
    title: "Nigerian America Flag Football — Media & Brand Partnership",
    client: "Nigerian America Flag Football (NAFA)",
    category: "Sports PR & Digital Media",
    duration: "Ongoing",
    challenge:
      "Establish media visibility, digital presence, and brand identity for an emerging sports organisation promoting American flag football across Nigeria — a sport with low existing awareness in the market.",
    solution:
      "Developed and executed a social media strategy, content calendar, community management programme, and press outreach campaign to grow audience engagement, raise brand awareness, and position NAFA as a credible sporting body.",
    outcomes: [
      "Active social media presence established across all key platforms with consistent content output",
      "Press coverage of NAFA activities, tournaments, and milestones generated across sports and general media",
      "Community engagement and follower base grown consistently through structured content programming",
      "Brand recognition built within Nigeria's sports media landscape as an emerging association",
      "Ongoing partnership continues to support organisational growth and media relations",
    ],
    services: ["Social Media Management", "Press Relations", "Digital Strategy", "Sports PR"],
  },
  {
    id: "tech-market-entry",
    title: "Technology Market Entry — HR & Payroll Software Repositioning",
    client: "Indigenous Software Company (name withheld — NDA)",
    category: "Market Strategy · Technology",
    duration: "12-month engagement",
    challenge:
      "An indigenous HR, payroll, and accounting software firm with over 20 years of professional services history needed repositioning as a credible alternative to well-funded foreign software brands dominating the Nigerian enterprise market.",
    solution:
      "A 12-month integrated market strategy combining thought leadership, paid digital campaigns across LinkedIn, Google, and Meta, live demos and webinars, a structured referral programme, and a KPI framework to track and demonstrate commercial progress.",
    outcomes: [
      "Thought leadership and bylined articles placed in major Nigerian business publications to build category authority",
      "Paid campaigns across LinkedIn, Google, and Meta deployed with cost-per-lead performance tracking",
      "Monthly live demos and webinars with chamber of commerce participation established as a recurring pipeline activity",
      "Referral and partner programme launched alongside WhatsApp and Slack community building for client retention",
      "CSR activation via scholarships and SME support built credibility and goodwill in the business community",
      "KPI framework deployed tracking leads, conversion rates, branded search volume, and customer retention metrics",
    ],
    services: ["Market Strategy", "Thought Leadership", "Digital Campaigns", "Community Building", "Brand Positioning"],
  },
  {
    id: "infinite-impact",
    title: '"Infinite Impact" — Corporate Brand Campaign',
    client: "Facility Management Company (name withheld — NDA)",
    category: "Corporate Brand Campaign",
    duration: "90-day phased rollout",
    challenge:
      "A facility management firm offering soft services, technical maintenance, and FM administration needed to break through a crowded, loosely regulated sector and become the default first call for C-suite procurement teams in maritime, oil and gas, telecoms, and healthcare.",
    solution:
      'Created and executed the "Infinite Impact" campaign built around an infinity loop visual identity. A phased 90-day rollout combined TV scripting, billboards, radio and print across three cities, a campaign landing page, SEO, whitepapers, LinkedIn polls, conference sponsorship, guerrilla street installations, and a CSR youth training activation — each touchpoint targeted at decision-makers in the firm\'s priority sectors.',
    outcomes: [
      "TV scripts created and campaign deployed with billboards, radio, and print across three major cities simultaneously",
      "Campaign landing page, SEO, whitepapers, and LinkedIn polls activated for inbound lead generation",
      "Conference sponsorships and executive presentations secured in maritime, oil and gas, and healthcare verticals",
      "Guerrilla installations and urban murals placed in high-traffic commercial and industrial areas",
      "Youth maintenance training programme launched as CSR activation, anchoring the brand within communities",
    ],
    services: ["Brand Campaign", "Media Relations", "Digital Strategy", "Corporate Communications", "CSR Activation"],
  },
  {
    id: "university-enrolment",
    title: "Enrolment Campaign — New Private University",
    client: "Newly Established Private University (name withheld — NDA)",
    category: "Education Communications",
    duration: "Ongoing multi-channel engagement",
    challenge:
      "A newly established private university needed a sustainable enrolment pipeline beyond its first cohort — with a mandate to communicate institutional credibility and course quality to prospective students, parents, and secondary school counsellors across six states.",
    solution:
      "A multi-channel enrolment communications strategy combining daily social content, radio partnerships across six states, education influencer outreach, earned media placement, and on-the-ground secondary school visits — with third-party validators deployed to build trust for a new institution.",
    outcomes: [
      "Content calendars deployed and managed across Facebook, Instagram, TikTok, and YouTube",
      "Radio partnerships and courtesy visits coordinated across six states for regional audience penetration",
      "Sponsored radio programmes, jingles, and TV features secured to build awareness in target geographies",
      "Education bloggers and parenting influencers activated as trusted third-party validators for a new institution",
      "Secondary school visits and career talks organised to directly engage prospective students and counsellors",
      "Host community CSR programme launched to build local goodwill and institutional trust",
    ],
    services: ["Education PR", "Social Media Management", "Media Relations", "Influencer Outreach", "Radio Strategy"],
  },
  {
    id: "lgps-training",
    title: "Capacity Building — Local Government Press Secretaries",
    client: "State Government — All LGA Chief Press Secretaries",
    category: "Public Sector Training",
    duration: "2-day intensive · 6-month follow-up",
    challenge:
      "Local council chief press secretaries lacked structured skills in modern crisis communication, AI-assisted monitoring, and translating government development data into stories that resonate with ordinary citizens — leaving councils vulnerable and messaging inconsistent.",
    solution:
      "Designed and delivered a two-day capacity-building programme covering crisis detection, counter-messaging, AI social listening tools, storytelling from policy data, and live crisis simulation — followed by six months of peer webinars and ongoing advisory consultation.",
    outcomes: [
      "Two-day programme delivered covering crisis detection, live simulation, and counter-narrative protocols for all LGA press secretaries",
      "AI tools for social listening and sentiment tracking introduced and demonstrated across all participating councils",
      "Participants trained to convert policy and infrastructure data into emotionally resonant, citizen-facing stories",
      "Stakeholder engagement techniques across languages, faiths, and community structures included in curriculum",
      "Six months of peer webinars, progress reviews, and ongoing consultation conducted post-programme",
    ],
    services: ["Communications Training", "Public Sector Advisory", "Crisis Preparedness", "AI-Assisted Monitoring"],
  },
  {
    id: "radio-political-campaign",
    title: "Radio-First Grassroots Re-election Campaign",
    client: "Re-election Campaign (name withheld — NDA)",
    category: "Political Communications",
    duration: "Full campaign period",
    challenge:
      "A re-election campaign needed to reach everyday voters during their daily routines, in communities where radio remained the dominant information medium and local language carried far more credibility than national platform messaging.",
    solution:
      "Designed a radio-first political communications strategy — securing morning, midday, and evening slots in local languages across community and regional stations, recruiting trusted community figures as on-air presenters, and distributing weekly scripted briefing packs with verified achievement messaging and fact-checking protocols.",
    outcomes: [
      "Morning, midday, and evening local language radio slots secured and programmed consistently throughout the campaign",
      "Trusted community voices recruited, trained, and deployed as on-air presenters for grassroots credibility",
      "Weekly briefing packs containing verified achievements and prepared counter-FAQs distributed to all on-air voices",
      "Senior officials placed on regional and community stations for authoritative, direct-to-voter messaging",
      "Call-in formats with live fact-checking and counter-narrative protocols deployed to manage opposition messaging",
      "Campaign reach measured through coverage volume, call-in volume, and post-broadcast message recall surveys",
    ],
    services: ["Political Communications", "Radio Strategy", "Grassroots Outreach", "Message Management"],
  },
];

export function WorkPage() {
  return (
    <div className="bg-[#F8F6F1]">

      {/* Hero */}
      <section className="bg-[#0B2A4A] text-white py-24 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#C99A2E]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-5">
            Selected Work
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight max-w-2xl">
            Our Work
          </h1>
          <p className="text-[#8FA3B8] text-lg max-w-2xl">
            Strategic communications engagements across corporate brand, sports, education, public sector training, and political communications.
          </p>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-10">
            {CASE_STUDIES.map((cs) => (
              <div key={cs.id} className="bg-white border border-[#EDE9E0]">

                {/* Case header */}
                <div className="border-b border-[#EDE9E0] p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C99A2E] border border-[#C99A2E]/40 px-2.5 py-1 rounded-sm">
                        {cs.category}
                      </span>
                      <span className="text-[#5A6B7A] text-xs">{cs.duration}</span>
                    </div>
                    <h2 className="text-xl md:text-2xl text-[#0B2A4A] font-bold leading-snug">{cs.title}</h2>
                    <p className="text-[#5A6B7A] text-sm mt-1">{cs.client}</p>
                  </div>
                </div>

                {/* Case body */}
                <div className="p-6 md:p-8 grid md:grid-cols-5 gap-8 md:gap-10">
                  <div className="md:col-span-3 space-y-6">
                    <div>
                      <p className="text-[#0B2A4A] font-bold text-xs uppercase tracking-wider mb-2">
                        The Challenge
                      </p>
                      <p className="text-[#4A5568] leading-relaxed text-sm">{cs.challenge}</p>
                    </div>
                    <div>
                      <p className="text-[#0B2A4A] font-bold text-xs uppercase tracking-wider mb-2">
                        Our Approach
                      </p>
                      <p className="text-[#4A5568] leading-relaxed text-sm">{cs.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="md:col-span-2">
                    <p className="text-[#0B2A4A] font-bold text-xs uppercase tracking-wider mb-4">
                      What Was Delivered
                    </p>
                    <ul className="space-y-2.5">
                      {cs.outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                          <span className="text-[#4A5568] text-sm leading-snug">{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tags */}
                <div className="px-6 md:px-8 pb-6 flex flex-wrap gap-2">
                  {cs.services.map((tag) => (
                    <span
                      key={tag}
                      className="text-[#5A6B7A] text-[10px] border border-[#EDE9E0] px-3 py-1 rounded-sm uppercase tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[#5A6B7A] text-sm italic mt-12">
            Client names withheld under confidentiality and non-disclosure agreements. Detailed references available upon engagement.
          </p>
        </div>
      </section>

      {/* What our work is built on */}
      <section className="py-20 bg-[#0B2A4A]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-4 text-center">
            Our Approach
          </p>
          <h2 className="text-white font-bold text-2xl md:text-3xl text-center mb-12 leading-tight">
            What Every Engagement Is Built On
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Research Before Execution",
                body: "Every engagement begins with understanding the landscape — audience behaviour, competitor positioning, media dynamics, and the real perception gap to close.",
              },
              {
                title: "Channels Matched to Audience",
                body: "Whether radio in local languages, TV, LinkedIn, or guerrilla installations — we deploy the channel where the audience already is, not where it is convenient.",
              },
              {
                title: "Measurement from the Start",
                body: "KPI frameworks, message recall surveys, coverage tracking, and lead metrics are defined before work begins — so outcomes can be verified, not just claimed.",
              },
            ].map((item) => (
              <div key={item.title} className="border border-[#C99A2E]/30 p-7">
                <div className="w-6 h-[2px] bg-[#C99A2E] mb-4" />
                <h3 className="text-white font-bold text-base mb-3">{item.title}</h3>
                <p className="text-[#8FA3B8] text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
