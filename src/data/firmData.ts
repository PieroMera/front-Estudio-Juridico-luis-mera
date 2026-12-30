/**
 * Datos centrales del Estudio Jurídico Mera & Abogados (Dir. Ab. Luis Mera Naval).
 *
 * Los datos biográficos, académicos y jurisprudenciales provienen de registros
 * públicos verificables (Repositorio UDH / RENATI-SUNEDU, El Peruano,
 * Tribunal Constitucional del Perú y Poder Judicial).
 *
 * Todos los datos de contacto en CONTACT_CONFIG son los canales oficiales
 * proporcionados por el estudio.
 */

export const FIRM_INFO = {
  shortName: 'Mera & Abogados',
  fullName: 'Estudio Jurídico Mera & Abogados',
  lawyerName: 'Ab. Luis Mera Naval',
  tagline: 'Defensa técnica, estrategia procesal y rigor jurídico en el Perú.',
  jurisdictionSummary: 'Lima Norte · Lima Metropolitana · Patrocinio a nivel nacional',
  almaMater: 'Universidad de Huánuco — Facultad de Derecho y Ciencias Políticas',
  judicialExperience: 'Ex Especialista Legal · Corte Superior de Justicia de Lima Norte',
}

export interface FirmContactPayload {
  shortName: string
  fullName: string
  lawyerName: string
  phoneDisplay: string
  whatsappDigits: string
  email: string
  address: {
    line1: string
    line2: string
    mapsUrl: string
  }
  hours: string
}

export const STATIC_NOTES = {
  emergencyNote: 'Atención prioritaria para urgencias penales y hábeas corpus.',
  barNote: 'Verificable mediante el Padrón Oficial del Colegio de Abogados y SINOE',
}

