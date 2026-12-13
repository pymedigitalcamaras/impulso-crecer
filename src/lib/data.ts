export const SITE_CONFIG = {
  name: "Impulso Crecer",
  tagline: "Contabilidad · Finanzas · Empresas · Inmigración",
  whatsappRaw: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "56966440037",
  whatsappDisplay: "+56 9 6644 0037",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "pymedigitalcamaras@gmail.com",
  country: "Chile",
  schedule: "Lunes a Viernes · 09:00 a 18:30 hrs (Atención 100% online en todo Chile)",
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsappRaw.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  tabLabel: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  primaryCta: { label: string; href: string; isWhatsApp?: boolean; waMessage?: string };
  secondaryCta: { label: string; href: string };
  badgeText: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "contabilidad",
    eyebrow: "Contabilidad Mensual para Pymes en Chile",
    tabLabel: "Contabilidad desde $10.000",
    title: "Tu contabilidad al día sin enredos,",
    highlight: "desde $10.000 al mes",
    description:
      "Declaraciones sin movimiento por $10.000, clientes pequeños desde $20.000 y planes escalables de $50.000 y $100.000. Evita multas en el SII y contrata en minutos por WhatsApp.",
    image: "/images/hero-contabilidad.jpg",
    primaryCta: {
      label: "Cotizar mi plan por WhatsApp",
      href: "#",
      isWhatsApp: true,
      waMessage:
        "Hola Impulso Crecer, quiero cotizar un plan de contabilidad mensual para mi empresa.",
    },
    secondaryCta: { label: "Ver planes y ofertas", href: "#ofertas-contabilidad" },
    badgeText: "F29 · SII · Remuneraciones · Renta",
  },
  {
    id: "empresas-marcas",
    eyebrow: "Formalización y Propiedad Industrial",
    tabLabel: "Crear Empresa y Marcas",
    title: "Crea tu empresa en Chile y",
    highlight: "resguarda tu marca ante INAPI",
    description:
      "Constituimos tu SpA, EIRL o Ltda. lista para facturar ante el SII y registramos tu nombre y logotipo en INAPI para que nadie copie tu negocio.",
    image: "/images/hero-empresas-marcas.jpg",
    primaryCta: {
      label: "Quiero crear mi empresa o marca",
      href: "#",
      isWhatsApp: true,
      waMessage:
        "Hola Impulso Crecer, necesito asesoría para crear mi empresa y/o inscribir mi marca en INAPI.",
    },
    secondaryCta: { label: "Ver tarifas y requisitos", href: "/empresas-y-marcas" },
    badgeText: "Empresa en un Día · SII · INAPI",
  },
  {
    id: "tributaria",
    eyebrow: "Estrategia Fiscal y Financiera",
    tabLabel: "Ahorra Impuestos",
    title: "Planificación tributaria para",
    highlight: "ahorrar impuestos legalmente",
    description:
      "Revisamos tu régimen Pro-Pyme, gastos aceptados, PPM y retiros de socios para que pagues exactamente lo justo antes de cada Operación Renta.",
    image: "/images/hero-tributaria.jpg",
    primaryCta: {
      label: "Pedir Diagnóstico Tributario",
      href: "#",
      isWhatsApp: true,
      waMessage:
        "Hola Impulso Crecer, me interesa el Diagnóstico Tributario ($49.000) o Planificación Tributaria para ahorrar impuestos legalmente.",
    },
    secondaryCta: { label: "Conocer planificación tributaria", href: "/contabilidad#planificacion" },
    badgeText: "Diagnóstico SII · Pro-Pyme · Operación Renta",
  },
  {
    id: "inmigracion",
    eyebrow: "Extranjeros y Trámites de Gobierno",
    tabLabel: "Inmigración y Gobierno",
    title: "Inmigración y trámites de gobierno",
    highlight: "con acompañamiento real",
    description:
      "Te guiamos paso a paso en visas de residencia ante SERMIG, subsanaciones, Registro Civil, RUT de inversionista y creación de empresas para extranjeros en Chile.",
    image: "/images/hero-inmigracion.jpg",
    primaryCta: {
      label: "Consultar trámite migratorio",
      href: "#",
      isWhatsApp: true,
      waMessage:
        "Hola Impulso Crecer, necesito asesoría para trámites de inmigración o gobierno en Chile.",
    },
    secondaryCta: { label: "Ir a Guías y FAQ Extranjeros", href: "/inmigracion" },
    badgeText: "SERMIG · Registro Civil · SII Extranjeros",
  },
];

