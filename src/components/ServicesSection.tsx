import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Rocket, Shield, Headphones } from "lucide-react";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";

const ServicesSection = () => {
  const services = [
    {
      icon: Activity,
      title: "Real-Time Data Ingestion",
      description: "Low-latency pipelines pulling market, derivatives, on-chain, and sentiment data into a unified schema.",
      features: [
        "Sub-second market feeds",
        "Multi-venue aggregation",
        "On-chain event streaming",
        "Unified data schema"
      ]
    },
    {
      icon: Rocket,
      title: "Workbench Deployment & Onboarding",
      description: "Stand up the Vistas workbench for your research team and migrate existing workflows in weeks, not quarters.",
      features: [
        "Private deployment options",
        "SSO & role-based access",
        "Template migration",
        "Analyst training"
      ]
    },
    {
      icon: Shield,
      title: "Data Quality & Freshness Monitoring",
      description: "Continuous validation that every source is current, complete, and reconciled across venues.",
      features: [
        "Source-level freshness SLAs",
        "Cross-venue reconciliation",
        "Anomaly detection",
        "Full audit trails"
      ]
    },
    {
      icon: Headphones,
      title: "24/7 Platform Support",
      description: "Round-the-clock coverage so your analysts never lose access to the data they depend on.",
      features: [
        "Dedicated success team",
        "Proactive monitoring",
        "Incident response",
        "Continuous improvement"
      ]
    }
  ];

  return (
    <section id="services" className="section-padding relative overflow-hidden bg-secondary/20">
      {/* Background */}
      <div className="absolute inset-0 grid-texture opacity-50" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Services
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Enterprise-Grade{" "}
            <span className="gradient-text">Data Infrastructure & Support</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Institutional-grade data pipelines, deployment, and support so your
            research team can rely on the workbench every trading day.
          </p>
        </AnimatedSection>

        {/* Services Grid - 2x2 layout */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <AnimatedCard
              key={index}
              index={index}
              className="glass-panel p-8 hover-lift group"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary glow-icon" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground mb-5">{service.description}</p>
                  
                  <ul className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="text-sm text-foreground/70 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.4} className="text-center">
          <Link to="/book-consultation">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block"
            >
              <Button variant="hero" size="lg" className="group">
                Schedule Consultation
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ServicesSection;
