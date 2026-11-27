import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#030712] border-t border-white/5 py-14 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 shadow-md flex items-center justify-center shrink-0">
                <img src="/images/prioritynova-logo.jpg" alt="Priority Nova Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-black text-white tracking-tight">PRIORITY</span>
                  <span className="text-lg font-light text-amber-400 tracking-wider">NOVA</span>
                </div>
                <span className="text-[9px] uppercase tracking-widest text-slate-400">Energía que transforma</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed font-light">
              Consultora en Planificación Financiera y broker de seguros. Brindamos herramientas de construcción de capital, retiro y protección familiar con el respaldo de las compañías líderes del mundo.
            </p>
          </div>

          {/* Col 1 */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Soluciones</h4>
            <ul className="space-y-2">
              <li><a href="#soluciones" className="hover:text-amber-400 transition-colors">Planes de Retiro</a></li>
              <li><a href="#soluciones" className="hover:text-amber-400 transition-colors">Protección Familiar</a></li>
              <li><a href="#soluciones" className="hover:text-amber-400 transition-colors">Seguros Patrimoniales</a></li>
              <li><a href="#soluciones" className="hover:text-amber-400 transition-colors">ART & Empresas</a></li>
              <li><a href="#soluciones" className="hover:text-amber-400 transition-colors">Canal de Inversiones</a></li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Compañía</h4>
            <ul className="space-y-2">
              <li><a href="#trayectoria" className="hover:text-amber-400 transition-colors">Quiénes Somos</a></li>
              <li><a href="#carrera" className="hover:text-amber-400 transition-colors">Carrera de Asesor</a></li>
              <li><a href="#redes" className="hover:text-amber-400 transition-colors">Comunidad en Redes</a></li>
              <li><a href="#simulador" className="hover:text-amber-400 transition-colors">Simulador Online</a></li>
              <li><a href="#contacto" className="hover:text-amber-400 transition-colors">Oficinas CABA</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Redes Oficiales</h4>
            <ul className="space-y-2">
              <li><a href="https://www.instagram.com/prioritynova/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram @prioritynova</a></li>
              <li><a href="https://www.linkedin.com/company/prioritynova-consultora/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn Priority Nova</a></li>
              <li><a href="https://www.facebook.com/PriorityGroupConsultora" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a></li>
              <li><a href="mailto:info@prioritygroup.com.ar" className="hover:text-white transition-colors">info@prioritygroup.com.ar</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Priority Nova (Priority Group S.R.L.) — Todos los derechos reservados. Av. Roque Sáenz Peña 1119, CABA.
          </div>
          <div>
            Inscriptos formalmente ante la Superintendencia de Seguros de la Nación (SSN).
          </div>
        </div>

      </div>
    </footer>
  );
}
