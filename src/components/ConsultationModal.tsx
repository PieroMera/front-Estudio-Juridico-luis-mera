import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { ConsultationForm } from './ConsultationForm'

interface ConsultationModalProps {
  open: boolean
  defaultAreaId?: string
  onClose: () => void
}

export function ConsultationModal({ open, defaultAreaId, onClose }: ConsultationModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-950/75 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-ivory-200 bg-ivory-50 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-white/10 bg-navy-900 px-6 py-5 text-ivory-50 sm:px-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brass-300">
                  Atención Directa · Lima y Nacional
                </p>
                <h3 id="consult-modal-title" className="mt-1 font-display text-2xl font-medium sm:text-3xl">
                  Agendar Evaluación de Caso
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 text-ivory-50/80 transition-colors hover:border-brass-400 hover:text-brass-300"
                aria-label="Cerrar formulario de consulta"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <ConsultationForm defaultAreaId={defaultAreaId} compact />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
