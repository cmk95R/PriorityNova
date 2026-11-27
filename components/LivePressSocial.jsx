'use client';

import { motion } from 'framer-motion';
import { Newspaper, ArrowUpRight, Share2 } from 'lucide-react';

export default function LivePressSocial() {
  return (
    <section className="py-20 bg-[#050B17] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Press Coverage Box */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-widest">
                <Newspaper className="w-4 h-4" />
                <span>Revista Noticias • Editorial Perfil</span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">Empresas & Protagonistas</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 leading-snug">
              “PRIORITY GROUP / NOVA: Asesoramiento a la medida de cada hogar argentino”
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mb-6">
              Artículo central sobre cómo la consultora liderada por Helena Davonis, Gustavo Luszczuk y Sergio Navarro acerca herramientas de educación financiera, planes de retiro y seguros de vida a la clase media y empresas en Argentina.
            </p>

            <a
              href="https://noticias.perfil.com/noticias/empresas-y-protagonistas/priority-group-asesoramiento-a-la-medida-de-cada-hogar-argentino.phtml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-white transition-colors"
            >
              <span>Leer artículo completo en Noticias Perfil</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Live Social Channels */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-widest mb-3">
                <Share2 className="w-4 h-4" />
                <span>Canales Oficiales</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Conectá con Priority Nova
              </h3>
              <p className="text-xs text-slate-300 font-light mb-6">
                Accedé a contenido educativo diario sobre finanzas, cápsulas de planificación de retiro y convocatorias para nuevos asesores.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="https://www.instagram.com/prioritynova/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#E4405F]/50 text-slate-200 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#E4405F]/20 text-[#E4405F] flex items-center justify-center">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#E4405F] transition-colors">Instagram Oficial</div>
                    <div className="text-[10px] text-slate-400">@prioritynova</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </a>

              <a
                href="https://www.linkedin.com/company/prioritynova-consultora/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#0A66C2]/50 text-slate-200 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0A66C2]/20 text-[#0A66C2] flex items-center justify-center font-bold">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.77v8.37H6.46v-8.37M7.85 6.46a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/></svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#0A66C2] transition-colors">LinkedIn Institucional</div>
                    <div className="text-[10px] text-slate-400">Priority Nova (930+ seguidores)</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </a>

              <a
                href="https://www.facebook.com/PriorityGroupConsultora"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#1877F2]/50 text-slate-200 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#1877F2]/20 text-[#1877F2] flex items-center justify-center">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#1877F2] transition-colors">Facebook Page</div>
                    <div className="text-[10px] text-slate-400">@PriorityGroupConsultora</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
