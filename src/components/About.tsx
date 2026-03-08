import { motion } from "framer-motion";
import dentistPortrait from "@/assets/dentist-portrait.jpg";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={dentistPortrait}
                alt="Dr. Sorriso"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-green rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-green/10 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-green text-sm font-medium tracking-widest uppercase">
              Sobre o Especialista
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
              Dr. Ricardo{" "}
              <span className="text-gradient-green">Sorriso</span>
            </h2>

            <div className="space-y-4 text-foreground/80">
              <p>
                Com mais de 15 anos de experiência em odontologia estética, o
                Dr. Ricardo Sorriso é referência nacional em transformação de
                sorrisos através de lentes de contato dental e facetas em
                porcelana.
              </p>
              <p>
                Formado pela USP e com especialização em Harmonização Orofacial,
                já transformou mais de 5.000 sorrisos, devolvendo autoestima e
                confiança para seus pacientes.
              </p>
              <p>
                Sua filosofia é simples: cada paciente merece um tratamento
                único, personalizado e com resultados naturais que realcem a
                beleza individual de cada sorriso.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass-card rounded-lg p-4">
                <p className="text-green font-bold text-2xl">CRO-SP</p>
                <p className="text-sm text-muted-foreground">123456</p>
              </div>
              <div className="glass-card rounded-lg p-4">
                <p className="text-green font-bold text-2xl">USP</p>
                <p className="text-sm text-muted-foreground">Especialização</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
