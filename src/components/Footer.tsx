import { Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-display text-2xl font-bold text-green mb-4">
              Dr. Sorriso
            </h3>
            <p className="text-muted-foreground max-w-sm">
              Especialista em transformação de sorrisos. Lentes de contato
              dental, facetas em porcelana e harmonização orofacial.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#inicio"
                  className="text-muted-foreground hover:text-green transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#transformacoes"
                  className="text-muted-foreground hover:text-green transition-colors"
                >
                  Transformações
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  className="text-muted-foreground hover:text-green transition-colors"
                >
                  Sobre
                </a>
              </li>
              <li>
                <a
                  href="#tratamento"
                  className="text-muted-foreground hover:text-green transition-colors"
                >
                  Tratamento
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-muted-foreground hover:text-green transition-colors"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:bg-green hover:text-primary-foreground transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:bg-green hover:text-primary-foreground transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:bg-green hover:text-primary-foreground transition-all duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Dr. Sorriso. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted-foreground">
            CRO-SP 123456 | Responsável Técnico: Dr. Ricardo Sorriso
          </p>
        </div>
      </div>
    </footer>
  );
}
