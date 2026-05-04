import { Link } from "react-router-dom";
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SCHOOL_CONTACT } from "@/constants";

export default function Footer() {
  return (
    <footer className="bg-amazon-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* School Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 flex items-center justify-center">
                <img 
                  src="/img/logo.png" 
                  alt="GHS Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <svg viewBox="0 0 100 100" className="w-full h-full hidden">
                  {/* 12 Human Figures */}
                  <g transform="translate(50,50)">
                    {[...Array(12)].map((_, i) => (
                      <g key={i} transform={`rotate(${i * 30})`}>
                        {/* Purple Body/Arms */}
                        <path 
                          d="M-12,-35 L-4,-32 L0,-42 L4,-32 L12,-35 L0,-48 Z" 
                          fill="#2e3192" 
                        />
                        {/* Orange Head */}
                        <circle cx="0" cy="-52" r="4.5" fill="#f15a24" />
                      </g>
                    ))}
                  </g>
                  
                  {/* Globe */}
                  <circle cx="50" cy="50" r="32" fill="#22b14c" />
                  <g fill="none" stroke="white" strokeWidth="0.5" opacity="0.6">
                    <circle cx="50" cy="50" r="32" strokeWidth="1" />
                    <ellipse cx="50" cy="50" rx="16" ry="32" />
                    <ellipse cx="50" cy="50" rx="26" ry="32" />
                    <line x1="18" y1="50" x2="82" y2="50" strokeWidth="1" />
                    <path d="M22 35 Q50 30 78 35" />
                    <path d="M22 65 Q50 70 78 65" />
                  </g>
                  
                  {/* GHS Text with Glow */}
                  <defs>
                    <filter id="glow-footer" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>
                  <text 
                    x="50" 
                    y="58" 
                    textAnchor="middle" 
                    fill="#1a1a1a" 
                    fontSize="22" 
                    fontWeight="900" 
                    fontFamily="serif"
                    fontStyle="italic"
                    filter="url(#glow-footer)"
                  >GHS</text>
                </svg>
              </div>
              <span className="text-xl font-bold text-amazon-orange">Glorious High-Tech School</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering students to reach their full potential through excellence in education, 
              character building, and global perspective.
            </p>
            <div className="flex gap-4">
              <a 
                href={SCHOOL_CONTACT.socials.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-amazon-light p-2 rounded-full hover:bg-amazon-orange hover:text-amazon-dark transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href={SCHOOL_CONTACT.socials.twitter} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-amazon-light p-2 rounded-full hover:bg-amazon-orange hover:text-amazon-dark transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href={SCHOOL_CONTACT.socials.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-amazon-light p-2 rounded-full hover:bg-amazon-orange hover:text-amazon-dark transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href={SCHOOL_CONTACT.socials.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-amazon-light p-2 rounded-full hover:bg-amazon-orange hover:text-amazon-dark transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-l-4 border-amazon-orange pl-3">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-amazon-orange transition-colors flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" /> About Our School
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-gray-400 hover:text-amazon-orange transition-colors flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" /> Academic Programs
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="text-gray-400 hover:text-amazon-orange transition-colors flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" /> Admission Process
                </Link>
              </li>
              <li>
                <Link to="/apply" className="text-gray-400 hover:text-amazon-orange transition-colors flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" /> Apply Online
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-400 hover:text-amazon-orange transition-colors flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" /> School Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-amazon-orange transition-colors flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-l-4 border-amazon-orange pl-3">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-amazon-orange shrink-0" />
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(SCHOOL_CONTACT.address)}`}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-400 text-sm hover:text-amazon-orange transition-colors"
                >
                  {SCHOOL_CONTACT.address}
                </a>
              </li>
              <li className="flex gap-3">
                <Shield className="w-5 h-5 text-amazon-orange shrink-0" />
                <span className="text-gray-400 text-sm">Udise Code: {SCHOOL_CONTACT.udiseCode}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-amazon-orange shrink-0" />
                <div className="flex flex-col">
                  {SCHOOL_CONTACT.emails.slice(0, 2).map((email, index) => (
                    <a key={index} href={`mailto:${email}`} className="text-gray-400 text-sm hover:text-amazon-orange transition-colors">
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-amazon-orange shrink-0" />
                <div className="flex flex-col">
                  {SCHOOL_CONTACT.phones.slice(0, 2).map((phone, index) => (
                    <a key={index} href={`tel:${phone.replace(/\s+/g, '')}`} className="text-gray-400 text-sm hover:text-amazon-orange transition-colors">
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-l-4 border-amazon-orange pl-3">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to get the latest news and updates.</p>
            <div className="space-y-3">
              <Input 
                placeholder="Your Email Address" 
                className="bg-amazon-light border-none text-white placeholder:text-gray-500"
              />
              <Button className="w-full bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-amazon-light pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Glorious High-Tech School. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amazon-orange transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amazon-orange transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-amazon-orange transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
