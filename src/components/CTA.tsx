import { motion } from "motion/react";
import { MessageCircle, MapPin, Clock, Phone } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-blue-600 text-white relative overflow-hidden" id="contato">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Pronto para transformar seu carro?</h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Agende agora mesmo e garanta o melhor tratamento estético automotivo de Joinville. Vagas limitadas por dia para garantir a qualidade premium.
            </p>
            
            <button className="inline-flex items-center gap-3 px-10 py-5 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-bold text-xl transition-all shadow-xl shadow-green-500/30 hover:scale-105">
              <MessageCircle className="w-6 h-6" />
              Agendar Agora no WhatsApp
            </button>
            <p className="mt-4 text-sm text-blue-200 font-medium tracking-wide">
              RESPOSTA RÁPIDA • ORÇAMENTO SEM COMPROMISSO
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
          <div className="flex items-center gap-4 bg-blue-700/50 p-6 rounded-2xl backdrop-blur-sm">
            <div className="bg-blue-500 p-3 rounded-xl">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-lg">Localização</h4>
              <p className="text-blue-200">Joinville - SC</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-blue-700/50 p-6 rounded-2xl backdrop-blur-sm">
            <div className="bg-blue-500 p-3 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-lg">Horário</h4>
              <p className="text-blue-200">Seg a Sáb: 08h às 18h</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-blue-700/50 p-6 rounded-2xl backdrop-blur-sm">
            <div className="bg-blue-500 p-3 rounded-xl">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-lg">Contato</h4>
              <p className="text-blue-200">(47) 99999-9999</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
