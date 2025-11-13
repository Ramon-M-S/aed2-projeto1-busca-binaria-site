import { GraduationCap, Calendar, Users } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-16 px-4 bg-muted/30 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Institution */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary">
              <GraduationCap className="w-6 h-6" />
              <h3 className="font-display font-bold text-lg">IFMA</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Instituto Federal do Maranhão
              <br />
              Campus Monte Castelo
            </p>
          </div>

          {/* Authors */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-secondary">
              <Users className="w-6 h-6" />
              <h3 className="font-display font-bold text-lg">Autores</h3>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>Akilan H. R. Gomes</p>
              <p>Rafael R. G. Neves</p>
              <p>Ramon M. da Silva</p>
            </div>
          </div>

          {/* Date */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-accent">
              <Calendar className="w-6 h-6" />
              <h3 className="font-display font-bold text-lg">Publicação</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Novembro de 2025
            </p>
          </div>
        </div>

        {/* Citation */}
        <div className="pt-8 border-t border-border">
          <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-primary/20">
            <p className="text-center text-lg font-display font-semibold text-foreground mb-2">
              "Resultados empíricos confirmam a teoria — O(log n) é real."
            </p>
            <p className="text-center text-sm text-muted-foreground">
              Análise Assintótica e Complexidade de Tempo do Algoritmo de Busca Binária
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 IFMA. Estudo acadêmico desenvolvido para fins educacionais.</p>
        </div>
      </div>
    </footer>
  );
};
