import {useEffect, useState, FormEvent} from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {BUSINESS_INFO} from '../data/serteccom';

interface ContactLocationSectionProps {
  selectedTopic: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  device?: string;
}

export function ContactLocationSection({selectedTopic}: ContactLocationSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [device, setDevice] = useState('');
  const [topic, setTopic] = useState('Diagnóstico y reparación de laptop o PC');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setTopic(selectedTopic);
      setSubmitted(false);
    }
  }, [selectedTopic]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      'Hola Serteccom Mérida, me gustaría solicitar información:',
      name.trim() ? `Nombre: ${name.trim()}` : '',
      phone.trim() ? `Teléfono: ${phone.trim()}` : '',
      device.trim() ? `Equipo: ${device.trim()}` : '',
      topic.trim() ? `Motivo: ${topic.trim()}` : '',
      details.trim() ? `Detalles: ${details.trim()}` : '',
    ].filter(Boolean);

    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Ingresa tu nombre para poder dirigirnos a ti.';
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Ingresa un número de teléfono o WhatsApp a 10 dígitos.';
    }

    if (!device.trim()) {
      nextErrors.device = 'Indica la marca o tipo de equipo (ej. Laptop HP Pavilion).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <section id="ubicacion" className="py-16 sm:py-20 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-sky-700 mb-2">
            Ubicación y contacto directo
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Visítanos en el Centro de Mérida o solicita tu cotización
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Location & Reference Map Block */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                {BUSINESS_INFO.brand} — {BUSINESS_INFO.fullName}
              </h3>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-slate-900">
                      {BUSINESS_INFO.shortAddress}
                    </p>
                    <p>{BUSINESS_INFO.neighborhood}</p>
                    <p className="text-xs font-mono text-slate-400 tabular-nums mt-1">
                      GPS: {BUSINESS_INFO.coordinates}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-1">
                    <p>
                      <span className="text-slate-600">Teléfono: </span>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold text-slate-900 hover:text-sky-700 font-mono tabular-nums transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </p>
                    <p>
                      <span className="text-slate-600">WhatsApp: </span>
                      <a
                        href={BUSINESS_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2 font-mono tabular-nums transition-colors"
                      >
                        {BUSINESS_INFO.whatsappDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-0.5 tabular-nums">
                    <p className="font-medium text-slate-900">
                      {BUSINESS_INFO.scheduleWeekdays}
                    </p>
                    <p>{BUSINESS_INFO.scheduleSaturday}</p>
                    <p className="text-slate-500">{BUSINESS_INFO.scheduleSunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Architectural Street Reference Diagram */}
            <div
              className="rounded-lg border border-slate-200 bg-slate-50 p-4"
              aria-label="Referencia de ubicación en Calle 60 entre 73 y 75, Centro de Mérida"
            >
              <p className="text-xs font-medium text-slate-500 mb-3">
                Referencia de cuadra · Centro de Mérida
              </p>
              <svg
                viewBox="0 0 360 150"
                className="w-full h-auto text-slate-700"
                role="img"
                aria-label="Croquis de Calle 60 entre Calle 73 y Calle 75"
              >
                <rect x="0" y="0" width="360" height="150" rx="6" fill="#F8FAFC" />
                {/* Horizontal streets 73 & 75 */}
                <line x1="20" y1="36" x2="340" y2="36" stroke="#CBD5E1" strokeWidth="10" />
                <line x1="20" y1="114" x2="340" y2="114" stroke="#CBD5E1" strokeWidth="10" />
                {/* Vertical street 60 */}
                <line x1="180" y1="12" x2="180" y2="138" stroke="#94A3B8" strokeWidth="14" />

                <text x="34" y="25" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  Calle 73
                </text>
                <text x="34" y="135" fontSize="10" fill="#475569" fontFamily="sans-serif">
                  Calle 75
                </text>
                <text x="195" y="24" fontSize="10" fontWeight="600" fill="#0F172A" fontFamily="sans-serif">
                  Calle 60
                </text>

                {/* Serteccom Marker */}
                <circle cx="180" cy="75" r="9" fill="#0369A1" />
                <circle cx="180" cy="75" r="3.5" fill="#FFFFFF" />
                <rect x="198" y="59" width="136" height="32" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
                <text x="208" y="73" fontSize="10.5" fontWeight="700" fill="#0F172A" fontFamily="sans-serif">
                  Serteccom #593
                </text>
                <text x="208" y="85" fontSize="9" fill="#64748B" fontFamily="sans-serif">
                  Depto. 1 · x 73 y 75
                </text>
              </svg>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <span>Abrir en Google Maps</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                {copiedAddress ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>Dirección copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copiar dirección</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quote & Contact Form */}
          <div id="contacto" className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-1.5">
              Solicitar cotización o revisión
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Cuéntanos qué equipo tienes y qué necesitas. Preparamos tu mensaje para
              atenderte más rápido por WhatsApp o teléfono.
            </p>

            {submitted ? (
              <div
                role="status"
                className="border border-emerald-200 bg-emerald-50/70 rounded-xl p-6 space-y-4"
              >
                <div>
                  <p className="text-base font-bold text-slate-900">
                    Resumen listo para enviar a Serteccom
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Gracias, {name}. Haz clic en el botón de WhatsApp para enviarnos tu
                    consulta al {BUSINESS_INFO.phoneDisplay} y confirmar disponibilidad o
                    horario de recepción.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 text-sm text-slate-700 space-y-1">
                  <p>
                    <span className="font-semibold">Equipo:</span> {device}
                  </p>
                  <p>
                    <span className="font-semibold">Motivo:</span> {topic}
                  </p>
                  {details && (
                    <p>
                      <span className="font-semibold">Detalles:</span> {details}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-700"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar por WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    Editar datos
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Carlos Pérez"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Teléfono o WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="999 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg font-mono tabular-nums focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-device"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Marca y modelo del equipo
                    </label>
                    <input
                      id="contact-device"
                      type="text"
                      value={device}
                      onChange={(e) => setDevice(e.target.value)}
                      placeholder="Ej. Laptop HP 15, Dell Inspiron..."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
                    />
                    {errors.device && (
                      <p className="text-xs text-red-600 mt-1">{errors.device}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Servicio o refacción
                    </label>
                    <input
                      id="contact-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    ¿Qué falla presenta o qué pieza buscas? (opcional)
                  </label>
                  <textarea
                    id="contact-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Ej. Se quebró la bisagra derecha, necesito cargador de 65W o el equipo está muy lento."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600 resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                  >
                    Preparar cotización
                  </button>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    O llámanos al {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
