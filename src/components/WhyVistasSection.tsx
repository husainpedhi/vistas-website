import { motion } from "framer-motion";
import { Brain, Cloud, Lightbulb, Target } from "lucide-react";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";

const WhyVistasSection = () => {
  const differentiators = [
    {
      icon: Brain,
      title: "Domain Expertise",
      description:
        "Transform the financial landscape in Trading, Operations, Asset Management, and Alternative Investments with deep industry knowledge.",
    },
    {
      icon: Cloud,
      title: "Modern Toolset",
      description:
        "AI and APIs, modern frameworks, and proprietary accelerators on Cloud with Cyber-Security & SRE mindset built-in.",
    },
    {
      icon: Lightbulb,
      title: "Culture of Innovation",
      description:
        "We work with your subject matter experts as mentors to build solutions that change posture from present to future.",
    },
    {
      icon: Target,
      title: "Practical Implementation",
      description:
        "Focus on execution with measurable, reusable outcomes delivered at lower cost without compromising quality.",
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/3 blur-[150px]" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Why Choose Us
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Built Different,{" "}
            <span className="gradient-text">Delivered Better</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Started in Chicago, US & Jaipur, India with a vision to partner in 
            solving complex problems with trust, excellence, and innovation.
          </p>
        </AnimatedSection>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {differentiators.map((item, index) => (
            <AnimatedCard
              key={index}
              index={index}
              className="glass-panel p-8 lg:p-10 group"
            >
              {/* Icon */}
              <motion.div 
                className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <item.icon className="w-7 h-7 text-primary glow-icon" />
              </motion.div>

              {/* Content */}
              <h3 className="text-xl lg:text-2xl font-semibold mb-4 text-foreground">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyVistasSection;
