import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  BookOpen,
  ChevronDown,
  Clock,
  Landmark,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Scale,
  ShieldCheck,
  Briefcase,
  Gavel,
  Users,
  FileCheck2,
  Building2,
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { BrandSeal } from './components/BrandSeal'
import { PracticeDrawer } from './components/PracticeDrawer'
import { RecordModal } from './components/RecordModal'
import { ConsultationForm } from './components/ConsultationForm'
import { ConsultationModal } from './components/ConsultationModal'
import {
  CORE_PILLARS,
  FAQ_ITEMS,
  FIRM_INFO,
  METHODOLOGY_STEPS,
  PRACTICE_AREAS,
  PUBLIC_RECORDS,
  STATIC_NOTES,
  TRAJECTORY_TIMELINE,
  type FirmContactPayload,
  type PracticeArea,
  type PublicRecordItem,
} from './data/firmData'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

const AREA_ICONS: Record<string, typeof Scale> = {
  constitucional: Landmark,
  penal: Gavel,
  familia: Users,
  civil: Building2,
  administrativo: FileCheck2,
}

const FILTER_OPTIONS: { id: 'todas' | PracticeArea['category']; label: string }[] = [
  { id: 'todas', label: 'Todas las áreas' },
  { id: 'litigio', label: 'Litigio Constitucional y Penal' },
  { id: 'familia', label: 'Familia' },
  { id: 'patrimonial', label: 'Civil y Patrimonial' },
  { id: 'publico', label: 'Administrativo' },
]

