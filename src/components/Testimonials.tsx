import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Mariana Costa",
    role: "Empresária",
    content:
      "Minha autoestima mudou completamente depois do tratamento. As lentes ficaram tão naturais que ninguém acredita que não são meus dentes originais. Dr. Sorriso é um verdadeiro artista!",
    rating: 5,
  },
  {
    id: 2,
    name: "Roberto Almeida",
    role: "Advogado",
    content:
      "Sempre tive vergonha de sorrir em fotos. Depois das facetas, não paro de sorrir! O atendimento foi impecável do início ao fim. Super recomendo.",
    rating: 5,
  },
  {
    id: 3,
    name: "Fernanda Lima",
    role: "Influenciadora Digital",
    content:
      "Profissionalismo e resultado impecável. O Dr. entendeu exatamente o que eu queria e superou todas as minhas expectativas. Meu sorriso nunca esteve tão bonito!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green text-sm font-medium tracking-widest uppercase">
            Depoimentos
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            O Que Dizem Nossos{" "}
            <span className="text-gradient-green">Pacientes</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover:border-green/30 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-green text-green"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/90 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-green flex items-center justify-center text-primary-foreground font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
