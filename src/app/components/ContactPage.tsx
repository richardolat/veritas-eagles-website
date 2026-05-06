import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Mail, Phone, MapPin, Linkedin, Instagram, Clock, Facebook, Send } from "lucide-react";
import { XIcon } from "./ui/x-icon";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          access_key: "a6d0ba5a-7075-4a86-ac0d-118ecaf85da8",
          from_name: formData.name,
          email: formData.email,
          subject: `New Contact Form Submission from ${formData.name}`,
          message: `
Name: ${formData.name}
Organization: ${formData.organization}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}
          `,
          to_email: "leadstrategist@veritaseagles.org",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        toast.success("Message sent successfully! We'll get back to you within 24 hours.");
        
        // Reset form after 5 seconds
        setTimeout(() => {
          setFormData({
            name: "",
            organization: "",
            email: "",
            phone: "",
            message: ""
          });
          setSubmitted(false);
        }, 5000);
      } else {
        toast.error("Failed to send message. Please try emailing us directly at leadstrategist@veritaseagles.org");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Failed to send message. Please try emailing us directly at leadstrategist@veritaseagles.org");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A3D62] to-[#3C6382] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl mb-6">
            Get In Touch
          </h1>
          <p className="text-xl text-[#82CCDD] max-w-3xl">
            Let's help you elevate your brand, manage perception, and communicate with impact.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl mb-8 text-[#0A3D62]">Contact Information</h2>
              
              <div className="space-y-6 mb-8">
                <Card className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] flex-shrink-0">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-[#0A3D62] mb-2">Phone</h3>
                        <p className="text-[#0B1B2B]">
                          <a href="tel:+2348146035283" className="hover:text-[#3C6382] transition-colors">
                            08146035283
                          </a>
                        </p>
                        <p className="text-[#0B1B2B]">
                          <a href="tel:+2348060193402" className="hover:text-[#3C6382] transition-colors">
                            08060193402
                          </a>
                        </p>
                        <p className="text-sm text-[#3C6382]">Monday - Friday, 9:00 AM - 5:00 PM</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] flex-shrink-0">
                        <Mail className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-[#0A3D62] mb-2">Email Us</h3>
                        <p className="text-[#0B1B2B]">
                          <a href="mailto:leadstrategist@veritaseagles.org" className="hover:text-[#3C6382] transition-colors">
                            leadstrategist@veritaseagles.org
                          </a>
                        </p>
                        <p className="text-[#0B1B2B]">
                          <a href="mailto:arin@veritaseagles.org" className="hover:text-[#3C6382] transition-colors">
                            arin@veritaseagles.org
                          </a>
                        </p>
                        <p className="text-sm text-[#3C6382]">We'll respond within 24 hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] flex-shrink-0">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-[#0A3D62] mb-2">Office Address</h3>
                        <p className="text-[#0B1B2B]">40 Majekodunmi Street, Off Allen,</p>
                        <p className="text-[#0B1B2B]">Ikeja, Lagos State</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 bg-[#82CCDD] rounded-lg flex items-center justify-center text-[#0A3D62] flex-shrink-0">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-[#0A3D62] mb-2">Emergency Contact</h3>
                        <p className="text-[#0B1B2B]">24/7 crisis response for urgent matters</p>
                        <p className="text-[#0B1B2B]">
                          <a href="tel:+2348146035283" className="hover:text-[#3C6382] transition-colors">
                            08146035283
                          </a>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Company Details */}
              <Card className="bg-white mb-6">
                <CardHeader>
                  <CardTitle className="text-[#0A3D62]">Company Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p><strong>Registered Name:</strong> Veritas-Eagles Communication & Services Ltd</p>
                    <p><strong>Registration Number:</strong> RC 8083874</p>
                    <p><strong>Tax ID:</strong> TIN 32481332-0001</p>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <div>
                <h3 className="text-[#0A3D62] mb-4">Connect With Us</h3>
                <div className="flex gap-4">
                  <a 
                    href="https://x.com/vecs_pr"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="h-12 w-12 bg-[#0A3D62] rounded-lg flex items-center justify-center text-white hover:bg-[#3C6382] transition-colors"
                    aria-label="X (Twitter)"
                  >
                    <XIcon className="h-5 w-5" />
                  </a>
                  <a 
                    href="https://www.instagram.com/vecs_pr"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="h-12 w-12 bg-[#0A3D62] rounded-lg flex items-center justify-center text-white hover:bg-[#3C6382] transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/company/veritas-eagles-communication/"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="h-12 w-12 bg-[#0A3D62] rounded-lg flex items-center justify-center text-white hover:bg-[#3C6382] transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://www.facebook.com/share/1ANZivwu78/"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="h-12 w-12 bg-[#0A3D62] rounded-lg flex items-center justify-center text-white hover:bg-[#3C6382] transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form - Web3Forms Implementation */}
            <div>
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle className="text-[#0A3D62]">Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <div className="bg-[#82CCDD]/20 border border-[#82CCDD] rounded-lg p-8 text-center">
                      <div className="h-16 w-16 bg-[#82CCDD] rounded-full flex items-center justify-center text-[#0A3D62] mx-auto mb-4">
                        <Send className="h-8 w-8" />
                      </div>
                      <h3 className="text-2xl text-[#0A3D62] mb-2">Message Sent!</h3>
                      <p className="text-[#0B1B2B] mb-4">
                        Thank you for reaching out. We'll get back to you shortly at <strong>{formData.email}</strong>
                      </p>
                      <p className="text-sm text-[#3C6382]">
                        Expected response time: Within 24 hours
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="name" className="text-[#0A3D62]">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="mt-2 border-[#82CCDD]/50 focus:border-[#0A3D62]"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <Label htmlFor="organization" className="text-[#0A3D62]">Organization</Label>
                        <Input
                          id="organization"
                          name="organization"
                          value={formData.organization}
                          onChange={handleChange}
                          className="mt-2 border-[#82CCDD]/50 focus:border-[#0A3D62]"
                          placeholder="Your company or organization (optional)"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-[#0A3D62]">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="mt-2 border-[#82CCDD]/50 focus:border-[#0A3D62]"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone" className="text-[#0A3D62]">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="mt-2 border-[#82CCDD]/50 focus:border-[#0A3D62]"
                          placeholder="+234 XXX XXX XXXX (optional)"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message" className="text-[#0A3D62]">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          className="mt-2 min-h-[150px] border-[#82CCDD]/50 focus:border-[#0A3D62]"
                          placeholder="Tell us about your communication needs..."
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-[#0A3D62] hover:bg-[#3C6382] text-lg py-6"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="animate-pulse">Sending...</span>
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 h-5 w-5" />
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-center text-[#3C6382] mt-4">
                        By submitting this form, you agree to be contacted by Veritas-Eagles Communication & Services Ltd regarding your inquiry.
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#0A3D62] to-[#3C6382] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-xl mb-8 text-[#82CCDD]">
            Let's work together to shape your story and grow trust with your audiences.
          </p>
          <p className="text-lg">
            Contact us today to schedule a meeting and receive a tailored proposal.
          </p>
        </div>
      </section>
    </div>
  );
}