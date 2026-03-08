import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export function Contact() {
  return (
    <section id="contato" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-green text-sm font-medium tracking-widest uppercase">
            Contato
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Entre em{" "}
            <span className="text-gradient-green">Contato</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Agende sua avaliação gratuita e dê o primeiro passo para transformar
            seu sorriso. Estamos prontos para atendê-lo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-green/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-green" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Telefone</h3>
                <p className="text-muted-foreground">(11) 99999-9999</p>
                <p className="text-muted-foreground">(11) 3333-3333</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-green/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-green" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">E-mail</h3>
                <p className="text-muted-foreground">contato@drsorriso.com.br</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-green/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-green" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Endereço</h3>
                <p className="text-muted-foreground">
                  Av. Paulista, 1234 - Bela Vista
                </p>
                <p className="text-muted-foreground">São Paulo - SP</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <Button variant="whatsapp" size="xl" className="w-full">
              <MessageCircle className="w-5 h-5" />
              Falar pelo WhatsApp
            </Button>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-8"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nome
                  </label>
                  <Input
                    placeholder="Seu nome"
                    className="bg-background/50 border-border focus:border-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Telefone
                  </label>
                  <Input
                    placeholder="(00) 00000-0000"
                    className="bg-background/50 border-border focus:border-green"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  E-mail
                </label>
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  className="bg-background/50 border-border focus:border-green"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Mensagem
                </label>
                <Textarea
                  placeholder="Conte-nos sobre o que você precisa..."
                  rows={4}
                  className="bg-background/50 border-border focus:border-green resize-none"
                />
              </div>

              <Button variant="green" size="xl" className="w-full">
                Enviar Mensagem
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
