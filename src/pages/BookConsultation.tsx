import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowRight, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Mail,
  Building,
  User,
  FileText
} from "lucide-react";

const BookConsultation = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectScope: "",
    preferredDateTime: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Consultation Request Received",
      description: "Our team will contact you within 24 hours to confirm your consultation.",
    });
  };

  const benefits = [
    { icon: Clock, text: "30-minute discovery call" },
    { icon: CheckCircle, text: "No commitment required" },
    { icon: Calendar, text: "Flexible scheduling" },
  ];

  if (isSubmitted) {
    return (
      <>
        <Helmet>
          <title>Request Submitted | Vistas Partners</title>
        </Helmet>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="pt-32 pb-20">
            <div className="section-container">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto text-center"
              >
                <div className="glass-panel-strong p-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-primary" />
                  </motion.div>
                  
                  <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Request <span className="gradient-text">Received!</span>
                  </h1>
                  
                  <p className="text-lg text-muted-foreground mb-8">
                    Thank you for your interest in Vistas Partners. Our team will 
                    review your request and contact you within 24 hours to schedule 
                    your consultation.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      variant="hero" 
                      size="lg"
                      onClick={() => window.location.href = "/"}
                    >
                      Return Home
                      <ArrowRight className="ml-2" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Schedule Consultation | Vistas Partners</title>
        <meta
          name="description"
          content="Schedule a consultation with Vistas Partners to discuss your AI and digital transformation needs."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-32 pb-20">
          {/* Background Effects */}
          <div className="absolute inset-0 grid-texture opacity-30" />
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px]" />

          <div className="section-container relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left - Info */}
              <AnimatedSection direction="left">
                <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
                  Let's Connect
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  Schedule Your{" "}
                  <span className="gradient-text">Consultation</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                  Take the first step toward transforming your financial operations. 
                  Our experts will discuss your unique challenges and explore how 
                  AI-powered solutions can drive results for your organization.
                </p>

                {/* Benefits */}
                <div className="space-y-4 mb-10">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <benefit.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-foreground">{benefit.text}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Trust Signal */}
                <div className="glass-panel p-6">
                  <p className="text-sm text-muted-foreground italic">
                    "Our advisory board brings decades of experience from leading 
                    financial institutions and technology companies, ensuring you 
                    receive world-class guidance."
                  </p>
                </div>
              </AnimatedSection>

              {/* Right - Form */}
              <AnimatedSection direction="right" delay={0.2}>
                <div className="glass-panel-strong p-8 md:p-10">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground flex items-center gap-2">
                        <User className="w-4 h-4 text-primary" />
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="bg-secondary/50 border-border/50 focus:border-primary"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" />
                        Work Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="bg-secondary/50 border-border/50 focus:border-primary"
                      />
                    </div>

                    {/* Company */}
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-foreground flex items-center gap-2">
                        <Building className="w-4 h-4 text-primary" />
                        Company Name
                      </Label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Company Inc."
                        value={formData.company}
                        onChange={handleInputChange}
                        required
                        className="bg-secondary/50 border-border/50 focus:border-primary"
                      />
                    </div>

                    {/* Project Scope */}
                    <div className="space-y-2">
                      <Label htmlFor="projectScope" className="text-foreground flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary" />
                        Project Scope / Brief Description
                      </Label>
                      <Textarea
                        id="projectScope"
                        name="projectScope"
                        placeholder="Tell us about your project goals and challenges..."
                        value={formData.projectScope}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className="bg-secondary/50 border-border/50 focus:border-primary resize-none"
                      />
                    </div>

                    {/* Preferred Date/Time */}
                    <div className="space-y-2">
                      <Label htmlFor="preferredDateTime" className="text-foreground flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        Preferred Date & Time
                      </Label>
                      <Input
                        id="preferredDateTime"
                        name="preferredDateTime"
                        type="text"
                        placeholder="e.g., Next Tuesday afternoon, or any weekday morning"
                        value={formData.preferredDateTime}
                        onChange={handleInputChange}
                        className="bg-secondary/50 border-border/50 focus:border-primary"
                      />
                      <p className="text-xs text-muted-foreground">
                        We'll work with your schedule to find a convenient time.
                      </p>
                    </div>

                    {/* Submit Button */}
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <Button 
                        type="submit" 
                        variant="hero" 
                        size="lg" 
                        className="w-full group"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full mr-2"
                            />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Request Consultation
                            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </Button>
                    </motion.div>

                    <p className="text-xs text-center text-muted-foreground">
                      By submitting, you agree to our privacy policy. We'll never share your information.
                    </p>
                  </form>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BookConsultation;
