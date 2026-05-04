import * as React from "react";
import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Clock, Globe, Shield, AlertCircle, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { SCHOOL_CONTACT } from "@/constants";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // If no Formspree ID is set, simulate success
    if (!SCHOOL_CONTACT.formspreeId || SCHOOL_CONTACT.formspreeId === "your-id-here") {
      console.warn("Formspree ID not set in src/constants.ts. Email will not be sent.");
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsLoading(false);
      setIsSubmitted(true);
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${SCHOOL_CONTACT.formspreeId}`, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const result = await response.json();
        setError(result.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Failed to send message. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="relative py-20 text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/contact-header.jpg" 
            alt="Contact Header" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/contact-bg/1920/400";
            }}
          />
          <div className="absolute inset-0 bg-amazon-dark/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have questions about admissions for Nursery to 8? We're here to help. Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              <a 
                href="https://maps.google.com/?q=Glorious+High+Tech+School+Rosera+Samastipur+Bihar+848210" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block"
              >
                <Card className="border-none shadow-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                  <CardContent className="p-8 flex items-start gap-6">
                    <div className="bg-amazon-orange/10 p-4 rounded-2xl">
                      <MapPin className="w-6 h-6 text-amazon-orange" />
                    </div>
                    <div>
                      <h3 className="font-bold text-amazon-dark mb-2">Our Location</h3>
                      <p className="text-gray-600 text-sm">Rosera, Samastipur, Bihar - 848210</p>
                    </div>
                  </CardContent>
                </Card>
              </a>
              
              <Card className="border-none shadow-lg bg-gray-50">
                <CardContent className="p-8 flex items-start gap-6">
                  <div className="bg-amazon-orange/10 p-4 rounded-2xl">
                    <Phone className="w-6 h-6 text-amazon-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amazon-dark mb-2">Phone Number</h3>
                    <div className="space-y-1">
                      {SCHOOL_CONTACT.phones.map((phone, index) => (
                        <a key={index} href={`tel:${phone.replace(/\s+/g, '')}`} className="block text-gray-600 text-sm hover:text-amazon-orange transition-colors">
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-gray-50">
                <CardContent className="p-8 flex items-start gap-6">
                  <div className="bg-amazon-orange/10 p-4 rounded-2xl">
                    <Shield className="w-6 h-6 text-amazon-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amazon-dark mb-2">Udise Code</h3>
                    <p className="text-gray-600 text-sm">{SCHOOL_CONTACT.udiseCode}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-gray-50">
                <CardContent className="p-8 flex items-start gap-6">
                  <div className="bg-amazon-orange/10 p-4 rounded-2xl">
                    <Mail className="w-6 h-6 text-amazon-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amazon-dark mb-2">Email Addresses</h3>
                    <div className="space-y-1">
                      {SCHOOL_CONTACT.emails.map((email, index) => (
                        <a key={index} href={`mailto:${email}`} className="block text-gray-600 text-sm hover:text-amazon-orange transition-colors">
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-gray-50">
                <CardContent className="p-8 flex items-start gap-6">
                  <div className="bg-amazon-orange/10 p-4 rounded-2xl">
                    <Globe className="w-6 h-6 text-amazon-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amazon-dark mb-2">Social Media</h3>
                    <div className="flex gap-4 mt-2">
                      <a href={SCHOOL_CONTACT.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amazon-orange transition-colors">
                        <Facebook className="w-6 h-6" />
                      </a>
                      <a href={SCHOOL_CONTACT.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amazon-orange transition-colors">
                        <Twitter className="w-6 h-6" />
                      </a>
                      <a href={SCHOOL_CONTACT.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amazon-orange transition-colors">
                        <Instagram className="w-6 h-6" />
                      </a>
                      <a href={SCHOOL_CONTACT.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amazon-orange transition-colors">
                        <Linkedin className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-lg bg-gray-50">
                <CardContent className="p-8 flex items-start gap-6">
                  <div className="bg-amazon-orange/10 p-4 rounded-2xl">
                    <Clock className="w-6 h-6 text-amazon-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amazon-dark mb-2">Office Hours</h3>
                    <p className="text-gray-600 text-sm">Mon - Sat: 7:00 AM - 5:00 PM</p>
                    <p className="text-gray-600 text-sm">Sun: 9:00 AM - 1:00 PM</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
                <h2 className="text-3xl font-bold text-amazon-dark mb-8">Send Us a Message</h2>
                
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-amazon-dark mb-4">Message Sent Successfully!</h3>
                    <p className="text-gray-600 mb-8">
                      Thank you for reaching out. Our team will get back to you within 24-48 hours.
                    </p>
                    <Button 
                      onClick={() => setIsSubmitted(false)}
                      className="bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-3 text-sm"
                      >
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        {error}
                      </motion.div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-amazon-dark">Full Name</label>
                        <Input name="fullName" placeholder="John Doe" required className="bg-gray-50 border-gray-200" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-amazon-dark">Email Address</label>
                        <Input name="email" type="email" placeholder="john@example.com" required className="bg-gray-50 border-gray-200" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-amazon-dark">Phone Number</label>
                        <Input name="phone" placeholder="+1 (555) 000-0000" className="bg-gray-50 border-gray-200" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-amazon-dark">Subject</label>
                        <Input name="subject" placeholder="Admission Inquiry" required className="bg-gray-50 border-gray-200" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-amazon-dark">Your Message</label>
                      <Textarea 
                        name="message"
                        placeholder="How can we help you?" 
                        required 
                        className="bg-gray-50 border-gray-200 min-h-[150px]" 
                      />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full bg-amazon-dark text-white hover:bg-amazon-light h-14 text-lg font-bold"
                    >
                      {isLoading ? "Sending..." : "Send Message"}
                    </Button>
                    <p className="text-xs text-gray-400 text-center">
                      * By submitting this form, you agree to our privacy policy and terms of service.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-gray-200 relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3595.61343724445!2d86.0156475!3d25.750438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed9f576e336e1b%3A0x7e3e7f2f1f2f2f2f!2sGlorious+High+Tech+School+Rosera!5e0!3m2!1sen!2sin!4v1647254321000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="School Location"
        ></iframe>
      </section>
    </div>
  );
}
