import { motion } from "framer-motion";
import { Bot, Database, Headphones, Shield } from "lucide-react";
import { AnimatedSection, AnimatedCard } from "@/components/ui/AnimatedSection";

const AgentsSection = () => {
  const agents = [
    {
      icon: Bot,
      number: "01",
      title: "Analyst Agent",
      description:
        "Helps consulting teams analyze information and supports sales personnel with intelligent insights and recommendations.",
      status: "In Development",
    },
    {
      icon: Database,
      number: "02",
      title: "Data Capture Agent",
      description:
        "Captures and amalgamates data, summarizes findings, and reports violations automatically with precision.",
      status: "In Development",
    },
    {
      icon: Headphones,
      number: "03",
      title: "Customer Response Agent",
      description:
        "24/7 intelligent customer support that responds to queries instantly with contextual understanding.",
      status: "In Development",
    },
    {
      icon: Shield,
      number: "04",
      title: "Architecture Advisory Agent",
      description:
        "Reviews company security and technology architecture, providing actionable recommendations.",
      status: "In Development",
    },
  ];

  return (
    <section id="agents" className="section-padding relative overflow-hidden bg-secondary/20">
      {/* Grid Texture */}
      <div className="absolute inset-0 grid-texture opacity-50" />
      
      {/* Gradient Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" 
      />
      <motion.div 
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" 
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Meet Your AI Agents
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Autonomous Intelligence,{" "}
            <span className="gradient-text">Always On</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our suite of AI agents work tirelessly to transform your financial operations
            with intelligent automation and insights.
          </p>
        </AnimatedSection>

        {/* Agents Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {agents.map((agent, index) => (
            <AnimatedCard
              key={index}
              index={index}
              className="glass-panel-strong p-8 group relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
              />
              
              <div className="relative z-10">
                {/* Header Row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <agent.icon className="w-6 h-6 text-primary glow-icon" />
                    </motion.div>
                    <span className="text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                      {agent.number}
                    </span>
                  </div>
                  <span className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">
                    {agent.status}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl lg:text-2xl font-semibold mb-3 text-foreground">
                  {agent.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {agent.description}
                </p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentsSection;
