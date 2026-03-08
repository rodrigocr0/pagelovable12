import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";

import smileResult1 from "@/assets/smile-result-1.jpg";
import smileResult2 from "@/assets/smile-result-2.jpg";
import smileResult3 from "@/assets/smile-result-3.jpg";
import smileResult4 from "@/assets/smile-result-4.jpg";
import beforeAfter from "@/assets/before-after-1.jpg";

const transformations = [
  {
    id: 1,
    image: smileResult1,
    name: "Carlos M.",
    description: "Lentes de contato dental",
  },
  {
    id: 2,
    image: smileResult2,
    name: "Ana Paula",
    description: "Facetas em porcelana",
  },
  {
    id: 3,
    image: smileResult3,
    name: "João Silva",
    description: "Clareamento + Facetas",
  },
  {
    id: 4,
    image: smileResult4,
    name: "Juliana R.",
    description: "Harmonização completa",
  },
  {
    id: 5,
    image: beforeAfter,
    name: "Pedro Santos",
    description: "Transformação total",
  },
];

export function Transformations() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="transformacoes" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green text-sm font-medium tracking-widest uppercase">
            Resultados Reais
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Veja Algumas das Nossas{" "}
            <span className="text-gradient-green">Transformações</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cada sorriso é único e tratado com cuidado personalizado. Confira
            alguns dos resultados que conquistamos para nossos pacientes.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {transformations.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              onClick={() => setActiveIndex(index)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-green font-semibold text-sm">{item.name}</p>
                <p className="text-foreground/80 text-xs">{item.description}</p>
              </div>
              {/* green accent border on hover */}
              <div className="absolute inset-0 border-2 border-green/0 group-hover:border-green/50 rounded-xl transition-all duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Featured Large Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src={transformations[activeIndex].image}
              alt="Transformação em destaque"
              className="w-full h-[400px] md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
            
            {/* Before/After Slider Indicator */}
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-green flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-green flex items-center justify-center shadow-green">
                <svg
                  className="w-5 h-5 text-primary-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                  />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button variant="green" size="xl">
            Ver Mais Transformações
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
