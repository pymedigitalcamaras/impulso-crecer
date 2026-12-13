-- ============================================================
-- Esquema Supabase — Impulso Crecer (Tablas aisladas con prefijo ic_)
-- Compatible tanto en un proyecto dedicado como compartido.
-- ============================================================

-- 1. Tabla de Ofertas y Planes (editable para la encargada)
CREATE TABLE IF NOT EXISTS public.ic_ofertas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  categoria TEXT NOT NULL CHECK (categoria IN ('contabilidad', 'empresas', 'marcas', 'tributaria', 'inmigracion')),
  titulo TEXT NOT NULL,
  subtitulo TEXT,
  precio_texto TEXT NOT NULL,
  periodo TEXT,
  etiqueta TEXT,
  destacado BOOLEAN NOT NULL DEFAULT FALSE,
  descripcion TEXT NOT NULL,
  incluye JSONB NOT NULL DEFAULT '[]'::jsonb,
  nota_legal TEXT,
  orden INT NOT NULL DEFAULT 0,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabla de Consultas / Leads entrantes desde la web y cotizador
CREATE TABLE IF NOT EXISTS public.ic_consultas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  telefono TEXT NOT NULL,
  correo TEXT,
  servicio TEXT NOT NULL,
  mensaje TEXT,
  origen TEXT DEFAULT 'web',
  estado TEXT NOT NULL DEFAULT 'nuevo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tabla de Guías y Preguntas Frecuentes (FAQ)
CREATE TABLE IF NOT EXISTS public.ic_guias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  categoria TEXT NOT NULL,
  pregunta TEXT NOT NULL,
  respuesta TEXT NOT NULL,
  orden INT NOT NULL DEFAULT 0,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seguridad RLS
ALTER TABLE public.ic_ofertas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ic_consultas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ic_guias ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Lectura publica de ofertas activas" ON public.ic_ofertas;
CREATE POLICY "Lectura publica de ofertas activas"
  ON public.ic_ofertas FOR SELECT
  USING (activo = TRUE);

DROP POLICY IF EXISTS "Lectura publica de guias activas" ON public.ic_guias;
CREATE POLICY "Lectura publica de guias activas"
  ON public.ic_guias FOR SELECT
  USING (activo = TRUE);

DROP POLICY IF EXISTS "Insercion publica de consultas" ON public.ic_consultas;
CREATE POLICY "Insercion publica de consultas"
  ON public.ic_consultas FOR INSERT
  WITH CHECK (TRUE);