export type OfferCategory =
  | "contabilidad"
  | "empresas"
  | "marcas"
  | "tributaria"
  | "inmigracion";

export interface OfferItem {
  slug: string;
  categoria: OfferCategory;
  titulo: string;
  subtitulo: string;
  precio_texto: string;
  periodo: string;
  etiqueta: string;
  destacado: boolean;
  descripcion: string;
  incluye: string[];
  nota_legal: string;
  orden: number;
}

export const DEFAULT_OFFERS: OfferItem[] = [
  {
    slug: "plan-sin-movimiento",
    categoria: "contabilidad",
    titulo: "Plan Sin Movimiento",
    subtitulo: "Sociedades inactivas o recién creadas",
    precio_texto: "$10.000",
    periodo: "/ mes",
    etiqueta: "Entrada",
    destacado: false,
    descripcion:
      "Evita multas en el SII manteniendo tus declaraciones mensuales al día mientras preparas tus primeras ventas.",
    incluye: [
      "Revisión Registro de Compras y Ventas (RCV)",
      "Declaración mensual F29 sin movimiento en SII",
      "Resguardo mensual contra multas e intereses",
      "Confirmación y soporte directo por WhatsApp",
    ],
    nota_legal: "Ideal para empresas sin ventas ni compras registradas en el período.",
    orden: 1,
  },
  {
    slug: "plan-impulso-inicial",
    categoria: "contabilidad",
    titulo: "Plan Impulso Inicial",
    subtitulo: "Clientes pequeños y microempresas",
    precio_texto: "$20.000",
    periodo: "/ mes",
    etiqueta: "Oferta PyME",
    destacado: false,
    descripcion:
      "Pensado para emprendedores con bajo volumen de facturas que buscan orden tributario sin pagar de más.",
    incluye: [
      "Revisión RCV y cuadratura mensual en SII",
      "Preparación y presentación de F29 mensual",
      "Orientación tributaria para facturas y boletas",
      "Atención directa con tu contador por WhatsApp",
    ],
    nota_legal: "Recomendado para microempresas de bajo movimiento sin trabajadores.",
    orden: 2,
  },
  {
    slug: "plan-pyme-crecer",
    categoria: "contabilidad",
    titulo: "Plan Pyme Crecer",
    subtitulo: "Pymes activas en expansión",
    precio_texto: "$50.000",
    periodo: "/ mes",
    etiqueta: "Más elegido",
    destacado: true,
    descripcion:
      "Contabilidad mensual completa, control de caja y apoyo laboral para empresas en crecimiento sostenido.",
    incluye: [
      "Contabilidad mensual completa + envío F29",
      "Pre-balance e informe periódico de resultados",
      "Gestión de remuneraciones básicas / Previred",
      "Seguimiento de PPM y asesoría financiera continua",
    ],
    nota_legal: "Escalable según volumen de documentos y dotación laboral.",
    orden: 3,
  },
  {
    slug: "plan-empresa-pro",
    categoria: "contabilidad",
    titulo: "Plan Empresa Pro",
    subtitulo: "Empresas consolidadas y equipos",
    precio_texto: "$100.000",
    periodo: "/ mes",
    etiqueta: "Integral",
    destacado: false,
    descripcion:
      "Respaldo contable, laboral y planificación tributaria preventiva para empresas con mayor operación.",
    incluye: [
      "Contabilidad integral + conciliación bancaria",
      "Gestión de nómina, liquidaciones y leyes sociales",
      "Planificación tributaria preventiva anual",
      "Preparación estratégica Operación Renta (F22)",
    ],
    nota_legal: "También diseñamos planes a medida para operaciones superiores.",
    orden: 4,
  },
  {
    slug: "creacion-de-empresas",
    categoria: "empresas",
    titulo: "Creación de Empresas",
    subtitulo: "SpA, EIRL o Ltda. lista para facturar",
    precio_texto: "Desde $69.900",
    periodo: "pago único",
    etiqueta: "Emprende Rápido",
    destacado: false,
    descripcion:
      "Constituimos tu sociedad sin errores de estatutos y te acompañamos hasta quedar operando ante el SII.",
    incluye: [
      "Asesoría para elegir sociedad (SpA, EIRL, Ltda.)",
      "Redacción de estatutos en Empresa en un Día",
      "Obtención de RUT e Inicio de Actividades SII",
      "Opción especial para extranjeros (desde $149.900)",
    ],
    nota_legal:
      "Honorarios profesionales. Costos notariales o domicilio tributario aparte si aplica.",
    orden: 5,
  },
  {
    slug: "inscripcion-marcas-inapi",
    categoria: "marcas",
    titulo: "Inscripción de Marcas (INAPI)",
    subtitulo: "Resguarda el nombre y logo de tu empresa",
    precio_texto: "$189.000",
    periodo: "honorarios / 1 clase",
    etiqueta: "Resguardo Legal",
    destacado: false,
    descripcion:
      "Protege legalmente tu marca comercial en Chile por 10 años con búsqueda previa y gestión completa ante INAPI.",
    incluye: [
      "Estudio previo de factibilidad y clases de Niza",
      "Ingreso formal de solicitud ante INAPI",
      "Gestión de publicación en el Diario Oficial",
      "Seguimiento continuo hasta la resolución final",
    ],
    nota_legal:
      "Tasas fiscales INAPI (1 UTM inicial + 2 UTM al aprobar) y Diario Oficial se pagan directo aparte.",
    orden: 6,
  },
  {
    slug: "planificacion-tributaria",
    categoria: "tributaria",
    titulo: "Planificación Tributaria",
    subtitulo: "Ahorra impuestos de forma 100% legal",
    precio_texto: "Desde $49.000",
    periodo: "diagnóstico · integral desde $159.000",
    etiqueta: "Ahorro Legal",
    destacado: false,
    descripcion:
      "Radiografía de tu empresa en el SII y estrategia fiscal para optimizar retiros, régimen Pro-Pyme y Operación Renta.",
    incluye: [
      "Diagnóstico Tributario Express en SII ($49.000)",
      "Revisión de régimen Pro-Pyme General / Transparente",
      "Optimización legal de gastos aceptados y PPM",
      "Estrategia previa de retiros y Operación Renta (F22)",
    ],
    nota_legal:
      "El Diagnóstico Express es abonable si contratas planificación integral o plan anual.",
    orden: 7,
  },
  {
    slug: "inmigracion-gobierno",
    categoria: "inmigracion",
    titulo: "Inmigración y Trámites de Gobierno",
    subtitulo: "SERMIG, Registro Civil y SII para extranjeros",
    precio_texto: "Desde $59.000",
    periodo: "trámite · visa completa desde $180.000",
    etiqueta: "Extranjeros",
    destacado: false,
    descripcion:
      "Asesoría clara en visas de residencia, subsanaciones, trámites gubernamentales y formalización de extranjeros en Chile.",
    incluye: [
      "Asesoría diagnóstica y trámites de gobierno ($59.000)",
      "Postulación Residencia Temporal o Definitiva SERMIG",
      "Revisión de antecedentes, apostillas y subsanaciones",
      "RUT de Inversionista y creación de empresa en Chile",
    ],
    nota_legal:
      "Honorarios profesionales. Aranceles migratorios del Estado se pagan aparte.",
    orden: 8,
  },
];

