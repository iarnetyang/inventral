type EventParams = Record<string, string | number | boolean | undefined>

type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

export function trackEvent(name: string, params: EventParams = {}) {
  if (typeof window === 'undefined') return
  const target = window as AnalyticsWindow
  const event = { event: name, ...params }
  target.dataLayer = target.dataLayer ?? []
  target.dataLayer.push(event)
  target.gtag?.('event', name, params)
  window.dispatchEvent(new CustomEvent('inventral:analytics', { detail: event }))
}

export function initAnalytics(measurementId?: string) {
  if (typeof document === 'undefined' || !measurementId || document.querySelector('[data-inventral-analytics]')) return
  const target = window as AnalyticsWindow
  target.dataLayer = target.dataLayer ?? []
  target.gtag = target.gtag ?? ((...args: unknown[]) => target.dataLayer?.push(args))
  target.gtag('js', new Date())
  target.gtag('config', measurementId, { anonymize_ip: true })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  script.dataset.inventralAnalytics = 'true'
  document.head.appendChild(script)
}
