import * as React from "react";
import { motion } from "motion/react";
import { CheckCircle2, Send, User, Mail, Phone, BookOpen, Calendar, MapPin, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { SCHOOL_CONTACT } from "@/constants";

export default function Apply() {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // If no Formspree ID is set, we still simulate success but warn in console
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
      setError("Failed to send application. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-6 bg-white p-12 rounded-3xl shadow-xl"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-bold text-amazon-dark">Application Received!</h2>
          <p className="text-gray-600">
            Thank you for applying to Glorious High-Tech School. Our admissions team will review your application and contact you within 2-3 working days.
          </p>
          <Button 
            onClick={() => window.location.href = "/"}
            className="bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold w-full"
          >
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 pb-24">
      {/* Header */}
      <section className="bg-amazon-dark py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Online Application</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Take the first step towards a glorious future. Fill out the form below to start the admission process.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-12">
        <div className="max-w-4xl mx-auto">
          <Card className="border-none shadow-2xl rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3">
              {/* Sidebar Info */}
              <div className="bg-amazon-light p-10 text-white space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amazon-orange" /> Admissions Open
                  </h3>
                  <p className="text-sm text-gray-400">
                    At Glorious High-Tech, we provide a nurturing environment for students from Nursery to 8, helping them excel academically and grow into responsible global citizens.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-bold text-amazon-orange">Required Documents:</h4>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-amazon-orange" />
                      Birth Certificate
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-amazon-orange" />
                      Previous School Records
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-amazon-orange" />
                      Passport Size Photos
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-amazon-orange" />
                      Transfer Certificate
                    </li>
                  </ul>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <p className="text-xs text-gray-500 italic">
                    * After submission, you will receive a confirmation email with further instructions.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2 bg-white p-10 lg:p-16">
                <form onSubmit={handleSubmit} className="space-y-8">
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
                      <label className="text-sm font-bold text-amazon-dark flex items-center gap-2">
                        <User className="w-4 h-4 text-amazon-orange" /> Student's Full Name
                      </label>
                      <Input name="studentName" required placeholder="Enter full name" className="rounded-xl border-gray-200 focus:border-amazon-orange focus:ring-amazon-orange" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-amazon-dark flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-amazon-orange" /> Date of Birth
                      </label>
                      <Input name="dob" required type="date" className="rounded-xl border-gray-200 focus:border-amazon-orange focus:ring-amazon-orange" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-amazon-dark flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-amazon-orange" /> Applying for Grade
                      </label>
                      <select 
                        name="grade"
                        required 
                        className="w-full h-10 px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange focus:border-transparent"
                      >
                        <option value="">Select Grade</option>
                        {["Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8"].map(grade => (
                          <option key={grade} value={grade}>
                            {["Nursery", "LKG", "UKG"].includes(grade) ? grade : `Grade ${grade}`}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-amazon-dark flex items-center gap-2">
                        <Phone className="w-4 h-4 text-amazon-orange" /> Parent's Contact
                      </label>
                      <Input name="parentPhone" required type="tel" placeholder="Enter phone number" className="rounded-xl border-gray-200 focus:border-amazon-orange focus:ring-amazon-orange" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-amazon-dark flex items-center gap-2">
                      <Mail className="w-4 h-4 text-amazon-orange" /> Email Address
                    </label>
                    <Input name="email" required type="email" placeholder="Enter email address" className="rounded-xl border-gray-200 focus:border-amazon-orange focus:ring-amazon-orange" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-amazon-dark flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amazon-orange" /> Residential Address
                    </label>
                    <textarea 
                      name="address"
                      required 
                      rows={3}
                      placeholder="Enter your complete address"
                      className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amazon-orange focus:border-transparent resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-amazon-orange hover:bg-amazon-orange-hover text-amazon-dark font-bold py-6 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-amazon-dark border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Submit Application <Send className="w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
