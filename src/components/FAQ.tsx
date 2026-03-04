import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Quanto tempo demora uma lavagem detalhada?",
    answer: "Depende do tamanho e estado do veículo, mas em média leva de 2 a 4 horas. Nosso foco é a qualidade e o cuidado com cada detalhe, não a pressa.",
  },
  {
    question: "Precisa agendar horário?",
    answer: "Sim! Trabalhamos com agendamento prévio para garantir que seu carro receba a atenção exclusiva que merece, sem pressa e com os melhores produtos.",
  },
  {
    question: "Quais serviços vocês fazem?",
    answer: "Oferecemos lavagem completa, lavagem detalhada, higienização interna profunda, polimento comercial, vitrificação de pintura e hidratação de bancos de couro.",
  },
  {
    question: "Vocês buscam o carro em casa?",
    answer: "Atualmente não oferecemos serviço de leva e traz. Preferimos que o cliente traga o veículo até nosso estúdio para uma avaliação técnica inicial.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-zinc-950 text-white" id="faq">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Dúvidas <span className="text-blue-500">Frequentes</span></h2>
          <p className="text-zinc-400 text-lg">
            Tudo o que você precisa saber antes de agendar seu serviço.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-blue-500 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-zinc-400 border-t border-zinc-800/50">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
