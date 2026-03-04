import { motion } from "motion/react";
import { Calendar, MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop"
          alt="Car Wash Premium"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            O Brilho Que Seu Carro <span className="text-blue-500">Merece</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 font-light">
            Estética automotiva premium em Joinville. Qualidade impecável, atendimento rápido e cuidado absoluto com cada detalhe.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30">
              <Calendar className="w-5 h-5" />
              Agendar Lavação
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Chamar no WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
