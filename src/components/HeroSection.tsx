import {ArrowUpRight} from 'lucide-react';
import {BUSINESS_INFO} from '../data/serteccom';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({onRequestQuote}: HeroSectionProps) {
  return (
    <section id="inicio" className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-slate-200/80 bg-white/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-sky-700 mb-4 flex flex-wrap items-center gap-2">
                <span>{BUSINESS_INFO.fullName}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-slate-600">Centro, Mérida</span>
              </p>

              <h1
                className="font-bold tracking-tight text-slate-900 text-balance leading-[1.12] mb-5"
                style={{fontSize: 'clamp(2.25rem, 4vw, 3.35rem)'}}
              >
                Reparación de laptops, PC y refacciones en el centro de Mérida
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Atención técnica directa para diagnóstico de fallas, cambio de pantallas,
                bisagras, baterías, cargadores y optimización de equipos en Calle 60 #593.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  Agendar revisión
                </button>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
                >
                  <span>Cómo llegar en Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/hero_serteccom_workshop_1796182530475.jpg"
                alt="Taller técnico Serteccom en Mérida realizando diagnóstico de laptop"
                fallbackTitle="Taller técnico Serteccom Mérida"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Ubicación</p>
            <p className="text-sm font-semibold text-slate-900">
              {BUSINESS_INFO.shortAddress}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">{BUSINESS_INFO.neighborhood}</p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Teléfono y WhatsApp</p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-sm font-semibold text-slate-900 hover:text-sky-700 font-mono tabular-nums transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sky-700 hover:underline underline-offset-2"
              >
                WhatsApp {BUSINESS_INFO.whatsappDisplay}
              </a>
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Especialidad</p>
            <p className="text-sm font-semibold text-slate-900">
              Laptops, PC y Refacciones
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Pantallas, bisagras, baterías y SSD</p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Horario de atención</p>
            <p className="text-sm font-semibold text-slate-900 tabular-nums">
              Lun–Vie 10:00 a.m. – 7:00 p.m.
            </p>
            <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
              Sáb 10:00 a.m. – 3:00 p.m. · Dom cerrado
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
