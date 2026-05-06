import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { CheckCircle2, Target, Eye, Award, FileText, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import leaderPhoto from "figma:asset/35ba2aa65735c88c3171fd36f5a7c05fde2d0caa.png";
import coLeaderPhoto from "figma:asset/d06f434ba01e10d063b3a9a36e79371b8a805c66.png";
import cacCertificate from "figma:asset/a1fed4fdb3f163a2af81ea865569bcae9478723c.png";

export function AboutPage() {
  const [showCertificate, setShowCertificate] = useState(false);

  const values = [
    {
      icon: <CheckCircle2 className="h-6 w-6" />,
      title: "Integrity",
      description: "We uphold the highest ethical standards in all our communications"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Professionalism",
      description: "Excellence and precision in every project we undertake"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Strategy",
      description: "Data-driven, research-backed communication solutions"
    },
    {
      icon: <Eye className="h-6 w-6" />,
      title: "Creativity",
      description: "Innovative approaches to storytelling and engagement"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl mb-6">
            About Veritas-Eagles
          </h1>
          <p className="text-xl text-[#82CCDD] max-w-3xl">
            Strategic Communications & Media Relations for Institutions and Leaders
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl mb-6 text-[#0A3D62]">Who We Are</h2>
              <p className="text-lg mb-4">
                <strong>Veritas-Eagles Communication and Services Ltd</strong> is a fast rising PR and Strategic Communication firm committed to shaping public perception, growing brand visibility, and driving high-level engagement for clients across Nigeria.
              </p>
              <p className="text-lg mb-4">
                We deliver communication solutions backed by research, creativity, data, and media intelligence.
              </p>
              <p className="text-lg">
                Our clients include government institutions, private organisations, startups, political leaders, and public figures who trust us to manage their reputation and amplify their message. We currently work with the Nigerian America Flag Football and other prestigious organizations.
              </p>
            </div>
            <div>
              <div className="bg-[#F5F7FA] p-8 rounded-lg mb-6">
                <h3 className="text-2xl mb-4 text-[#0A3D62]">Our Name, Our Mission</h3>
                <p className="text-lg mb-4">
                  Veritas-Eagles Communications draws from two inspiring elements to reflect our mission in the communications space. <strong>'Veritas'</strong> is Latin for 'truth,' symbolising our commitment to honesty, transparency, and building unbreakable trust with clients and audiences. <strong>'Eagles'</strong> evokes the majestic bird known for its unparalleled vision, strength, and ability to soar to great heights; representing how we drive visibility, elevate brands, and provide clear, far-reaching insights in a noisy world.
                </p>
                <p className="text-lg">
                  Together, the name embodies our slogan: <strong>'Driving Visibility, Building Trust.'</strong> As a firm, we're inspired by Nigeria's resilient spirit, helping businesses and individuals communicate with authenticity and impact.
                </p>
              </div>
              <div className="bg-[#F5F7FA] p-8 rounded-lg">
                <div className="mb-6">
                  <h3 className="text-xl mb-2 text-[#0A3D62]">Company Details</h3>
                  <p className="text-[#0B1B2B]">
                    <strong>Registration Number:</strong> RC 8083874<br />
                    <strong>Tax ID:</strong> TIN 32481332-0001<br />
                    <strong>Founded:</strong> 2024
                  </p>
                </div>
                <div className="mb-6">
                  <h3 className="text-xl mb-2 text-[#0A3D62]">CAC Certificate</h3>
                  <img 
                    src={cacCertificate} 
                    alt="CAC Certificate" 
                    className="w-full h-auto rounded-lg shadow-lg"
                    onClick={() => setShowCertificate(true)}
                    style={{ cursor: 'pointer' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-[#82CCDD] border-2">
              <CardHeader>
                <div className="h-12 w-12 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] mb-4">
                  <Eye className="h-6 w-6" />
                </div>
                <CardTitle className="text-[#0A3D62]">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg">
                  To be Nigeria's most trusted PR and strategic communication partner for high-impact public engagement.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#82CCDD] border-2">
              <CardHeader>
                <div className="h-12 w-12 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] mb-4">
                  <Target className="h-6 w-6" />
                </div>
                <CardTitle className="text-[#0A3D62]">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg">
                  To deliver innovative and value-driven communication strategies that strengthen reputation and build trust.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-12 text-[#0A3D62] text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 bg-[#82CCDD] rounded-full flex items-center justify-center text-[#0A3D62] mb-4 mx-auto">
                    {value.icon}
                  </div>
                  <CardTitle className="text-[#0A3D62]">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-12 text-[#0A3D62] text-center">Lead Strategist</h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-1">
                    <img 
                      src={leaderPhoto} 
                      alt="Richard Olatunde" 
                      className="w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <h3 className="text-2xl mb-4 text-[#0A3D62]">Richard Olatunde</h3>
                    <p className="text-sm text-[#3C6382] mb-4">M.Sc. Mass Communication | NUJ | NIPR</p>
                    
                    <p className="mb-4">
                      Richard Olatunde is a seasoned communications strategist and media relations expert with extensive experience in governance communication, political strategy, digital media management, and reputation enhancement. His multidisciplinary expertise spans traditional media, new media platforms, and emerging technologies, positioning him as a forward-thinking leader in the strategic communications landscape.
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      <h4 className="text-[#0A3D62] font-semibold">Career Highlights:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Chief Press Secretary</strong> to the late Governor of Ondo State, Oluwarotimi Akeredolu, SAN, CON—providing strategic counsel and managing high-level government communications</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Special Assistant on New Media</strong> to the Ondo State Government, where he pioneered digital engagement strategies before his appointment as Chief Press Secretary</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Campaign Spokesperson</strong> for the Akeredolu/Aiyedatiwa 2020 gubernatorial re-election campaign, delivering strategic messaging and crisis communication</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Broadcast Journalist</strong> at Uniq 103.1 FM Ilesa, honing his skills in storytelling, audience engagement, and media production</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Junior DevOps Engineer</strong>—demonstrating technical proficiency and a strong aptitude for integrating technology with strategic communications</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <h4 className="text-[#0A3D62] font-semibold">Professional Credentials:</h4>
                      <ul className="space-y-1">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span>Master of Science (M.Sc.) in Mass Communication</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span>Member, Nigerian Union of Journalists (NUJ)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span>Member, Nigerian Institute of Public Relations (NIPR)</span>
                        </li>
                      </ul>
                    </div>
                    
                    <p>
                      Richard's deep understanding of media dynamics, political communication, digital strategy, and technology integration uniquely positions Veritas-Eagles as a trusted partner for navigating complex, high-stakes communication challenges in today's rapidly evolving media environment.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Co-Lead Strategist */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-12 text-[#0A3D62] text-center">Co-Lead Strategist</h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white border-[#82CCDD] border-2">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-1">
                    <img 
                      src={coLeaderPhoto} 
                      alt="Arinola Olumogba Ajanaku" 
                      className="w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <h3 className="text-2xl mb-4 text-[#0A3D62]">Arinola Olumogba Ajanaku</h3>
                    
                    <p className="mb-4">
                      Arinola Olumogba Ajanaku is a process-driven Business Analyst and Associate Manager with over 8 years of experience in providing advisory services, business analysis, stakeholder management, and strategic performance optimization across telecommunications and healthcare sectors.
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      <h4 className="text-[#0A3D62]">Career Highlights:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Business Analyst</strong> at High Impact Careers, UK - Leading project workshops, requirements elicitation, and stakeholder management</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Associate Manager</strong> at NextGen Telecomms Limited - Played a key role in obtaining the telecom operating license for the company</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Business Development Manager</strong> - Led investor relations, branding initiatives, and strategic partnerships with government representatives</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                          <span><strong>Certified Professional</strong> - B.Sc Mass Communication, NIPR certification, and advanced training in business analysis and project management</span>
                        </li>
                      </ul>
                    </div>
                    
                    <p>
                      Her expertise in business process modeling, strategic stakeholder engagement, and multi-sector advisory services brings critical analytical depth and operational excellence to Veritas-Eagles' client solutions.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-12 text-[#0A3D62] text-center">Why Choose Veritas-Eagles</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#0A3D62]">Experienced Leadership</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Led by Richard Olatunde, former Chief Press Secretary and new-media strategist with proven track record in government and political communication.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-[#0A3D62]">National Network</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Extensive media relationships and digital expertise across traditional and new media platforms throughout Nigeria.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-[#0A3D62]">Measurable Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Tailored solutions with clear metrics and measurable outcomes that drive real business and reputational value.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Registration & Credentials */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-12 text-[#0A3D62] text-center">Official Registration</h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  <div>
                    <h3 className="text-2xl mb-4 text-[#0A3D62]">Registered with CAC</h3>
                    <p className="text-lg mb-6">
                      Veritas-Eagles Communication and Services Ltd is officially registered with the Corporate Affairs Commission (CAC) of Nigeria.
                    </p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[#0A3D62]"><strong>Company Name:</strong></p>
                          <p>Veritas-Eagles Communication and Services Ltd</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[#0A3D62]"><strong>RC Number:</strong></p>
                          <p>8083874</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[#0A3D62]"><strong>Tax ID:</strong></p>
                          <p>32481332-0001</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[#0A3D62]"><strong>Date of Incorporation:</strong></p>
                          <p>20th November, 2024</p>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowCertificate(true)}
                      className="inline-flex items-center gap-2 bg-[#0A3D62] text-white px-6 py-3 rounded-lg hover:bg-[#3C6382] transition-colors"
                    >
                      View Certificate <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                  <div>
                    <img 
                      src={cacCertificate} 
                      alt="CAC Certificate Preview" 
                      className="w-full h-auto rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                      onClick={() => setShowCertificate(true)}
                    />
                    <p className="text-sm text-center mt-2 text-[#3C6382]">Click to enlarge</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dialog for Certificate */}
      <Dialog open={showCertificate} onOpenChange={setShowCertificate}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>CAC Certificate</DialogTitle>
          </DialogHeader>
          <img 
            src={cacCertificate} 
            alt="CAC Certificate" 
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}