export interface GuideItem {
  id: string;
  categoria: "Inmigración y Extranjeros" | "Contabilidad y SII" | "Empresas y Marcas" | "Trámites de Gobierno";
  pregunta: string;
  respuesta: string;
}

export const DEFAULT_GUIDES: GuideItem[] = [
  {
    id: "g-1",
    categoria: "Contabilidad y SII",
    pregunta: "¿Debo declarar el F29 aunque mi empresa no haya tenido ventas en el mes?",
    respuesta:
      "Sí. Toda empresa con Inicio de Actividades vigente en el SII debe presentar su Formulario 29 (F29) cada mes, incluso si no vendió ni compró nada. No enviarlo genera multas automáticas. Con nuestro Plan Sin Movimiento ($10.000/mes) nosotros revisamos tu RCV y enviamos tu F29 en cero todos los meses para que no arriesgues sanciones.",
  },
  {
    id: "g-2",
    categoria: "Contabilidad y SII",
    pregunta: "¿Cómo sé si me conviene el plan de $20.000, $50.000 o $100.000?",
    respuesta:
      "Depende principalmente de tu volumen mensual de facturas/boletas y si tienes trabajadores contratados. Si estás partiendo con pocas operaciones y sin trabajadores, el Plan Impulso Inicial ($20.000) es perfecto. Si ya facturas de forma constante o contratas equipo, pasas a Pyme Crecer ($50.000) o Empresa Pro ($100.000). Puedes usar nuestro Cotizador Rápido en la sección Herramientas para saberlo en 15 segundos.",
  },
  {
    id: "g-3",
    categoria: "Contabilidad y SII",
    pregunta: "¿Cómo me ayuda la Planificación Tributaria a ahorrar impuestos legalmente?",
    respuesta:
      "Muchas pymes pagan impuestos de más por estar en un régimen tributario inadecuado, no respaldar correctamente sus gastos del giro, pagar un PPM desajustado o retirar utilidades sin estrategia. Con nuestro Diagnóstico Tributario Express ($49.000) revisamos tu situación real en el SII y te entregamos acciones concretas y 100% legales para optimizar tu carga impositiva.",
  },
  {
    id: "g-4",
    categoria: "Empresas y Marcas",
    pregunta: "¿Cuánto demora crear una empresa en Chile y dejarla lista para facturar?",
    respuesta:
      "A través de Empresa en un Día la constitución y obtención de RUT puede quedar lista en 24 a 72 horas hábiles una vez firmados los estatutos. Luego realizamos el Inicio de Actividades en el SII, acreditación de domicilio y habilitación de facturación electrónica. Nosotros coordinamos todo el proceso desde $69.900 en honorarios.",
  },
  {
    id: "g-5",
    categoria: "Empresas y Marcas",
    pregunta: "¿Por qué necesito registrar mi marca en INAPI si ya tengo el nombre de mi empresa?",
    respuesta:
      "Crear una empresa en el Registro de Empresas o comprar un dominio web NO te da exclusividad sobre el nombre comercial ni el logotipo. Solo el registro ante INAPI te otorga protección legal por 10 años renovables en Chile e impide que competidores usen una marca igual o similar. Nuestros honorarios son $189.000 por clase (más tasas fiscales INAPI y Diario Oficial).",
  },
  {
    id: "g-6",
    categoria: "Inmigración y Extranjeros",
    pregunta: "¿Puede un extranjero crear una empresa en Chile sin tener residencia definitiva?",
    respuesta:
      "Sí. Un extranjero puede constituir y ser dueño del 100% de una sociedad chilena (como una SpA). Si ya cuenta con RUN/cédula chilena o permanencia habilitada se gestiona localmente; y si está fuera de Chile o sin RUN definitivo, se gestiona mediante RUT de Inversionista Extranjero y representante en Chile. En Impulso Crecer te acompañamos tanto en la empresa como en tu estrategia migratoria.",
  },
  {
    id: "g-7",
    categoria: "Inmigración y Extranjeros",
    pregunta: "¿Qué documentos suelen pedir para postular a Residencia Temporal ante SERMIG?",
    respuesta:
      "Dependiendo de la subcategoría (motivos laborales, vínculo familiar, inversionista, etc.), normalmente se requiere pasaporte vigente, certificado de antecedentes penales del país de origen debidamente apostillado, acreditación del motivo de residencia (contrato de trabajo, proyecto de inversión o certificado de vínculo) y formulario digital correcto en la plataforma SERMIG. Revisamos tu carpeta completa antes de subirla para evitar rechazos o subsanaciones.",
  },
  {
    id: "g-8",
    categoria: "Trámites de Gobierno",
    pregunta: "¿Qué otros trámites de gobierno realizan además de inmigración?",
    respuesta:
      "Apoyamos en gestiones ante SII (rectificatorias, término de giro, cambio de régimen, acreditación de actividades), Registro Civil, ClaveÚnica, patentes municipales, certificados y regularizaciones administrativas. Cuéntanos tu caso por WhatsApp y te damos una ruta clara y presupuesto en el día.",
  },
];
