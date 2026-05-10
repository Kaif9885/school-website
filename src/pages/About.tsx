import { motion } from "motion/react";
import { Target, Eye, Heart, CheckCircle2, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  { title: "Integrity", description: "We uphold the highest standards of honesty and ethical behavior.", icon: Heart },
  { title: "Excellence", description: "We strive for the best in everything we do, from academics to sports.", icon: Target },
  { title: "Inclusion", description: "We celebrate diversity and ensure every student feels valued.", icon: Eye },
];

const staff = [
  { name: "Mr. Waseem Akram", role: "Director", image: "/img/director.jpg" },
  { name: "Mr. Md Naseem", role: "Principal", image: "/img/robert.jpg" },
  { name: "Mr. Tabrej Alam", role: "Vice Principal", image: "/img/sarah.jpg" },
  { name: "Mr. Mohammad Meraj", role: "Managing Director", image: "/img/mdirector.jpg" },
];

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-20 text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/about-header.jpg" 
            alt="About Header" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/about-bg/1920/400";
            }}
          />
          <div className="absolute inset-0 bg-amazon-dark/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-bold mb-4">About Our School</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Discover the history, mission, and the dedicated team behind Glorious High-Tech School.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <img
                src="/img/about-main.jpg"
                alt="School Building"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl font-bold text-amazon-dark">A Legacy of Excellence</h2>
              <p className="text-gray-600 leading-relaxed">
                Founded in 2018, Glorious High-Tech School began with a simple vision: 
                to create a learning environment that inspires curiosity and fosters growth. 
                Over the years, we have grown into a leading institution 
                offering quality education from Nursery to 8, recognized for our 
                academic achievements and innovative teaching methods.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-amazon-orange">
                  <h3 className="font-bold text-amazon-dark mb-2 flex items-center gap-2">
                    <Target className="w-5 h-5 text-amazon-orange" /> Our Mission
                  </h3>
                  <p className="text-sm text-gray-600">
                    To provide a transformative education that empowers students to become 
                    compassionate, innovative, and responsible global leaders.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-amazon-orange">
                  <h3 className="font-bold text-amazon-dark mb-2 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-amazon-orange" /> Our Vision
                  </h3>
                  <p className="text-sm text-gray-600">
                    To be a global benchmark for excellence in education, where every 
                    student's potential is realized and celebrated.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-amazon-light text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-400">The principles that guide our community every day.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-amazon-dark p-10 rounded-3xl text-center hover:bg-amazon-orange hover:text-amazon-dark transition-all group"
              >
                <value.icon className="w-12 h-12 text-amazon-orange mx-auto mb-6 group-hover:text-amazon-dark transition-colors" />
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-400 group-hover:text-amazon-dark/80 transition-colors">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-amazon-dark mb-4">Our Leadership Team</h2>
            <p className="text-gray-600 text-lg">Meet the dedicated professionals guiding our institution towards excellence.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {staff.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mx-auto w-64 h-64 mb-6 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden group">
                  <div className="absolute inset-0 rounded-full border-4 border-amazon-orange/20 -m-2 z-10 pointer-events-none" />
                  <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                    <Users className="w-20 h-20" />
                  </div>
                  <img
                    src={person.image}
                    alt=""
                    className="w-full h-full rounded-full object-cover shadow-xl relative z-0"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-amazon-dark mb-1">{person.name}</h3>
                <p className="text-blue-600 font-medium text-lg">{person.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
