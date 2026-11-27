'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, ArrowRight, Sparkles, TrendingUp, DollarSign, Calendar, ShieldCheck, Zap } from 'lucide-react';

export default function InteractiveSimulator() {
  const [goal, setGoal] = useState('retiro');
  const [age, setAge] = useState(32);
  const [monthlyAmount, setMonthlyAmount] = useState(200);
  const [currency, setCurrency] = useState('USD');

  // Calculation parameters
  const targetAge = 65;
  const years = Math.max(5, targetAge - age);
  const totalMonths = years * 12;
  const annualRate = 0.055; // 5.5% conservative index return
  const monthlyRate = annualRate / 12;

  // Compound future value
  const calculations = useMemo(() => {
    const totalInvested = monthlyAmount * totalMonths;
    const futureValue = monthlyAmount * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
    const compoundGrowth = Math.max(0, futureValue - totalInvested);
    const estimatedMonthlyPension = (futureValue * 0.05) / 12; // 5% rule safe withdrawal

    return {
      years,
      totalInvested: Math.round(totalInvested),
      futureValue: Math.round(futureValue),
      compoundGrowth: Math.round(compoundGrowth),
      estimatedMonthlyPension: Math.round(estimatedMonthlyPension),
    };
  }, [age, monthlyAmount, totalMonths, monthlyRate, years]);

  const whatsappMessage = useMemo(() => {
    const goalName = {
      retiro: 'Plan de Retiro y Jubilación Privada',
      vida: 'Protección Familiar y Seguro de Vida',
      ahorro: 'Ahorro para Proyectos / Hijos',
      patrimonial: 'Seguros Patrimoniales / ART',
    }[goal] || 'Planificación Financiera';

    const text = `Hola Priority Group, estuve utilizando su simulador tecnológico web. Tengo ${age} años, me interesa el objetivo "${goalName}" con un aporte proyectado de ${currency} ${monthlyAmount} mensuales (${calculations.years} años de proyección). ¿Podemos coordinar una entrevista de diagnóstico personalizada sin cargo?`;
    return encodeURIComponent(text);
  }, [age, goal, currency, monthlyAmount, calculations.years]);

  return (
    <section id="simulador" className="py-24 relative overflow-hidden bg-[#050B17]">
      {/* Background Tech Elements */}
      <div className="absolute inset-0 tech-grid-bg opacity-70" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-blue/15 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/20 border border-brand-sky/30 text-brand-sky text-xs font-semibold mb-4">
            <Calculator className="w-3.5 h-3.5 text-cyan-400" />
            <span>Simulador Financiero Predictivo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Proyectá el poder del{' '}
            <span className="gradient-text">interés compuesto</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Descubrí cómo pequeños aportes mensuales sistemáticos se multiplican en el tiempo gracias al rendimiento de aseguradoras de primer nivel y ventajas impositivas.
          </p>
        </div>

        {/* Interactive Dashboard Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Panel (Left) */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-6">
            
            {/* Currency Selector */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs font-semibold text-slate-300">Moneda del Plan:</span>
              <div className="flex bg-slate-800/80 p-1 rounded-lg border border-slate-700">
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                    currency === 'USD' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Dólares (USD)
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('ARS')}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                    currency === 'ARS' ? 'bg-brand-blue text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Pesos (ARS)
                </button>
              </div>
            </div>

            {/* Goal Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Objetivo Financiero
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'retiro', label: 'Jubilación Privada' },
                  { id: 'vida', label: 'Protección Familiar' },
                  { id: 'ahorro', label: 'Ahorro / Proyectos' },
                  { id: 'patrimonial', label: 'Bienes / ART' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGoal(item.id)}
                    className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${
                      goal === item.id
                        ? 'bg-blue-600/30 border-brand-sky text-white shadow-md shadow-blue-500/20'
                        : 'bg-slate-900/40 border-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Age Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Tu Edad Actual
                </label>
                <span className="text-base font-extrabold text-brand-sky bg-blue-500/10 px-2.5 py-0.5 rounded-md border border-blue-500/20">
                  {age} años
                </span>
              </div>
              <input
                type="range"
                min="18"
                max="60"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-blue"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>18 años</span>
                <span>Horizonte: {calculations.years} años de ahorro</span>
                <span>60 años</span>
              </div>
            </div>

            {/* Monthly Contribution Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Aporte Mensual Estimado
                </label>
                <span className="text-base font-extrabold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                  {currency === 'USD' ? `U$S ${monthlyAmount}` : `$ ${monthlyAmount * 1200}`}
                </span>
              </div>
              <input
                type="range"
                min={currency === 'USD' ? 50 : 50}
                max={currency === 'USD' ? 1000 : 1000}
                step={currency === 'USD' ? 25 : 50}
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>{currency === 'USD' ? 'U$S 50/mes' : 'Mínimo'}</span>
                <span>Aporte 100% flexible</span>
                <span>{currency === 'USD' ? 'U$S 1.000/mes' : 'Máximo'}</span>
              </div>
            </div>

            {/* AFIP Tax Benefit Box */}
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
              <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-300">
                <span className="font-bold text-amber-300">Ahorro Fiscal en Argentina:</span> Este aporte es deducible del Impuesto a las Ganancias en pólizas de Retiro y Vida con Ahorro.
              </div>
            </div>

          </div>

          {/* Results Display Screen (Right) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Primary Grand Result Card */}
            <motion.div
              layout
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-brand-sky/30 shadow-2xl relative overflow-hidden bg-gradient-to-br from-[#0c1f44]/90 to-[#07132c]/90"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                <TrendingUp className="w-36 h-36 text-brand-sky" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-sky flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Capital Estimado Acumulado a los 65 años
                </span>
                <span className="text-[11px] font-semibold text-slate-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                  Tasa neta proyectada 5.5% anual
                </span>
              </div>

              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-2">
                {currency === 'USD' 
                  ? `U$S ${calculations.futureValue.toLocaleString()}` 
                  : `$ ${(calculations.futureValue * 1200).toLocaleString()}`}
              </div>

              <p className="text-xs sm:text-sm text-slate-300 mb-8 max-w-xl">
                Al retirarte habrás construido un patrimonio sólido para garantizar tu calidad de vida sin depender del sistema previsional público.
              </p>

              {/* Sub Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                  <span className="text-[11px] text-slate-400 block mb-1">Aportes Propios Acumulados</span>
                  <span className="text-lg font-bold text-slate-200">
                    {currency === 'USD' ? `U$S ${calculations.totalInvested.toLocaleString()}` : `$ ${(calculations.totalInvested * 1200).toLocaleString()}`}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-brand-sky/20">
                  <span className="text-[11px] text-brand-sky block mb-1">Ganancia por Interés Compuesto</span>
                  <span className="text-lg font-bold text-cyan-300">
                    {currency === 'USD' ? `+U$S ${calculations.compoundGrowth.toLocaleString()}` : `+$ ${(calculations.compoundGrowth * 1200).toLocaleString()}`}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-emerald-500/20">
                  <span className="text-[11px] text-emerald-400 block mb-1">Renta Mensual Pasiva Estimada</span>
                  <span className="text-lg font-bold text-emerald-300">
                    {currency === 'USD' ? `U$S ${calculations.estimatedMonthlyPension.toLocaleString()}/mes` : `$ ${(calculations.estimatedMonthlyPension * 1200).toLocaleString()}/mes`}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4">
                <a
                  href={`https://wa.me/5491121526450?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Solicitar este Plan con un Asesor</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="text-[11px] text-slate-400 text-center sm:text-left">
                  Asesoramiento confidencial y sin costo con brokers matriculados.
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
