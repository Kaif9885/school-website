import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, GraduationCap, Phone, Mail, MapPin, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { SCHOOL_CONTACT } from "@/constants";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Admissions", href: "/admissions" },
  { name: "Academics", href: "/academics" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-amazon-dark text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-amazon-orange" />
              Udise Code: {SCHOOL_CONTACT.udiseCode}
            </span>
            <a href={`mailto:${SCHOOL_CONTACT.emails[0]}`} className="flex items-center gap-2 hover:text-amazon-orange transition-colors">
              <Mail className="w-4 h-4 text-amazon-orange" />
              {SCHOOL_CONTACT.emails[0]}
            </a>
          </div>
          <a 
            href={`https://maps.google.com/?q=${encodeURIComponent(SCHOOL_CONTACT.address)}`}
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-2 hover:text-amazon-orange transition-colors"
          >
            <MapPin className="w-4 h-4 text-amazon-orange" />
            {SCHOOL_CONTACT.address}
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={cn(
          "transition-all duration-300 px-4 py-3",
          isScrolled
            ? "bg-amazon-light shadow-lg py-2"
            : "bg-amazon-light/90 backdrop-blur-md"
        )}
      >
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <img 
                src="/img/logo.png" 
                alt="GHS Logo" 
                className="w-full h-full object-contain drop-shadow-md"
                onError={(e) => {
                  // Fallback to SVG if image fails to load
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md hidden">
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
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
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
                  filter="url(#glow)"
                  className="drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                >GHS</text>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-amazon-orange leading-tight tracking-tight">Glorious High-Tech School</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-amazon-orange",
                  location.pathname === link.href
                    ? "text-amazon-orange"
                    : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Button render={<Link to="/apply" />} className="bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold">
              Apply Now
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger render={<Button variant="ghost" size="icon" className="text-white" />}>
                <Menu className="w-6 h-6" />
              </SheetTrigger>
              <SheetContent side="right" className="bg-amazon-dark text-white border-amazon-light">
                <div className="flex flex-col gap-6 mt-10">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.href}
                      className={cn(
                        "text-lg font-medium transition-colors hover:text-amazon-orange",
                        location.pathname === link.href
                          ? "text-amazon-orange"
                          : "text-white"
                      )}
                    >
                      {link.name}
                    </Link>
                  ))}
                  <Button render={<Link to="/apply" />} className="bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold w-full">
                    Apply Now
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
