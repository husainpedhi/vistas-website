import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Link } from "react-router-dom";
import { Briefcase, ArrowRight } from "lucide-react";

import husainImg from "@/assets/team/husain.jpeg";
import hugoImg from "@/assets/team/hugo.jpeg";
import yashImg from "@/assets/team/yash.jpeg";
import ronImg from "@/assets/team/ron.jpeg";

const TeamSection = () => {
  const team = [
    { id: 1, name: "Husain", designation: "Solution Architect", image: husainImg },
    { id: 2, name: "Hugo", designation: "Consulting Lead", image: hugoImg },
    { id: 3, name: "Yash", designation: "Consulting Lead", image: yashImg },
    { id: 4, name: "Ron", designation: "Consulting Lead", image: ronImg },
  ];

  return (
    <section id="team" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-texture" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="section-container relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Leadership
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Meet the{" "}
            <span className="gradient-text">Team</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Founded by Gen-Z visionaries with industry expert advisors, 
            supported by skilled and passionate talent across US and India.
          </p>
        </AnimatedSection>

        <div className="space-y-16">
          <AnimatedSection className="text-center">
            <div className="flex justify-center">
              <AnimatedTooltip items={team} />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="text-center pt-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Briefcase className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold gradient-text">
                We're Hiring
              </h3>
            </div>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Join our team of innovators building the future of financial AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/careers/apply/java-intern"
                className="group flex items-center justify-between gap-4 px-6 py-4 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300"
              >
                <div className="text-left">
                  <p className="font-semibold text-foreground">Java Developer Intern</p>
                  <p className="text-sm text-muted-foreground">Backend Systems</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
              <Link
                to="/careers/apply/python-intern"
                className="group flex items-center justify-between gap-4 px-6 py-4 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all duration-300"
              >
                <div className="text-left">
                  <p className="font-semibold text-foreground">Python Developer Intern</p>
                  <p className="text-sm text-muted-foreground">API Development</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
