import { Shield, Lock, Server, Eye } from "lucide-react";

const SecuritySection = () => {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Institutional-Grade Security",
      description: "Built for the rigor of trading firms and investment funds",
    },
    {
      icon: Lock,
      title: "Data Integrity",
      description: "Reconciled across venues with full lineage and encryption",
    },
    {
      icon: Server,
      title: "Cloud-Native Infrastructure",
      description: "Scalable pipelines engineered with modern SRE practices",
    },
    {
      icon: Eye,
      title: "SOC 2-Ready Controls",
      description: "Audit trails and access controls designed for institutional review",
    },
  ];

  return (
    <section className="section-padding relative overflow-hidden bg-secondary/20">
      {/* Background */}
      <div className="absolute inset-0 grid-texture opacity-50" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] -translate-y-1/2" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Security & Trust
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Built on{" "}
              <span className="gradient-text">Trust & Excellence</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Institutional research demands institutional infrastructure. Vistas
              is engineered with security, data integrity, and auditability at its
              core — so your analysts can trust every number on the workbench.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {securityFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="glass-panel-strong p-12 text-center">
              {/* Shield Animation */}
              <div className="w-32 h-32 mx-auto mb-8 relative">
                <div className="absolute inset-0 rounded-full bg-primary/10 animate-glow-pulse" />
                <div className="absolute inset-4 rounded-full bg-primary/20 animate-glow-pulse" style={{ animationDelay: "0.5s" }} />
                <div className="absolute inset-8 rounded-full bg-primary/30 flex items-center justify-center">
                  <Shield className="w-12 h-12 text-primary glow-icon" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4">Institutional Trust</h3>
              <p className="text-muted-foreground">
                Secure, auditable infrastructure for serious research teams
              </p>

              {/* Trust Badges */}
              <div className="flex items-center justify-center gap-4 mt-8 pt-8 border-t border-border/50">
                <div className="px-4 py-2 rounded-full bg-secondary/50 border border-border/50 text-xs text-muted-foreground">
                  SOC 2 Ready
                </div>
                <div className="px-4 py-2 rounded-full bg-secondary/50 border border-border/50 text-xs text-muted-foreground">
                  GDPR Compliant
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
