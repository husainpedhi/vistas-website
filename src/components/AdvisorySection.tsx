import { motion } from "framer-motion";
import { Award, Users, TrendingUp, Building, Briefcase, GraduationCap } from "lucide-react";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";

const AdvisorySection = () => {
  const credentials = [
    {
      icon: Award,
      value: "30+",
      label: "Years Combined Experience",
    },
    {
      icon: Building,
      value: "Fortune 500",
      label: "Leadership Background",
    },
    {
      icon: TrendingUp,
      value: "Global",
      label: "Market Perspective",
    },
    {
      icon: GraduationCap,
      value: "Top-Tier",
      label: "Industry Expertise",
    },
  ];

  const backgrounds = [
    "CME Group",
    "Nomura",
    "Reliance Industries"
  ];

  return (
    <section className="section-padding relative overflow-hidden border-t border-border/30">
      {/* Background */}
      <div className="absolute inset-0 grid-texture opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="section-container relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Strategic Guidance
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Backed by{" "}
            <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our advisors bring decades of experience across capital markets, crypto,
            and data infrastructure — grounding the platform in institutional rigor.
          </p>
        </AnimatedSection>

        {/* Credentials Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {credentials.map((cred, index) => (
            <AnimatedCard
              key={index}
              index={index}
              className="glass-panel p-8 text-center group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <cred.icon className="w-7 h-7 text-primary glow-icon" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {cred.value}
              </div>
              <p className="text-sm text-muted-foreground">{cred.label}</p>
            </AnimatedCard>
          ))}
        </div>

        {/* Background Companies */}
        <AnimatedSection delay={0.3}>
          <div className="glass-panel-strong p-8 md:p-12 text-center max-w-4xl mx-auto">
            <p className="text-xs text-primary uppercase tracking-wider mb-6 font-medium">
              Advisory Experience From
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {backgrounds.map((company, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-lg md:text-xl font-semibold text-foreground/80"
                >
                  {company}
                </motion.span>
              ))}
            </div>
            <div className="border-t border-border/50 pt-8">
              <p className="text-xl md:text-2xl text-foreground/90 italic mb-6">
                "Crypto research deserves the same rigor as equities and rates.
                Vistas brings institutional discipline to a market that has been
                operating without it."
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground">
                  Capital Markets & Crypto Advisory
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AdvisorySection;
