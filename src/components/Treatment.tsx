import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Avaliação Inicial",
    description:
      "Consulta completa para entender suas expectativas e avaliar a saúde bucal. Planejamos juntos o sorriso ideal para você.",
  },
  {
    number: "02",
    title: "Planejamento Digital",
    description:
      "Utilizamos tecnologia de ponta para criar uma simulação 3D do seu novo sorriso antes mesmo de iniciar o tratamento.",
  },
  {
    number: "03",
    title: "Preparação",
    description:
      "Preparação minimamente invasiva dos dentes, preservando ao máximo a estrutura dental natural.",
  },
  {
    number: "04",
    title: "Transformação",
    description:
      "Instalação das lentes ou facetas com precisão milimétrica. Resultado imediato e transformador.",
  },
];

const benefits = [
  "Resultado natural e duradouro",
  "Procedimento indolor",
  "Alta tecnologia",
  "Garantia de satisfação",
];

export function Treatment() {
  return (
    <section id="tratamento" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green text-sm font-medium tracking-widest uppercase">
            Processo
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Como Funciona o{" "}
            <span className="text-gradient-green">Tratamento</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Um processo simples, seguro e com resultados impressionantes. Conheça
            cada etapa da sua jornada para o sorriso perfeito.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="glass-card rounded-2xl p-6 h-full hover:border-green/30 transition-all duration-300">
                <span className="text-green text-5xl font-display font-bold opacity-30">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-bold text-foreground mt-4 mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-green/30" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-3xl font-bold text-foreground mb-6">
                Por Que Escolher{" "}
                <span className="text-gradient-green">Nossa Clínica?</span>
              </h3>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green flex-shrink-0" />
                    <span className="text-foreground/90">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="text-center md:text-right">
              <p className="text-muted-foreground mb-4">
                Pronto para transformar seu sorriso?
              </p>
              <Button variant="green" size="xl">
                Agendar Avaliação Gratuita
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
