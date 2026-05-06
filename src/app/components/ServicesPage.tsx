import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { 
  Megaphone, 
  Palette, 
  Smartphone, 
  Rocket, 
  Users, 
  Shield,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const services = [
    {
      id: "media-pr",
      icon: <Megaphone className="h-10 w-10" />,
      title: "Media & Public Relations",
      description: "We develop and implement strategic media relations solutions that place your brand at the centre of public conversation.",
      deliverables: [
        "Press release writing and distribution",
        "Press conferences and media briefings",
        "Media monitoring and analysis",
        "Media training for executives",
        "Crisis communication",
        "Reputation management",
        "Media advisory services"
      ],
      outcomes: "Increased media coverage, enhanced brand visibility, stronger media relationships, improved public perception"
    },
    {
      id: "branding",
      icon: <Palette className="h-10 w-10" />,
      title: "Branding & Corporate Communication",
      description: "Your brand story deserves clarity and consistency. We help you craft compelling narratives that resonate.",
      deliverables: [
        "Corporate identity development",
        "Brand messaging and positioning",
        "Corporate storytelling",
        "Speechwriting and content development",
        "Internal communication strategy",
        "Annual reports and publications",
        "Executive communication"
      ],
      outcomes: "Clear brand identity, consistent messaging, improved stakeholder engagement, stronger organizational culture"
    },
    {
      id: "digital",
      icon: <Smartphone className="h-10 w-10" />,
      title: "Digital & Social Media Management",
      description: "We help brands and leaders build visibility, credibility, and influence in the digital space. This is our specialty.",
      deliverables: [
        "Social media strategy and management",
        "Content creation (graphics, video, copy)",
        "Community management",
        "Online reputation management",
        "Digital advertising campaigns",
        "Analytics and growth strategy",
        "Influencer engagement"
      ],
      outcomes: "Increased online engagement, growing follower base, enhanced digital presence, measurable ROI on digital campaigns"
    },
    {
      id: "startup",
      icon: <Rocket className="h-10 w-10" />,
      title: "Startup Advisory & Brand Launch",
      description: "For new brands and entrepreneurs launching into the market.",
      deliverables: [
        "Launch communication strategy",
        "Brand positioning and messaging",
        "Media launch events",
        "Promotional campaigns",
        "Digital rollout plans",
        "Go-to-market strategy",
        "Investor communication"
      ],
      outcomes: "Successful market entry, strong initial visibility, investor interest, customer acquisition momentum"
    },
    {
      id: "political",
      icon: <Users className="h-10 w-10" />,
      title: "Political Communications",
      description: "We design communication systems for political office holders, campaign organisations, and public officials.",
      deliverables: [
        "Campaign messaging and strategy",
        "Political media relations",
        "Digital political communication",
        "Candidate reputation management",
        "Stakeholder mapping and engagement",
        "Speechwriting and op-eds",
        "Constituency communication"
      ],
      outcomes: "Enhanced political visibility, improved voter perception, effective campaign messaging, crisis mitigation"
    },
    {
      id: "crisis",
      icon: <Shield className="h-10 w-10" />,
      title: "Crisis & Reputation Management",
      description: "24/7 rapid response to protect and restore your reputation during critical incidents.",
      deliverables: [
        "Crisis communication planning",
        "24/7 rapid response team",
        "Stakeholder briefings",
        "Media statement preparation",
        "Crisis monitoring and assessment",
        "Post-crisis reputation restoration",
        "Social media crisis management"
      ],
      outcomes: "Minimized reputational damage, controlled narrative, stakeholder confidence, swift resolution"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl mb-6">
            Our Services
          </h1>
          <p className="text-xl text-[#82CCDD] max-w-3xl">
            Comprehensive communication solutions tailored to your unique needs
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow border-[#82CCDD]/30">
                <CardHeader>
                  <div className="h-16 w-16 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-[#0A3D62]">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-8 text-[#0A3D62] text-center">Service Details</h2>
          
          <Accordion type="single" collapsible className="space-y-4">
            {services.map((service, index) => (
              <AccordionItem key={index} value={service.id} className="bg-white rounded-lg px-6 border-none">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62]">
                      {service.icon}
                    </div>
                    <span className="text-xl text-[#0A3D62]">{service.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pt-4 pl-16">
                    <p className="text-lg mb-6">{service.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="text-[#0A3D62] mb-3">Key Deliverables:</h4>
                      <ul className="space-y-2">
                        {service.deliverables.map((deliverable, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-5 w-5 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-[#F5F7FA] p-4 rounded-lg">
                      <h4 className="text-[#0A3D62] mb-2">Expected Outcomes:</h4>
                      <p>{service.outcomes}</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-12 text-[#0A3D62] text-center">How We Work</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-[#82CCDD]">
              <CardHeader>
                <CardTitle className="text-[#0A3D62]">Retainer Packages</CardTitle>
                <CardDescription>Ongoing partnership for sustained communication excellence</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="text-[#0A3D62] mb-2">Bronze Package</h4>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>Social media management (2 platforms)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>Monthly press releases</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>Media monitoring</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-[#0A3D62] mb-2">Silver Package</h4>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>All Bronze services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>Content creation & campaigns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>Quarterly media events</span>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-[#0A3D62] mb-2">Gold Package</h4>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>All Silver services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>24/7 crisis response</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#82CCDD] mt-0.5 flex-shrink-0" />
                      <span>Full-service PR & digital</span>
                    </li>
                  </ul>
                </div>
                
                <p className="text-sm text-[#3C6382] italic pt-2">Pricing available upon request</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#3C6382]">
              <CardHeader>
                <CardTitle className="text-[#0A3D62]">Project Engagements</CardTitle>
                <CardDescription>Scoped deliverables for specific initiatives</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="text-[#0A3D62] mb-2">Product/Service Launch</h4>
                  <p className="text-sm">Complete launch communication package including media events, digital campaigns, and press coverage.</p>
                </div>
                
                <div>
                  <h4 className="text-[#0A3D62] mb-2">Political Campaign</h4>
                  <p className="text-sm">End-to-end campaign communication, messaging, media relations, and digital strategy.</p>
                </div>
                
                <div>
                  <h4 className="text-[#0A3D62] mb-2">Crisis Response</h4>
                  <p className="text-sm">Immediate crisis management, stakeholder communication, and reputation restoration.</p>
                </div>
                
                <div>
                  <h4 className="text-[#0A3D62] mb-2">Digital Transformation</h4>
                  <p className="text-sm">Social media audit, strategy development, content calendar, and 3-6 month implementation.</p>
                </div>
                
                <p className="text-sm text-[#3C6382] italic pt-2">Custom proposals based on scope and timeline</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0A3D62] to-[#3C6382] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-[#82CCDD]">
            Contact us to schedule a meeting and receive a tailored proposal for your communication needs.
          </p>
          <Button 
            size="lg"
            onClick={() => onNavigate("contact")}
            className="bg-[#82CCDD] text-[#0A3D62] hover:bg-white"
          >
            Contact Us Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}