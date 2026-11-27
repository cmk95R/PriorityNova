'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#070e1e]/90 text-white text-xs font-semibold border border-emerald-500/30 backdrop-blur-md shadow-2xl"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>¿Consultas? Hablá con un asesor</span>
      </motion.div>

      {/* Pulsing Button */}
      <a
        href="https://wa.me/5491121526450?text=Hola%20Priority%20Group,%20quisiera%20asesorarme%20sobre%20planificaci%C3%B3n%20financiera."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp"
        className="relative group w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-25 group-hover:opacity-40" />
        <MessageCircle className="w-7 h-7 fill-white/20" />
      </a>
    </div>
  );
}
