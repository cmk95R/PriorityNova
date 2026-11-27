'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, ArrowUpRight, Sparkles, Heart, MessageCircle, Users, CheckCircle2 } from 'lucide-react';

const educationalPosts = [
  {
    image: '/images/nova/post-inversion.jpg',
    title: '¿Cuál es la mejor inversión?',
    category: 'Estrategia Patrimonial',
    caption: 'La que tiene sentido para tu objetivo. Analizamos Liquidez, Riesgo, Plazo y tu meta personal.',
  },
  {
    image: '/images/nova/post-postergar.jpg',
    title: 'Postergar también es una decisión',
    category: 'Mentalidad Financiera',
    caption: 'Planificar empieza por entender qué querés construir. El tiempo es el mayor multiplicador del interés compuesto.',
  },
  {
    image: '/images/nova/post-dinero.jpg',
    title: 'Funciones del Dinero',
    category: 'Arquitectura de Capital',
    caption: 'No todo el dinero debe cumplir la misma función: organizá entre Respaldo, Objetivos a mediano plazo y Crecimiento a largo plazo.',
  },
  {
    image: '/images/nova/post-familia.jpg',
    title: 'Protección Familiar',
    category: 'Seguros de Vida',
    caption: '4 razones clave para proteger lo que más valorás y dejar un legado sin complicaciones sucesorias.',
  },
  {
    image: '/images/nova/post-fiscal.jpg',
    title: 'Beneficios Fiscales AFIP',
    category: 'Impuestos & Ganancias',
    caption: 'Aprovechá la ley para deducir tus aportes de retiro y vida de la base imponible de Ganancias.',
  },
];

const teamMoments = [
  {
    image: '/images/nova/team-selfie.jpg',
    title: 'Comunidad & Energía en Equipo',
    description: 'Encuentro semanal del equipo en las oficinas de CABA con Sergio Navarro.',
    tag: 'Cultura Nova',
  },
  {
    image: '/images/nova/team-convention.jpg',
    title: 'Convención de Planificadores',
    description: 'Más de 40 asesores capacitándose en las últimas tendencias aseguradoras.',
    tag: 'Masterclass',
  },
  {
    image: '/images/nova/team-coworking.jpg',
    title: 'Coworking Activo Diagonal Norte',
    description: 'Espacio colaborativo de trabajo, mentoría cruzada y mate compartido.',
    tag: 'Día a Día',
  },
  {
    image: '/images/nova/team-zurich.jpg',
    title: 'Alianza Estratégica con Zurich',
    description: 'Celebración y cierre de trimestre junto a directivos de Zurich Seguros.',
    tag: 'Partners',
  },
  {
    image: '/images/nova/helena-presentation.jpg',
    title: 'Capacitación Híbrida Nacional',
    description: 'Helena Davonis coordinando formación en vivo para asesores de todo el país.',
    tag: 'Academia Priority',
  },
];

export default function SocialFeedGallery() {
  const [activeTab, setActiveTab] = useState('posts');
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="redes" className="py-24 bg-[#050B17] relative border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-r from-blue-600/15 via-amber-500/10 to-transparent blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Contenido Real Extraído de @prioritynova</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Nuestra comunidad en{' '}
              <span className="gradient-accent">movimiento</span>
            </h2>
            <p className="text-slate-300 text-sm font-light mt-2 max-w-xl">
              Educación financiera práctica, backstage de nuestras convenciones y la energía que transforma la carrera de decenas de asesores en Argentina.
            </p>
          </div>

          {/* Tab Filter Switcher */}
          <div className="flex bg-slate-900/80 p-1.5 rounded-xl border border-white/10 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('posts')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'posts'
                  ? 'bg-brand-blue text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Cápsulas Financieras (IG)
            </button>
            <button
              onClick={() => setActiveTab('team')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'team'
                  ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Equipo & Convenciones
            </button>
          </div>
        </div>

        {/* Content Tabs */}
        <AnimatePresence mode="wait">
          {activeTab === 'posts' ? (
            <motion.div
              key="posts"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
            >
              {educationalPosts.map((post, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedImage(post.image)}
                  className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/40 transition-all duration-300 group cursor-pointer flex flex-col hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#070e1e]/85 backdrop-blur-md text-amber-300 border border-amber-400/20">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1 justify-between bg-slate-900/60">
                    <div>
                      <h4 className="text-xs font-bold text-white mb-1.5 group-hover:text-amber-300 transition-colors">
                        {post.title}
                      </h4>
                      <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed font-light">
                        {post.caption}
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
                      <span>Ver post completo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="team"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {teamMoments.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedImage(item.image)}
                  className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-brand-sky/40 transition-all duration-300 group cursor-pointer flex flex-col hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div className="relative h-60 w-full overflow-hidden bg-slate-950">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#070e1e]/85 backdrop-blur-md text-brand-sky border border-blue-400/20">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1 justify-between bg-slate-900/60">
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1 group-hover:text-brand-sky transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Diagonal Norte • CABA</span>
                      <ArrowUpRight className="w-4 h-4 text-brand-sky" />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live Social Banner CTAs */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-950/50 via-slate-900/80 to-amber-950/40 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shrink-0 shadow-lg flex items-center justify-center">
              <img src="/images/prioritynova-logo.jpg" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-white">Seguí el día a día de Priority Nova</span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-300">En Vivo</span>
              </div>
              <p className="text-xs text-slate-300 font-light mt-0.5">
                Compartimos contenido constante sobre planificación financiera, tips para inversores y búsquedas laborales activas.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href="https://www.instagram.com/prioritynova/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white text-xs font-bold shadow-lg hover:opacity-95 transition-all"
            >
              <span>@prioritynova</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://www.linkedin.com/company/prioritynova-consultora/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-bold shadow-lg transition-all"
            >
              <span>LinkedIn Feed</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>

      {/* Lightbox Modal for enlarged image */}
      <AnimatePresence>
        {selectedImage && (
          <div
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl max-h-[90vh] rounded-2xl overflow-hidden border border-white/20 shadow-2xl"
            >
              <img src={selectedImage} alt="Post" className="w-full h-auto object-contain max-h-[85vh]" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
