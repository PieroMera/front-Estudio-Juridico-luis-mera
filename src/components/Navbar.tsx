import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrandSeal } from './BrandSeal'
import { FIRM_INFO } from '../data/firmData'

interface NavbarProps {
  onOpenConsult: (areaId?: string) => void
}

const NAV_LINKS = [
  { href: '#estudio', label: 'El Estudio' },
  { href: '#areas', label: 'Áreas de Práctica' },
  { href: '#trayectoria', label: 'Trayectoria' },
  { href: '#publicaciones', label: 'Investigación y Casos' },
  { href: '#metodologia', label: 'Proceso' },
]

export function Navbar({ onOpenConsult }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-navy-900/95 py-3 shadow-[0_10px_30px_rgba(11,20,28,0.22)] backdrop-blur-md'
            : 'border-b border-white/10 bg-gradient-to-b from-navy-950/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a
            href="#inicio"
            className="group flex items-center gap-3.5 text-ivory-50 focus:outline-none"
          >
            <BrandSeal variant="light" size="md" />
            <div className="leading-tight">
              <div className="font-display text-xl font-medium tracking-[0.06em] text-ivory-50 transition-colors group-hover:text-brass-300">
                {FIRM_INFO.shortName}
              </div>
              <div className="text-[10px] font-medium uppercase tracking-[0.26em] text-brass-300/90">
                Estudio Jurídico
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium tracking-[0.04em] text-ivory-50/80 transition-colors hover:text-brass-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <button
              type="button"
              onClick={() => onOpenConsult()}
              className="group inline-flex cursor-pointer items-center gap-2 border border-brass-400/75 bg-brass-500/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition-all hover:border-brass-300 hover:bg-brass-500 hover:text-navy-950"
            >
              Agendar Consulta
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-ivory-50 transition-colors hover:border-brass-400 hover:text-brass-300 lg:hidden"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-navy-950/98 px-6 pb-10 pt-28 backdrop-blur-lg lg:hidden"
          >
            <nav className="flex h-full flex-col justify-between" aria-label="Menú móvil">
              <div className="space-y-1">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl text-ivory-50 transition-colors hover:text-brass-300"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-brass-400">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
                <motion.a
                  href="#contacto"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.28 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl text-ivory-50 transition-colors hover:text-brass-300"
                >
                  <span>Contacto</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-brass-400">06</span>
                </motion.a>
              </div>

              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-brass-300/80">
                  {FIRM_INFO.jurisdictionSummary}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenConsult()
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-brass-500 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-navy-950 transition-colors hover:bg-brass-400"
                >
                  Solicitar Evaluación de Caso
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