export interface PracticeArea {
  id: string
  index: string
  title: string
  shortTitle: string
  category: 'litigio' | 'patrimonial' | 'familia' | 'publico'
  summary: string
  description: string
  keyMatters: string[]
  preparationChecklist: string[]
  credentialNote: string
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'constitucional',
    index: '01',
    title: 'Derecho Constitucional',
    shortTitle: 'Constitucional',
    category: 'litigio',
    summary:
      'Garantías constitucionales frente a afectaciones a la libertad personal, debido proceso y derechos fundamentales.',
    description:
      'Estructuración técnica de demandas constitucionales, recursos impugnatorios y Recursos de Agravio Constitucional (RAC), con experiencia documentada en patrocinio ante la Sala Segunda del Tribunal Constitucional del Perú.',
    keyMatters: [
      'Procesos de hábeas corpus (preventivo, reparador, conexo y traslativo)',
      'Acciones de amparo contra resoluciones judiciales y actos administrativos',
      'Recurso de Agravio Constitucional (RAC) ante el Tribunal Constitucional',
      'Control de debida motivación de resoluciones fiscales y judiciales',
      'Medidas cautelares constitucionales y tutela de urgencia',
    ],
    preparationChecklist: [
      'Copia de la resolución o disposición fiscal cuestionada',
      'Cargos de notificación y fechas exactas del expediente',
      'Línea cronológica breve de los hechos vulneratorios',
      'Identificación del juzgado, sala o entidad demandada',
    ],
    credentialNote:
      'Patrocinio acreditado en procesos de hábeas corpus ante el Tribunal Constitucional del Perú (p. ej., Exp. N.° 04970-2025-PHC/TC).',
  },
  {
    id: 'penal',
    index: '02',
    title: 'Derecho Penal y Procesal Penal',
    shortTitle: 'Penal',
    category: 'litigio',
    summary:
      'Defensa técnica en todas las etapas del Código Procesal Penal: diligencias preliminares, investigación preparatoria y juicio.',
    description:
      'Abordaje estratégico desde las primeras citaciones fiscales y policiales. El conocimiento interno del trámite jurisdiccional penal permite anticipar requerimientos, controlar plazos y defender con precisión en audiencia.',
    keyMatters: [
      'Asistencia técnica en diligencias preliminares, comisarías y Fiscalía',
      'Defensa en delitos contra el patrimonio (usurpación, estafa, apropiación ilícita)',
      'Audiencias de prisión preventiva, comparecencia restrictiva y tutela de derechos',
      'Control de acusación, excepciones de improcedencia de acción y sobreseimiento',
      'Apelaciones de sentencia, casaciones y ejecución penal',
    ],
    preparationChecklist: [
      'Cédula de citación fiscal o policial con número de carpeta fiscal',
      'Número de expediente judicial (si el caso ya está judicializado)',
      'Documentos de descargo, títulos de posesión, chats o contratos relevantes',
      'Identificación de testigos o peritajes previos si los hubiere',
    ],
    credentialNote:
      'Trayectoria previa como especialista legal en juzgados de investigación preparatoria de la Corte Superior de Justicia de Lima Norte.',
  },
  {
    id: 'familia',
    index: '03',
    title: 'Derecho de Familia y Niñez',
    shortTitle: 'Familia',
    category: 'familia',
    summary:
      'Representación firme y humana en tenencia compartida, régimen de visitas, alimentos y protección del interés superior del niño.',
    description:
      'Defensa orientada a soluciones jurídicamente sostenibles para padres, madres y menores. Respaldada por investigación académica especializada en los presupuestos legales de la tenencia compartida en el Perú.',
    keyMatters: [
      'Tenencia exclusiva, tenencia compartida y variación de tenencia',
      'Fijación, aumento, reducción y prorrateo de pensión de alimentos',
      'Régimen de visitas con externamiento o supervisado',
      'Divorcio por causal o separación convencional (notarial y judicial)',
      'Patria potestad, autorización de viaje y liquidación de sociedad de gananciales',
    ],
    preparationChecklist: [
      'Partidas de nacimiento de los hijos menores de edad',
      'Actas de conciliación o sentencias previas en materia familiar',
      'Sustento de gastos escolares, salud, alimentación y vivienda',
      'Documentos que acrediten vínculo, cuidado y entorno familiar adecuado',
    ],
    credentialNote:
      'Línea respaldada por la tesis «Presupuestos para la aplicabilidad de la tenencia compartida, Lima, 2017» (UDH / RENATI - SUNEDU).',
  },
  {
    id: 'civil',
    index: '04',
    title: 'Derecho Civil y Patrimonial',
    shortTitle: 'Civil',
    category: 'patrimonial',
    summary:
      'Protección jurídica de la propiedad, la posesión, los contratos y el patrimonio familiar o comercial.',
    description:
      'Análisis documental riguroso para prevenir conflictos y litigio civil efectivo cuando se requiere recuperar inmuebles, exigir el cumplimiento de obligaciones o resguardar derechos reales.',
    keyMatters: [
      'Desalojos por ocupación precaria y vencimiento de contrato',
      'Defensa posesoria, interdictos, reivindicación y mejor derecho de propiedad',
      'Prescripción adquisitiva de dominio y saneamiento de inmuebles',
      'Elaboración, revisión y resolución de contratos civiles y comerciales',
      'Obligación de dar suma de dinero e indemnización por daños y perjuicios',
    ],
    preparationChecklist: [
      'Partida registral (SUNARP) o constancia de posesión del inmueble',
      'Contratos suscritos, recibos, transferencias o cartas notariales previas',
      'Estado de cuenta o cronología de incumplimientos contractuales',
      'Copia de DNI y poderes vigentes en caso de personas jurídicas',
    ],
    credentialNote:
      'Enfoque preventivo y contencioso orientado a la seguridad documental y tutela patrimonial efectiva.',
  },
  {
    id: 'administrativo',
    index: '05',
    title: 'Derecho Administrativo y Función Pública',
    shortTitle: 'Administrativo',
    category: 'publico',
    summary:
      'Defensa en procedimientos administrativos disciplinarios (PAD), descargos técnicos y recursos ante el Estado.',
    description:
      'Patrocinio para servidores públicos, ciudadanos y empresas frente a entidades de la administración pública, garantizando el respeto al principio de tipicidad, proporcionalidad y debido procedimiento.',
    keyMatters: [
      'Descargos en Procedimientos Administrativos Disciplinarios (PAD)',
      'Recursos de reconsideración y apelación administrativa (TUO Ley N.° 27444)',
      'Actuaciones y apelaciones ante órganos del servicio civil',
      'Demandas contencioso-administrativas contra actos firmes',
      'Asesoría en respuestas a requerimientos e inspecciones administrativas',
    ],
    preparationChecklist: [
      'Carta o resolución de inicio del procedimiento administrativo',
      'Expediente administrativo o anexos notificados por la entidad',
      'Reglamento interno, MOF o normas aplicables al cargo o trámite',
      'Fecha exacta de recepción para controlar plazos perentorios',
    ],
    credentialNote:
      'Comprensión directa de la dinámica institucional y procesal de la función pública y el sistema de justicia.',
  },
]

