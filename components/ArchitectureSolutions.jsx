'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, HeartHandshake, Building2, LineChart, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const solutions = [
  {
    id: 'retiro',
    title: 'Planes de Retiro & Jubilación Privada',
    subtitle: 'Tu futuro no se espera, se construye en moneda dura',
    description: 'Constituí un fondo de ahorro sistemático indexado al dólar o inflación con compañías líderes como Zurich. Mantené tu nivel de vida y aprovechá desgravámenes impositivos.',
    image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=800&q=80',
    icon: LineChart,
    badge: 'Beneficio Fiscal AFIP',
    features: [
      'Ahorro capitalizable en USD o pesos ajustables',
      'Deducción de la base imponible de Ganancias',
      'Inembargabilidad de los fondos acumulados',
      'Disponibilidad total o parcial a partir del plazo acordado',
    ],
    waText: 'Hola Priority Group, me gustaría recibir asesoramiento sobre Planes de Retiro y Jubilación Privada.',
  },
  {
    id: 'vida',
    title: 'Protección Familiar & Seguro de Vida',
    subtitle: 'El mayor acto de amor y previsión para los tuyos',
    description: 'Garantizá que tus hijos y tu familia continúen con sus proyectos de vida, educación universitaria y bienestar ante cualquier imprevisto de salud, invalidez o fallecimiento.',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80',
    icon: HeartHandshake,
    badge: 'Protección 360°',
    features: [
      'Planes puros de vida o combinados con ahorro acumulativo',
      'Cobertura ante invalidez total o enfermedades graves',
      'Designación libre de beneficiarios sin juicio sucesorio',
      'Respaldado por Zurich y SMG Life',
    ],
    waText: 'Hola Priority Group, quisiera información sobre Seguros de Vida y Protección Familiar.',
  },
  {
    id: 'patrimonial',
    title: 'Seguros Patrimoniales, Flotas & ART',
    subtitle: 'Blindá los bienes que tanto esfuerzo te costó conseguir',
    description: 'Optimizá las pólizas de tu auto, hogar, comercio y empresa. Gestionamos convenios corporativos con las aseguradoras líderes logrando tarifas altamente competitivas.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    icon: Building2,
    badge: 'Reducción de Costos',
    features: [
      'Automotor (terceros, todo riesgo, flotas empresariales)',
      'Hogar, Incendio, Todo Riesgo Operativo y Cauciones',
      'ART y Accidentes Personales con convenios preferenciales',
      'Gestión ágil de siniestros y reclamos de terceros',
    ],
    waText: 'Hola Priority Group, quisiera cotizar Seguros Patrimoniales o ART para mi empresa.',
  },
  {
    id: 'inversiones',
    title: 'Canal de Inversiones & Planificación',
    subtitle: 'Gestión profesional de capital en mercados globales',
    description: 'Asesoramiento personalizado según tu perfil de inversor para proteger tu poder adquisitivo y diversificar estratégicamente tu patrimonio local e internacional.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80',
    icon: ShieldCheck,
    badge: 'Confidencialidad AAA',
    features: [
      'Diagnóstico patrimonial y perfilado de riesgo integral',
      'Plataformas internacionales de custodia de capital',
      'Estrategias de transmisión patrimonial sucesoria',
      'Atención discreta con asesores certificados de alta gama',
    ],
    waText: 'Hola Priority Group, deseo conocer el Canal de Inversiones y Planificación Patrimonial.',
  },
];

export default function ArchitectureSolutions() {
  return (
    <section id="soluciones" className="py-24 bg-[#070e1e] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-brand-sky text-xs font-semibold mb-4">
            <span>Pilares de Valor</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Arquitectura Financiera{' '}
            <span className="gradient-text">Múltiple</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Una metodología probada durante más de 15 años para proteger, optimizar y hacer crecer el patrimonio familiar y empresarial.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-white/10 group flex flex-col"
              >
                {/* Card Image Banner with Tech Overlay */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b3a] via-[#0d1b3a]/40 to-transparent" />
                  
                  {/* Floating Badges over Image */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/80 backdrop-blur-md text-white border border-white/20 shadow-md">
                      {item.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-brand-blue text-white flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-brand-sky font-medium">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <p className="text-sm text-slate-300 leading-relaxed mb-6 font-light">
                    {item.description}
                  </p>

                  {/* Bullet points */}
                  <div className="space-y-2.5 mb-8">
                    {item.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* WhatsApp CTA for this specific solution */}
                  <a
                    href={`https://wa.me/5491121526450?text=${encodeURIComponent(item.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full p-3.5 rounded-xl bg-white/[0.04] hover:bg-brand-blue/20 border border-white/10 hover:border-brand-sky/40 text-slate-200 hover:text-white transition-all text-xs font-bold group/btn"
                  >
                    <span>Consultar por este plan con un especialista</span>
                    <ArrowUpRight className="w-4 h-4 text-brand-sky group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
