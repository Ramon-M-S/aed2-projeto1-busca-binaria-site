import { Card } from "@/components/ui/card";
import { CheckCircle2, TrendingUp, Award, Target } from "lucide-react";

export const Conclusion = () => {
  const findings = [
    {
      icon: CheckCircle2,
      title: "Validação Empírica",
      description: "A complexidade O(log n) foi comprovada empiricamente em todas as linguagens",
      color: "text-primary"
    },
    {
      icon: TrendingUp,
      title: "Eficiência de Memória",
      description: "A versão iterativa demonstrou melhor eficiência espacial O(1)",
      color: "text-secondary"
    },
    {
      icon: Award,
      title: "Hierarquia de Performance",
      description: "Desempenho seguiu a ordem: C > Java >> Python",
      color: "text-accent"
    },
    {
      icon: Target,
      title: "Consistência Algorítmica",
      description: "Comportamento logarítmico mantido independente da linguagem",
      color: "text-primary"
    }
  ];

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Conclusão
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Principais descobertas do estudo
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {findings.map((finding, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border hover:border-primary/40 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <finding.icon className={`w-6 h-6 ${finding.color}`} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    {finding.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {finding.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/30">
          <blockquote className="text-center space-y-4">
            <p className="text-2xl font-display font-semibold text-foreground">
              "Resultados empíricos confirmam a teoria — O(log n) é real."
            </p>
            <p className="text-lg text-muted-foreground">
              A análise demonstra que, independente da linguagem de programação, 
              o algoritmo de Busca Binária mantém sua eficiência logarítmica característica.
            </p>
            <div className="flex justify-center gap-2 pt-4">
              <span className="px-4 py-2 rounded-full bg-primary/20 text-primary font-mono text-sm border border-primary/30">
                T(n) = O(log n)
              </span>
              <span className="px-4 py-2 rounded-full bg-secondary/20 text-secondary font-mono text-sm border border-secondary/30">
                S(n) = O(1)
              </span>
            </div>
          </blockquote>
        </Card>
      </div>
    </section>
  );
};
