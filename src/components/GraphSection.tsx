import { useState } from "react";
import { Card } from "@/components/ui/card";
import { LanguageSelector } from "@/components/LanguageSelector";
import { PerformanceChart } from "@/components/PerformanceChart";

export type LanguageType = "c" | "java" | "python" | "all";

export const GraphSection = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageType>("all");

  return (
    <section id="graphs" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Gráficos Interativos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Análise comparativa de desempenho entre linguagens
          </p>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden">
          <div className="grid lg:grid-cols-[280px_1fr] gap-6">
            {/* Language Selector */}
            <div>
              <LanguageSelector 
                selected={selectedLanguage}
                onSelect={setSelectedLanguage}
              />
            </div>

            {/* Chart Area */}
            <div>
              <PerformanceChart language={selectedLanguage} />
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
