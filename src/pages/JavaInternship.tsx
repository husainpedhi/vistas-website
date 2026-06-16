import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Code, Users, Cloud, CheckCircle2, Briefcase, GraduationCap, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const JavaInternship = () => {
  const responsibilities = [
    "Assist in developing, testing, and maintaining Java applications",
    "Write and debug code under senior developer guidance",
    "Fix bugs and support application improvements",
    "Participate in stand-ups and team meetings",
    "Follow coding standards and documentation practices",
    "Contribute to API security, throttling, and performance optimization",
    "Create and maintain API documentation using Swagger/OpenAPI",
    "Write unit and integration tests",
    "Assist DevOps with containerization (Docker) and deployment to Google Cloud Run, Cloud Functions, or GKE"
  ];

  const requiredQualifications = [
    "Pursuing or recently completed a Bachelor's degree in Computer Science, Software Engineering, or related field",
    "Strong foundation in Java and object-oriented programming",
    "Basic experience with web frameworks (React / Flutter exposure acceptable)",
    "Familiarity with relational databases (PostgreSQL/MySQL)",
    "Understanding of REST APIs (GET/POST, JSON, status codes)",
    "Proficiency with Git",
    "Strong interest in Fintech, AI, and ML-powered systems"
  ];

  const bonusSkills = [
    "Exposure to Google Cloud (Cloud SQL, Cloud Storage, Vertex AI)",
    "Docker experience"
  ];

  const offerings = [
    "Direct mentorship from senior engineers",
    "Exposure to Java, Spring, PostgreSQL, and Google Cloud AI services",
    "Real impact on production AI-driven features",
    "Flexible schedule (up to 20 hrs/week while studying)",
    "Remote work"
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </motion.div>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                Internship
              </span>
              <span className="px-3 py-1 bg-secondary text-secondary-foreground text-sm font-medium rounded-full flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                12 Weeks
              </span>
              <span className="px-3 py-1 bg-secondary text-secondary-foreground text-sm font-medium rounded-full flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Remote
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Java Developer Intern
            </h1>
            <p className="text-xl text-muted-foreground">
              Financial AI Product Company
            </p>
          </motion.header>

          {/* Summary Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-12 p-6 bg-secondary/30 rounded-2xl border border-border/50"
          >
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              About This Role
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We are a US-based Fintech startup leveraging Java, Python, AI, and Machine Learning to provide 
              personalized financial insights and intelligent investment tools. Interns will help build and 
              maintain backend systems that power user-facing applications and reliably serve predictions 
              from AI models.
            </p>
          </motion.section>

          {/* Role Description */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold mb-4">The Role</h2>
            <p className="text-muted-foreground leading-relaxed">
              This is an unpaid, hands-on internship offering direct mentorship from senior backend and 
              data engineers within a Product, Operations, and Development (POD) team. The intern will 
              focus on building efficient, scalable, and secure Java code and API endpoints to manage 
              financial data and deliver AI-generated analysis.
            </p>
          </motion.section>

          {/* POD Model */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12 p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border border-primary/20"
          >
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Our Team Structure – The POD Model
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Interns join a cross-functional POD focused on a high-impact area (e.g., Real-Time Data Feeds 
              or AI Model Serving) and collaborate daily with Product Managers, Data Scientists, and Frontend 
              Developers to own the full feature delivery lifecycle.
            </p>
          </motion.section>

          {/* Responsibilities */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Code className="w-6 h-6 text-primary" />
              Responsibilities
            </h2>
            <ul className="space-y-3">
              {responsibilities.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Required Qualifications */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              Required Qualifications
            </h2>
            <ul className="space-y-3">
              {requiredQualifications.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Bonus Skills */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Cloud className="w-6 h-6 text-primary" />
              Bonus Skills
            </h2>
            <ul className="space-y-3">
              {bonusSkills.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* What We Offer */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-12 p-6 bg-secondary/30 rounded-2xl border border-border/50"
          >
            <h2 className="text-2xl font-bold mb-6">What We Offer</h2>
            <ul className="space-y-3">
              {offerings.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Application Requirements */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold mb-4">Application Requirements</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                Resume
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                GitHub portfolio with Java projects (bonus)
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              <strong className="text-foreground">Duration:</strong> 12 weeks
            </p>
          </motion.section>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border/50"
          >
            <Button size="lg" variant="hero" asChild>
              <Link to="/book-consultation">
                Apply Now
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/careers/python-intern">
                View Python Intern Role
              </Link>
            </Button>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default JavaInternship;
