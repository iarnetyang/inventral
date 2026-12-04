import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { primaryNav, routes } from '../lib/routes'
import Logo from './Logo'
import Button from './Button'
import SiteSearch from './SiteSearch'
import ThemeToggle from './ThemeToggle'

const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return

    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const menu = menuRef.current
    const first = menu?.querySelector<HTMLElement>(focusable)
    first?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !menu) return
      const items = Array.from(menu.querySelectorAll<HTMLElement>(focusable))
      if (!items.length) return
      const firstItem = items[0]
      const lastItem = items[items.length - 1]
      if (e.shiftKey && document.activeElement === firstItem) {
        e.preventDefault()
        lastItem.focus()
      } else if (!e.shiftKey && document.activeElement === lastItem) {
        e.preventDefault()
        firstItem.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      previousFocus.current?.focus()
    }
  }, [open])

  return (
    <header className="header">
      <div className="wrap">
        <div className="header__bar" style={{ position: 'relative', zIndex: 60 }}>
          <Link to="/" className="brand" aria-label="Inventral Tech, home">
            <Logo animate />
            <span>Inventral Tech</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {primaryNav.map((p) => {
              const r = routes.find((x) => x.path === p)!
              return <Link key={p} to={p} aria-current={pathname === p || (p === '/products' && pathname === '/smart-rentals') ? 'page' : undefined}>{r.label}</Link>
            })}
          </nav>
          <div className="header__end">
            <ThemeToggle />
            <SiteSearch />
            <Button to="/contact" small className="header__cta">Start a project</Button>
            <button
              ref={triggerRef}
              className="menu-btn"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close site menu' : 'Open site menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="menu-btn__bars" aria-hidden />
              <span className="menu-btn__label">{open ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="site-menu"
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false) }}
          >
            <div className="sheet__grid">
              <nav className="sheet__links" aria-label="All pages">
                {routes.map((r, i) => (
                  <motion.div key={r.path} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                    <Link to={r.path} aria-current={pathname === r.path ? 'page' : undefined}>
                      {r.label}
                      <small>{r.hint}</small>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="sheet__side">
                <p className="metal" style={{ font: '500 clamp(1.4rem,2.4vw,2rem)/1.2 var(--display)', letterSpacing: '-0.02em' }}>Innovating Africa's Digital Future.</p>
                <p className="muted">Software and digital platforms for clients. Products of our own. Research into what comes next.</p>
                <div className="row"><Button to="/contact">Start a project</Button></div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
