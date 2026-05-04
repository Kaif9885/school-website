import { motion } from "motion/react";
import { Book, Microscope, Music, Palette, Calculator, Languages, Code, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const subjects = [
  { name: "Mathematics", icon: Calculator, color: "bg-blue-500" },
  { name: "Sciences", icon: Microscope, color: "bg-green-500" },
  { name: "Languages", icon: Languages, color: "bg-purple-500" },
  { name: "Social Studies", icon: Globe, color: "bg-yellow-500" },
  { name: "Computer Science", icon: Code, color: "bg-gray-800" },
  { name: "Arts & Design", icon: Palette, color: "bg-pink-500" },
  { name: "Music", icon: Music, color: "bg-red-500" },
  { name: "Literature", icon: Book, color: "bg-orange-500" },
];

const curriculum = [
  {
    level: "Play School (Nursery, LKG, UKG)",
    focus: "Early Childhood Development",
    description: "Nurturing young minds through play-based learning and creative expression.",
    features: ["Motor Skills", "Phonics & Numeracy", "Storytelling", "Creative Play"],
  },
  {
    level: "Primary School (Grades 1-5)",
    focus: "Foundational Skills",
    description: "Focus on literacy, numeracy, and social development through inquiry-based learning.",
    features: ["Bilingual Program", "Creative Arts", "Physical Education", "STEM Introduction"],
  },
  {
    level: "Middle School (Grades 6-8)",
    focus: "Exploration & Growth",
    description: "Broadening horizons with a diverse range of subjects and extracurricular activities.",
    features: ["Advanced Sciences", "Foreign Languages", "Leadership Programs", "Digital Literacy"],
  },
];

export default function Academics() {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-20 text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/academics-header.jpg" 
            alt="Academics Header" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/academics-bg/1920/400";
            }}
          />
          <div className="absolute inset-0 bg-amazon-dark/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-bold mb-4">Academics</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Excellence in education through a balanced and rigorous curriculum.
          </p>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amazon-dark mb-4">Our Curriculum</h2>
            <p className="text-gray-600">We offer a globally recognized curriculum that prepares students for the future.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {curriculum.map((item, index) => (
              <motion.div
                key={item.level}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-none shadow-xl hover:shadow-2xl transition-all overflow-hidden group">
                  <div className="bg-amazon-dark p-8 text-white group-hover:bg-amazon-orange group-hover:text-amazon-dark transition-colors">
                    <h3 className="text-2xl font-bold mb-2">{item.level}</h3>
                    <p className="text-amazon-orange font-medium group-hover:text-amazon-dark/70">{item.focus}</p>
                  </div>
                  <CardContent className="p-8">
                    <p className="text-gray-600 mb-8 leading-relaxed">{item.description}</p>
                    <ul className="space-y-3">
                      {item.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-amazon-orange" />
                          <span className="text-sm font-bold text-amazon-dark">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amazon-dark mb-4">Subjects We Offer</h2>
            <p className="text-gray-600">A wide range of subjects to cater to every student's interest and talent.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-all text-center group"
              >
                <div className={`w-16 h-16 ${subject.color} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white transform group-hover:rotate-12 transition-transform`}>
                  <subject.icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-amazon-dark">{subject.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl font-bold text-amazon-dark">Academic Calendar</h2>
              <p className="text-gray-600">
                Stay updated with our school terms, holidays, and important academic events. 
                Our academic year is divided into three terms.
              </p>
              <div className="space-y-4">
                {[
                  { term: "Term 1", dates: "September - December", focus: "Foundational Assessment" },
                  { term: "Term 2", dates: "January - March", focus: "Mid-term Projects" },
                  { term: "Term 3", dates: "April - June", focus: "Final Examinations" },
                ].map((term) => (
                  <div key={term.term} className="flex justify-between items-center p-6 bg-gray-50 rounded-2xl">
                    <div>
                      <h4 className="font-bold text-amazon-dark">{term.term}</h4>
                      <p className="text-sm text-amazon-orange font-medium">{term.dates}</p>
                    </div>
                    <p className="text-sm text-gray-500">{term.focus}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
              <img
                src="/img/calendar-preview.jpg"
                alt="Students in Class"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