export interface TimelineItem {
  period: string
  category: string
  title: string
  institution: string
  description: string
}

export const TRAJECTORY_TIMELINE: TimelineItem[] = [
  {
    period: '2017',
    category: 'Investigación Académica',
    title: 'Tesis en Derecho de Familia',
    institution: 'Universidad de Huánuco · RENATI (SUNEDU)',
    description:
      'Autor de la tesis «Presupuestos para la aplicabilidad de la tenencia compartida, Lima, 2017», presentada para optar el título profesional de Abogado en la Facultad de Derecho y Ciencias Políticas.',
  },
  {
    period: 'Función Judicial',
    category: 'Experiencia Jurisdiccional',
    title: 'Especialista Legal y Labor en Juzgados Penales',
    institution: 'Corte Superior de Justicia de Lima Norte',
    description:
      'Desempeño dentro de órganos jurisdiccionales de investigación preparatoria, con reconocimiento institucional registrado en el diario oficial El Peruano. Una base clave para dominar la tramitación real del expediente.',
  },
  {
    period: 'Ejercicio Libre',
    category: 'Patrocinio Integral',
    title: 'Dirección de Defensa Técnica',
    institution: 'Estudio Jurídico Mera & Abogados',
    description:
      'Asesoría y litigio estratégico en procesos penales, constitucionales, civiles, familiares y administrativos, articulando notificaciones y audiencias mediante SINOE y casilla electrónica judicial.',
  },
  {
    period: '2025 – 2026',
    category: 'Alta Instancia Constitucional',
    title: 'Litigio ante el Tribunal Constitucional',
    institution: 'Sala Segunda · Tribunal Constitucional del Perú',
    description:
      'Patrocinio en recurso de agravio constitucional en proceso de hábeas corpus (Exp. N.° 04970-2025-PHC/TC), procedente de la Primera Sala Penal de Apelaciones de la Corte Superior de Justicia del Cusco.',
  },
]

export interface PublicRecordItem {
  id: string
  badge: string
  year: string
  title: string
  referenceCode: string
  institution: string
  summary: string
  details: string[]
  externalUrl?: string
  externalLabel?: string
}

export const PUBLIC_RECORDS: PublicRecordItem[] = [
  {
    id: 'tesis-udh',
    badge: 'Tesis de Pregrado',
    year: '2017',
    title: 'Presupuestos para la aplicabilidad de la tenencia compartida, Lima, 2017',
    referenceCode: 'RENATI · Repositorio UDH',
    institution: 'Facultad de Derecho y Ciencias Políticas — Universidad de Huánuco',
    summary:
      'Investigación jurídica enfocada en los criterios normativos, fácticos y jurisprudenciales necesarios para la aplicación efectiva de la tenencia compartida en resguardo del interés superior del niño.',
    details: [
      'Aporte doctrinal y práctico en derecho de familia peruano.',
      'Analiza las condiciones de corresponsabilidad parental y estabilidad emocional del menor.',
      'Indexada en el Registro Nacional de Trabajos de Investigación (RENATI) de la SUNEDU.',
    ],
    externalUrl: 'https://repositorio.udh.edu.pe',
    externalLabel: 'Consultar Repositorio UDH',
  },
  {
    id: 'tc-expediente',
    badge: 'Jurisprudencia Constitucional',
    year: '2025 – 2026',
    title: 'Recurso de Agravio Constitucional en proceso de Hábeas Corpus',
    referenceCode: 'Exp. N.° 04970-2025-PHC/TC',
    institution: 'Tribunal Constitucional del Perú — Sala Segunda',
    summary:
      'Actuación en calidad de abogado defensor/patrocinante interponiendo recurso de agravio constitucional frente a resolución de la Primera Sala Penal de Apelaciones de la Corte Superior de Justicia del Cusco.',
    details: [
      'Procedencia: Distrito Judicial del Cusco.',
      'Materia: Proceso constitucional de hábeas corpus.',
      'Sentencia registrada el 26 de marzo de 2026 en los registros públicos del Tribunal Constitucional.',
    ],
    externalUrl: 'https://www.tc.gob.pe',
    externalLabel: 'Portal del Tribunal Constitucional',
  },
]

