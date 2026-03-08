import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroSmile from "@/assets/hero-smile.jpg";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroSmile}
          alt="Sorriso perfeito"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block text-green text-sm md:text-base font-medium tracking-widest uppercase mb-4"
        >
          Especialista em Harmonização do Sorriso
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
        >
          Você merece ter o sorriso que{" "}
          <span className="text-gradient-green">sempre sonhou</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8"
        >
          Transforme sua autoestima com tratamentos personalizados de lentes de
          contato dental e harmonização orofacial. Resultados naturais e
          duradouros.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="green" size="xl">
            Agende sua Avaliação Gratuita
          </Button>
          <Button variant="greenOutline" size="xl">
            Ver Transformações
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 flex items-center justify-center gap-8 text-muted-foreground"
        >
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-green">+5000</p>
            <p className="text-sm">Sorrisos transformados</p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-green">15</p>
            <p className="text-sm">Anos de experiência</p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-green">98%</p>
            <p className="text-sm">Satisfação</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-green/50 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-green rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
