import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-zinc-400 py-12 border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">Ice Lava Car</h3>
            <p className="max-w-sm mb-6">
              A melhor estética automotiva de Joinville. Cuidamos do seu carro com paixão, técnica e os melhores produtos do mercado.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#beneficios" className="hover:text-blue-500 transition-colors">Benefícios</a></li>
              <li><a href="#servicos" className="hover:text-blue-500 transition-colors">Serviços</a></li>
              <li><a href="#ia-features" className="hover:text-blue-500 transition-colors">Simulador IA</a></li>
              <li><a href="#depoimentos" className="hover:text-blue-500 transition-colors">Depoimentos</a></li>
              <li><a href="#faq" className="hover:text-blue-500 transition-colors">Dúvidas Frequentes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span>Joinville, SC<br/>Brasil</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>(47) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <span>contato@icelavacar.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Ice Lava Car. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
