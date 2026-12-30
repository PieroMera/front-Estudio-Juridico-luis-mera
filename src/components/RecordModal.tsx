import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ExternalLink, Landmark, BookOpen, Check } from 'lucide-react'
import type { PublicRecordItem } from '../data/firmData'

interface RecordModalProps {
  record: PublicRecordItem | null
  onClose: () => void
}

export function RecordModal({ record, onClose }: RecordModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (record) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [record, onClose])

  return (
    <AnimatePresence>
      {record && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="record-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-950/70 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-2xl border border-ivory-200 bg-ivory-50 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-white/10 bg-navy-900 px-6 py-5 text-ivory-50 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-brass-400/50 text-brass-300">
                  {record.id === 'tesis-udh' ? (
                    <BookOpen className="h-4 w-4" />
                  ) : (
                    <Landmark className="h-4 w-4" />
                  )}
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brass-300">
                    {record.badge} · {record.year}
                  </p>
                  <p className="text-xs text-ivory-50/75">{record.referenceCode}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 text-ivory-50/80 transition-colors hover:border-brass-400 hover:text-brass-300"
                aria-label="Cerrar ficha"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 py-7 sm:px-8">
              <h3
                id="record-modal-title"
                className="font-display text-2xl font-medium leading-snug text-navy-900 sm:text-3xl"
              >
                {record.title}
              </h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-brass-600">
                {record.institution}
              </p>

              <div className="my-5 h-px w-full bg-ivory-200" />

              <p className="text-sm leading-relaxed text-slate-body sm:text-[15px]">
                {record.summary}
              </p>

              <ul className="mt-5 space-y-2.5 bg-white p-5 border border-ivory-200">
                {record.details.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-navy-900">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer border border-ivory-200 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-body transition-colors hover:border-navy-900 hover:text-navy-900"
                >
                  Cerrar
                </button>
                {record.externalUrl && (
                  <a
                    href={record.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-navy-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition-colors hover:bg-brass-600"
                  >
                    {record.externalLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