export function App() {
  const [selectedFilter, setSelectedFilter] = useState<'todas' | PracticeArea['category']>('todas')
  const [activeArea, setActiveArea] = useState<PracticeArea | null>(null)
  const [activeRecord, setActiveRecord] = useState<PublicRecordItem | null>(null)
  const [consultModalOpen, setConsultModalOpen] = useState(false)
  const [consultDefaultArea, setConsultDefaultArea] = useState<string>('penal')
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [firmContact, setFirmContact] = useState<FirmContactPayload | null>(null)
  const [backendStatus, setBackendStatus] = useState<'loading' | 'online' | 'offline'>('loading')

  const loadFirmContact = useCallback(async () => {
    setBackendStatus('loading')
    try {
      const response = await fetch(`${API_BASE_URL}/api/firm`)
      if (!response.ok) throw new Error('API unavailable')
      const data = (await response.json()) as { ok: boolean; firm?: FirmContactPayload }
      if (!data.ok || !data.firm) throw new Error('Invalid payload')
      setFirmContact(data.firm)
      setBackendStatus('online')
    } catch {
      setFirmContact(null)
      setBackendStatus('offline')
    }
  }, [])

  useEffect(() => {
    void loadFirmContact()
  }, [loadFirmContact])

  const phoneHref = firmContact ? `tel:${firmContact.phoneDisplay.replace(/\s+/g, '')}` : ''
  const emailHref = firmContact ? `mailto:${firmContact.email}` : ''
  const whatsappHref = firmContact
    ? `https://wa.me/${firmContact.whatsappDigits}?text=${encodeURIComponent(
        'Estimado Estudio Jurídico Mera & Abogados, deseo solicitar una consulta legal.',
      )}`
    : ''

  const filteredAreas =
    selectedFilter === 'todas'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((area) => area.category === selectedFilter)

  const handleOpenConsult = (areaId?: string) => {
    if (areaId) setConsultDefaultArea(areaId)
    setConsultModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-900">
      <Navbar onOpenConsult={handleOpenConsult} />

      <main>
        {/* ───────────────────────── HERO ───────────────────────── */}
        <section
          id="inicio"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-navy-950 text-ivory-50"
        >
          {/* Architectural background photo */}
          <img
            src="/images/hero-library.jpg"
            alt="Sala de biblioteca jurídica y directorio legal en Lima al anochecer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          {/* Rich editorial navy gradient scrim for crisp serif legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-900/50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/60"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-16 pt-32 lg:px-10 lg:pb-20 lg:pt-36">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-10 bg-brass-400" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brass-300">
                  Mera &amp; Abogados · Ab. Luis Mera Naval
                </span>
              </div>

              <h1 className="font-display text-5xl font-medium leading-[1.06] tracking-[-0.01em] text-ivory-50 sm:text-6xl lg:text-[4.65rem]">
                Rigor procesal y defensa estratégica{' '}
                <span className="italic text-brass-300">donde más importa.</span>
              </h1>

              <p className="mt-7 max-w-xl text-base font-light leading-relaxed text-ivory-50/80 sm:text-[17px]">
                Estudio jurídico orientado al patrocinio técnico en{' '}
                <strong className="font-medium text-ivory-50">Derecho Constitucional</strong>,{' '}
                <strong className="font-medium text-ivory-50">Penal</strong> y{' '}
                <strong className="font-medium text-ivory-50">de Familia</strong>. Respaldado por
                experiencia jurisdiccional dentro del Poder Judicial y actuación ante el Tribunal
                Constitucional del Perú.
              </p>

              <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => handleOpenConsult()}
                  className="group inline-flex cursor-pointer items-center justify-center gap-3 bg-brass-500 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-navy-950 transition-colors hover:bg-brass-400"
                >
                  Solicitar Evaluación de Caso
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href="#trayectoria"
                  className="group inline-flex items-center justify-center gap-3 border border-white/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-50 transition-colors hover:border-brass-400 hover:text-brass-300"
                >
                  Conocer Trayectoria
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Bottom credibility strip */}
          <div className="relative z-10 border-t border-white/15 bg-navy-950/75 backdrop-blur-sm">
            <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-10">
              {[
                {
                  label: 'Litigio Constitucional',
                  value: 'Tribunal Constitucional',
                  sub: 'Hábeas corpus y RAC',
                },
                {
                  label: 'Experiencia Interna',
                  value: 'CSJ de Lima Norte',
                  sub: 'Ex Especialista Legal Penal',
                },
                {
                  label: 'Investigación UDH',
                  value: 'Tenencia Compartida',
                  sub: 'Tesis registrada en RENATI',
                },
                {
                  label: 'Cobertura Procesal',
                  value: 'SINOE · Nacional',
                  sub: 'Presencial y virtual',
                },
              ].map((item) => (
                <div key={item.label} className="py-5 sm:pr-6 lg:px-6 lg:first:pl-0 lg:last:pr-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brass-300/90">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-xl font-medium text-ivory-50">{item.value}</p>
                  <p className="mt-0.5 text-xs text-ivory-50/60">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────────── EL ESTUDIO / PERFIL ───────────────────── */}
        <section id="estudio" className="editorial-grain relative border-b border-ivory-200 py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
            {/* Editorial visual column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="relative lg:col-span-5"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-4 -right-4 hidden h-full w-full border border-brass-500/45 sm:block"
                />
                <div className="relative overflow-hidden border border-ivory-200 bg-navy-900">
                  <img
                    src="/images/study-desk.jpg"
                    alt="Escritorio jurídico con códigos empastados, balanza de bronce y pluma estilográfica"
                    className="aspect-[3/4] w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/75 to-transparent p-6 text-ivory-50">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brass-300">
                      Dirección del Estudio
                    </p>
                    <p className="mt-1 font-display text-2xl font-medium">{FIRM_INFO.lawyerName}</p>
                    <p className="mt-1 text-xs text-ivory-50/75">
                      Derecho y Ciencias Políticas · Universidad de Huánuco
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[11px] italic text-slate-muted">
                Imagen editorial referencial del despacho. Puede sustituirse por la fotografía
                oficial del abogado en <code className="font-mono text-[10px]">public/images/</code>.
              </p>
            </motion.div>

            {/* Narrative column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-brass-500" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass-600">
                  Sobre el Estudio
                </span>
              </div>

              <h2 className="font-display text-4xl font-medium leading-[1.12] text-navy-900 sm:text-5xl">
                Una defensa formada en la investigación jurídica y en la realidad del juzgado.
              </h2>

              <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-slate-body sm:text-base">
                <p>
                  El <strong className="font-semibold text-navy-900">{FIRM_INFO.fullName}</strong>{' '}
                  nace del ejercicio técnico y comprometido de la abogacía frente a conflictos que
                  exigen precisión procesal, lectura minuciosa del expediente y serenidad en la toma
                  de decisiones.
                </p>
                <p>
                  Formado en la{' '}
                  <strong className="font-semibold text-navy-900">
                    Facultad de Derecho y Ciencias Políticas de la Universidad de Huánuco
                  </strong>
                  , donde desarrolló su investigación sobre la tenencia compartida en el Perú, Luis
                  Mera Naval suma además experiencia como{' '}
                  <strong className="font-semibold text-navy-900">
                    especialista legal en órganos jurisdiccionales de la Corte Superior de Justicia
                    de Lima Norte
                  </strong>
                  .
                </p>
                <p>
                  Esa perspectiva permite construir escritos sólidos, anticipar criterios
                  jurisdiccionales y patrocinar procesos de alta exigencia, desde investigaciones
                  fiscales hasta recursos de agravio constitucional ante el{' '}
                  <strong className="font-semibold text-navy-900">
                    Tribunal Constitucional del Perú
                  </strong>
                  .
                </p>
              </div>

              {/* Three pillars */}
              <div className="mt-10 divide-y divide-ivory-200 border-y border-ivory-200">
                {CORE_PILLARS.map((pillar, idx) => (
                  <div key={pillar.title} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                    <span className="font-display text-xl text-brass-600 tabular-nums sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <div className="sm:col-span-4">
                      <h3 className="font-display text-xl font-semibold leading-snug text-navy-900">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-body sm:col-span-7">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ───────────────────── ÁREAS DE PRÁCTICA ───────────────────── */}
        <section id="areas" className="bg-ivory-100/75 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-brass-500" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass-600">
                    Áreas de Práctica
                  </span>
                </div>
                <h2 className="font-display text-4xl font-medium leading-[1.1] text-navy-900 sm:text-5xl">
                  Especialidades legales con enfoque estratégico.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate-body">
                Seleccione un área para revisar los asuntos que patrocinamos, los documentos
                recomendados para la primera evaluación y el respaldo profesional correspondiente.
              </p>
            </div>

            {/* Category filter tabs */}
            <div
              className="mt-10 flex flex-wrap gap-2 border-b border-ivory-200 pb-5"
              role="tablist"
              aria-label="Filtrar áreas de práctica"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = selectedFilter === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFilter(opt.id)}
                    className={`cursor-pointer border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                      active
                        ? 'border-navy-900 bg-navy-900 text-ivory-50'
                        : 'border-ivory-200 bg-white text-slate-body hover:border-brass-500 hover:text-navy-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>

            {/* Practice area cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredAreas.map((area) => {
                  const Icon = AREA_ICONS[area.id] ?? Scale
                  return (
                    <motion.article
                      layout
                      key={area.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => setActiveArea(area)}
                      className="group flex cursor-pointer flex-col justify-between border border-ivory-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brass-500/70 hover:shadow-[0_18px_40px_rgba(15,26,36,0.07)]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex h-11 w-11 items-center justify-center border border-ivory-200 bg-ivory-50 text-navy-900 transition-colors group-hover:border-brass-500 group-hover:bg-navy-900 group-hover:text-brass-300">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-display text-2xl font-medium text-brass-500/80 tabular-nums">
                            {area.index}
                          </span>
                        </div>

                        <h3 className="mt-6 font-display text-3xl font-medium leading-tight text-navy-900">
                          {area.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-body">
                          {area.summary}
                        </p>

                        <ul className="mt-5 space-y-1.5 border-t border-ivory-200/80 pt-4">
                          {area.keyMatters.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-body"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 bg-brass-500" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-ivory-200 pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-navy-900 transition-colors group-hover:text-brass-600">
                        <span>Ver alcance y requisitos</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>

              {/* Editorial consultation prompt card when viewing all 5 areas */}
              {selectedFilter === 'todas' && (
                <div className="flex flex-col justify-between border border-navy-800 bg-navy-900 p-8 text-ivory-50">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-300">
                      Orientación Personalizada
                    </span>
                    <h3 className="mt-4 font-display text-3xl font-medium leading-tight">
                      ¿Su caso involucra varias materias o un plazo próximo?
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-ivory-50/75">
                      Muchos conflictos legales cruzan el ámbito penal, civil y constitucional.
                      Revisamos su expediente de forma integral antes de definir la estrategia.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenConsult()}
                    className="group mt-8 inline-flex cursor-pointer items-center justify-between border border-brass-400/70 bg-brass-500 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 transition-colors hover:bg-brass-400"
                  >
                    <span>Agendar Evaluación</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ───────────────────── TRAYECTORIA (DARK BAND) ───────────────────── */}
        <section
          id="trayectoria"
          className="relative overflow-hidden bg-navy-900 py-24 text-ivory-50 lg:py-32"
        >
          {/* Subtle neoclassical courthouse architectural backdrop */}
          <img
            src="/images/courthouse-columns.jpg"
            alt="Fachada arquitectónica clásica de palacio de justicia"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.14]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-900/92 to-navy-950/95"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-brass-400" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass-300">
                  Trayectoria Profesional
                </span>
              </div>
              <h2 className="font-display text-4xl font-medium leading-[1.1] sm:text-5xl">
                Hitos académicos, judiciales y de litigio en el Perú.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ivory-50/75 sm:text-base">
                Síntesis basada en registros académicos, institucionales y jurisprudenciales de
                carácter público.
              </p>
            </div>

            <div className="mt-14 divide-y divide-white/12 border-y border-white/12">
              {TRAJECTORY_TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="grid gap-4 py-8 lg:grid-cols-12 lg:items-start lg:gap-8"
                >
                  <div className="lg:col-span-3">
                    <p className="font-display text-2xl font-medium text-brass-300 tabular-nums">
                      {item.period}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory-50/55">
                      {item.category}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl font-medium leading-snug text-ivory-50 sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium tracking-[0.04em] text-brass-300/90">
                      {item.institution}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-ivory-50/75 lg:col-span-5">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── INVESTIGACIÓN Y REGISTROS PÚBLICOS ─────────────── */}
        <section id="publicaciones" className="border-b border-ivory-200 bg-ivory-50 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-brass-500" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass-600">
                    Respaldo Verificable
                  </span>
                </div>
                <h2 className="font-display text-4xl font-medium leading-[1.1] text-navy-900 sm:text-5xl">
                  Investigación jurídica y expedientes públicos destacados.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate-body">
                Publicaciones y actuaciones procesales consultables en los repositorios oficiales
                del Estado peruano.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {PUBLIC_RECORDS.map((record) => {
                const isThesis = record.id === 'tesis-udh'
                return (
                  <article
                    key={record.id}
                    className="group flex flex-col justify-between border border-ivory-200 bg-white p-8 transition-all duration-300 hover:border-brass-500/70 hover:shadow-[0_18px_40px_rgba(15,26,36,0.06)] sm:p-10"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 border border-brass-500/40 bg-ivory-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brass-600">
                          {isThesis ? (
                            <BookOpen className="h-3 w-3" />
                          ) : (
                            <Landmark className="h-3 w-3" />
                          )}
                          {record.badge}
                        </span>
                        <span className="font-mono text-xs text-slate-muted tabular-nums">
                          {record.year}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-3xl font-medium leading-snug text-navy-900">
                        {record.title}
                      </h3>

                      <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-600">
                        {record.referenceCode}
                      </p>
                      <p className="mt-1 text-xs text-slate-muted">{record.institution}</p>

                      <p className="mt-5 text-sm leading-relaxed text-slate-body">
                        {record.summary}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ivory-200 pt-5">
                      <button
                        type="button"
                        onClick={() => setActiveRecord(record)}
                        className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-900 transition-colors hover:text-brass-600"
                      >
                        Ver ficha completa
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      {record.externalUrl && (
                        <a
                          href={record.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-medium text-slate-muted underline decoration-ivory-200 underline-offset-4 transition-colors hover:text-navy-900 hover:decoration-brass-500"
                        >
                          {record.externalLabel}
                        </a>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>

            {/* SINOE / Interoperability strip */}
            <div className="mt-8 flex flex-col items-start justify-between gap-5 border border-ivory-200 bg-ivory-100 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-start gap-3.5">
                <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-brass-600" />
                <p className="text-sm leading-relaxed text-navy-900">
                  <strong className="font-semibold">Gestión electrónica e interoperabilidad:</strong>{' '}
                  Patrocinio coordinado mediante casilla electrónica judicial (SINOE) y audiencias
                  virtuales para clientes en todo el Perú.
                </p>
              </div>
              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass-600">
                {STATIC_NOTES.barNote.split(' y ')[0]}
              </span>
            </div>
          </div>
        </section>

        {/* ───────────────────── METODOLOGÍA ───────────────────── */}
        <section id="metodologia" className="border-b border-ivory-200 bg-ivory-100/60 py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-brass-500" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass-600">
                  Cómo Trabajamos
                </span>
              </div>
              <h2 className="font-display text-4xl font-medium leading-[1.1] text-navy-900 sm:text-5xl">
                Un proceso ordenado, claro y sin improvisaciones.
              </h2>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {METHODOLOGY_STEPS.map((step) => (
                <div key={step.number} className="border-t-2 border-navy-900/15 pt-6 transition-colors hover:border-brass-500">
                  <span className="font-display text-4xl font-medium text-brass-600 tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-body">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────────── FAQ ───────────────────── */}
        <section className="border-b border-ivory-200 bg-ivory-50 py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-4">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-brass-500" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass-600">
                  Preguntas Frecuentes
                </span>
              </div>
              <h2 className="font-display text-4xl font-medium leading-[1.1] text-navy-900">
                Información clave antes de su consulta.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-body">
                Resolvemos las dudas más comunes sobre nuestra modalidad de atención, requisitos y
                seguimiento procesal.
              </p>
            </div>

            <div className="divide-y divide-ivory-200 border-y border-ivory-200 lg:col-span-8">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors hover:text-brass-600"
                    >
                      <span className="font-display text-2xl font-medium leading-snug text-navy-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-brass-600 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-sm leading-relaxed text-slate-body sm:text-[15px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ───────────────────── CONTACTO ───────────────────── */}
        <section id="contacto" className="editorial-grain bg-ivory-100/80 py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
            {/* Contact details */}
            <div className="lg:col-span-5">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-brass-500" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brass-600">
                  Contacto Directo
                </span>
              </div>

              <h2 className="font-display text-4xl font-medium leading-[1.1] text-navy-900 sm:text-5xl">
                Conversemos sobre su caso con total reserva.
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-slate-body sm:text-[15px]">
                Atendemos consultas presenciales en Lima y asesorías virtuales para clientes en todo
                el territorio nacional.
              </p>

              <div className="mt-9 space-y-5 border-t border-ivory-200 pt-7">
                {backendStatus === 'offline' && (
                  <div
                    role="alert"
                    className="flex flex-col gap-3 border border-red-200 bg-red-50 px-4 py-3.5 text-xs leading-relaxed text-red-900"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                      <span>
                        <strong className="font-semibold">Backend desconectado:</strong> los datos
                        de WhatsApp, teléfono, correo y ubicación se cargan desde Spring Boot (
                        <code className="font-mono text-[11px]">GET /api/firm</code>). Encienda la
                        API para habilitarlos.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => void loadFirmContact()}
                      className="inline-flex w-fit cursor-pointer items-center gap-1.5 border border-red-300 bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-red-800 transition-colors hover:bg-red-100"
                    >
                      <RefreshCw className="h-3 w-3" />
                      Reintentar conexión
                    </button>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-brass-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-900">
                      Sede y Dirección
                    </p>
                    {firmContact ? (
                      <>
                        <p className="mt-1 text-sm font-medium text-navy-900">
                          {firmContact.address.line1}
                        </p>
                        <p className="text-sm text-slate-body">{firmContact.address.line2}</p>
                        <a
                          href={firmContact.address.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-brass-600 transition-colors hover:text-navy-900"
                        >
                          Ver ubicación en Google Maps
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </>
                    ) : (
                      <p className="mt-1 text-xs italic text-slate-muted">
                        {backendStatus === 'loading'
                          ? 'Cargando ubicación desde el servidor...'
                          : 'Ubicación no disponible sin conexión al backend.'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-brass-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-900">
                      Teléfono / WhatsApp
                    </p>
                    {firmContact ? (
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                        <a
                          href={phoneHref}
                          className="text-sm font-medium text-navy-900 tabular-nums transition-colors hover:text-brass-600"
                        >
                          {firmContact.phoneDisplay}
                        </a>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-600 transition-colors hover:text-navy-900"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          Escribir por WhatsApp
                        </a>
                      </div>
                    ) : (
                      <p className="mt-1 text-xs italic text-slate-muted">
                        {backendStatus === 'loading'
                          ? 'Cargando teléfono y WhatsApp desde el servidor...'
                          : 'WhatsApp y teléfono no disponibles sin conexión al backend.'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-brass-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-900">
                      Correo Electrónico
                    </p>
                    {firmContact ? (
                      <a
                        href={emailHref}
                        className="mt-1 inline-block text-sm font-medium text-navy-900 transition-colors hover:text-brass-600"
                      >
                        {firmContact.email}
                      </a>
                    ) : (
                      <p className="mt-1 text-xs italic text-slate-muted">
                        {backendStatus === 'loading'
                          ? 'Cargando correo desde el servidor...'
                          : 'Correo no disponible sin conexión al backend.'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-brass-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-900">
                      Horario de Atención
                    </p>
                    <p className="mt-1 text-sm text-slate-body">
                      {firmContact
                        ? firmContact.hours
                        : backendStatus === 'loading'
                          ? 'Cargando horario...'
                          : 'Horario no disponible sin conexión al backend.'}
                    </p>
                    <p className="mt-1 text-xs font-medium text-brass-600">
                      {STATIC_NOTES.emergencyNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 border-l-2 border-brass-500 bg-white px-4 py-3.5 text-xs leading-relaxed text-slate-body">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brass-600" />
                <span>
                  <strong className="font-semibold text-navy-900">Reserva y secreto profesional:</strong>{' '}
                  Toda consulta y documentación remitida al estudio es revisada de manera directa y
                  estrictamente confidencial.
                </span>
              </div>
            </div>

            {/* Form card */}
            <div className="border border-ivory-200 bg-ivory-50 p-7 shadow-[0_20px_50px_rgba(15,26,36,0.06)] sm:p-10 lg:col-span-7">
              <ConsultationForm defaultAreaId={consultDefaultArea} />
            </div>
          </div>
        </section>
      </main>

      {/* ───────────────────────── FOOTER ───────────────────────── */}
      <footer className="border-t border-white/10 bg-navy-950 text-ivory-50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3.5">
                <BrandSeal variant="light" size="md" />
                <div>
                  <p className="font-display text-2xl font-medium tracking-[0.04em]">
                    {FIRM_INFO.shortName}
                  </p>
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-brass-300">
                    Estudio Jurídico
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory-50/65">
                Defensa técnica en Derecho Constitucional, Penal, Familia, Civil y Administrativo.
                Atención presencial en Lima y patrocinio virtual a nivel nacional.
              </p>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-300">
                Áreas de Práctica
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory-50/70">
                {PRACTICE_AREAS.map((area) => (
                  <li key={area.id}>
                    <button
                      type="button"
                      onClick={() => setActiveArea(area)}
                      className="cursor-pointer transition-colors hover:text-brass-300"
                    >
                      {area.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-300">
                Navegación
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory-50/70">
                <li>
                  <a href="#estudio" className="transition-colors hover:text-brass-300">
                    El Estudio
                  </a>
                </li>
                <li>
                  <a href="#areas" className="transition-colors hover:text-brass-300">
                    Áreas de Práctica
                  </a>
                </li>
                <li>
                  <a href="#trayectoria" className="transition-colors hover:text-brass-300">
                    Trayectoria
                  </a>
                </li>
                <li>
                  <a href="#publicaciones" className="transition-colors hover:text-brass-300">
                    Publicaciones y Casos
                  </a>
                </li>
                <li>
                  <a href="#contacto" className="transition-colors hover:text-brass-300">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-300">
                Consultas y Citas
              </h4>
              {firmContact ? (
                <>
                  <a
                    href={firmContact.address.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 block text-sm leading-relaxed text-ivory-50/70 transition-colors hover:text-brass-300"
                  >
                    {firmContact.address.line1}
                    <br />
                    {firmContact.address.line2}
                  </a>
                  <a
                    href={phoneHref}
                    className="mt-2 inline-block text-sm text-ivory-50/85 tabular-nums transition-colors hover:text-brass-300"
                  >
                    {firmContact.phoneDisplay}
                  </a>
                  <a
                    href={emailHref}
                    className="mt-1 block text-sm text-ivory-50/70 transition-colors hover:text-brass-300"
                  >
                    {firmContact.email}
                  </a>
                </>
              ) : (
                <p className="mt-4 text-xs italic leading-relaxed text-ivory-50/55">
                  {backendStatus === 'loading'
                    ? 'Cargando datos de contacto...'
                    : 'Datos de contacto y ubicación disponibles al conectar con la API Spring Boot.'}
                </p>
              )}
              <button
                type="button"
                onClick={() => handleOpenConsult()}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 border border-brass-400/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass-300 transition-colors hover:bg-brass-500 hover:text-navy-950"
              >
                Solicitar Consulta
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ivory-50/50 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {FIRM_INFO.fullName}. Todos los derechos reservados.</p>
            <p>
              Contenido informativo referencial. Cada caso requiere evaluación jurídica
              individualizada.
            </p>
          </div>
        </div>
      </footer>

      {/* Subtle floating consultation button */}
      <button
        type="button"
        onClick={() => handleOpenConsult()}
        className="group fixed bottom-6 right-6 z-30 inline-flex cursor-pointer items-center gap-2.5 border border-brass-400/70 bg-navy-900 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 shadow-[0_12px_32px_rgba(11,20,28,0.35)] transition-all hover:bg-brass-500 hover:text-navy-950"
        aria-label="Abrir consulta rápida"
      >
        <MessageSquare className="h-4 w-4 text-brass-300 transition-colors group-hover:text-navy-950" />
        <span className="hidden sm:inline">Consulta Rápida</span>
      </button>

      {/* Interactive drawers and modals */}
      <PracticeDrawer
        area={activeArea}
        onClose={() => setActiveArea(null)}
        onConsult={(areaId) => handleOpenConsult(areaId)}
      />
      <RecordModal record={activeRecord} onClose={() => setActiveRecord(null)} />
      <ConsultationModal
        open={consultModalOpen}
        defaultAreaId={consultDefaultArea}
        onClose={() => setConsultModalOpen(false)}
      />
    </div>
  )
}

export default App
