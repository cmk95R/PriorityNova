'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenCareerModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#070e1e]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo with Real Priority Nova Branding */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-white p-1 shadow-lg shadow-blue-500/25 group-hover:shadow-amber-500/30 transition-all duration-300 flex items-center justify-center overflow-hidden">
                <img
                  src="/images/prioritynova-logo.jpg"
                  alt="Priority Nova Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-black tracking-tight text-white">PRIORITY</span>
                <span className="text-xl font-light text-amber-400 tracking-wider">NOVA</span>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-300 -mt-0.5">
                Energía que Transforma
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#soluciones" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Soluciones
            </a>
            <a href="#simulador" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <span>Simulador</span>
              <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded-md bg-blue-500/20 text-brand-sky border border-brand-sky/20">
                Predictivo
              </span>
            </a>
            <a href="#trayectoria" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Quiénes Somos
            </a>
            <a href="#redes" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Comunidad & Redes
            </a>
            <a href="#carrera" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1">
              <span>Carrera de Asesor</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            </a>
            <a href="#contacto" className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors">
              Contacto
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#simulador"
              className="text-xs font-semibold px-4 py-2.5 rounded-lg border border-slate-700/80 text-slate-200 hover:border-amber-400/60 hover:text-white transition-all bg-white/[0.03]"
            >
              Diagnóstico Online
            </a>
            <a
              href="https://wa.me/5491121526450?text=Hola%20Priority%20Nova,%20quisiera%20asesorarme%20sobre%20planificaci%C3%B3n%20financiera."
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>WhatsApp Directo</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-800/60 border border-slate-700 text-slate-200"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[76px] z-40 bg-[#070e1e]/98 backdrop-blur-2xl border-b border-white/10 p-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              <a
                href="#soluciones"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 py-2 border-b border-slate-800"
              >
                Soluciones
              </a>
              <a
                href="#simulador"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 py-2 border-b border-slate-800 flex justify-between"
              >
                <span>Simulador de Retiro</span>
                <span className="text-xs bg-blue-500/30 text-brand-sky px-2 py-0.5 rounded">Calculá hoy</span>
              </a>
              <a
                href="#trayectoria"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 py-2 border-b border-slate-800"
              >
                Quiénes Somos & Trayectoria
              </a>
              <a
                href="#redes"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 py-2 border-b border-slate-800"
              >
                Comunidad en Redes (@prioritynova)
              </a>
              <a
                href="#carrera"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-amber-300 py-2 border-b border-slate-800"
              >
                Sumate como Asesor (Think Big)
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 py-2 border-b border-slate-800"
              >
                Contacto CABA
              </a>

              <a
                href="https://wa.me/5491121526450?text=Hola%20Priority%20Nova,%20quisiera%20asesorarme."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-500 font-semibold text-white"
              >
                <MessageCircle className="w-5 h-5" />
                Contactar por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
