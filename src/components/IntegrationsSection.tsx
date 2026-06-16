import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/button";

interface Integration {
  id: string;
  name: string;
  logo?: string;
}

const IntegrationsSection = () => {
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const integrations: Integration[] = [
    { id: "coingecko", name: "CoinGecko", logo: "https://cdn.simpleicons.org/coingecko/8DC647" },
    { id: "binance", name: "Binance", logo: "https://cdn.simpleicons.org/binance/F0B90B" },
    { id: "defillama", name: "DefiLlama" },
    { id: "glassnode", name: "Glassnode" },
    { id: "coinglass", name: "Coinglass" },
    { id: "dune", name: "Dune" },
    { id: "etherscan", name: "Etherscan", logo: "https://cdn.simpleicons.org/ethereum/627EEA" },
    { id: "chainlink", name: "Chainlink", logo: "https://cdn.simpleicons.org/chainlink/375BD2" },
  ];

  const cardWidth = 160; // Width of each card including gap
  const totalWidth = integrations.length * cardWidth;

  // Use a ref for scrollX to avoid re-renders during animation
  const scrollXRef = useRef(0);
  
  // Auto-scroll animation
  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const delta = timestamp - lastTimeRef.current;
    lastTimeRef.current = timestamp;

    if (!isPaused && containerRef.current) {
      scrollXRef.current = scrollXRef.current + delta * 0.03;
      if (scrollXRef.current >= totalWidth) scrollXRef.current = 0;
      // Apply transform directly to avoid React re-renders
      containerRef.current.style.transform = `translateX(${-scrollXRef.current}px)`;
    }

    animationRef.current = requestAnimationFrame(animate);
  }, [isPaused, totalWidth]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [animate]);

  const handleManualScroll = (direction: "left" | "right") => {
    setIsPaused(true);
    const change = direction === "left" ? -cardWidth : cardWidth;
    let newX = scrollXRef.current + change;
    if (newX < 0) newX = totalWidth - cardWidth;
    if (newX >= totalWidth) newX = 0;
    scrollXRef.current = newX;
    if (containerRef.current) {
      containerRef.current.style.transform = `translateX(${-newX}px)`;
    }

    // Resume auto-scroll after 3 seconds
    setTimeout(() => {
      setIsPaused(false);
      lastTimeRef.current = 0;
    }, 3000);
  };

  // Duplicate for seamless infinite scroll
  const duplicatedIntegrations = [...integrations, ...integrations, ...integrations];

  return (
    <section id="integrations" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-texture opacity-30" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Integrations
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Seamlessly Connects With Your{" "}
            <span className="gradient-text">Crypto Data Stack</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Vistas ingests from every major market, on-chain, derivatives, and
            sentiment source — and normalizes it into one unified schema.
          </p>
        </AnimatedSection>

        {/* Carousel with Navigation Arrows */}
        <div className="relative w-full">
          {/* Left Arrow */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-background/90 backdrop-blur-sm border-border/50 hover:bg-secondary/80 h-10 w-10"
            onClick={() => handleManualScroll("left")}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          
          {/* Right Arrow */}
          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-background/90 backdrop-blur-sm border-border/50 hover:bg-secondary/80 h-10 w-10"
            onClick={() => handleManualScroll("right")}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          <div className="overflow-hidden mx-14">
            {/* Gradient fade edges */}
            <div className="absolute left-14 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute right-14 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            <div
              ref={containerRef}
              className="flex gap-4"
              style={{ willChange: 'transform' }}
            >
              {duplicatedIntegrations.map((integration, index) => (
                <div
                  key={`${integration.id}-${index}`}
                  className="flex-shrink-0 flex flex-col items-center justify-center p-6 rounded-xl bg-secondary/30 border border-border/30 hover:bg-secondary/50 hover:border-primary/30 transition-all duration-300"
                  style={{ width: "144px", height: "120px" }}
                >
                  <div className="flex items-center justify-center w-full h-14">
                    {integration.logo ? (
                      <img
                        src={integration.logo}
                        alt={integration.name}
                        className="max-h-10 max-w-[100px] w-auto h-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-base font-semibold text-foreground/80">
                        {integration.name}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground mt-3 text-center truncate w-full px-1">
                    {integration.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <AnimatedSection delay={0.3} className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Real-time ingestion • Institutional-grade pipelines • Unified schema
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default IntegrationsSection;
