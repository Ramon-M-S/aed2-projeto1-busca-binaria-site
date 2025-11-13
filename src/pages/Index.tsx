import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Introduction } from "@/components/Introduction";
import { Methodology } from "@/components/Methodology";
import { GraphSection } from "@/components/GraphSection";
import { Conclusion } from "@/components/Conclusion";
import { Footer } from "@/components/Footer";

const Index = () => {
  const [activeSection, setActiveSection] = useState<string>("hero");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero onExplore={() => scrollToSection("graphs")} />
      <Introduction />
      <Methodology />
      <GraphSection />
      <Conclusion />
      <Footer />
    </div>
  );
};

export default Index;
