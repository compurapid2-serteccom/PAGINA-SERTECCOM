import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {
  PART_CATEGORIES,
  PartCategory,
  SPARE_PARTS,
  TRUST_COMMITMENTS,
} from '../data/serteccom';

interface CatalogSectionProps {
  onSelectPart: (partLabel: string) => void;
}

export function CatalogSection({onSelectPart}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PartCategory>('Todas');

  const filteredParts =
    activeCategory === 'Todas'
      ? SPARE_PARTS
      : SPARE_PARTS.filter((part) => part.category === activeCategory);

  return (
    <section id="refacciones" className="py-16 sm:py-20 bg-white/75 border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-700 mb-2">
              Refacciones y componentes
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Piezas clave para laptop listas para instalar o llevar
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar refacciones por categoría"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {PART_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredParts.map((part) => (
            <article
              key={part.id}
              className="border border-slate-200 rounded-xl p-6 flex flex-col justify-between bg-slate-50/50 hover:bg-white transition-colors"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  {part.category}
                </p>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-2">
                  {part.name}
                </h3>
                <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                  {part.specs}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {part.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() => onSelectPart(part.inquiryLabel)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 rounded"
                >
                  <span>Consultar disponibilidad</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Adjacent proof / work guarantee strip */}
        <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRUST_COMMITMENTS.map((item, index) => (
            <div key={item.title}>
              <p className="text-xs font-mono text-slate-400 tabular-nums mb-1.5">
                0{index + 1}
              </p>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
