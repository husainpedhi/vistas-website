import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ConsultingSection from "@/components/ConsultingSection";
import ProductsSection from "@/components/ProductsSection";
import ServicesSection from "@/components/ServicesSection";
import IntegrationsSection from "@/components/IntegrationsSection";
import TeamSection from "@/components/TeamSection";
import AdvisorySection from "@/components/AdvisorySection";
import SecuritySection from "@/components/SecuritySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Vistas Research Catalyst | Institutional Crypto Intelligence Platform</title>
        <meta
          name="description"
          content="The Bloomberg Terminal for crypto. Unify market, derivatives, DeFi, on-chain, and sentiment data into one institutional-grade analyst workbench."
        />
        <meta name="keywords" content="crypto research, crypto intelligence, analyst workbench, on-chain analytics, DeFi analytics, derivatives data, institutional crypto" />
        <meta property="og:title" content="Vistas Research Catalyst | The Future of Crypto Research is Unified" />
        <meta property="og:description" content="One workbench, every data source. Institutional-grade crypto intelligence for analysts, trading firms, and funds." />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ConsultingSection />
          <ProductsSection />
          <ServicesSection />
          <IntegrationsSection />
          <TeamSection />
          <AdvisorySection />
          <SecuritySection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
