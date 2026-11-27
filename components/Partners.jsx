'use client';

import { motion } from 'framer-motion';
import { Shield, Award, Landmark, Building2, Umbrella, CheckCircle } from 'lucide-react';

const partners = [
  { name: 'Zurich International Life', type: 'Vida & Retiro Global', icon: Landmark },
  { name: 'SMG Life & Seguros', type: 'Swiss Medical Group', icon: Shield },
  { name: 'Allianz Argentina', type: 'Líder en Coberturas', icon: Building2 },
  { name: 'Sancor Seguros', type: 'Patrimoniales & Agro', icon: Umbrella },
  { name: 'Seguros SURA', type: 'Soluciones Integrales', icon: Award },
  { name: 'Federación Patronal', type: 'Líder del Mercado Local', icon: CheckCircle },
];

export default function Partners() {
  return (
    <section className="py-12 bg-[#070e1e]/90 border-y border-white/5 relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Alianzas con las aseguradoras más solventes del mercado asegurador argentino y global
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-brand-sky/30 transition-all duration-300 flex flex-col items-center justify-center text-center cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-brand-sky flex items-center justify-center mb-2.5 group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">
                  {partner.name}
                </h4>
                <span className="text-[10px] text-slate-400 mt-0.5">
                  {partner.type}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
