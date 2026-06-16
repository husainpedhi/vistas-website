import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TransformationFramework from "@/components/TransformationFramework";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";
import { 
  ArrowRight, 
  Search,
  LayoutTemplate,
  Database,
  Users,
  Activity,
  FileText,
  CheckCircle,
  Award,
  Building,
  GraduationCap,
  BarChart3,
  Clock
} from "lucide-react";

const Consulting = () => {
  const services = [
    {
      icon: Search,
      title: "Research Workflow Audit",
      description: "We map your team's existing data sources, manual stitching steps, and reporting bottlenecks before changing anything.",
      features: ["Source-by-source inventory", "Workflow time-motion study", "Fragmentation analysis", "Priority research questions", "Success metric definition"]
    },
    {
      icon: Database,
      title: "Data Source Unification",
      description: "Connect every market, derivatives, on-chain, DeFi, and sentiment feed into a single normalized schema.",
      features: ["Market data integration", "On-chain ingestion", "Derivatives aggregation", "Sentiment pipelines", "Unified schema design"]
    },
    {
      icon: LayoutTemplate,
      title: "Template Library Setup",
      description: "Codify your team's recurring research questions into parameterized, repeatable analysis templates.",
      features: ["Token deep-dives", "Protocol analysis templates", "Wallet & cohort tracking", "Derivatives reviews", "Custom template authoring"]
    },
    {
      icon: Activity,
      title: "NL-to-SQL Enablement",
      description: "Train your analysts to ask questions in plain English and get production-grade SQL against the unified dataset.",
      features: ["Natural-language querying", "Schema awareness", "Query review workflows", "Saved query libraries", "Cross-dataset joins"]
    },
    {
      icon: FileText,
      title: "Report Studio Rollout",
      description: "Stand up branded, shareable institutional research reports your team can publish in minutes.",
      features: ["Branded templates", "Collaborative drafting", "One-click PDF export", "Distribution workflows", "Versioning & audit"]
    },
    {
      icon: Users,
      title: "Team Enablement & Rollout",
      description: "Onboard the full research team with hands-on training, documentation, and ongoing optimization.",
      features: ["Analyst training", "Admin enablement", "Documentation handover", "Adoption monitoring", "Continuous improvement"]
    }
  ];

  const damFramework = [
    { phase: "Discover", subtitle: "Audit & Assessment", description: "Understand how your team researches today — every dashboard, every manual step.", items: ["Source inventory", "Workflow time study", "Fragmentation gaps", "Stakeholder interviews", "Priority research questions"] },
    { phase: "Act", subtitle: "Unify & Configure", description: "Stand up the workbench with your data sources, templates, and team access.", items: ["Data source integration", "Template authoring", "NL-to-SQL configuration", "Report studio setup", "Phased rollout"] },
    { phase: "Monitor", subtitle: "Optimize & Scale", description: "Measure adoption, tune templates, and expand workbench usage across the team.", items: ["Adoption metrics", "Data freshness SLAs", "Template iteration", "Quality assurance", "Continuous improvement"] }
  ];

  const caseStudies = [
    { title: "Digital Asset Hedge Fund", industry: "Crypto Hedge Fund", challenge: "Analysts pulling from six dashboards to answer a single research question.", solution: "Unified market, derivatives, on-chain, and sentiment data into the Vistas workbench with custom templates.", results: [{ metric: "6 → 1", label: "Dashboards consolidated" }, { metric: "70%", label: "Faster research cycles" }, { metric: "Real-time", label: "Cross-venue data" }] },
    { title: "Crypto Trading Firm", industry: "Proprietary Trading", challenge: "Derivatives and on-chain signals scattered across disconnected tools.", solution: "Deployed the workbench with NL-to-SQL querying and a shared template library across desks.", results: [{ metric: "5x", label: "Query throughput" }, { metric: "Sub-second", label: "Data freshness" }, { metric: "100%", label: "Shared workflows" }] },
    { title: "Institutional Allocator", industry: "Asset Management", challenge: "Manual, non-repeatable research process slowing investment committee decisions.", solution: "Standardized due-diligence templates and branded research reports through Vistas Report Studio.", results: [{ metric: "3x", label: "Reports per analyst" }, { metric: "Branded", label: "Institutional output" }, { metric: "Full", label: "Audit trail" }] }
  ];

  const advisoryCredentials = [
    { icon: Award, value: "30+", label: "Years Combined Experience" },
    { icon: Building, value: "Fortune 500", label: "Leadership Background" },
    { icon: GraduationCap, value: "Top-Tier", label: "Industry Expertise" },
    { icon: Clock, value: "Global", label: "Market Perspective" }
  ];

  return (
    <>
      <Helmet>
        <title>Onboarding | Vistas Research Catalyst</title>
        <meta
          name="description"
          content="Unify your crypto data sources and standardize your team's research workflow with the Vistas Research Onboarding Framework."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main>
          {/* Hero Section */}
          <section className="pt-32 pb-20 relative overflow-hidden">
            <div className="absolute inset-0 grid-texture opacity-30" />
            <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px]" />
            
            <div className="section-container relative z-10">
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
                  Onboarding
                </p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                  Unify Your Crypto Research with{" "}
                  <span className="gradient-text">One Workbench</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                  We move your research team from six fragmented dashboards to a
                  single institutional-grade workbench — with templates, NL-to-SQL,
                  and shareable reports built around how you actually work.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/book-consultation">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                      <Button variant="hero" size="lg" className="group">
                        Request Access
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </motion.div>
                  </Link>
                  <Button variant="hero-outline" size="lg">View Case Studies</Button>
                </div>
              </div>

              {/* Advisory Credentials */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
                {advisoryCredentials.map((cred, index) => (
                  <AnimatedCard key={index} index={index} className="glass-panel p-6 text-center">
                    <cred.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <p className="text-2xl font-bold gradient-text mb-1">{cred.value}</p>
                    <p className="text-sm text-muted-foreground">{cred.label}</p>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </section>

          {/* Transformation Framework */}
          <TransformationFramework />

          {/* DAM Framework - Supporting Methodology */}
          <section className="section-padding relative overflow-hidden">
            <div className="absolute inset-0 grid-texture opacity-30" />
            
            <div className="section-container relative z-10">
              <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
                  Continuous Improvement
                </p>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  DAM Framework:{" "}
                  <span className="gradient-text">Discover, Act, Monitor</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Our proven methodology unifies your data, configures the workbench
                  around your workflow, and tunes it as your team scales.
                </p>
              </AnimatedSection>

              <div className="grid md:grid-cols-3 gap-8">
                {damFramework.map((phase, index) => (
                  <AnimatedCard key={index} index={index} className="glass-panel-strong p-8 hover-lift">
                    <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mb-6">
                      <span className="text-2xl font-bold text-primary">{index + 1}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold gradient-text mb-2">{phase.phase}</h3>
                    <p className="text-sm text-primary/80 mb-4">{phase.subtitle}</p>
                    <p className="text-muted-foreground mb-6">{phase.description}</p>
                    
                    <ul className="space-y-3">
                      {phase.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center gap-3 text-sm text-foreground/80">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </section>

          {/* Services Grid */}
          <section className="section-padding relative overflow-hidden">
            <div className="absolute inset-0 grid-texture opacity-30" />
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[150px]" />
            
            <div className="section-container relative z-10">
              <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
                  What We Offer
                </p>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  End-to-End{" "}
                  <span className="gradient-text">Onboarding Services</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  From audit to rollout, we cover every step of moving your research
                  team onto the Vistas workbench.
                </p>
              </AnimatedSection>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <AnimatedCard key={index} index={index} className="glass-panel p-8 hover-lift group">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="w-7 h-7 text-primary glow-icon" />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2 text-sm text-foreground/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </section>

          {/* Case Studies */}
          <section className="section-padding relative overflow-hidden bg-secondary/20">
            <div className="absolute inset-0 grid-texture opacity-50" />
            
            <div className="section-container relative z-10">
              <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
                  Success Stories
                </p>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Real Results for{" "}
                  <span className="gradient-text">Crypto Research Teams</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  See how funds, trading firms, and allocators have unified their
                  data stack and standardized their research workflow with Vistas.
                </p>
              </AnimatedSection>

              <div className="grid lg:grid-cols-3 gap-8">
                {caseStudies.map((study, index) => (
                  <AnimatedCard key={index} index={index} className="glass-panel-strong p-8 hover-lift">
                    <div className="flex items-center gap-3 mb-6">
                      <BarChart3 className="w-6 h-6 text-primary" />
                      <span className="text-xs text-primary/80 font-medium tracking-wider uppercase">
                        {study.industry}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-4 text-foreground">{study.title}</h3>
                    
                    <div className="space-y-4 mb-8">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Challenge</p>
                        <p className="text-sm text-foreground/80">{study.challenge}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Solution</p>
                        <p className="text-sm text-foreground/80">{study.solution}</p>
                      </div>
                    </div>
                    
                    <div className="border-t border-border/50 pt-6">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Results</p>
                      <div className="grid grid-cols-3 gap-4">
                        {study.results.map((result, resultIndex) => (
                          <div key={resultIndex} className="text-center">
                            <p className="text-lg font-bold gradient-text">{result.metric}</p>
                            <p className="text-xs text-muted-foreground">{result.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="section-padding relative overflow-hidden">
            <div className="absolute inset-0 grid-texture opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
            
            <div className="section-container relative z-10">
              <div className="glass-panel-strong p-12 md:p-16 text-center max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  Ready to{" "}
                  <span className="gradient-text">Unify?</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                  Let's discuss how Vistas can consolidate your crypto data stack
                  and standardize your team's research workflow.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/book-consultation">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                      <Button variant="hero" size="lg" className="group">
                        Request Access
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </motion.div>
                  </Link>
                  <Button variant="hero-outline" size="lg">Contact Us</Button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Consulting;