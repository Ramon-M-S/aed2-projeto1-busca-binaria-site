import { Card } from "@/components/ui/card";
import { Search } from "lucide-react";

export const Introduction = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-start gap-6">
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 shrink-0">
              <Search className="w-8 h-8 text-primary" />
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                Introdução
              </h2>
              
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  A <span className="text-foreground font-semibold">Busca Binária</span> é um algoritmo 
                  eficiente que opera em vetores ordenados, apresentando um crescimento logarítmico em 
                  relação ao tamanho da entrada.
                </p>
                
                <p>
                  Este estudo realizou uma análise empírica comparando implementações em{" "}
                  <span className="text-primary font-mono font-semibold">C</span>,{" "}
                  <span className="text-secondary font-mono font-semibold">Java</span> e{" "}
                  <span className="text-accent font-mono font-semibold">Python</span>{" "}
                  para avaliar o desempenho prático de cada linguagem e confirmar a eficiência{" "}
                  <span className="font-mono text-primary font-semibold">O(log n)</span> na prática.
                </p>

                <div className="pt-4 px-6 py-4 bg-muted/50 rounded-lg border border-border">
                  <p className="text-sm font-mono text-center">
                    <span className="text-muted-foreground">Hipótese:</span>{" "}
                    
                    
                    <span className="text-foreground">
                      Todas as implementações devem manter o comportamento{" "}
                      <span className="whitespace-nowrap"><strong>O(log n)</strong></span>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};