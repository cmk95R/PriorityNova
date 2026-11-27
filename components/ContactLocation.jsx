'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

export default function ContactLocation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'Planes de Retiro',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hola Priority Group! Mi nombre es ${formData.name}. Me contacto desde la web por ${formData.interest}. Tel: ${formData.phone}, Email: ${formData.email}. Mensaje: ${formData.message}`
    );
    window.open(`https://wa.me/5491121526450?text=${text}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24 bg-[#070e1e] relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/20 border border-brand-sky/30 text-brand-sky text-xs font-semibold mb-4">
            <span>Canales de Atención</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Coordiná tu Entrevista <span className="gradient-text">Sin Cargo</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Atendemos presencialmente en nuestras oficinas corporativas de CABA o mediante videollamada para clientes de todo el país.
          </p>
        </div>

        {/* 2 Columns: Details & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Details (Left) */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 space-y-6">
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-brand-sky flex items-center justify-center shrink-0 mt-1">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Sede Central CABA</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Av. Roque Sáenz Peña 1119 (Diagonal Norte), Piso 4, Of. 401<br />
                  C1035AAT — Ciudad Autónoma de Buenos Aires
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-brand-sky flex items-center justify-center shrink-0 mt-1">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Línea Telefónica Directa</h4>
                <p className="text-xs text-slate-300 mt-1">
                  +54 11 2152 6450
                </p>
                <span className="text-[10px] text-slate-400">Lunes a Viernes de 9:00 a 18:00 hs</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-brand-sky flex items-center justify-center shrink-0 mt-1">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Correos Oficiales</h4>
                <p className="text-xs text-slate-300 mt-1">
                  info@prioritygroup.com.ar<br />
                  patrimoniales@prioritygroup.com.ar
                </p>
              </div>
            </div>

            {/* Instant WhatsApp Quick Card */}
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-bold text-emerald-300">Asesores en línea</span>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-light">
                ¿Querés una respuesta inmediata? Hablá directamente con nuestro equipo de coordinación por WhatsApp.
              </p>
              <a
                href="https://wa.me/5491121526450?text=Hola%20Priority%20Group,%20quisiera%20asesorarme."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Abrir Chat de WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Form (Right) */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10">
            <h3 className="text-lg font-bold text-white mb-2">
              Solicitud de Diagnóstico Patrimonial
            </h3>
            <p className="text-xs text-slate-300 font-light mb-6">
              Completá tus datos y un planificador financiero se pondrá en contacto para diseñar tu propuesta.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ej: Marcelo Fernández"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">WhatsApp de Contacto *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Ej: +54 9 11 4444 5555"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="tu@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Interés Principal</label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                  >
                    <option value="Planes de Retiro / Jubilación">Planes de Retiro / Jubilación</option>
                    <option value="Protección Familiar / Vida">Protección Familiar / Vida</option>
                    <option value="Seguros Patrimoniales / ART">Seguros Patrimoniales / ART</option>
                    <option value="Canal de Inversiones">Canal de Inversiones</option>
                    <option value="Sumarme como Asesor">Quiero ser Asesor</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Mensaje o Consulta Específica</label>
                <textarea
                  rows="3"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Contanos brevemente qué te gustaría proteger o planificar..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-white text-xs focus:outline-none focus:border-brand-sky focus:ring-1 focus:ring-brand-sky"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Solicitud a un Asesor</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
