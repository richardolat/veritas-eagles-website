import ncuImage1 from "figma:asset/9828da99cba13e085547d7f6a17351765b920c29.png";
import ncuImage2 from "figma:asset/5e7a21e899059749638f17400b7afbe3e157a76c.png";

export function publishNCUStory() {
  const newPost = {
    id: `post-${Date.now()}`,
    title: "New City University Holds Maiden Matriculation, Expands Access to High-Demand Courses",
    excerpt: "New City University (NCU), Aiyetoro, Ogun State, has matriculated its pioneer students, positioning itself as a new entrant into Nigeria's higher education space with a focus on high-demand, globally relevant courses.",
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

A representative of JAMB, Alhaji Abdurahim Ahmed, emphasised the importance of compliance with the Central Admission Processing System (CAPS), noting that all admissions must follow due regulatory procedures.

Also speaking, the President of the Lagos Chamber of Commerce and Industry, Leye Kupoluyi, encouraged students to embrace continuous learning and position themselves for global opportunities.

New City University also operates a flexible tuition payment system that allows fees to be paid in instalments, providing financial convenience for parents and guardians.

With its strategic location along the Lagos-Ibadan Expressway and its focus on employability-driven programmes, the university is positioning itself as an emerging destination for students seeking quality, accessible, and future-focused education.

Admissions into New City University are currently ongoing. Prospective candidates are encouraged to apply.`,
    category: "Updates",
    author: "Veritas-Eagles Communications",
    createdAt: new Date().toISOString(),
    status: "published",
    imageUrl: ncuImage1,
    images: [ncuImage1, ncuImage2]
  };

  // Get existing posts
  const existingPosts = JSON.parse(localStorage.getItem("blogPosts") || "[]");
  
  // Add new post to the beginning
  existingPosts.unshift(newPost);
  
  // Save updated posts
  localStorage.setItem("blogPosts", JSON.stringify(existingPosts));
  
  console.log("✅ New City University story published successfully!");
  console.log("Post ID:", newPost.id);
  
  return newPost;
}
