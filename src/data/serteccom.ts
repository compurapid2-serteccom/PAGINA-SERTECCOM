export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export type PartCategory =
  | 'Todas'
  | 'Pantallas y Carcasa'
  | 'Energía y Teclados'
  | 'Rendimiento';

export interface SparePartItem {
  id: string;
  category: Exclude<PartCategory, 'Todas'>;
  name: string;
  specs: string;
  description: string;
  inquiryLabel: string;
}

export const BUSINESS_INFO = {
  brand: 'Serteccom',
  fullName: 'Servicios Técnicos de Cómputo de Mérida',
  shortAddress: 'Calle 60 #593, Depto. 1 (entre 73 y 75)',
  neighborhood: 'Col. Centro, C.P. 97000, Mérida, Yucatán',
  fullAddress:
    'Calle 60 #593, Departamento 1 (entre calles 73 y 75), Col. Centro, C.P. 97000, Mérida, Yucatán',
  phoneDisplay: '+52 999 447 2000',
  whatsappDisplay: '999 447 2000',
  phoneHref: 'tel:+529994472000',
  whatsappNumber: '529994472000',
  whatsappHref: 'https://wa.me/529994472000',
  coordinates: '20.9595603, -89.6246621',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=20.9595603,-89.6246621',
  scheduleWeekdays: 'Lunes a Viernes: 10:00 a.m. a 7:00 p.m.',
  scheduleSaturday: 'Sábados: 10:00 a.m. a 3:00 p.m.',
  scheduleSunday: 'Domingos: Cerrado',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'diagnostico-reparacion',
    number: '01.',
    title: 'Diagnóstico y reparación de laptops y PC',
    summary:
      'Revisamos fallas de encendido, cortos en placa, puertos de carga dañados, lentitud extrema y problemas de sistema operativo con presupuesto claro antes de reparar.',
    details: [
      'Revisión técnica en taller',
      'Reparación de hardware y software',
      'Respaldo y recuperación básica de archivos',
    ],
    image: '/src/assets/images/service_motherboard_repair_1796182531128.jpg',
    imageAlt: 'Mantenimiento y revisión de placa base y ventilación de laptop en taller Serteccom',
    featured: true,
  },
  {
    id: 'pantallas-bisagras',
    number: '02.',
    title: 'Cambio de pantallas, bisagras y carcasas',
    summary:
      'Sustitución de displays estrellados o con líneas y reconstrucción o reemplazo de bisagras quebradas para que tu laptop abra y cierre con firmeza.',
    details: [
      'Displays HD y Full HD',
      'Ajuste de tensión en bisagras',
    ],
    image: '/src/assets/images/service_laptop_screen_1796182530500.jpg',
    imageAlt: 'Instalación de pantalla de reemplazo para laptop sobre tapete antiestático',
  },
  {
    id: 'refacciones-componentes',
    number: '03.',
    title: 'Venta de refacciones y cargadores en Mérida',
    summary:
      'Amplio inventario de partes para laptop disponibles en el Centro de Mérida: baterías, cargadores, teclados y componentes internos para entrega o instalación.',
    details: [
      'Refacciones para HP, Dell, Lenovo, Asus y Acer',
      'Verificación de compatibilidad por modelo',
    ],
    image: '/src/assets/images/service_parts_inventory_1796182531166.jpg',
    imageAlt: 'Batería, cargador, unidad SSD, memoria RAM y bisagras para laptop en inventario',
  },
  {
    id: 'mantenimiento-ssd',
    number: '04.',
    title: 'Mantenimiento térmico y actualización a SSD',
    summary:
      'Limpieza interna de polvo y pelusa, cambio de pasta térmica para evitar sobrecalentamiento en el clima de Mérida, y migración a discos de estado sólido SSD.',
    details: [
      'Reducción de temperatura y ruido del ventilador',
      'Ampliación de memoria RAM y almacenamiento',
      'Instalación limpia de Windows y programas esenciales',
    ],
  },
];

export const PART_CATEGORIES: PartCategory[] = [
  'Todas',
  'Pantallas y Carcasa',
  'Energía y Teclados',
  'Rendimiento',
];

export const SPARE_PARTS: SparePartItem[] = [
  {
    id: 'pantalla-ips',
    category: 'Pantallas y Carcasa',
    name: 'Pantallas LED e IPS para laptop',
    specs: '14.0", 15.6" y 17.3" · 30 y 40 pines · HD / Full HD',
    description:
      'Paneles nuevos para reemplazo inmediato cuando la pantalla sufrió golpes, manchas negras o parpadeo.',
    inquiryLabel: 'Cotizar pantalla para laptop',
  },
  {
    id: 'bisagras-carcasa',
    category: 'Pantallas y Carcasa',
    name: 'Bisagras y tapas de pantalla',
    specs: 'Juego izquierdo y derecho · Ajuste de torque',
    description:
      'Evita que se rompa el marco o el cable flex de video cuando la laptop se siente dura al abrir.',
    inquiryLabel: 'Cotizar bisagras o carcasa',
  },
  {
    id: 'baterias-laptop',
    category: 'Energía y Teclados',
    name: 'Baterías internas y externas',
    specs: 'Celdas de ion de litio · Verificación por número de parte',
    description:
      'Recupera la autonomía de tu equipo portátil con baterías verificadas según el código original.',
    inquiryLabel: 'Cotizar batería para laptop',
  },
  {
    id: 'cargadores-ac',
    category: 'Energía y Teclados',
    name: 'Cargadores y eliminadores de corriente',
    specs: 'Punta estándar, aguja, cuadrada y USB-C · 45W a 130W',
    description:
      'Fuentes de alimentación seguras y probadas en taller para evitar daños en la tarjeta madre.',
    inquiryLabel: 'Cotizar cargador para laptop',
  },
  {
    id: 'teclados-es',
    category: 'Energía y Teclados',
    name: 'Teclados de reemplazo en español',
    specs: 'Distribución Latinoamérica · Con y sin retroiluminación',
    description:
      'Solución definitiva para teclas que dejaron de responder o derrames de líquidos.',
    inquiryLabel: 'Cotizar teclado para laptop',
  },
  {
    id: 'ssd-ram',
    category: 'Rendimiento',
    name: 'Unidades SSD NVMe / SATA y memoria RAM',
    specs: '256 GB, 512 GB y 1 TB · DDR3, DDR4 y DDR5',
    description:
      'Haz que tu laptop o PC encienda en segundos y trabaje con fluidez conservando tus archivos.',
    inquiryLabel: 'Cotizar actualización SSD o RAM',
  },
];

export const TRUST_COMMITMENTS = [
  {
    title: 'Diagnóstico antes de invertir',
    description:
      'Revisamos el equipo en nuestro taller y te explicamos el problema y costo exacto antes de autorizar la reparación.',
  },
  {
    title: 'Refacciones disponibles en Mérida',
    description:
      'Contamos con inventario físico de piezas clave en el Centro para reducir tiempos de espera en tu reparación.',
  },
  {
    title: 'Atención directa y clara',
    description:
      'Sin intermediarios ni tecnicismos confusos: te atendemos directo por teléfono, WhatsApp o en mostrador.',
  },
];
