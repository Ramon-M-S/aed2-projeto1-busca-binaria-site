import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { LanguageType } from "./GraphSection";

interface PerformanceChartProps {
  language: LanguageType;
}

// -----------------------------------------------------------------
// DADOS ATUALIZADOS DA IMAGEM
// Os valores de tempo foram convertidos de milissegundos (ms) para microssegundos (µs)
// -----------------------------------------------------------------
const realData = [
  { size: 10000,  c: 1.222, java: 2.912, python: 18.432 },
  { size: 20000,  c: 1.310, java: 0.510, python: 19.036 },
  { size: 30000,  c: 1.220, java: 0.484, python: 19.990 },
  { size: 40000,  c: 1.130, java: 0.552, python: 15.486 },
  { size: 50000,  c: 1.270, java: 0.616, python: 21.662 },
  { size: 60000,  c: 1.252, java: 0.594, python: 15.174 },
  { size: 70000,  c: 1.294, java: 0.710, python: 18.546 },
  { size: 80000,  c: 1.348, java: 0.912, python: 14.946 },
  { size: 90000,  c: 1.372, java: 0.818, python: 18.080 },
  { size: 100000, c: 1.652, java: 0.766, python: 15.106 }
];

// A função agora apenas retorna os dados reais
const generateData = () => {
  return realData;
};

// -----------------------------------------------------------------
// DESCRIÇÕES ATUALIZADAS PARA REFLETIR OS DADOS REAIS
// -----------------------------------------------------------------
const descriptions = {
  c: "C teve desempenho muito estável e rápido, consistentemente em torno de 1.1-1.6 microssegundos, demonstrando a eficiência da compilação nativa.",
  java: "Java apresentou um 'aquecimento' inicial (ponto mais alto em n=10000), mas após a compilação JIT (Just-In-Time), seu desempenho se tornou superior ao do C, ficando abaixo de 1 microssegundo.",
  python: "Python foi significativamente mais lento (flutuando entre 15-21 microssegundos) por ser interpretado. O overhead da interpretação é claro em comparação com as linguagens compiladas.",
  all: "A hierarquia de performance após o 'aquecimento' do Java é clara: Java > C >> Python. As otimizações da JVM (JIT) superaram a compilação nativa do C neste caso, enquanto Python permaneceu muito atrás."
};

export const PerformanceChart = ({ language }: PerformanceChartProps) => {
  const [data] = useState(generateData());
  const [animatedLines, setAnimatedLines] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (language === "all") {
      // Sequential animation for comparison
      setAnimatedLines(new Set());
      
      setTimeout(() => setAnimatedLines(new Set(["c"])), 300);
      setTimeout(() => setAnimatedLines(new Set(["c", "java"])), 1000);
      setTimeout(() => setAnimatedLines(new Set(["c", "java", "python"])), 1700);
    } else {
      setAnimatedLines(new Set([language]));
    }
  }, [language]);

  const getVisibleLines = () => {
    if (language === "all") return animatedLines;
    return new Set([language]);
  };

  const visibleLines = getVisibleLines();

  return (
    <div className="space-y-6">
      <div className="bg-muted/30 rounded-lg p-6 border border-border min-h-[400px] flex items-center">
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis 
              dataKey="size" 
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'Tamanho do Vetor', position: 'insideBottom', offset: -5, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              label={{ value: 'Tempo (µs)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
              // Você pode adicionar um domain se quiser ajustar a escala, ex: domain={[0, 25]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
              formatter={(value: number) => `${value.toFixed(3)} µs`} // Formata o tooltip
            />
            <Legend />
            
            {(language === "c" || visibleLines.has("c")) && (
              <Line
                type="monotone"
                dataKey="c"
                stroke="hsl(var(--c-lang))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--c-lang))", r: 4 }}
                name="C"
                animationDuration={1500}
                animationBegin={language === "all" ? 300 : 0}
              />
            )}
            
            {(language === "java" || visibleLines.has("java")) && (
              <Line
                type="monotone"
                dataKey="java"
                stroke="hsl(var(--java-lang))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--java-lang))", r: 4 }}
                name="Java"
                animationDuration={1500}
                animationBegin={language === "all" ? 1000 : 0}
              />
            )}
            
            {(language === "python" || visibleLines.has("python")) && (
              <Line
                type="monotone"
                dataKey="python"
                stroke="hsl(var(--python-lang))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--python-lang))", r: 4 }}
                name="Python"
                animationDuration={1500}
                animationBegin={language === "all" ? 1700 : 0}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-primary/20">
        <p className="text-muted-foreground leading-relaxed">
          {descriptions[language]}
        </p>
      </div>
    </div>
  );
};