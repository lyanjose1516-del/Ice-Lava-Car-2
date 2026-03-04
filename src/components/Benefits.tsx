import { ShieldCheck, Sparkles, Clock, Droplets } from "lucide-react";
import { motion } from "motion/react";

const benefits = [
  {
    icon: <Sparkles className="w-8 h-8 text-blue-500" />,
    title: "Lavagem Detalhada",
    description: "Limpeza minuciosa de cada canto do seu veículo, garantindo um resultado impecável.",
  },
  {
    icon: <Droplets className="w-8 h-8 text-blue-500" />,
    title: "Produtos Profissionais",
    description: "Utilizamos apenas as melhores marcas do mercado para proteger e dar brilho à pintura.",
  },
  {
    icon: <Clock className="w-8 h-8 text-blue-500" />,
    title: "Atendimento Rápido",
    description: "Seu tempo é valioso. Entregamos qualidade premium com agilidade no serviço.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-blue-500" />,
    title: "Cuidado com a Pintura",
    description: "Técnicas especializadas que evitam riscos e preservam o verniz original do carro.",
  },
];

export function Benefits() {
  return (
    <section className="py-24 bg-zinc-950 text-white" id="beneficios">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Por que escolher a <span className="text-blue-500">Ice Lava Car</span>?</h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Não é apenas uma lavagem, é um tratamento estético completo que valoriza o seu patrimônio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl hover:bg-zinc-800/50 transition-colors"
            >
              <div className="bg-blue-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
