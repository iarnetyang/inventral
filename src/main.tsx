import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/sora'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import './styles/tokens.css'
import './styles/ui.css'
import './styles/home.css'
import './styles/pages.css'
import './styles/products.css'
import './styles/theme.css'
import App from './App'
import HashSync from './lib/HashSync'
import { pathFromHash } from './lib/routes'
import { initAnalytics, trackEvent } from './lib/analytics'

const isPreview = import.meta.env.MODE === 'preview'

initAnalytics(import.meta.env.VITE_GA_MEASUREMENT_ID)
trackEvent('page_view', { page_path: window.location.pathname })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      {isPreview ? (
        // Single-file previews have no server, so pages are mirrored to `#name`.
        <MemoryRouter initialEntries={[pathFromHash(location.hash)]}>
          <HashSync />
          <App />
        </MemoryRouter>
      ) : (
        <BrowserRouter>
          <App />
        </BrowserRouter>
      )}
    </MotionConfig>
  </StrictMode>,
)
