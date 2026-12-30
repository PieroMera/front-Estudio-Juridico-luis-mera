import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowUpRight, CheckCircle2, FileText, ShieldCheck } from 'lucide-react'
import type { PracticeArea } from '../data/firmData'

interface PracticeDrawerProps {
  area: PracticeArea | null
  onClose: () => void
  onConsult: (areaId: string) => void
}

export function PracticeDrawer({ area, onClose, onConsult }: PracticeDrawerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (area) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [area, onClose])

  return (
    <AnimatePresence>
      {area && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-area-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-950/65 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="relative flex h-full w-full max-w-xl flex-col bg-ivory-50 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-ivory-200 bg-navy-900 px-7 py-6 text-ivory-50">
              <div className="pr-4">
                <div className="mb-2 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-brass-300">
                  <span className="tabular-nums">Área {area.index}</span>
                  <span className="h-px w-6 bg-brass-400/60" />
                  <span>Mera &amp; Abogados</span>
                </div>
                <h3 id="drawer-area-title" className="font-display text-3xl font-medium leading-tight">
                  {area.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-white/20 text-ivory-50/80 transition-colors hover:border-brass-400 hover:text-brass-300"
                aria-label="Cerrar detalle del área"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-7 py-7">
              <p className="text-[15px] leading-relaxed text-slate-body">{area.description}</p>

              {/* Verified credential callout */}
              <div className="mt-6 flex items-start gap-3 border-l-2 border-brass-500 bg-ivory-100/90 px-4 py-3.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brass-600" />
                <p className="text-xs leading-relaxed text-navy-900">{area.credentialNote}</p>
              </div>

              {/* Key matters */}
              <div className="mt-8">
                <h4 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-navy-900">
                  <span>Asuntos y patrocinios frecuentes</span>
                </h4>
                <ul className="space-y-3">
                  {area.keyMatters.map((matter) => (
                    <li key={matter} className="flex items-start gap-3 border-b border-ivory-200/80 pb-3 text-sm text-slate-body last:border-b-0">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-600" />
                      <span>{matter}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preparation checklist */}
              <div className="mt-8 border border-ivory-200 bg-white p-5">
                <h4 className="mb-3.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy-900">
                  <FileText className="h-3.5 w-3.5 text-brass-600" />
                  Documentos sugeridos para su evaluación
                </h4>
                <ul className="space-y-2">
                  {area.preparationChecklist.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-body">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-brass-500" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="border-t border-ivory-200 bg-ivory-100 px-7 py-5">
              <button
                type="button"
                onClick={() => {
                  const id = area.id
                  onClose()
                  onConsult(id)
                }}
                className="group flex w-full cursor-pointer items-center justify-center gap-2 bg-navy-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-50 transition-colors hover:bg-brass-600"
              >
                Consultar sobre {area.shortTitle}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
