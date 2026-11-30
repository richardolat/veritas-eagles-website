// Real imported images for blog post authors
import richardPhoto from "../../imports/official_pix.jpeg";
import arinolaPhoto from "../../imports/Arin_pix.jpeg";

// NCU story images
import ncuImage1 from "../../imports/NCU_1.jpeg";
import ncuImage2 from "../../imports/NCU_2.jpeg";
import ncuImage3 from "../../imports/NCU_3.jpeg";
import ncuImage4 from "../../imports/NCU_4.jpeg";

// Unsplash cover images — proper editorial stock photography
const HEADLINE_IMAGE =
  "https://images.unsplash.com/photo-1571346746462-d4e51c41072f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdzcm9vbSUyMHByZXNzJTIwYnJpZWZpbmclMjBtZWRpYSUyMGpvdXJuYWxpc20lMjBOaWdlcmlhfGVufDF8fHx8MTc4NTIwNDg0OHww&ixlib=rb-4.1.0&q=80&w=1080";

const GRASSROOTS_IMAGE =
  "https://images.unsplash.com/photo-1633116937591-f312921e99b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcG9saXRpY2FsJTIwY2FtcGFpZ24lMjByYWxseSUyMGNyb3dkJTIwTmlnZXJpYXxlbnwxfHx8fDE3ODUyMDQ4NTN8MA&ixlib=rb-4.1.0&q=80&w=1080";

// These seeded post IDs always get their imageUrl/images refreshed (never preserved from stale cache)
const SYSTEM_POST_IDS = new Set([
  "post-ncu-matriculation",
  "post-headline-historic",
  "post-grassroots-loyalists",
]);

function isRealImage(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith("data:")) return true;
  if (url.startsWith("https://")) return true;
  if (url.startsWith("/assets/")) return true;
  if (url.startsWith("blob:")) return true;
  return false;
}

