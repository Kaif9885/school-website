import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ClipboardCheck, Calendar, FileText, UserCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const steps = [
  {
    title: "Application Submission",
    description: "Fill out the online application form and submit the required documents.",
    icon: FileText,
  },
  {
    title: "Entrance Assessment",
    description: "Students will undergo a basic assessment to determine their academic level.",
    icon: ClipboardCheck,
  },
  {
    title: "Parent Interview",
    description: "A meeting with the admissions committee to discuss the student's goals.",
    icon: UserCheck,
  },
  {
    title: "Final Enrollment",
    description: "Once accepted, complete the fee payment and finalize the enrollment.",
    icon: Calendar,
  },
];

export default function Admissions() {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-20 text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/admissions-header.jpg" 
            alt="Admissions Header" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/admissions-bg/1920/400";
            }}
          />
          <div className="absolute inset-0 bg-amazon-dark/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-bold mb-4">Admissions</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Join our vibrant learning community. We are currently accepting applications for Nursery to 8.
          </p>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amazon-dark mb-4">Our Admission Process</h2>
            <p className="text-gray-600">Follow these simple steps to secure a place for your child.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                <div className="bg-gray-50 p-8 rounded-3xl text-center h-full border-b-4 border-transparent hover:border-amazon-orange transition-all">
                  <div className="bg-amazon-orange/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <step.icon className="w-8 h-8 text-amazon-orange" />
                  </div>
                  <h3 className="text-xl font-bold text-amazon-dark mb-4">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  <div className="absolute -top-4 -left-4 bg-amazon-dark text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-gray-200" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility & Documents */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl font-bold text-amazon-dark">Eligibility & Requirements</h2>
              <p className="text-gray-600">
                We welcome students from all backgrounds who are eager to learn and contribute 
                to our community. Please ensure you have the following documents ready:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Birth Certificate (Original & Copy)",
                  "Previous Academic Records",
                  "Transfer Certificate",
                  "Passport Size Photographs",
                  "ID Proof of Parents",
                  "Medical Fitness Certificate"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm">
                    <div className="bg-amazon-orange w-2 h-2 rounded-full" />
                    <span className="text-sm font-medium text-amazon-dark">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold">
                Download Prospectus
              </Button>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-amazon-dark mb-8">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-b border-gray-200">
                  <AccordionTrigger className="text-left font-bold text-amazon-dark hover:text-amazon-orange">
                    When does the admission cycle begin?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    Our main admission cycle begins in Decembe for the academic year starting in September. 
                    However, we accept mid-term admissions based on seat availability.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-b border-gray-200">
                  <AccordionTrigger className="text-left font-bold text-amazon-dark hover:text-amazon-orange">
                    What grades are offered?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    Glorious High-Tech School currently offers education from Grade 1 up to Grade 8. 
                    We focus on providing a strong foundation for secondary education.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-b border-gray-200">
                  <AccordionTrigger className="text-left font-bold text-amazon-dark hover:text-amazon-orange">
                    Is there an entrance exam?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    Yes, we conduct a basic assessment in English and Mathematics for students from Grade 1 onwards 
                    to understand their current proficiency levels.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="border-b border-gray-200">
                  <AccordionTrigger className="text-left font-bold text-amazon-dark hover:text-amazon-orange">
                    Do you offer scholarships?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    Yes, we offer merit-based and need-based scholarships. Please contact the admissions office 
                    for more details on the application process for scholarships.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="py-24 bg-amazon-orange">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-amazon-dark mb-6">Start Your Journey Today</h2>
          <p className="text-amazon-dark/80 max-w-2xl mx-auto mb-10 text-lg">
            Our admissions team is here to help you every step of the way. 
            Apply online now or schedule a campus tour.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button render={<Link to="/apply" />} size="lg" className="bg-amazon-dark text-white hover:bg-amazon-light px-12">
              Apply Online
            </Button>
            <Button size="lg" variant="outline" className="border-amazon-dark text-amazon-dark hover:bg-amazon-dark hover:text-white px-12">
              Schedule a Tour
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