-- Datos semilla iniciales de Ofertas (Impulso Crecer)
INSERT INTO public.ic_ofertas (slug, categoria, titulo, subtitulo, precio_texto, periodo, etiqueta, destacado, descripcion, incluye, nota_legal, orden)
VALUES
  ('plan-sin-movimiento', 'contabilidad', 'Plan Sin Movimiento', 'Sociedades inactivas o recién creadas', '$10.000', '/ mes', 'Entrada', false,
   'Evita multas en el SII manteniendo tus declaraciones mensuales al día mientras preparas tus ventas.',
   '["Revisión Registro de Compras y Ventas (RCV)", "Declaración mensual F29 sin movimiento", "Resguardo contra multas e intereses SII", "Confirmación y soporte directo por WhatsApp"]'::jsonb,
   'Ideal para empresas sin emisión ni recepción de documentos en el mes.', 1),

  ('plan-impulso-inicial', 'contabilidad', 'Plan Impulso Inicial', 'Clientes pequeños y microempresas', '$20.000', '/ mes', 'Oferta PyME', false,
   'Pensado para emprendedores que inician operaciones con bajo movimiento y necesitan orden desde el día uno.',
   '["Revisión RCV y cuadratura mensual en SII", "Preparación y presentación de F29 mensual", "Orientación tributaria para facturas y boletas", "Atención directa con tu contador por WhatsApp"]'::jsonb,
   'Recomendado para microempresas con bajo volumen documental sin trabajadores.', 2),

  ('plan-pyme-crecer', 'contabilidad', 'Plan Pyme Crecer', 'Pymes activas en expansión', '$50.000', '/ mes', 'Más elegido', true,
   'Contabilidad mensual completa, control de caja y apoyo laboral para empresas en crecimiento sostenido.',
   '["Contabilidad mensual completa + envío F29", "Pre-balance e informe periódico de resultados", "Gestión de remuneraciones básicas / Previred", "Seguimiento de PPM y asesoría financiera continua"]'::jsonb,
   'Escalable según volumen de documentos y dotación.', 3),

  ('plan-empresa-pro', 'contabilidad', 'Plan Empresa Pro', 'Empresas consolidadas y equipos', '$100.000', '/ mes', 'Integral', false,
   'Respaldo contable, laboral y planificación tributaria preventiva para empresas de mayor operación.',
   '["Contabilidad integral + conciliación bancaria", "Gestión de nómina, liquidaciones y leyes sociales", "Planificación tributaria preventiva anual", "Preparación estratégica Operación Renta (F22)"]'::jsonb,
   'Disponible en planes a medida para operaciones superiores.', 4),

  ('creacion-de-empresas', 'empresas', 'Creación de Empresas', 'SpA, EIRL o Ltda. lista para operar', 'Desde $69.900', 'pago único', 'Emprende Rápido', false,
   'Constituimos tu sociedad sin errores de estatutos y te guiamos hasta dejarla lista para facturar en el SII.',
   '["Asesoría para elegir tipo societario (SpA, EIRL, Ltda.)", "Redacción de estatutos en Empresa en un Día", "Obtención de RUT e Inicio de Actividades SII", "Opción especializada para extranjeros (desde $149.900)"]'::jsonb,
   'Honorarios profesionales. Costos notariales o domicilio tributario aparte si aplica.', 5),

  ('inscripcion-marcas-inapi', 'marcas', 'Inscripción de Marcas (INAPI)', 'Protege el nombre y logo de tu negocio', '$189.000', 'honorarios / 1 clase', 'Resguardo Legal', false,
   'Resguarda legalmente tu marca comercial en Chile por 10 años con acompañamiento de principio a fin.',
   '["Estudio previo de factibilidad y clases de Niza", "Ingreso formal de solicitud ante INAPI", "Seguimiento de publicación en Diario Oficial", "Acompañamiento hasta la resolución de registro"]'::jsonb,
   'Tasas fiscales INAPI (1 UTM inicial + 2 UTM al aprobar) y Diario Oficial se pagan directo aparte.', 6),

  ('planificacion-tributaria', 'tributaria', 'Planificación Tributaria', 'Ahorra impuestos de forma 100% legal', 'Desde $49.000', 'diagnóstico / integral desde $159.000', 'Ahorro Legal', false,
   'Revisamos tu situación fiscal, régimen Pro-Pyme y retiros para optimizar legalmente tu carga tributaria.',
   '["Diagnóstico Tributario Express en SII ($49.000)", "Evaluación de régimen Pro-Pyme General / Transparente", "Estrategia de retiros, gastos aceptados y PPM", "Preparación previa a Operación Renta (F22)"]'::jsonb,
   'Diagnóstico express abonable si contratas un plan anual o planificación integral.', 7),

  ('inmigracion-gobierno', 'inmigracion', 'Inmigración y Trámites de Gobierno', 'SERMIG, Registro Civil y SII para extranjeros', 'Desde $59.000', 'trámite / visa completa desde $180.000', 'Extranjeros', false,
   'Te acompañamos con claridad en tu residencia, prórrogas, subsanaciones y formalización comercial en Chile.',
   '["Asesoría diagnóstica y trámites de gobierno ($59.000)", "Postulación Residencia Temporal o Definitiva SERMIG", "Revisión de antecedentes, apostillas y subsanaciones", "RUT de Inversionista y creación de empresa para extranjeros"]'::jsonb,
   'Honorarios profesionales. Aranceles migratorios del Estado se pagan aparte.', 8)
ON CONFLICT (slug) DO NOTHING;
