'use client';

import { motion } from 'framer-motion';
import { Award, Users, ShieldCheck, CheckCircle, Sparkles } from 'lucide-react';

export default function FoundersStory() {
  return (
    <section id="trayectoria" className="py-24 bg-[#050B17] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Photo of the 3 Founders with modern tech frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            {/* Outer Glow */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-amber-500 via-blue-600 to-indigo-600 opacity-20 blur-xl" />

            <div className="relative rounded-2xl overflow-hidden border border-white/15 glass-panel p-2 shadow-2xl">
              <div className="relative h-[380px] sm:h-[460px] w-full rounded-xl overflow-hidden">
                <img
                  src="/images/founders.jpg"
                  alt="Helena Davonis, Gustavo Luszczuk y Sergio Navarro - Socios Fundadores de Priority Nova"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B17] via-transparent to-transparent opacity-80" />
                
                {/* Overlay Text Inside Image */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#070e1e]/85 backdrop-blur-md border border-white/10">
                  <div className="text-sm font-bold text-white">
                    Helena Davonis • Gustavo Luszczuk • Sergio Navarro
                  </div>
                  <div className="text-xs text-amber-300 font-medium">
                    Socios Fundadores & Directores de Priority Nova
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Glass Badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 hidden sm:flex items-center gap-3 px-4 py-3 rounded-xl bg-[#09152e]/95 border border-amber-400/30 backdrop-blur-xl shadow-2xl"
            >
              <div className="w-9 h-9 rounded-lg bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold">
                ✨
              </div>
              <div>
                <div className="text-xs font-bold text-white">Energía que Transforma</div>
                <div className="text-[10px] text-slate-400">Planificación Patrimonial Integral</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative & Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-4 w-fit">
              <Users className="w-3.5 h-3.5" />
              <span>Nuestra Misión & Visión</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Cambiarle el destino a{' '}
              <span className="gradient-accent">las personas</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
              Brindamos herramientas profesionales de construcción de capital y protegemos el futuro económico de nuestros clientes y colaboradores, no solo en la inversión sino en la formación, la administración, la protección y la transmisión del patrimonio a la siguiente generación.
            </p>

            {/* Testimonial Quote */}
            <div className="p-5 rounded-xl bg-amber-950/20 border-l-4 border-amber-400 border-y border-r border-white/5 mb-8">
              <p className="text-sm italic text-slate-200 leading-relaxed font-light">
                “Ser la mejor opción para nuestros clientes y colaboradores: queremos ser la compañía elegida por nuestra transparencia, efectividad, liderazgo y asesoramiento integral.”
              </p>
              <div className="mt-3 text-xs font-bold text-amber-300">
                — Visión Institucional Priority Nova
              </div>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Cercanía Humana</div>
                  <div className="text-[10px] text-slate-400">Atención personalizada</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Transparencia</div>
                  <div className="text-[10px] text-slate-400">Claridad en cada póliza</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-brand-sky shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Dinamismo</div>
                  <div className="text-[10px] text-slate-400">Energía que transforma</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">Solidez Global</div>
                  <div className="text-[10px] text-slate-400">Zurich, Allianz, SMG</div>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
