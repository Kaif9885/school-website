import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, BookOpen, Users, Trophy, Star, Shield, Zap, Globe, MessageSquare, Heart, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import * as React from "react";
import { SCHOOL_CONTACT } from "@/constants";

const stats = [
  { label: "Students", value: "600+", icon: Users },
  { label: "Teachers", value: "30+", icon: GraduationCap },
  { label: "Awards", value: "10+", icon: Trophy },
  { label: "Success Rate", value: "99%", icon: Star },
];

import { GraduationCap } from "lucide-react";

const facilities = [
  { title: "Modern Labs", description: "State-of-the-art science and computer laboratories.", icon: Zap },
  { title: "Digital Library", description: "Access to thousands of books and digital resources.", icon: BookOpen },
  { title: "Sports Complex", description: "Indoor and outdoor facilities for various sports.", icon: Trophy },
  { title: "Safe Campus", description: "24/7 security and surveillance for student safety.", icon: Shield },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Parent",
    text: "The individual attention my child receives at Glorious High-Tech is remarkable. The teachers are truly dedicated.",
    image: "/img/parent1.jpg",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Alumni",
    text: "Glorious High-Tech prepared me perfectly for university. The academic rigor and community were life-changing.",
    image: "/img/alumni1.jpg",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Parent",
    text: "The tech-focused curriculum is exactly what children need today. Highly recommended!",
    image: "/img/parent2.jpg",
    rating: 4,
  },
  {
    name: "Anjali Sharma",
    role: "Parent",
    text: "A very supportive environment for kids. My daughter has shown significant improvement in her confidence.",
    image: "/img/parent3.jpg",
    rating: 5,
  }
];