export const METHODOLOGY_STEPS = [
  {
    number: '01',
    title: 'Evaluación Inicial Confidencial',
    description:
      'Revisamos los hechos, el estado de su expediente o carpeta fiscal y los plazos críticos para determinar riesgos y viabilidad jurídica con total franqueza.',
  },
  {
    number: '02',
    title: 'Estrategia Documental y Probatoria',
    description:
      'Trazamos una ruta procesal concreta: qué escritos presentar, qué medios probatorios recabar y qué línea argumentativa sustenta mejor su posición.',
  },
  {
    number: '03',
    title: 'Patrocinio Técnico Activo',
    description:
      'Redacción rigurosa de demandas, recursos, descargos y apelaciones, junto con representación oral en audiencias presenciales y virtuales a nivel nacional.',
  },
  {
    number: '04',
    title: 'Seguimiento Claro y Continuo',
    description:
      'Monitoreo constante de notificaciones electrónicas (SINOE) y reportes periódicos en lenguaje comprensible para que siempre sepa en qué etapa está su caso.',
  },
]

export const FAQ_ITEMS = [
  {
    question: '¿Atienden únicamente en Lima Norte o también en otras ciudades del Perú?',
    answer:
      'Nuestra base operativa se vincula estrechamente a Lima Norte y Lima Metropolitana, pero gracias al expediente electrónico, el SINOE y las audiencias virtuales, patrocinamos causas en distintos distritos judiciales del país, incluyendo experiencia documentada en procesos provenientes de Cusco.',
  },
  {
    question: '¿Qué necesito llevar o enviar para la primera consulta?',
    answer:
      'Si ya existe un proceso, basta con compartir el número de expediente o carpeta fiscal, la última resolución o citación recibida y un resumen breve de los hechos. Si se trata de una consulta preventiva, los contratos, partidas o comunicaciones relevantes permiten ofrecer una orientación mucho más precisa.',
  },
  {
    question: '¿Cómo se manejan las urgencias penales o demandas de hábeas corpus?',
    answer:
      'Los casos que comprometen la libertad personal, detenciones preliminares, medidas coercitivas o plazos perentorios reciben prioridad de evaluación. Al enviar su solicitud puede marcar el nivel de urgencia para coordinar una atención inmediata.',
  },
  {
    question: '¿Cómo se garantizan la confidencialidad y el seguimiento del caso?',
    answer:
      'Toda información y documentación compartida queda estrictamente protegida por el deber de secreto profesional. Durante el patrocinio recibirá actualizaciones ordenadas sobre cada escrito presentado, resolución notificada y audiencia programada.',
  },
  {
    question: '¿Cómo se definen los honorarios profesionales?',
    answer:
      'Los honorarios se establecen de manera transparente mediante acuerdo previo, luego de evaluar la complejidad técnica, instancia judicial, urgencia y carga procesal del caso específico. Nunca existen costos ocultos durante la tramitación.',
  },
]

export const CORE_PILLARS = [
  {
    title: 'Criterio desde dentro del Poder Judicial',
    description:
      'Haber formado parte de juzgados penales en Lima Norte permite leer un expediente con la rigurosidad técnica que exige cada resolución y audiencia.',
  },
  {
    title: 'Defensa directa sin intermediarios',
    description:
      'Trato cercano y análisis jurídico honesto: explicamos con claridad los escenarios reales, riesgos y oportunidades antes de iniciar cualquier acción.',
  },
  {
    title: 'Respaldo académico y litigante',
    description:
      'Combinamos investigación doctrinal registrada en SUNEDU (RENATI) con patrocinio efectivo en instancias penales, familiares y constitucionales.',
  },
]
