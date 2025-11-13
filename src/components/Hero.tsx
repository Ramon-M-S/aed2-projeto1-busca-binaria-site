import { Button } from "@/components/ui/button";
import { ArrowDown, Binary, Code2 } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
}

export const Hero = ({ onExplore }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-muted/20">
      {/* Animated particles background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-2 h-2 bg-primary rounded-full animate-particles opacity-60" />
        <div className="absolute top-20 right-20 w-3 h-3 bg-secondary rounded-full animate-particles opacity-40" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-accent rounded-full animate-particles opacity-50" style={{ animationDelay: "4s" }} />
        <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-primary rounded-full animate-particles opacity-70" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-2.5 h-2.5 bg-java-lang rounded-full animate-particles opacity-50" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-python-lang rounded-full animate-particles opacity-60" style={{ animationDelay: "5s" }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,157,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,157,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />

      <div className="container mx-auto px-4 z-10 text-center space-y-8 animate-fade-in-up">
        {/* Icons */}
        <div className="flex justify-center gap-6 mb-8">
          <div className="p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20 glow-c">
            <Code2 className="w-8 h-8 text-primary" />
          </div>
          <div className="p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-secondary/20 glow-java">
            <Binary className="w-8 h-8 text-secondary" />
          </div>
          <div className="p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-accent/20 glow-python">
            <Code2 className="w-8 h-8 text-accent" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight">
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Busca Binária
          </span>
        </h1>
        
        <h2 className="text-3xl md:text-4xl font-display font-medium text-foreground/90">
          Análise Assintótica e Desempenho
        </h2>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light">
          <span className="text-primary font-semibold">C</span>,{" "}
          <span className="text-secondary font-semibold">Java</span> e{" "}
          <span className="text-accent font-semibold">Python</span> —{" "}
          <span className="font-mono">O(log n)</span> no mundo real
        </p>

        {/* Complexity badge */}
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-muted/50 backdrop-blur-sm border border-primary/30">
          <span className="text-sm font-mono text-muted-foreground">Complexidade:</span>
          <span className="text-lg font-mono font-bold text-primary">O(log n)</span>
        </div>

        {/* CTA Button */}
        <div className="pt-8">
          <Button
            onClick={onExplore}
            size="lg"
            className="group bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg px-8 py-6 rounded-full transition-all duration-300 hover:scale-105 glow-c"
          >
            Explorar Resultados
            <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </Button>
        </div>

        {/* Authors */}
        <div className="pt-12 text-sm text-muted-foreground">
          <p className="font-medium">Akilan H. R. Gomes • Rafael R. G. Neves • Ramon M. da Silva</p>
          <p className="text-xs mt-1">IFMA – Instituto Federal do Maranhão (Campus Monte Castelo) • 2025</p>
        </div>
      </div>
    </section>
  );
};
