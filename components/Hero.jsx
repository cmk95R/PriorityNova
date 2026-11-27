'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Sparkles, ArrowRight, CheckCircle2, Lock, ArrowUpRight, Zap } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden tech-grid-bg">
      {/* Background Animated Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-brand-blue/25 via-amber-500/15 to-transparent blur-[140px] pointer-events-none rounded-full animate-pulse-slow" />
      <div className="absolute -bottom-20 -left-20 w-[450px] h-[450px] bg-amber-500/10 blur-[150px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Kinetic Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-6 shadow-inner">
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>Priority Nova • Energía que Transforma</span>
              <span className="text-slate-500">|</span>
              <span className="text-brand-sky font-bold">
                Consultoría Patrimonial
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12] mb-6">
              El futuro financiero de tu familia no se espera.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500">
                Se construye.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-slate-300 leading-relaxed max-w-xl mb-8 font-light">
              Somos una consultora en Planificación Financiera que busca dejarte siempre un paso más cerca de cumplir tus sueños. Planes de retiro en moneda dura, seguros de vida con ahorro y resguardo de capital con aseguradoras líderes mundiales.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-12">
              <a
                href="#simulador"
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 text-white font-bold text-sm shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Simular Mi Plan de Retiro</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://wa.me/5491121526450?text=Hola%20Priority%20Nova,%20quisiera%20asesorarme%20sobre%20planificaci%C3%B3n%20financiera."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 font-semibold text-sm hover:bg-white/[0.08] hover:border-amber-400/40 hover:text-white transition-all backdrop-blur-md"
              >
                <span>Agendar Asesoría Sin Cargo</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Trust Metrics Counter */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 w-full max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-baseline">
                  +15 <span className="text-amber-400 text-lg ml-0.5">Años</span>
                </div>
                <div className="text-xs text-slate-400 mt-1 font-medium">Trayectoria probada</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  +1.500
                </div>
                <div className="text-xs text-slate-400 mt-1 font-medium">Familias aseguradas</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight flex items-center gap-1">
                  100%
                </div>
                <div className="text-xs text-slate-400 mt-1 font-medium">A medida & confidencial</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-Tech Glass Graphic & Interactive Preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            {/* Ambient Background Box Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500 via-blue-600 to-indigo-600 opacity-25 blur-xl animate-glow" />

            {/* Main Interactive Card */}
            <div className="relative glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/15 overflow-hidden">
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 shadow-md shrink-0">
                    <img src="/images/prioritynova-logo.jpg" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">Priority Nova</h3>
                    <p className="text-[11px] text-amber-300 font-medium">Energía que Transforma</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Certificado
                </span>
              </div>

              {/* Graphic Metric View */}
              <div className="my-6 p-4 rounded-xl bg-[#09152e]/80 border border-blue-500/20">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs text-slate-400">Fondo de Retiro Proyectado (Edad 65)</span>
                  <span className="text-xs font-bold text-emerald-400">+5.5% Tasa Anual Neta</span>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-baseline gap-2">
                  <span>U$S 184.500</span>
                  <span className="text-xs text-slate-400 font-normal">capital acumulado</span>
                </div>
                
                {/* Visual Progress Bar */}
                <div className="w-full bg-slate-800 rounded-full h-2 mt-4 overflow-hidden p-[1px]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "75%" }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400 rounded-full"
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                  <span>Aportes acumulados: U$S 54.000</span>
                  <span className="text-amber-300 font-semibold">Interés Compuesto: +U$S 130.500</span>
                </div>
              </div>

              {/* Feature Points inside card */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Deducción impositiva directa en Ganancias (Ley AFIP)</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Inembargabilidad y custodia en aseguradoras AAA internacionales</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-200">
                  <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Transferencia sucesoria directa sin entrar en juicio de sucesión</span>
                </div>
              </div>

              {/* Card Footer Button */}
              <a
                href="#simulador"
                className="w-full py-3 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/30 text-amber-200 font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <span>Probar el Simulador Completo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Floating Mini Badge with Team Selfie preview */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#09152e]/95 border border-white/15 backdrop-blur-xl shadow-2xl"
            >
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-amber-400/40">
                <img src="/images/nova/team-selfie.jpg" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">+50 Asesores Activos</div>
                <div className="text-[10px] text-amber-300">Oficinas CABA • Diagonal Norte</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
