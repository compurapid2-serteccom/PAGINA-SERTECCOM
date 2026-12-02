import {ArrowRight} from 'lucide-react';
import {SERVICES} from '../data/serteccom';
import {ResilientImage} from './ResilientImage';

interface ServicesSectionProps {
  onSelectTopic: (topic: string) => void;
}

export function ServicesSection({onSelectTopic}: ServicesSectionProps) {
  const [primaryService, screenService, partsService, maintenanceService] = SERVICES;

  return (
    <section id="servicios" className="py-16 sm:py-20 bg-transparent border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-sky-700 mb-2">
            Servicios técnicos en taller
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Soluciones prácticas para devolverle vida útil a tu computadora
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01. Featured 2-column card */}
          <article className="lg:col-span-12 bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
                  {primaryService.number} {primaryService.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {primaryService.summary}
                </p>
                <ul className="space-y-2 text-sm text-slate-700 mb-6 border-t border-slate-100 pt-5">
                  {primaryService.details.map((detail) => (
                    <li key={detail} className="flex items-baseline gap-2">
                      <span aria-hidden="true" className="text-sky-700 font-semibold">—</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onSelectTopic(primaryService.title)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
                >
                  <span>Solicitar diagnóstico</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {primaryService.image && (
              <div className="lg:col-span-6 min-h-[240px] lg:min-h-[320px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200">
                <ResilientImage
                  src={primaryService.image}
                  alt={primaryService.imageAlt || primaryService.title}
                  fallbackTitle={primaryService.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </article>

          {/* 02. Screen & Hinges */}
          <article className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
            <div>
              {screenService.image && (
                <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <ResilientImage
                    src={screenService.image}
                    alt={screenService.imageAlt || screenService.title}
                    fallbackTitle={screenService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 sm:p-7">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight mb-2.5">
                  {screenService.number} {screenService.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                  {screenService.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  {screenService.details.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 pt-2">
              <button
                type="button"
                onClick={() => onSelectTopic(screenService.title)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
              >
                <span>Cotizar pantalla o bisagras</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 03. Parts & Chargers */}
          <article className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
            <div>
              {partsService.image && (
                <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <ResilientImage
                    src={partsService.image}
                    alt={partsService.imageAlt || partsService.title}
                    fallbackTitle={partsService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 sm:p-7">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight mb-2.5">
                  {partsService.number} {partsService.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                  {partsService.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  {partsService.details.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 pt-2">
              <button
                type="button"
                onClick={() => onSelectTopic(partsService.title)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
              >
                <span>Consultar existencias</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 04. Typographic card for Thermal Maintenance & SSD Upgrade */}
          <article className="lg:col-span-12 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight mb-2">
                {maintenanceService.number} {maintenanceService.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-3">
                {maintenanceService.summary}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                {maintenanceService.details.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onSelectTopic(maintenanceService.title)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <span>Cotizar mantenimiento o SSD</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
