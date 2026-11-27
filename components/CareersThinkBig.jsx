'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Briefcase, GraduationCap, DollarSign, Clock, Users } from 'lucide-react';

export default function CareersThinkBig({ onOpenModal }) {
  return (
    <section id="carrera" className="py-24 bg-[#070e1e] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-amber-500/10 blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Box with 2 Columns */}
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: Team Photos Grid / Collage */}
            <div className="lg:col-span-6 relative min-h-[420px] lg:min-h-[520px] p-4 sm:p-6 flex flex-col justify-between bg-slate-950/40">
              <div className="grid grid-cols-2 gap-3 h-full">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 h-52 sm:h-60 group">
                  <img
                    src="/images/nova/team-selfie.jpg"
                    alt="Equipo en reunión con Sergio Navarro"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                    Reunión Semanal
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-white/10 h-52 sm:h-60 group">
                  <img
                    src="/images/nova/team-convention.jpg"
                    alt="Convención con más de 40 asesores"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                    Auditorio +40 Asesores
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-white/10 h-44 sm:h-52 group">
                  <img
                    src="/images/nova/team-coworking.jpg"
                    alt="Coworking en Diagonal Norte"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                    Coworking CABA
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-white/10 h-44 sm:h-52 group">
                  <img
                    src="/images/nova/team-zurich.jpg"
                    alt="Evento y Alianza con Zurich Seguros"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                    Alianza Zurich
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Recruitment Details */}
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-4 w-fit">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Oportunidad Profesional • THINK BIG</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight mb-4">
                Desarrollá tu carrera con{' '}
                <span className="gradient-accent">Priority Nova</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light mb-8">
                Buscamos personas con empuje comercial y visión de futuro. En Priority Nova te acompañamos con formación continua, coaching directo de los fundadores y convenios con las aseguradoras líderes para que construyas tu propio negocio de asesoramiento patrimonial.
              </p>

              {/* Perks Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <GraduationCap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Academia Priority</h4>
                    <p className="text-[11px] text-slate-400">Entrenamiento continuo en ventas consultivas y finanzas</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <DollarSign className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Ingresos sin Techo</h4>
                    <p className="text-[11px] text-slate-400">Comisiones atractivas en USD y cartera acumulativa</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <Clock className="w-5 h-5 text-brand-sky shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Flexibilidad Total</h4>
                    <p className="text-[11px] text-slate-400">Manejá tus propios horarios y modalidad híbrida</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <Users className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Cultura de Equipo</h4>
                    <p className="text-[11px] text-slate-400">Mentoría directa de los socios fundadores</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Postularme como Asesor / Enviar CV</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
