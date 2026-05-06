import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { 
  Megaphone, 
  Palette, 
  Smartphone, 
  TrendingUp, 
  Users, 
  Shield,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import officeImage from "figma:asset/b57a1e38ad2d4dd094be457bee6d0b11e4807178.png";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroImages = [
    {
      url: "https://images.unsplash.com/photo-1651331189447-704ac3643c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      title: "Strategic Communication",
      subtitle: "Building Influence"
    },
    {
      url: "https://images.unsplash.com/photo-1641998148499-cb6b55a3c0d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      title: "Professional Excellence",
      subtitle: "Driving Results"
    },
    {
      url: "https://images.unsplash.com/photo-1713475922974-25cd0ece56b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      title: "Digital Innovation",
      subtitle: "Shaping Narratives"
    },
    {
      url: "https://images.unsplash.com/photo-1737575291989-0882b03f97b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      title: "Team Collaboration",
      subtitle: "Building Trust"
    },
    {
      url: "https://images.unsplash.com/photo-1637284853602-9aa50584d43c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      title: "Political Communication",
      subtitle: "For Lasting Trust and Public Confidence"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const services = [
    {
      icon: <Megaphone className="h-8 w-8" />,
      title: "Media & Public Relations",
      description: "Press releases, media briefings, and strategic media relations that place your brand at the centre of public conversation."
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Branding & Corporate Communication",
      description: "Corporate identity development, brand messaging, storytelling, and internal communication strategy."
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Digital & Social Media Management",
      description: "Build visibility, credibility, and influence in the digital space with content creation and analytics."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Political Communications",
      description: "Campaign messaging, media relations, and reputation management for political leaders and institutions."
    }
  ];

  const caseStudies = [
    {
      title: "Government Media Campaign",
      metric: "150%",
      description: "Increase in positive media coverage",
      details: "Strategic media relations for government institution"
    },
    {
      title: "Startup Brand Launch",
      metric: "100K+",
      description: "Social media reach in first month",
      details: "Complete digital rollout and visibility strategy"
    },
    {
      title: "Crisis Management",
      metric: "24hrs",
      description: "Response time to critical incident",
      details: "Rapid response and stakeholder communication"
    }
  ];

  const testimonials = [
    {
      quote: "Working with Veritas-Eagles has significantly improved our public relations and media visibility.",
      author: "Client Representative",
      organization: "Nigerian America Flag Football"
    }
  ];

  return (
    <div>
      {/* Hero Section with Image Slider */}
      <section className="relative h-screen min-h-[600px] lg:min-h-[700px] overflow-hidden">
        {/* Image Carousel */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={heroImages[currentSlide].url}
                alt={heroImages[currentSlide].title}
                className="w-full h-full object-cover"
              />
              {/* Gradient Overlays - Darkened for better text contrast */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A3D62]/90 via-[#3C6382]/85 to-[#0A3D62]/95"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D62]/95 via-[#0A3D62]/50 to-transparent"></div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 right-20 w-96 h-96 bg-[#82CCDD] rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-[#82CCDD] rounded-full blur-3xl"
          />
        </div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-4xl">
              {/* Company Name - Prominent */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mb-8"
              >
                <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white mb-2">
                  VERITAS-EAGLES COMMUNICATION
                </h2>
                <p className="text-lg sm:text-xl text-[#82CCDD]">Driving Visibility, Building Trust</p>
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="inline-block"
                  >
                    <span className="inline-block px-4 py-2 bg-[#82CCDD]/20 backdrop-blur-sm border border-[#82CCDD]/40 rounded-full text-[#82CCDD] mb-6">
                      {heroImages[currentSlide].subtitle}
                    </span>
                  </motion.div>
                  
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-3xl sm:text-4xl lg:text-6xl text-white mb-6"
                  >
                    {heroImages[currentSlide].title}
                    <br />
                    <span className="text-[#82CCDD]">That Builds Influence.</span>
                  </motion.h1>
                </motion.div>
              </AnimatePresence>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl"
              >
                We help organisations, leaders, and brands communicate with clarity, credibility, and confidence across traditional and digital platforms.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <Button 
                  size="lg"
                  onClick={() => onNavigate('contact')}
                  className="bg-[#82CCDD] text-[#0A3D62] hover:bg-[#82CCDD]/90 group px-8 py-6"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate('services')}
                  className="border-2 border-white text-white hover:bg-white hover:text-[#0A3D62] px-8 py-6"
                >
                  Our Services
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-8 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Slide Indicators */}
              <div className="flex gap-3">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className="group"
                    aria-label={`Go to slide ${index + 1}`}
                  >
                    <div className={`h-1 transition-all duration-300 ${
                      index === currentSlide 
                        ? 'w-12 bg-[#82CCDD]' 
                        : 'w-8 bg-white/40 group-hover:bg-white/60'
                    }`} />
                  </button>
                ))}
              </div>

              {/* Arrow Controls */}
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-6 w-6" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-6 w-6" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 hidden lg:block"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-[#82CCDD] rounded-full mx-auto"
            />
          </div>
        </motion.div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl mb-6 text-[#0A3D62]">
                About Us
              </h2>
              <p className="text-lg mb-6">
                <strong>Veritas-Eagles Communication and Services Ltd</strong> is a registered PR, Media, and Strategic Communication firm delivering high-impact communication solutions for private organisations, government institutions, startups, political leaders, and public figures.
              </p>
              <p className="text-lg mb-6">
                We combine industry expertise with digital-first strategies to build visibility, strengthen reputation, and drive meaningful engagement.
              </p>
              <Button 
                onClick={() => onNavigate("about")}
                className="bg-[#0A3D62] hover:bg-[#3C6382]"
              >
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <Card className="border-[#82CCDD]">
                <CardHeader>
                  <CardTitle className="text-[#0A3D62]">10+</CardTitle>
                  <CardDescription>Years Experience</CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-[#82CCDD]">
                <CardHeader>
                  <CardTitle className="text-[#0A3D62]">100+</CardTitle>
                  <CardDescription>Projects Delivered</CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-[#82CCDD]">
                <CardHeader>
                  <CardTitle className="text-[#0A3D62]">50+</CardTitle>
                  <CardDescription>Happy Clients</CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-[#82CCDD]">
                <CardHeader>
                  <CardTitle className="text-[#0A3D62]">24/7</CardTitle>
                  <CardDescription>Crisis Response</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4 text-[#0A3D62]">
              Our Core Services
            </h2>
            <p className="text-lg text-[#0B1B2B] max-w-2xl mx-auto">
              Comprehensive communication solutions tailored to your unique needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-white">
                <CardHeader>
                  <div className="h-12 w-12 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-[#0A3D62]">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button 
              onClick={() => onNavigate("services")}
              variant="outline"
              className="border-[#0A3D62] text-[#0A3D62] hover:bg-[#0A3D62] hover:text-white"
            >
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4 text-[#0A3D62]">
              Proven Results
            </h2>
            <p className="text-lg text-[#0B1B2B] max-w-2xl mx-auto">
              We deliver measurable outcomes for our clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] text-white">
                <CardHeader>
                  <div className="text-5xl text-[#82CCDD] mb-2">{study.metric}</div>
                  <CardTitle className="text-white">{study.description}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#82CCDD] mb-2">{study.title}</p>
                  <p className="text-sm">{study.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button 
              onClick={() => onNavigate("work")}
              className="bg-[#0A3D62] hover:bg-[#3C6382]"
            >
              View More Case Studies
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4 text-[#0A3D62]">
              Client Testimonials
            </h2>
            <p className="text-lg text-[#0B1B2B] max-w-2xl mx-auto">
              What our clients say about working with us
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="pt-6">
                  <p className="text-lg italic mb-4">"{testimonial.quote}"</p>
                  <div className="border-t pt-4">
                    <p className="text-[#0A3D62]">{testimonial.author}</p>
                    <p className="text-sm text-[#3C6382]">{testimonial.organization}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0A3D62] to-[#3C6382] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">
            Let's Elevate Your Communication
          </h2>
          <p className="text-xl mb-8 text-[#82CCDD]">
            Contact us today to schedule a meeting and learn how we can help you drive visibility and build trust.
          </p>
          <Button 
            size="lg"
            onClick={() => onNavigate("contact")}
            className="bg-[#82CCDD] text-[#0A3D62] hover:bg-white"
          >
            Get In Touch
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}