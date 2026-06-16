import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, LayoutTemplate, Database, Users } from "lucide-react";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";
import TransformationFramework from "@/components/TransformationFramework";

const ConsultingSection = () => {
  const capabilities = [
    {
      icon: Search,
      title: "Research Workflow Audit",
      description: "Map your team's current data sources, manual stitching, and reporting bottlenecks."
    },
    {
      icon: LayoutTemplate,
      title: "Template Library Setup",
      description: "Codify your research questions into parameterized, repeatable analysis templates."
    },
    {
      icon: Database,
      title: "Data Source Unification",
      description: "Connect every market, on-chain, derivatives, and sentiment feed into one schema."
    },
    {
      icon: Users,
      title: "Team Enablement & Rollout",
      description: "Train your analysts on NL-to-SQL, shared templates, and branded research reports."
    }
  ];

  return (
    <>
      <section id="consulting" className="section-padding relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 grid-texture opacity-30" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />

        <div className="section-container relative z-10">
          {/* Section Header */}
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Onboarding
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Standardize Your{" "}
              <span className="gradient-text">Crypto Research Workflow</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              We help research teams move from six dashboards to one workbench — with
              standardized templates, unified data, and decision-ready outputs.
            </p>
          </AnimatedSection>

          {/* Capabilities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {capabilities.map((capability, index) => (
              <AnimatedCard
                key={index}
                index={index}
                className="glass-panel p-6 hover-lift group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <capability.icon className="w-6 h-6 text-primary glow-icon" />
                </div>
                
                <h3 className="text-lg font-bold mb-3 text-foreground">{capability.title}</h3>
                <p className="text-sm text-muted-foreground">{capability.description}</p>
              </AnimatedCard>
            ))}
          </div>

          {/* CTA */}
          <AnimatedSection delay={0.3} className="text-center">
            <Link to="/consulting">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-block"
              >
                <Button variant="hero" size="lg" className="group">
                  Explore Onboarding
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Transformation Framework - embedded as part of Consulting pillar */}
      <TransformationFramework />
    </>
  );
};

export default ConsultingSection;
