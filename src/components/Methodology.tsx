import { Card } from "@/components/ui/card";
import { FlaskConical, BarChart3, Layers, Database } from "lucide-react";

export const Methodology = () => {
  const methodItems = [
    {
      icon: Database,
      title: "Entradas",
      description: "Vetores de 10.000 a 100.000 elementos ordenados",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30"
    },
    {
      icon: BarChart3,
      title: "Execuções",
      description: "50 execuções por tamanho de entrada",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/30"
    },
    {
      icon: Layers,
      title: "Versão",
      description: "Iterativa - complexidade espacial O(1)",
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-accent/30"
    },
    {
      icon: FlaskConical,
      title: "Ambientes",
      description: "Compilado (C), VM (Java) e Interpretado (Python)",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30"
    }
  ];

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Metodologia
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Parâmetros e condições experimentais do estudo
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {methodItems.map((item, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border hover:border-primary/40 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${item.bgColor} border ${item.borderColor}`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-8 p-6 bg-muted/30 border-primary/20">
          <p className="text-center text-muted-foreground">
            <span className="font-semibold text-foreground">Objetivo:</span> Validar empiricamente a 
            complexidade teórica O(log n) através de medições de tempo de execução reais
          </p>
        </Card>
      </div>
    </section>
  );
};
