import { useEffect, useState } from 'react'
import { CheckCircle2, ArrowRight, MessageSquare, Shield, Loader2, AlertCircle } from 'lucide-react'
import { PRACTICE_AREAS } from '../data/firmData'

interface ConsultationFormProps {
  defaultAreaId?: string
  compact?: boolean
  onSuccess?: () => void
}

interface FormState {
  fullName: string
  phone: string
  email: string
  areaId: string
  modality: 'presencial' | 'virtual'
  urgency: 'normal' | 'urgente'
  city: string
  caseReference: string
  message: string
}

interface SubmittedResult {
  referenceCode: string
  whatsappUrl: string
  emailNotified: boolean
}

const INITIAL_STATE: FormState = {
  fullName: '',
  phone: '',
  email: '',
  areaId: 'penal',
  modality: 'virtual',
  urgency: 'normal',
  city: 'Lima',
  caseReference: '',
  message: '',
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '')

export function ConsultationForm({ defaultAreaId, compact = false, onSuccess }: ConsultationFormProps) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    areaId: defaultAreaId || 'penal',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<SubmittedResult | null>(null)

  useEffect(() => {
    if (defaultAreaId) {
      setForm((prev) => ({ ...prev, areaId: defaultAreaId }))
    }
  }, [defaultAreaId])

  const selectedArea = PRACTICE_AREAS.find((a) => a.id === form.areaId)

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (form.fullName.trim().length < 3) next.fullName = 'Ingrese su nombre completo.'
    if (form.phone.replace(/\D/g, '').length < 7) next.phone = 'Ingrese un teléfono o WhatsApp válido.'
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Correo electrónico no válido.'
    }
    if (form.message.trim().length < 15) {
      next.message = 'Describa brevemente su consulta (mínimo 15 caracteres).'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    if (!validate()) return

    setSubmitting(true)
    try {
      const response = await fetch(`${API_BASE_URL}/api/consultations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          areaId: form.areaId,
          modality: form.modality,
          urgency: form.urgency,
          city: form.city.trim(),
          caseReference: form.caseReference.trim(),
          message: form.message.trim(),
        }),
      })

      const data = (await response.json().catch(() => null)) as
        | {
            ok: true
            consultation: {
              referenceCode: string
              whatsappUrl: string
              emailNotified: boolean
            }
          }
        | {
            ok: false
            error?: string
            details?: Partial<Record<keyof FormState, string[]>>
          }
        | null

      if (!response.ok || !data || !data.ok) {
        if (data && !data.ok && data.details) {
          const fieldErrors: Partial<Record<keyof FormState, string>> = {}
          for (const [key, messages] of Object.entries(data.details)) {
            if (messages?.[0]) {
              fieldErrors[key as keyof FormState] = messages[0]
            }
          }
          setErrors(fieldErrors)
        }
        const isBackendDown = response.status >= 502 || (!data && response.status >= 500)
        setSubmitError(
          isBackendDown
            ? 'No se pudo conectar con el servidor backend. Verifica que la API Spring Boot esté encendida e intenta nuevamente.'
            : (data && !data.ok && data.error) ||
                'No se pudo registrar la consulta en este momento. Intente nuevamente o escríbanos por WhatsApp.',
        )
        return
      }

      setSubmitted({
        referenceCode: data.consultation.referenceCode,
        whatsappUrl: data.consultation.whatsappUrl,
        emailNotified: data.consultation.emailNotified,
      })
      onSuccess?.()
    } catch {
      setSubmitError(
        'No se pudo conectar con el servidor backend. Verifica que la API Spring Boot esté encendida e intenta nuevamente.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="border border-brass-400/50 bg-white p-7 text-navy-900 sm:p-9">
        <div className="flex h-12 w-12 items-center justify-center bg-navy-900 text-brass-300">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brass-600">
          Solicitud registrada en el sistema
        </p>
        <h3 className="mt-2 font-display text-3xl font-medium">
          Gracias, {form.fullName.split(' ')[0]}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-body">
          Su solicitud de evaluación en{' '}
          <strong className="font-semibold text-navy-900">{selectedArea?.title}</strong> quedó
          guardada con el código{' '}
          <span className="font-mono font-semibold text-navy-900 tabular-nums">
            {submitted.referenceCode}
          </span>
          . Guarde este código para consultar el estado de su atención.
          {submitted.emailNotified && ' También se envió una alerta interna al estudio.'}
        </p>

        <div className="mt-6 grid gap-3 border-y border-ivory-200 py-4 text-xs text-slate-body sm:grid-cols-2">
          <div>
            <span className="block uppercase tracking-[0.16em] text-slate-muted">Modalidad</span>
            <span className="mt-0.5 block font-medium text-navy-900 capitalize">
              {form.modality} ({form.city || 'Perú'})
            </span>
          </div>
          <div>
            <span className="block uppercase tracking-[0.16em] text-slate-muted">Prioridad</span>
            <span className="mt-0.5 block font-medium text-navy-900">
              {form.urgency === 'urgente' ? 'Atención prioritaria / urgente' : 'Evaluación estándar'}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 bg-navy-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition-colors hover:bg-brass-600"
          >
            <MessageSquare className="h-4 w-4" />
            Confirmar por WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null)
              setSubmitError(null)
              setForm({ ...INITIAL_STATE, areaId: defaultAreaId || 'penal' })
              setErrors({})
            }}
            className="cursor-pointer border border-ivory-200 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-body transition-colors hover:border-navy-900 hover:text-navy-900"
          >
            Nueva consulta
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
          <span>{submitError}</span>
        </div>
      )}

      <div className={`grid gap-5 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
            Nombre y apellidos *
          </label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Ej. Carlos Mendoza Quispe"
            disabled={submitting}
            className={`w-full border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-muted/60 focus:border-brass-500 focus:outline-none disabled:opacity-60 ${
              errors.fullName ? 'border-red-700' : 'border-ivory-200'
            }`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
            Teléfono / WhatsApp *
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+51 987 654 321"
            disabled={submitting}
            className={`w-full border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-muted/60 focus:border-brass-500 focus:outline-none disabled:opacity-60 ${
              errors.phone ? 'border-red-700' : 'border-ivory-200'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
            Área legal
          </label>
          <select
            value={form.areaId}
            onChange={(e) => setForm({ ...form, areaId: e.target.value })}
            disabled={submitting}
            className="w-full border border-ivory-200 bg-white px-4 py-3 text-sm text-navy-900 focus:border-brass-500 focus:outline-none disabled:opacity-60"
          >
            {PRACTICE_AREAS.map((area) => (
              <option key={area.id} value={area.id}>
                {area.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
            Correo electrónico (opcional)
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="correo@ejemplo.com"
            disabled={submitting}
            className={`w-full border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-muted/60 focus:border-brass-500 focus:outline-none disabled:opacity-60 ${
              errors.email ? 'border-red-700' : 'border-ivory-200'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
            Modalidad de atención
          </span>
          <div className="grid grid-cols-2 border border-ivory-200 bg-white">
            <button
              type="button"
              disabled={submitting}
              onClick={() => setForm({ ...form, modality: 'virtual' })}
              className={`cursor-pointer py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                form.modality === 'virtual'
                  ? 'bg-navy-900 text-ivory-50'
                  : 'text-slate-body hover:text-navy-900'
              }`}
            >
              Virtual
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => setForm({ ...form, modality: 'presencial' })}
              className={`cursor-pointer border-l border-ivory-200 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                form.modality === 'presencial'
                  ? 'bg-navy-900 text-ivory-50'
                  : 'text-slate-body hover:text-navy-900'
              }`}
            >
              Presencial
            </button>
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
            Nivel de urgencia
          </span>
          <div className="grid grid-cols-2 border border-ivory-200 bg-white">
            <button
              type="button"
              disabled={submitting}
              onClick={() => setForm({ ...form, urgency: 'normal' })}
              className={`cursor-pointer py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                form.urgency === 'normal'
                  ? 'bg-navy-900 text-ivory-50'
                  : 'text-slate-body hover:text-navy-900'
              }`}
            >
              Estándar
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => setForm({ ...form, urgency: 'urgente' })}
              className={`cursor-pointer border-l border-ivory-200 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                form.urgency === 'urgente'
                  ? 'bg-brass-600 text-ivory-50'
                  : 'text-slate-body hover:text-navy-900'
              }`}
            >
              Urgente
            </button>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
              Ciudad / Distrito Judicial
            </label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Ej. Lima Norte, Cusco, Huánuco"
              disabled={submitting}
              className="w-full border border-ivory-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-muted/60 focus:border-brass-500 focus:outline-none disabled:opacity-60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
              N.° de Expediente / Carpeta (opcional)
            </label>
            <input
              type="text"
              value={form.caseReference}
              onChange={(e) => setForm({ ...form, caseReference: e.target.value })}
              placeholder="Ej. Exp. 00123-2026-0-0901..."
              disabled={submitting}
              className="w-full border border-ivory-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-muted/60 focus:border-brass-500 focus:outline-none disabled:opacity-60"
            />
          </div>
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
          Resumen breve del caso *
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Indique los hechos principales, etapa del proceso o plazo próximo de notificación..."
          disabled={submitting}
          className={`w-full resize-none border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-muted/60 focus:border-brass-500 focus:outline-none disabled:opacity-60 ${
            errors.message ? 'border-red-700' : 'border-ivory-200'
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group flex w-full cursor-pointer items-center justify-center gap-2.5 bg-navy-900 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-50 transition-colors hover:bg-brass-600 disabled:cursor-wait disabled:opacity-75"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Registrando solicitud...
          </>
        ) : (
          <>
            Solicitar Evaluación Confidencial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>

      <div className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-muted">
        <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-600" />
        <span>
          Información tratada bajo estricta confidencialidad y secreto profesional. Al enviar se
          registra su solicitud con código único para seguimiento directo.
        </span>
      </div>
    </form>
  )
}