export default function Home() {
  const [rating, setRating] = React.useState(0);
  const [hover, setHover] = React.useState(0);
  const [isRatingSubmitted, setIsRatingSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  
  // Dynamic average rating state
  const [reviewStats, setReviewStats] = React.useState({
    count: 512,
    totalSum: 512 * 4.9
  });

  const averageRating = (reviewStats.totalSum / reviewStats.count).toFixed(1);

  const handleRatingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      ...Object.fromEntries(formData.entries()),
      rating: rating,
      formType: 'Rating & Feedback'
    };

    // Update dynamic stats locally
    setReviewStats(prev => ({
      count: prev.count + 1,
      totalSum: prev.totalSum + rating
    }));

    // If Formspree ID exists, send it there
    if (SCHOOL_CONTACT.formspreeId && SCHOOL_CONTACT.formspreeId !== "your-id-here") {
      try {
        await fetch(`https://formspree.io/f/${SCHOOL_CONTACT.formspreeId}`, {
          method: 'POST',
          body: JSON.stringify(data),
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
        });
      } catch (err) {
        console.error("Failed to send rating to Formspree", err);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsRatingSubmitted(true);
    setRating(0); // Reset for next time
  };
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/img/hero.jpg"
            alt="School Campus"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/school-hero/1920/1080";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amazon-dark/90 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block bg-amazon-orange text-amazon-dark px-4 py-1 rounded-full text-sm font-bold mb-6">
              ADMISSIONS OPEN 2026-27
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Shaping Future <span className="text-amazon-orange">Leaders</span> Today
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              At Glorious High-Tech, we provide a nurturing environment for students from Nursery to 8, helping them excel academically and grow into responsible global citizens.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button render={<Link to="/academics" />} size="lg" className="bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold px-8">
                Explore Programs
              </Button>
              <Button render={<Link to="/apply" />} size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-amazon-dark px-8">
                Apply Now
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-amazon-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <stat.icon className="w-10 h-10 text-amazon-orange mx-auto mb-4" />
                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                <p className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <img
                  src="/img/about-preview.jpg"
                  alt="Students Studying"
                  className="rounded-2xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -right-8 bg-amazon-orange p-8 rounded-2xl hidden md:block">
                  <p className="text-amazon-dark font-bold text-4xl">08+</p>
                  <p className="text-amazon-dark/80 font-medium">Years of Excellence</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-6">
              <span className="text-amazon-orange font-bold tracking-widest uppercase">Welcome to Glorious High-Tech</span>
              <h2 className="text-4xl font-bold text-amazon-dark">Providing World-Class Education Since 2018</h2>
              <p className="text-gray-600 leading-relaxed">
                Glorious High-Tech School is committed to providing a holistic education that 
                combines academic excellence with character development. Our curriculum is 
                designed to challenge students and prepare them for the complexities of the 21st century.
              </p>
              <ul className="space-y-4">
                {[
                  "International Curriculum Standards",
                  "Expert & Dedicated Faculty",
                  "Focus on Creative & Critical Thinking",
                  "Vibrant Extracurricular Programs"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="bg-amazon-orange/20 p-1 rounded-full">
                      <ArrowRight className="w-4 h-4 text-amazon-orange" />
                    </div>
                    <span className="text-amazon-dark font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button render={<Link to="/about" />} className="bg-amazon-dark text-white hover:bg-amazon-light">
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-amazon-dark mb-4">Our World-Class Facilities</h2>
            <p className="text-gray-600">
              We provide the best environment and resources to ensure our students have 
              everything they need to succeed in their academic and personal growth.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={facility.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-none shadow-lg hover:shadow-xl transition-all group">
                  <CardContent className="p-8 text-center">
                    <div className="bg-amazon-orange/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amazon-orange transition-colors">
                      <facility.icon className="w-8 h-8 text-amazon-orange group-hover:text-amazon-dark transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-amazon-dark mb-3">{facility.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{facility.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-amazon-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-amazon-orange/10 skew-x-12 transform translate-x-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to Join the Glorious Family?</h2>
            <p className="text-xl text-gray-400">
              Admissions are now open for the upcoming academic session. Secure your child's 
              future with Glorious High-Tech School.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Button render={<Link to="/apply" />} size="lg" className="bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold px-12">
                Apply Now
              </Button>
              <Button render={<Link to="/contact" />} size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-amazon-dark px-12">
                Contact Admissions
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & Ratings */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-amazon-orange/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amazon-light/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Side: Existing Testimonials */}
            <div className="lg:w-2/3 space-y-12">
              <div className="space-y-4">
                <span className="text-amazon-orange font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                  <Heart className="w-4 h-4 fill-amazon-orange" /> Community Feedback
                </span>
                <h2 className="text-4xl font-bold text-amazon-dark">What Our Community Says</h2>
                <div className="flex items-center gap-3">
                  <div className="flex text-amazon-orange">
                    {[1, 2, 3, 4, 5].map(i => (
                      <Star 
                        key={i} 
                        className={cn(
                          "w-5 h-5", 
                          i <= Math.round(Number(averageRating)) ? "fill-amazon-orange" : "text-gray-300"
                        )} 
                      />
                    ))}
                  </div>
                  <motion.span 
                    key={averageRating}
                    initial={{ scale: 1.2, color: "#f15a24" }}
                    animate={{ scale: 1, color: "#232f3e" }}
                    className="font-bold text-amazon-dark"
                  >
                    {averageRating} / 5.0
                  </motion.span>
                  <motion.span 
                    key={reviewStats.count}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-gray-400 text-sm"
                  >
                    Based on {reviewStats.count.toLocaleString()}+ reviews
                  </motion.span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((t, index) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-amazon-orange/30 transition-all group"
                  >
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={cn(
                            "w-4 h-4", 
                            i < (t.rating || 5) ? "fill-amazon-orange text-amazon-orange" : "text-gray-300"
                          )} 
                        />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 italic leading-relaxed">"{t.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden ring-2 ring-amazon-orange/20">
                        <Users className="w-6 h-6 text-gray-300 absolute" />
                        <img 
                          src={t.image} 
                          alt="" 
                          className="w-full h-full rounded-full object-cover relative z-10" 
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-amazon-dark text-sm">{t.name}</h4>
                        <p className="text-amazon-orange text-xs font-medium">{t.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Side: Rating Form */}
            <div className="lg:w-1/3">
              <div className="bg-amazon-dark p-8 md:p-10 rounded-[2.5rem] text-white shadow-2xl sticky top-24">
                <AnimatePresence mode="wait">
                  {isRatingSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-8 space-y-6"
                    >
                      <div className="w-20 h-20 bg-amazon-orange/20 text-amazon-orange rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold">Rating Shared!</h3>
                        <p className="text-gray-400 text-sm">
                          Thank you for your valuable feedback. It helps us grow better.
                        </p>
                      </div>
                      <Button 
                        onClick={() => setIsRatingSubmitted(false)}
                        className="w-full bg-white text-amazon-dark hover:bg-gray-200 font-bold rounded-xl"
                      >
                        Share Another
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-8"
                    >
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold flex items-center gap-3">
                          <MessageSquare className="w-6 h-6 text-amazon-orange" /> Rate Us
                        </h3>
                        <p className="text-gray-400 text-sm">
                          Share your experience with Glorious High-Tech.
                        </p>
                      </div>

                      <form onSubmit={handleRatingSubmit} className="space-y-6">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Select Rating</label>
                            <span className="text-[10px] font-bold text-amazon-orange uppercase bg-amazon-orange/10 px-2 py-0.5 rounded">
                              { (hover || rating) === 1 && "Poor" }
                              { (hover || rating) === 2 && "Fair" }
                              { (hover || rating) === 3 && "Good" }
                              { (hover || rating) === 4 && "Very Good" }
                              { (hover || rating) === 5 && "Excellent" }
                              { !(hover || rating) && "Tap to rate" }
                            </span>
                          </div>
                          <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                type="button"
                                key={star}
                                className="focus:outline-none transition-transform hover:scale-125"
                                onMouseEnter={() => setHover(star)}
                                onMouseLeave={() => setHover(0)}
                                onClick={() => setRating(star)}
                              >
                                <Star 
                                  className={cn(
                                    "w-8 h-8",
                                    star <= (hover || rating) 
                                      ? "fill-amazon-orange text-amazon-orange" 
                                      : "text-gray-600"
                                  )} 
                                />
                              </button>
                            ))}
                          </div>
                          <div className="flex justify-between text-[10px] text-gray-500 font-bold uppercase tracking-tighter px-1">
                            <span>1 (Low)</span>
                            <span>5 (High)</span>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <Input 
                            name="name"
                            required
                            placeholder="Your Name" 
                            className="bg-amazon-light border-none text-white h-12 rounded-xl"
                          />
                          <textarea 
                            name="feedback"
                            required
                            placeholder="Your Feedback..." 
                            rows={4}
                            className="w-full bg-amazon-light border-none text-white rounded-xl p-4 text-sm focus:ring-2 focus:ring-amazon-orange focus:outline-none resize-none"
                          />
                        </div>

                        <Button 
                          type="submit"
                          disabled={isSubmitting || rating === 0}
                          className="w-full bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold h-14 rounded-xl shadow-[0_10px_20px_rgba(241,90,36,0.2)] disabled:opacity-50"
                        >
                          {isSubmitting ? "Submitting..." : "Submit Review"}
                        </Button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Helper for conditional classes
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
