import { Button } from "@/components/ui/button";
import { Code2, Coffee, FileCode, BarChart3 } from "lucide-react";
import { LanguageType } from "./GraphSection";

interface LanguageSelectorProps {
  selected: LanguageType;
  onSelect: (language: LanguageType) => void;
}

export const LanguageSelector = ({ selected, onSelect }: LanguageSelectorProps) => {
  const languages = [
    {
      id: "c" as LanguageType,
      name: "C",
      icon: Code2,
      color: "text-primary",
      borderColor: "border-primary/50",
      bgColor: "bg-primary/10",
      hoverBg: "hover:bg-primary/20",
      activeBg: "bg-primary/30",
      description: "Compilado"
    },
    {
      id: "java" as LanguageType,
      name: "Java",
      icon: Coffee,
      color: "text-secondary",
      borderColor: "border-secondary/50",
      bgColor: "bg-secondary/10",
      hoverBg: "hover:bg-secondary/20",
      activeBg: "bg-secondary/30",
      description: "Máquina Virtual"
    },
    {
      id: "python" as LanguageType,
      name: "Python",
      icon: FileCode,
      color: "text-accent",
      borderColor: "border-accent/50",
      bgColor: "bg-accent/10",
      hoverBg: "hover:bg-accent/20",
      activeBg: "bg-accent/30",
      description: "Interpretado"
    },
    {
      id: "all" as LanguageType,
      name: "Análise Geral",
      icon: BarChart3,
      color: "text-foreground",
      borderColor: "border-border",
      bgColor: "bg-muted",
      hoverBg: "hover:bg-muted/80",
      activeBg: "bg-muted/60",
      description: "Comparação"
    }
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        Selecione a Linguagem
      </h3>
      
      {languages.map((lang) => (
        <Button
          key={lang.id}
          onClick={() => onSelect(lang.id)}
          variant="ghost"
          className={`
            w-full justify-start p-4 h-auto transition-all duration-300
            border ${lang.borderColor}
            ${selected === lang.id ? lang.activeBg : lang.bgColor}
            ${lang.hoverBg}
            ${selected === lang.id ? 'scale-105 shadow-lg' : ''}
          `}
        >
          <div className="flex items-center gap-3 w-full">
            <div className={`p-2 rounded-lg ${lang.bgColor} border ${lang.borderColor}`}>
              <lang.icon className={`w-5 h-5 ${lang.color}`} />
            </div>
            <div className="text-left flex-1">
              <div className={`font-semibold ${selected === lang.id ? lang.color : 'text-foreground'}`}>
                {lang.name}
              </div>
              <div className="text-xs text-muted-foreground">
                {lang.description}
              </div>
            </div>
          </div>
        </Button>
      ))}
    </div>
  );
};
