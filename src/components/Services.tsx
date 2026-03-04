import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Lavagem Completa",
    price: "R$ 80",
    features: ["Lavagem externa com cera", "Aspiração interna", "Limpeza de painel", "Pretinho nos pneus"],
    popular: false,
  },
  {
    title: "Lavagem Detalhada",
    price: "R$ 150",
    features: ["Lavagem técnica", "Descontaminação de pintura", "Limpeza de cantos de porta", "Condicionamento de plásticos"],
    popular: true,
  },
  {
    title: "Higienização Interna",
    price: "R$ 350",
    features: ["Limpeza profunda de bancos", "Teto e carpetes", "Odorização premium", "Proteção UV no painel"],
    popular: false,
  },
  {
    title: "Polimento Comercial",
    price: "R$ 450",
    features: ["Remoção de riscos leves", "Brilho intenso", "Proteção com cera sintética", "Revitalização de faróis"],
    popular: false,
  },
];

export function Services() {
  return (
    <section className="py-24 bg-black text-white" id="servicos">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Nossos <span className="text-blue-500">Serviços</span></h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Soluções completas para a estética e conservação do seu veículo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-zinc-900 border ${service.popular ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-zinc-800'} p-8 rounded-2xl flex flex-col`}
            >
              {service.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wide">
                  MAIS VENDIDO
                </div>
              )}
              <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
              <div className="text-4xl font-bold text-blue-400 mb-6">{service.price}</div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-semibold transition-colors ${service.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-zinc-800 hover:bg-zinc-700 text-white'}`}>
                Agendar Agora
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
