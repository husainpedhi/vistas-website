import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, LayoutDashboard, Activity, Link2, FileText } from "lucide-react";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";

const ProductsSection = () => {
  const products = [
    {
      icon: LayoutDashboard,
      title: "Vistas Research Catalyst — Analyst Workbench",
      description: "A unified terminal where analysts search any token, wallet, protocol, or contract and get instant structured analysis. The Bloomberg Terminal for crypto.",
      features: [
        "Real-time market & derivatives",
        "DeFi & on-chain analytics",
        "Sentiment intelligence",
        "Natural-language-to-SQL",
        "Parameterized templates",
        "Shareable branded reports"
      ],
      gradient: "from-blue-500/20 to-cyan-500/20",
      status: "Available"
    },
    {
      icon: Activity,
      title: "Derivatives Intelligence Module",
      description: "Funding rates, open interest, liquidations, and options flow consolidated across every major venue.",
      features: ["Funding rate analytics", "OI & liquidation maps", "Options flow signals", "Cross-venue aggregation"],
      gradient: "from-violet-500/20 to-purple-500/20",
      status: "Coming Soon"
    },
    {
      icon: Link2,
      title: "On-Chain Signals Module",
      description: "Wallet tracking, protocol flows, and smart-money detection across major chains.",
      features: ["Wallet & cohort tracking", "Protocol flow analysis", "Smart-money detection", "Cross-chain coverage"],
      gradient: "from-emerald-500/20 to-teal-500/20",
      status: "Coming Soon"
    },
    {
      icon: FileText,
      title: "Research Report Studio",
      description: "Turn workbench analysis into branded, shareable institutional research reports in minutes.",
      features: ["Branded templates", "One-click export", "Collaborative drafting", "Distribution-ready PDFs"],
      gradient: "from-amber-500/20 to-orange-500/20",
      status: "Coming Soon"
    }
  ];

  return (
    <section id="products" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-texture opacity-30" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Products
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Purpose-Built for{" "}
            <span className="gradient-text">Crypto Analysts</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            One workbench, every data source. Designed for institutional analysts,
            trading firms, and investment funds — not retail.
          </p>
        </AnimatedSection>

        {/* Products Grid - 2x2 */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {products.map((product, index) => (
            <AnimatedCard
              key={index}
              index={index}
              className="glass-panel p-8 hover-lift group relative overflow-hidden"
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <product.icon className="w-7 h-7 text-primary glow-icon" />
                  </div>
                  <span className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
                    {product.status}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-foreground">{product.title}</h3>
                <p className="text-muted-foreground mb-6">{product.description}</p>
                
                <div className="grid grid-cols-2 gap-3">
                  {product.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center gap-2 text-sm text-foreground/70"
                    >
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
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
                Request Early Access
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ProductsSection;
