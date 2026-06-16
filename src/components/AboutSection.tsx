import { motion } from "framer-motion";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";
import { Building2, Target, Sparkles, Shield, Users, Globe } from "lucide-react";

const AboutSection = () => {
  const pillars = [
    {
      icon: Target,
      title: "Who We Are",
      description: "A crypto-native research platform built for institutional analysts, trading firms, and investment funds.",
      points: [
        "Headquartered in Chicago (US) and Jaipur (India)",
        "Gen-Z founders backed by capital markets advisors",
        "Purpose-built for institutional research workflows"
      ]
    },
    {
      icon: Building2,
      title: "What We Do",
      description: "We unify fragmented crypto data into a single analyst workbench.",
      points: [
        "Market, derivatives, DeFi, on-chain, and sentiment in one place",
        "Structured templates for repeatable, decision-ready research",
        "Natural-language-to-SQL querying across every dataset"
      ]
    },
    {
      icon: Sparkles,
      title: "Why We're Different",
      description: "Raw data is a commodity. The analyst workflow is the moat.",
      points: [
        "From dashboards you read to questions you ask",
        "Cross-dataset analysis with shareable branded reports",
        "Institutional-grade rigor — not a retail consumer app"
      ]
    }
  ];

  const differentiators = [
    { icon: Shield, label: "Institutional Grade" },
    { icon: Users, label: "Unified Workflow" },
    { icon: Globe, label: "Real-Time Data" }
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-texture opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            About Vistas Partners
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The Future of Crypto Research{" "}
            <span className="gradient-text">is Unified</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Crypto produces more data than any other asset class — but it lives across
            six disconnected tools. Vistas brings it all into one institutional workbench.
          </p>
        </AnimatedSection>

        {/* Three Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pillars.map((pillar, index) => (
            <AnimatedCard
              key={index}
              index={index}
              className="glass-panel p-8 hover-lift group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <pillar.icon className="w-7 h-7 text-primary glow-icon" />
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-foreground">{pillar.title}</h3>
              <p className="text-muted-foreground mb-5">{pillar.description}</p>
              
              <ul className="space-y-3">
                {pillar.points.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="text-sm text-foreground/80 flex items-start gap-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </AnimatedCard>
          ))}
        </div>

        {/* Differentiators */}
        <AnimatedSection delay={0.3} className="flex flex-wrap justify-center gap-6">
          {differentiators.map((item, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-3 px-5 py-3 rounded-full bg-secondary/50 border border-border/50"
              whileHover={{ scale: 1.05 }}
            >
              <item.icon className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">{item.label}</span>
            </motion.div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutSection;
