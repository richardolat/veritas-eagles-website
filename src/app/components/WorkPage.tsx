import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, Users, Megaphone, Target, Award, BarChart } from "lucide-react";

export function WorkPage() {
  const caseStudies = [
    {
      title: "Government Media Campaign",
      client: "State Government Institution",
      category: "Public Relations",
      icon: <Megaphone className="h-8 w-8" />,
      challenge: "A state government institution needed to increase public awareness of new policy initiatives and improve perception among citizens.",
      solution: "We developed a comprehensive media strategy including press conferences, media briefings, feature articles, and strategic media placements across traditional and digital platforms.",
      results: [
        { metric: "150%", description: "Increase in positive media coverage" },
        { metric: "85%", description: "Favorable public sentiment" },
        { metric: "20+", description: "National media features" }
      ],
      duration: "6 months",
      services: ["Media Relations", "Content Development", "Digital Strategy"]
    },
    {
      title: "Startup Brand Launch",
      client: "Technology Startup",
      category: "Digital Marketing",
      icon: <TrendingUp className="h-8 w-8" />,
      challenge: "A tech startup needed to establish market presence and generate investor interest for their innovative platform.",
      solution: "Complete digital rollout including social media strategy, influencer partnerships, launch event, and targeted digital advertising campaigns.",
      results: [
        { metric: "100K+", description: "Social media reach in first month" },
        { metric: "5K", description: "Pre-launch sign-ups" },
        { metric: "3", description: "Investor meetings secured" }
      ],
      duration: "3 months",
      services: ["Brand Launch", "Social Media", "Digital Campaigns"]
    },
    {
      title: "Crisis Management Response",
      client: "Corporate Organization",
      category: "Crisis Communication",
      icon: <Target className="h-8 w-8" />,
      challenge: "A corporate client faced negative media coverage following an operational incident that threatened their reputation.",
      solution: "Rapid 24-hour crisis response including stakeholder communication, media statements, social media management, and reputation restoration strategy.",
      results: [
        { metric: "24hrs", description: "Response and statement release time" },
        { metric: "90%", description: "Negative coverage neutralized" },
        { metric: "100%", description: "Stakeholder confidence maintained" }
      ],
      duration: "2 weeks intensive, 3 months follow-up",
      services: ["Crisis Management", "Media Relations", "Reputation Restoration"]
    },
    {
      title: "Political Campaign Communication",
      client: "Political Campaign Organization",
      category: "Political Communications",
      icon: <Users className="h-8 w-8" />,
      challenge: "A political campaign needed to improve candidate visibility, manage messaging, and engage voters across multiple channels.",
      solution: "Comprehensive campaign communication strategy including messaging framework, media relations, digital campaigns, speechwriting, and constituency engagement.",
      results: [
        { metric: "200%", description: "Increase in media mentions" },
        { metric: "50K+", description: "Social media engagement" },
        { metric: "75%", description: "Message consistency score" }
      ],
      duration: "Campaign period (8 months)",
      services: ["Political PR", "Digital Strategy", "Content Creation"]
    },
    {
      title: "Corporate Rebranding Initiative",
      client: "Established Business",
      category: "Branding",
      icon: <Award className="h-8 w-8" />,
      challenge: "A long-established business needed to modernize their brand identity and reconnect with younger audiences while maintaining loyalty among existing customers.",
      solution: "Brand audit, new visual identity development, messaging refresh, internal communication strategy, and phased public launch campaign.",
      results: [
        { metric: "65%", description: "Increase in brand awareness" },
        { metric: "40%", description: "Growth in younger demographic engagement" },
        { metric: "95%", description: "Existing customer retention" }
      ],
      duration: "9 months",
      services: ["Brand Strategy", "Corporate Communications", "Digital Marketing"]
    },
    {
      title: "Digital Transformation Project",
      client: "Professional Services Firm",
      category: "Digital Strategy",
      icon: <BarChart className="h-8 w-8" />,
      challenge: "A professional services firm had minimal digital presence and needed to establish thought leadership in their industry.",
      solution: "Complete digital transformation including social media setup, content strategy, thought leadership content, SEO optimization, and analytics framework.",
      results: [
        { metric: "1000%", description: "Increase in website traffic" },
        { metric: "15K", description: "LinkedIn followers gained" },
        { metric: "50+", description: "Thought leadership articles published" }
      ],
      duration: "12 months",
      services: ["Digital Strategy", "Content Marketing", "Social Media Management"]
    }
  ];

  const metrics = [
    { number: "50+", label: "Clients Served" },
    { number: "100+", label: "Projects Delivered" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "24/7", label: "Crisis Response" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl mb-6">
            Our Work
          </h1>
          <p className="text-xl text-[#82CCDD] max-w-3xl">
            Real results for real clients. See how we've helped organizations achieve their communication goals.
          </p>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl text-[#0A3D62] mb-2">{metric.number}</div>
                <div className="text-[#3C6382]">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4 text-[#0A3D62]">Case Studies</h2>
            <p className="text-lg text-[#0B1B2B] max-w-2xl mx-auto">
              Detailed insights into our most impactful projects
            </p>
          </div>

          <div className="space-y-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="bg-white hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-4 gap-6">
                    {/* Icon and Category */}
                    <div className="md:col-span-1">
                      <div className="h-16 w-16 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] mb-4">
                        {study.icon}
                      </div>
                      <Badge className="bg-[#0A3D62] mb-2">{study.category}</Badge>
                      <p className="text-sm text-[#3C6382]">{study.duration}</p>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-3 space-y-4">
                      <div>
                        <h3 className="text-2xl text-[#0A3D62] mb-1">{study.title}</h3>
                        <p className="text-[#3C6382]">{study.client}</p>
                      </div>

                      <div>
                        <h4 className="text-[#0A3D62] mb-2">The Challenge</h4>
                        <p>{study.challenge}</p>
                      </div>

                      <div>
                        <h4 className="text-[#0A3D62] mb-2">Our Solution</h4>
                        <p>{study.solution}</p>
                      </div>

                      <div>
                        <h4 className="text-[#0A3D62] mb-3">Results Achieved</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {study.results.map((result, i) => (
                            <div key={i} className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] text-white p-4 rounded-lg">
                              <div className="text-3xl text-[#82CCDD] mb-1">{result.metric}</div>
                              <div className="text-sm">{result.description}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-[#0A3D62] mb-2">Services Provided</h4>
                        <div className="flex flex-wrap gap-2">
                          {study.services.map((service, i) => (
                            <Badge key={i} variant="outline" className="border-[#82CCDD] text-[#0A3D62]">
                              {service}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Callout */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] text-white border-none">
            <CardContent className="p-8 text-center">
              <p className="text-xl lg:text-2xl italic mb-4">
                "Veritas-Eagles transformed our media presence and helped us navigate a critical communication challenge with professionalism and speed. Their strategic approach and deep media relationships made all the difference."
              </p>
              <div className="border-t border-[#82CCDD] pt-4 mt-4">
                <p className="text-[#82CCDD]">Senior Government Official</p>
                <p className="text-sm">State Government Institution</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Note */}
      <section className="py-12 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#0B1B2B]">
            <em>Note: Some case studies have been anonymized to protect client confidentiality. Specific details and client names available upon request.</em>
          </p>
        </div>
      </section>
    </div>
  );
}