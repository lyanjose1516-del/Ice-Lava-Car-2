import React, { useState } from "react";
import { motion } from "motion/react";

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  return (
    <section className="py-24 bg-black text-white" id="antes-depois">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Transformação <span className="text-blue-500">Real</span></h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Arraste para ver a diferença que um tratamento premium faz na pintura do seu carro.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full aspect-video rounded-3xl overflow-hidden cursor-ew-resize select-none"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
          >
            {/* Before Image (Dirty/Dull) */}
            <img
              src="https://images.unsplash.com/photo-1550504191-4507001c905c?q=80&w=2070&auto=format&fit=crop"
              alt="Carro Antes"
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
              referrerPolicy="no-referrer"
            />
            
            {/* After Image (Clean/Shiny) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1550504191-4507001c905c?q=80&w=2070&auto=format&fit=crop"
                alt="Carro Depois"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: '100vw', maxWidth: '100%' }}
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                <div className="flex gap-1">
                  <div className="w-1 h-3 bg-zinc-400 rounded-full" />
                  <div className="w-1 h-3 bg-zinc-400 rounded-full" />
                </div>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold">
              DEPOIS
            </div>
            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold">
              ANTES
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
