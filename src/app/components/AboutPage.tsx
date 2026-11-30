import { useState } from "react";
import { CheckCircle2, Target, Eye, Award, FileText, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import leaderPhoto from "../../imports/official_pix.jpeg";
import coLeaderPhoto from "../../imports/Arin_pix-1.jpeg";
import marufPhoto from "../../imports/WhatsApp_Image_2026-07-27_at_9.38.48_PM.jpeg";
import teamPhoto from "../../imports/WhatsApp_Image_2026-07-27_at_9.51.20_PM.jpeg";
import cacCertificate from "../../imports/cAC_Certificate-1.jpeg";

const VALUES = [
  {
    icon: <CheckCircle2 className="h-5 w-5" />,
    title: "Integrity",
    description: "We uphold the highest ethical standards in all our communications",
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: "Professionalism",
    description: "Excellence and precision in every project we undertake",
  },
  {
    icon: <Target className="h-5 w-5" />,
    title: "Strategy",
    description: "Data-driven, research-backed communication solutions",
  },
  {
    icon: <Eye className="h-5 w-5" />,
    title: "Creativity",
    description: "Innovative approaches to storytelling and engagement",
  },
];

const STATS = [
  {
    label: "Founded 2024",
    sub: "Registered with CAC\nRC 8083874",
  },
  {
    label: "Actively Serving",
    sub: "Clients across Nigeria's\npublic and private sectors",
  },
  {
    label: "Nationwide Network",
    sub: "Traditional and digital media\nreach across Nigeria",
  },
  {
    label: "Rapid Response",
    sub: "24/7 crisis communication\nsupport when it matters most",
  },
];

export function AboutPage() {
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <div className="bg-[#F8F6F1]">

      {/* Hero */}
      <section className="bg-[#0B2A4A] text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=1920&q=60')] bg-cover bg-center" />
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#C99A2E]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-5">
            About Veritas-Eagles
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight max-w-2xl">
            Strategic Communications & Media Relations
          </h1>
          <p className="text-[#8FA3B8] text-lg max-w-2xl">
            For Institutions and Leaders across Nigeria.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
                Who We Are
              </p>
              <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-6 leading-tight">
                Truth-driven. Eagle-eyed.
              </h2>
              <div className="w-10 h-[2px] bg-[#C99A2E] mb-8" />
              <p className="text-[#4A5568] leading-relaxed mb-5">
                <strong className="text-[#0D1B2A]">Veritas-Eagles Communications and Services Ltd</strong> is a fast rising PR and Strategic Communication firm committed to shaping public perception, growing brand visibility, and driving high-level engagement for clients across Nigeria.
              </p>
              <p className="text-[#4A5568] leading-relaxed mb-5">
                We deliver communication solutions backed by research, creativity, data, and media intelligence.
              </p>
              <p className="text-[#4A5568] leading-relaxed">
                Our clients include government institutions, private organisations, startups, political leaders, and public figures who trust us to manage their reputation and amplify their message. We currently work with the Nigerian America Flag Football and other prestigious organizations.
              </p>
            </div>

            <div className="space-y-5">
              {/* Name & Mission card */}
              <div className="bg-[#F8F6F1] border border-[#EDE9E0] p-8">
                <h3 className="text-xl text-[#0B2A4A] font-bold mb-4">Our Name, Our Mission</h3>
                <p className="text-[#4A5568] leading-relaxed mb-4">
                  Veritas-Eagles Communications draws from two inspiring elements. <strong className="text-[#0D1B2A]">'Veritas'</strong> is Latin for 'truth,' symbolising our commitment to honesty, transparency, and building unbreakable trust. <strong className="text-[#0D1B2A]">'Eagles'</strong> evokes the bird known for its unparalleled vision, strength, and ability to soar — representing how we drive visibility, elevate brands, and provide far-reaching insights in a noisy world.
                </p>
                <p className="text-[#4A5568] leading-relaxed">
                  Together, the name embodies our slogan: <strong className="text-[#0B2A4A]">'Driving Visibility, Building Trust.'</strong> As a firm, we're inspired by Nigeria's resilient spirit, helping businesses and individuals communicate with authenticity and impact.
                </p>
              </div>

              {/* Company details card */}
              <div className="bg-[#F8F6F1] border border-[#EDE9E0] p-8">
                <h3 className="text-lg text-[#0B2A4A] font-bold mb-4">Company Details</h3>
                <div className="space-y-2 text-sm">
                  {[
                    ["Registration Number", "RC 8083874"],
                    ["Tax ID", "TIN 32481332-0001"],
                    ["Founded", "20th November 2024"],
                  ].map(([k, v]) => (
                    <p key={k} className="text-[#4A5568]">
                      <span className="text-[#0B2A4A] font-semibold">{k}:</span> {v}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stat tiles */}
      <section className="py-16 bg-[#0B2A4A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#163D5B]">
            {STATS.map((s) => (
              <div key={s.label} className="bg-[#0B2A4A] p-8 border-b border-[#C99A2E]/10">
                <div className="w-6 h-[2px] bg-[#C99A2E] mb-4" />
                <p className="text-white font-bold text-lg mb-2 leading-snug">{s.label}</p>
                <p className="text-[#8FA3B8] text-sm leading-relaxed whitespace-pre-line">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 md:py-28 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4 text-center">
            Our Direction
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-12 text-center leading-tight">
            Vision & Mission
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: <Eye className="h-6 w-6" />,
                label: "Our Vision",
                text: "To be Nigeria's most trusted PR and strategic communication partner for high-impact public engagement.",
              },
              {
                icon: <Target className="h-6 w-6" />,
                label: "Our Mission",
                text: "To deliver innovative and value-driven communication strategies that strengthen reputation and build trust.",
              },
            ].map((item) => (
              <div key={item.label} className="bg-white border border-[#EDE9E0] p-10">
                <div className="w-12 h-12 bg-[#0B2A4A] rounded-sm flex items-center justify-center text-[#C99A2E] mb-6">
                  {item.icon}
                </div>
                <h3 className="text-[#0B2A4A] font-bold text-lg mb-3">{item.label}</h3>
                <p className="text-[#4A5568] leading-relaxed text-base">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4 text-center">
            What Guides Us
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-12 text-center">Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((v) => (
              <div key={v.title} className="text-center">
                <div className="w-14 h-14 bg-[#F8F6F1] border border-[#EDE9E0] rounded-sm flex items-center justify-center text-[#C99A2E] mx-auto mb-5">
                  {v.icon}
                </div>
                <h3 className="text-[#0B2A4A] font-bold text-base mb-2">{v.title}</h3>
                <p className="text-[#5A6B7A] text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 md:py-28 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
            Leadership
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-3 leading-tight">
            Our Lead Strategist
          </h2>
          <div className="w-10 h-[2px] bg-[#C99A2E] mb-12" />

          <p className="text-[#4A5568] text-lg leading-relaxed mb-12 max-w-2xl">
            Our Lead Strategist is Richard Olatunde — a public relations and strategic communications expert with a background in government communications, media relations, and digital strategy.
          </p>

          <div className="bg-white border border-[#EDE9E0] p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-10">
              <div className="md:col-span-1">
                <img
                  src={leaderPhoto}
                  alt="Richard Olatunde"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-sm shadow-lg"
                />
              </div>
              <div className="md:col-span-2">
                <h3 className="text-2xl text-[#0B2A4A] font-bold mb-1">Richard Olatunde</h3>
                <p className="text-[#C99A2E] text-sm font-semibold tracking-wide mb-2">Lead Strategist</p>
                <p className="text-[#5A6B7A] text-sm mb-6">M.Sc. Mass Communication · NUJ · NIPR</p>

                <p className="text-[#4A5568] leading-relaxed mb-6">
                  Richard Olatunde is a seasoned communications strategist and media relations expert with extensive experience in governance communication, political strategy, digital media management, and reputation enhancement. His multidisciplinary expertise spans traditional media, new media platforms, and emerging technologies, positioning him as a forward-thinking leader in the strategic communications landscape.
                </p>

                <h4 className="text-[#0B2A4A] font-bold text-sm uppercase tracking-wider mb-4">Career Highlights</h4>
                <ul className="space-y-3 mb-6">
                  {[
                    { title: "Chief Press Secretary", body: "to the late Governor of Ondo State, Oluwarotimi Akeredolu, SAN, CON — providing strategic counsel and managing high-level government communications" },
                    { title: "Special Assistant on New Media", body: "to the Ondo State Government, where he pioneered digital engagement strategies before his appointment as Chief Press Secretary" },
                    { title: "Campaign Spokesperson", body: "for the Akeredolu/Aiyedatiwa 2020 gubernatorial re-election campaign, delivering strategic messaging and crisis communication" },
                    { title: "Broadcast Journalist", body: "at Uniq 103.1 FM Ilesa, honing skills in storytelling, audience engagement, and media production" },
                    { title: "Junior DevOps Engineer", body: "demonstrating technical proficiency and an aptitude for integrating technology with strategic communications" },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-2 flex-shrink-0" />
                      <span className="text-[#4A5568] text-sm leading-relaxed">
                        <strong className="text-[#0D1B2A]">{item.title}</strong> — {item.body}
                      </span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-[#0B2A4A] font-bold text-sm uppercase tracking-wider mb-3">Professional Credentials</h4>
                <ul className="space-y-2 mb-6">
                  {[
                    "Master of Science (M.Sc.) in Mass Communication",
                    "Member, Nigerian Union of Journalists (NUJ)",
                    "Member, Nigerian Institute of Public Relations (NIPR)",
                  ].map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-[#4A5568]">
                      <CheckCircle2 className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#EDE9E0] pt-5">
                  <p className="text-[#5A6B7A] text-xs uppercase tracking-widest font-semibold mb-2">Personal Portfolio</p>
                  <a
                    href="https://richardolatunde.ng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#0B2A4A] font-semibold text-sm hover:text-[#C99A2E] transition-colors group"
                  >
                    <span className="border-b border-[#C99A2E]/40 group-hover:border-[#C99A2E] transition-colors">
                      richardolatunde.ng
                    </span>
                    <svg className="w-3.5 h-3.5 text-[#C99A2E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Co-Lead Strategist — Arinola Olumogba */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
            Co-Lead Strategist
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-3 leading-tight">
            Arinola Olumogba
          </h2>
          <div className="w-10 h-[2px] bg-[#C99A2E] mb-12" />

          <div className="bg-[#F8F6F1] border border-[#EDE9E0] p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-10">
              <div className="md:col-span-1">
                <img
                  src={coLeaderPhoto}
                  alt="Arinola Olumogba"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-sm shadow-lg"
                />
              </div>
              <div className="md:col-span-2">
                <h3 className="text-2xl text-[#0B2A4A] font-bold mb-1">Arinola Olumogba</h3>
                <p className="text-[#C99A2E] text-sm font-semibold tracking-wide mb-2">Co-Lead Strategist</p>
                <p className="text-[#5A6B7A] text-sm mb-6">B.Sc Mass Communication · NIPR</p>

                <p className="text-[#4A5568] leading-relaxed mb-6">
                  Arinola Olumogba is a process-driven Business Analyst and Associate Manager with over 8 years of experience in providing advisory services, conducting business analysis, ensuring compliance, and driving overall performance management within the telecommunications industry. She brings analytical depth, strategic stakeholder engagement, and operational excellence to every client engagement at Veritas-Eagles.
                </p>

                <h4 className="text-[#0B2A4A] font-bold text-sm uppercase tracking-wider mb-4">Career Highlights</h4>
                <ul className="space-y-3 mb-6">
                  {[
                    { title: "Business Analyst", org: "High Impact Careers, UK (April 2023 – Present)", body: "Led project workshops for the HIC LMS Payment and On-boarding project — requirements elicitation, process mapping (As-Is and To-Be), user stories, risk identification, and stakeholder management." },
                    { title: "Associate Manager", org: "NextGen Telecomms Limited (Dec 2020 – Mar 2023)", body: "Played a key role in obtaining the telecom operating license; led branding and marketing initiatives, investor relations, staff training, and government-management communications." },
                    { title: "Business Development Manager", org: "NextGen Telecomms Limited (Jul 2016 – Dec 2020)", body: "Drove startup growth through investor presentations, pricing strategy, vendor negotiations, and strategic partnerships with government representatives." },
                    { title: "Public Affairs / Administration Officer", org: "Tamda Health Associate Cardio-Renal Centre (Sep 2014 – Jun 2016)", body: "Managed internal and external communications, coordinated administrative operations, and produced comprehensive reports for executive decision-making." },
                    { title: "Clients Services Manager", org: "Finchglow Travels Ltd (Jan 2013 – Aug 2014)", body: "Managed client relationships, resolved enquiries, and ensured seamless service delivery through cross-functional coordination." },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-2 flex-shrink-0" />
                      <span className="text-[#4A5568] text-sm leading-relaxed">
                        <strong className="text-[#0D1B2A]">{item.title}</strong>
                        <span className="text-[#5A6B7A]"> — {item.org}</span>
                        <br />{item.body}
                      </span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-[#0B2A4A] font-bold text-sm uppercase tracking-wider mb-4">Core Competencies</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "Business Analysis", "Business Process Modelling", "Stakeholder Management",
                    "Risk Management", "Gap Analysis", "Process Improvement",
                    "Project Management", "Elicitation & Requirements", "Conflict Management",
                    "Reporting & Documentation",
                  ].map((c) => (
                    <span key={c} className="text-[#0B2A4A] text-[11px] font-medium border border-[#EDE9E0] bg-white px-3 py-1 rounded-sm">
                      {c}
                    </span>
                  ))}
                </div>

                <h4 className="text-[#0B2A4A] font-bold text-sm uppercase tracking-wider mb-3">Education & Professional Qualifications</h4>
                <ul className="space-y-2">
                  {[
                    "B.Sc Mass Communication — Joseph Ayo Babalola University (2011)",
                    "Member, Nigerian Institute of Public Relations (NIPR)",
                    "Diploma in view — Harris Philips Academy",
                  ].map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-[#4A5568]">
                      <CheckCircle2 className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Photo */}
      <section className="py-20 md:py-28 bg-[#0B2A4A]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.3em] uppercase mb-4">
                Our People
              </p>
              <h2 className="text-3xl md:text-4xl text-white font-bold mb-5 leading-tight">
                A Culture of Creativity & Collaboration
              </h2>
              <div className="w-10 h-[2px] bg-[#C99A2E] mb-8" />
              <p className="text-[#8FA3B8] leading-relaxed mb-5">
                At Veritas-Eagles, our strength lies not only in our leadership but in the driven, young talent we cultivate. Our team of creative interns bring fresh perspectives, innovative ideas, and a bold energy that keeps our work relevant and impactful.
              </p>
              <p className="text-[#8FA3B8] leading-relaxed">
                Guided by Co-Lead Strategist Arinola Olumogba, our interns are actively involved in content strategy, media production, research, and client campaigns — gaining hands-on experience while delivering real results.
              </p>
            </div>
            <div className="relative">
              <img
                src={teamPhoto}
                alt="Veritas-Eagles creative interns with Co-Lead Strategist Arinola Olumogba in a strategy session"
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-sm shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#071828]/80 to-transparent p-6 rounded-b-sm">
                <p className="text-white text-sm font-medium leading-snug">
                  Our team of young creative interns with Co-Lead Strategist,{" "}
                  <span className="text-[#C99A2E]">Arinola Olumogba</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media Relations Officer — Maruf Abdullah */}
      <section className="py-20 md:py-28 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
            Media Relations Officer
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-3 leading-tight">
            Maruf Abdullah
          </h2>
          <div className="w-10 h-[2px] bg-[#C99A2E] mb-12" />

          <div className="bg-white border border-[#EDE9E0] p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-10">

              <div className="md:col-span-1">
                <img
                  src={marufPhoto}
                  alt="Maruf Abdullah"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-sm shadow-lg"
                />
              </div>

              {/* Bio */}
              <div className="md:col-span-2">
                <h3 className="text-2xl text-[#0B2A4A] font-bold mb-1">Maruf Abdullah</h3>
                <p className="text-[#C99A2E] text-sm font-semibold tracking-wide mb-2">Media Relations Officer</p>
                <p className="text-[#5A6B7A] text-sm mb-6">
                  B.Sc Mass Communication (First Class) · University of the Cordilleras, Philippines · MSc in view — Fountain University
                </p>

                <p className="text-[#4A5568] leading-relaxed mb-6">
                  Maruf Abdullah is a motivated and versatile communications professional with a First Class degree in Mass Communication. His experience spans news writing, photojournalism, videography, and political communications — with a distinguished track record working at the heart of government communications in Ondo State under Richard Olatunde, where he served as Personal Assistant to the Chief Press Secretary to Governor Akeredolu.
                </p>

                <h4 className="text-[#0B2A4A] font-bold text-sm uppercase tracking-wider mb-4">Career Highlights</h4>
                <ul className="space-y-3 mb-6">
                  {[
                    "Photographer, News Writer and Videographer at OsunreportersTV — producing news content, photography, and video coverage across Osun State.",
                    "Personal Assistant to the Chief Press Secretary to the late Governor Akeredolu — managed the Governor's social media accounts, news writing, and event documentation, working directly under Richard Olatunde.",
                    "News Writer and Photojournalist at the Osun State Ministry of Education — producing institutional news and visual content.",
                    "Lead News Writer and Photojournalist on a gubernatorial campaign in Osun State — managed full media documentation throughout the campaign.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-2 flex-shrink-0" />
                      <span className="text-[#4A5568] text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-[#0B2A4A] font-bold text-sm uppercase tracking-wider mb-3">Education & Qualifications</h4>
                <ul className="space-y-2">
                  {[
                    "B.Sc Mass Communication (First Class) — University of the Cordilleras, Baguio City, Philippines (2015–2018)",
                    "MSc Mass Communication (in view) — Fountain University, Osogbo, Osun State",
                    "WASC — Ibikunle Lawal College, Ile-Ife, Osun State",
                  ].map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-[#4A5568]">
                      <CheckCircle2 className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us — 3 cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4 text-center">
            Why Us
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-12 text-center">
            Why Choose Veritas-Eagles
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Experienced Leadership",
                body: "Led by Richard Olatunde, an experienced public relations expert with a track record in government and political communication.",
              },
              {
                title: "National Network",
                body: "Extensive media relationships and digital expertise across traditional and new media platforms throughout Nigeria.",
              },
              {
                title: "Measurable Results",
                body: "Tailored solutions with clear metrics and measurable outcomes that drive real business and reputational value.",
              },
            ].map((card, i) => (
              <div key={i} className="border border-[#EDE9E0] bg-[#F8F6F1] p-8 hover:border-[#C99A2E] hover:bg-white transition-all duration-200">
                <div className="w-8 h-[2px] bg-[#C99A2E] mb-5" />
                <h3 className="text-[#0B2A4A] font-bold text-lg mb-3">{card.title}</h3>
                <p className="text-[#5A6B7A] leading-relaxed text-sm">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Registration */}
      <section className="py-20 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4 text-center">
            Legal Standing
          </p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-12 text-center">
            Official Registration
          </h2>

          <div className="max-w-4xl mx-auto bg-white border border-[#EDE9E0] p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10 items-start">
              <div>
                <h3 className="text-xl text-[#0B2A4A] font-bold mb-4">Registered with the CAC</h3>
                <p className="text-[#4A5568] leading-relaxed mb-6">
                  Veritas-Eagles Communications and Services Ltd is officially registered with the Corporate Affairs Commission (CAC) of Nigeria.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    ["Company Name", "Veritas-Eagles Communications and Services Ltd"],
                    ["RC Number", "8083874"],
                    ["Tax ID", "32481332-0001"],
                    ["Incorporated", "20th November, 2024"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start gap-3">
                      <FileText className="h-4 w-4 text-[#C99A2E] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[#0B2A4A] font-semibold text-sm">{k}</p>
                        <p className="text-[#4A5568] text-sm">{v}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setShowCertificate(true)}
                  className="inline-flex items-center gap-2 bg-[#0B2A4A] text-[#E8D5A0] px-6 py-3 text-sm font-semibold tracking-wide rounded-sm hover:bg-[#C99A2E] hover:text-[#071828] transition-all duration-200"
                >
                  View Certificate <ExternalLink className="h-4 w-4" />
                </button>
              </div>
              <div>
                <img
                  src={cacCertificate}
                  alt="CAC Certificate Preview"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-sm shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setShowCertificate(true)}
                />
                <p className="text-xs text-center mt-2 text-[#5A6B7A]">Click to enlarge</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={showCertificate} onOpenChange={setShowCertificate}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>CAC Certificate</DialogTitle>
          </DialogHeader>
          <img src={cacCertificate} alt="CAC Certificate" loading="lazy" decoding="async" className="w-full h-auto rounded-sm" />
        </DialogContent>
      </Dialog>
    </div>
  );
}
