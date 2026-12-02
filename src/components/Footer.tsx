import {BUSINESS_INFO} from '../data/serteccom';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <img
            src="/assets/aistudio/wr_a46386ed.png"
            alt={BUSINESS_INFO.brand}
            referrerPolicy="no-referrer"
            className="h-6 w-auto object-contain mb-2"
          />
          <p className="text-sm text-slate-600">{BUSINESS_INFO.fullName}</p>
          <p className="text-xs text-slate-500 mt-1">
            {BUSINESS_INFO.shortAddress}, {BUSINESS_INFO.neighborhood}
          </p>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Lun–Vie 10:00 a.m. – 7:00 p.m. · Sáb 10:00 a.m. – 3:00 p.m. · Dom cerrado
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-2 text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-5">
            <a href="#servicios" className="hover:text-slate-900 transition-colors">
              Servicios
            </a>
            <a href="#refacciones" className="hover:text-slate-900 transition-colors">
              Refacciones
            </a>
            <a href="#ubicacion" className="hover:text-slate-900 transition-colors">
              Ubicación
            </a>
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-emerald-700 hover:text-emerald-800 transition-colors"
            >
              WhatsApp {BUSINESS_INFO.whatsappDisplay}
            </a>
          </div>
          <p className="text-xs text-slate-400">
            © {year} {BUSINESS_INFO.brand} Mérida. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