export const seedBlogPosts = () => {
  const existingPostsStr = localStorage.getItem("blogPosts");
  let existingPosts: any[] = existingPostsStr ? JSON.parse(existingPostsStr) : [];

  const initialPosts = [
    {
      id: "post-ncu-matriculation",
      title: "New City University Holds Maiden Matriculation, Expands Access to High-Demand Courses",
      content: `New City University (NCU), Aiyetoro, Ogun State, has matriculated its pioneer students, positioning itself as a new entrant into Nigeria's higher education space with a focus on high-demand, globally relevant courses.

The development comes at a time when Nigeria continues to face significant pressure on university admission spaces. According to data from the Joint Admissions and Matriculation Board (JAMB), over 1.6 million candidates sit for the Unified Tertiary Matriculation Examination annually, with only a fraction securing admission into tertiary institutions.

Against this backdrop, NCU's emergence is expected to contribute to expanding access to quality university education, particularly in critical sectors such as healthcare, technology, media, and management sciences.

The maiden matriculation ceremony, held at the university's campus along the Lagos-Ibadan Expressway, drew academics, industry stakeholders, parents, and well-wishers who gathered to witness the formal admission of the institution's first cohort.

Speaking at the event, the Pro-Chancellor, Prof. Akinfeleye, said the university is deliberately structured to produce graduates equipped for global competitiveness.

"Our focus is to build a university that delivers academic excellence, innovation, and relevance. We are training students who will compete globally and contribute meaningfully to society," he said.

New City University currently runs programmes across four faculties: Basic Medical and Allied Health Sciences, Science and Computing, Communications and Media Studies, and Social and Management Sciences.

The institution's course offerings are aligned with some of Nigeria's most sought-after disciplines, including Nursing Science, Doctor of Physiotherapy, Medical Laboratory Science, Radiography, Public Health, Computer Science, Cyber Security, Information Technology, Microbiology, Biochemistry, Mass Communication, Public Relations, Advertising, Broadcasting, Journalism and Media Studies, Accounting, Business Administration, and Economics.

Education analysts note that courses in healthcare and technology remain among the most competitive and employability-driven fields globally, placing institutions that offer them at a strategic advantage.

The Founder and Visitor, Hon. Akin Akingbesote, announced a distinctive academic incentive, stating that students who graduate with a First-Class degree, as well as those who qualify as chartered accountants, will have their tuition fees fully refunded.

He said the policy is designed to promote academic excellence and reduce the financial burden on high-performing students and their families.

In his remarks, the Acting Vice-Chancellor, Prof. Joseph Olagunju, described the matriculation as the beginning of a transformative phase for the university.

He disclosed that the institution plans to commence its Faculty of Law in the 2026/2027 academic session, further expanding its academic portfolio.

According to him, the university has put in place qualified academic staff, modern facilities, and a structured learning environment to support teaching, research, and innovation.

He also reiterated the institution's zero-tolerance policy for examination malpractice, cultism, and other forms of misconduct.

The event also highlighted NCU's growing collaboration with industry stakeholders, including First Bank Plc, Keystone Bank, Wema Bank, American Cola Soft Drinks Company, and the Lagos Chamber of Commerce and Industry, reflecting efforts to bridge the gap between academia and industry.

A representative of JAMB, Alhaji Abdurahim Ahmed, emphasised the importance of compliance with the Central Admissions Processing System (CAPS), noting that all admissions must follow due regulatory procedures.

Also speaking, the President of the Lagos Chamber of Commerce and Industry, Leye Kupoluyi, encouraged students to embrace continuous learning and position themselves for global opportunities.

New City University also operates a flexible tuition payment system that allows fees to be paid in instalments, providing financial convenience for parents and guardians.

With its strategic location along the Lagos-Ibadan Expressway and its focus on employability-driven programmes, the university is positioning itself as an emerging destination for students seeking quality, accessible, and future-focused education.

Admissions into New City University are currently ongoing. Prospective candidates are encouraged to apply.`,
      category: "Updates",
      excerpt:
        "New City University (NCU), Aiyetoro, Ogun State, has matriculated its pioneer students, positioning itself as a new entrant into Nigeria's higher education space with a focus on high-demand, globally relevant courses.",
      imageUrl: ncuImage1,
      images: [ncuImage1, ncuImage2, ncuImage3, ncuImage4],
      author: "Veritas-Eagles Communications",
      createdAt: "2025-03-21T09:00:00.000Z",
      status: "published",
    },
    {
      id: "post-headline-historic",
      title: "WHEN A HEADLINE BECOMES HISTORIC",
      content: `There are certain stories in the Nigerian media space that have moved from headline to historic. Those who were featured or affected by the stories would carry them as a legacy. Those who are carefree about negative stories would later understand the importance of a ruining headline in their lives. When a story moves from headline to historic, it stops being about optics, it becomes about legacy.

The force that splits the difference between a headline and history is not only time but also consequence and effects.

On May 29, 2023, when President Bola Ahmed Tinubu announced the removal of fuel subsidy during his inauguration speech, Nigerians became uncertain about what would come next. There were various perspectives on the announcement. Television studios were scrambling for guests. X, formerly Twitter, Spaces were filling up faster than they could be moderated. It was a headline. Loud, emotional and Immediate.

The next morning, you could sense it was shifting into something else. Fuel stations were already adjusting prices on their pumps. Transport fares doubled before sunset. Market women were recalculating prices in real time. Small business owners were staring at fuel receipts like court judgments. This was no longer a headline. It was becoming historic.

There is a particular adrenaline that comes with moments like that. I also felt it during the currency redesign crisis introduced by the former Central Bank of Nigeria Governor (CBN), Godwin Emefiele. There was scarcity of cash, long queues, public outrage. Every media outlet wanted new angles, producer wanted an expert who could explain what tomorrow would look like.

For a PR professional, these are not moments to chase clout. They are moments to navigate consequence and douse tension. When a story breaks at that scale, media houses are not just hunting for comments or reactions, they are searching for clarity. Editors are asking reporters for fresh angles that move the narrative forward. Who can explain the policy implications? Who understands the legal framework? Who can humanise the economic impact without inflaming it?

The brands and institutions that lead the conversation are rarely the loudest. They are the ones who can interpret complexity in plain language. They respond before speculation fills the vacuum. They put forward experts who are not only knowledgeable but also steady under pressure. They understand that speed is perishable and credibility is even more so.

In situations like this, the role of Public Relations is not cosmetic. It is infrastructural. We are interpreters between power and people. We are translators of policy into lived reality. We are custodians of context when emotions are high and facts are still forming.

The most valuable experts in these moments are not those reacting to shock. They are the ones explaining the chaos. They ensure the right information lands in the right hands before misinformation hardens into belief.

As someone who understands both newsroom pressure and PR anxiety, I know this much. When history is being written in real time, your voice must do more than fill airtime. It must steady the ground. Because headlines trend, but historic moments endure.`,
      category: "PR Insights",
      excerpt:
        "When a story moves from headline to historic, it stops being about optics, it becomes about legacy. A deep dive into the role of PR during Nigeria's defining moments.",
      imageUrl: HEADLINE_IMAGE,
      images: [HEADLINE_IMAGE, richardPhoto],
      author: "Richard Olatunde",
      createdAt: "2025-03-02T10:00:00.000Z",
      status: "published",
    },
    {
      id: "post-grassroots-loyalists",
      title: "Grassroots vs Loyalists: The Power Game Most Political Conversations Ignore",
      content: `If you have spent enough time observing politics in Nigeria, one truth becomes obvious. Not all supporters are the same and confusing them is where many political players fall.

It happens at every election season. A Politician fills a stadium to the brim, trends in the media for days, ignite noise across communities and still loses election or relevance when it matters most.

Why? Because crowd or noise doesn't amount to loyalty and presence is not power.

The Illusion of the Grassroots wave.

Grassroots followers are powerful no doubt. They are the ones who show up at rallies, chant slogans, amplify visibility but grassroots support is often conditional. It's often transactional.

It responds to immediate benefits, emotional connection, who shows up today, not who stayed consistent yesterday.

I've learnt that grassroots energy is like a tide. It rises fast and can recede just as quickly. And most times, available for the highest bidder.

The Loyalists, popularly known as power brokers or big Boy

Loyalists are not transactional. They are not always the noise makers. They are the ones in closed door meetings, the voice shaping decisions behind the scenes, the people who stay when the spotlight fades. Their loyalty is not driven by hype, it is built on Access, long term alignment, shared political survival.

Don't get it twisted, loyalists don't just support power, they help sustain it.

Where many politicians get it wrong and one of the biggest mistakes I've observed is taking crowd energy for political structure. A full rally can deceive you, a trending moment can mislead you, a loud base can give false confidence BUT when decisions are being made, when alliances are shifting, when power is negotiated quietly it is not the crowd in the streets that determines the outcome.

The Real Strategy most ignore but can be balanced. Grassroots followers win you visibility, loyalists secure your continuity. You need both but you must never confuse their roles because one gives volume while the other gives stability. In politics, stability always outlives noise.

I would wrap this up with this thought. If your strategy is built only on grassroots excitement you are building on shifting sand. If your influence is anchored in loyalists alone you risk becoming disconnected from the people. The real power lies in understanding the difference and communicating to both with intention because in this terrain those who win are not always the loudest, they are the ones who understand where real loyalty lives.`,
      category: "Political Communications",
      excerpt:
        "Not all supporters are the same. Understanding the difference between grassroots energy and loyalist stability is crucial for political success in Nigeria.",
      imageUrl: GRASSROOTS_IMAGE,
      images: [GRASSROOTS_IMAGE, arinolaPhoto],
      author: "Arinola Olumogba",
      createdAt: "2025-03-01T14:00:00.000Z",
      status: "published",
    },
  ];

  initialPosts.forEach((newPost) => {
    const existingIndex = existingPosts.findIndex((p: any) => p.id === newPost.id);

    if (existingIndex >= 0) {
      const existing = existingPosts[existingIndex];
      // System posts always get their canonical images refreshed
      const isSystemPost = SYSTEM_POST_IDS.has(newPost.id);
      const keepImages =
        !isSystemPost &&
        isRealImage(existing.imageUrl) &&
        existing.imageUrl !== newPost.imageUrl;

      existingPosts[existingIndex] = {
        ...existing,
        title: newPost.title,
        content: newPost.content,
        category: newPost.category,
        excerpt: newPost.excerpt,
        author: newPost.author,
        createdAt: newPost.createdAt,
        status: newPost.status,
        imageUrl: keepImages ? existing.imageUrl : newPost.imageUrl,
        images: keepImages ? existing.images : newPost.images,
      };
    } else {
      existingPosts.push(newPost);
    }
  });

  localStorage.setItem("blogPosts", JSON.stringify(existingPosts));
};
