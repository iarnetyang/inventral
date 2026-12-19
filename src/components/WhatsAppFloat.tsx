import { trackEvent } from '../lib/analytics'

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/254754787040"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Inventral Tech on WhatsApp"
      onClick={() => trackEvent('whatsapp_click', { source: 'floating_button' })}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M16.02 3.2a12.72 12.72 0 0 0-10.9 19.3L3.2 28.8l6.44-1.87A12.72 12.72 0 1 0 16.02 3.2Zm0 23.25c-2.04 0-4.04-.55-5.8-1.6l-.42-.25-3.82 1.1 1.12-3.72-.27-.43a10.6 10.6 0 1 1 9.19 4.9Zm5.82-7.95c-.32-.16-1.87-.92-2.16-1.02-.29-.1-.5-.16-.71.16-.2.31-.81 1.02-.99 1.23-.18.21-.36.23-.67.08-.31-.16-1.3-.48-2.48-1.53a9.3 9.3 0 0 1-1.72-2.14c-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.2 2.23 3.4 5.4 4.77.76.33 1.35.52 1.81.67.76.24 1.45.2 2 .12.61-.09 1.87-.76 2.13-1.5.26-.73.26-1.36.18-1.49-.08-.13-.29-.2-.6-.36Z" />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  )
}
