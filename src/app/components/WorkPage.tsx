import nafaLogo from "../../imports/nafa-logo.webp";

export const PROJECTS = [
  {
    category: "Market Strategy",
    title: "Repositioning an indigenous HR and payroll software brand",
    body: "A 12-month plan of thought leadership, paid digital campaigns, live demos and a referral programme to compete with foreign software brands.",
  },
  {
    category: "Corporate Brand Campaign",
    title: "\"Infinite Impact\" for a facility management firm",
    body: "A 90-day campaign across TV, radio, billboards and print in three cities, aimed at buyers in maritime, oil and gas, telecoms and healthcare.",
  },
  {
    category: "Education",
    title: "Enrolment campaign for a new private university",
    body: "Radio partnerships, school visits, influencer outreach and daily social content across six states to build a steady intake of students.",
  },
  {
    category: "Political Communications",
    title: "Radio-first re-election campaign",
    body: "Local language radio slots, trained community presenters and weekly message briefs that reached voters where they listen most.",
  },
];

export function NafaClientCard({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`${dark ? "bg-[#071828] border-[#C99A2E]/20" : "bg-white border-[#EDE9E0]"} border p-8 md:p-10 flex flex-col sm:flex-row items-center gap-8`}>
      <div className="bg-white rounded-sm p-4 flex-shrink-0">
        <img src={nafaLogo} alt="NAFA logo" loading="lazy" decoding="async" className="h-36 w-auto" />
      </div>
      <div>
        <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.2em] uppercase mb-2">Sports PR and Digital Media</p>
        <h3 className={`${dark ? "text-white" : "text-[#0B2A4A]"} text-xl md:text-2xl font-bold mb-3 leading-snug`}>
          Nigerian America Flag Football (NAFA)
        </h3>
        <p className={`${dark ? "text-[#C0CDD8]" : "text-[#4A5568]"} text-sm leading-relaxed`}>
          We handle media relations, social media and press outreach for NAFA as it grows flag football in Nigeria.
        </p>
      </div>
    </div>
  );
}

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
            Clients we work with and projects we have delivered in sports, business, education and politics.
          </p>
        </div>
      </section>

      {/* Clients */}
      <section className="pt-20 md:pt-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">Clients</p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-3 leading-tight">Who We Work With</h2>
          <div className="w-10 h-[2px] bg-[#C99A2E] mb-10" />
          <NafaClientCard />
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">Projects</p>
          <h2 className="text-3xl md:text-4xl text-[#0B2A4A] mb-3 leading-tight">What We Have Delivered</h2>
          <div className="w-10 h-[2px] bg-[#C99A2E] mb-10" />
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p) => (
              <div key={p.title} className="bg-white border border-[#EDE9E0] p-7 hover:border-[#C99A2E] transition-colors">
                <p className="text-[#C99A2E] text-[10px] font-semibold tracking-[0.2em] uppercase mb-3">{p.category}</p>
                <h3 className="text-[#0B2A4A] text-lg font-bold mb-2 leading-snug">{p.title}</h3>
                <p className="text-[#4A5568] text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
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
                body: "We start by studying the audience, the competition and the media before we plan anything.",
              },
              {
                title: "Channels Matched to Audience",
                body: "We use the channels your audience already uses, from local language radio to LinkedIn.",
              },
              {
                title: "Measurement from the Start",
                body: "We agree what success looks like before work begins, then track coverage, reach and leads against it.",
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
