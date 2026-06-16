import { motion } from "framer-motion";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";
import { Search, Compass, Rocket, TrendingUp, Shield, Eye, Users } from "lucide-react";

const TransformationFramework = () => {
  const phases = [
    {
      weeks: "Week 1–3",
      icon: Search,
      title: "Discovery & Data Audit",
      points: [
        "Map current research workflows and data sources",
        "Identify fragmentation, latency, and reporting gaps",
        "Define success metrics and priority research questions"
      ]
    },
    {
      weeks: "Week 4–6",
      icon: Compass,
      title: "Workbench Configuration",
      points: [
        "Connect market, derivatives, DeFi, on-chain, and sentiment feeds",
        "Configure permissions, data governance, and audit logging",
        "Validate the unified schema with research stakeholders"
      ]
    },
    {
      weeks: "Week 7–9",
      icon: Rocket,
      title: "Template & Workflow Build-out",
      points: [
        "Codify recurring research questions into reusable templates",
        "Enable natural-language-to-SQL querying across datasets",
        "Build branded, shareable research report formats"
      ]
    },
    {
      weeks: "Week 10–12",
      icon: TrendingUp,
      title: "Rollout & Optimization",
      points: [
        "Roll out the workbench to the full research team",
        "Tune templates and queries based on analyst usage",
        "Transition to steady-state with ongoing data freshness support"
      ]
    }
  ];

  const assurances = [
    { icon: Shield, label: "Institutional-Grade Security" },
    { icon: Eye, label: "Full Auditability" },
    { icon: Users, label: "Human Oversight" }
  ];

  return (
    <section id="transformation-framework" className="section-padding relative overflow-hidden bg-secondary/20">
      {/* Background */}
      <div className="absolute inset-0 grid-texture opacity-40" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-4xl mx-auto mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Our Methodology
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            The Vistas{" "}
              <span className="gradient-text">Research Onboarding Framework</span>
          </h2>
          <p className="text-lg text-muted-foreground">
              A structured 12-week model for unifying your crypto data sources and
              standardizing your team's research workflow.
          </p>
        </AnimatedSection>

        {/* Four Phase Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {phases.map((phase, index) => (
            <AnimatedCard
              key={index}
              index={index}
              className="glass-panel p-6 hover-lift group relative overflow-hidden"
            >
              {/* Week Badge */}
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/20 border border-primary/30 mb-5">
                <span className="text-xs font-semibold text-primary">{phase.weeks}</span>
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <phase.icon className="w-6 h-6 text-primary glow-icon" />
              </div>
              
              <h3 className="text-lg font-bold mb-4 text-foreground">{phase.title}</h3>
              
              <ul className="space-y-2.5">
                {phase.points.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="text-sm text-foreground/70 flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Subtle phase number */}
              <div className="absolute -bottom-4 -right-2 text-[80px] font-bold text-primary/5 select-none">
                {index + 1}
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* Reassurance Line */}
        <AnimatedSection delay={0.4} className="text-center">
          <p className="text-muted-foreground mb-6">
            Every onboarding is delivered with institutional-grade security, full
            auditability, and human oversight at every stage.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {assurances.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50"
                whileHover={{ scale: 1.05 }}
              >
                <item.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground/80">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TransformationFramework;
