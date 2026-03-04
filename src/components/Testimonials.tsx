import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Silva",
    role: "Proprietário de BMW 320i",
    content: "A vitrificação que fizeram no meu carro ficou simplesmente espetacular. O brilho é absurdo e a água escorre como mágica. Recomendo de olhos fechados!",
    rating: 5,
  },
  {
    name: "Mariana Costa",
    role: "Proprietária de Jeep Compass",
    content: "Atendimento impecável! Deixei meu carro para a higienização interna e parecia que tinha acabado de sair da concessionária. Cheiro de carro novo e tudo limpinho.",
    rating: 5,
  },
  {
    name: "Roberto Almeida",
    role: "Proprietário de Hilux",
    content: "Sempre levo minha caminhonete na Ice Lava Car após as trilhas. O cuidado que eles têm com a lavagem detalhada é impressionante. Não troco por nada.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-zinc-900 text-white" id="depoimentos">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">O Que Dizem Nossos <span className="text-blue-500">Clientes</span></h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            A satisfação de quem confia a estética do seu veículo aos nossos especialistas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-950 border border-zinc-800 p-8 rounded-2xl"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-blue-500 text-blue-500" />
                ))}
              </div>
              <p className="text-zinc-300 mb-8 italic">"{testimonial.content}"</p>
              <div>
                <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                <p className="text-zinc-500 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
