import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { routes } from '../lib/routes'

type SearchItem = {
  path: string
  label: string
  hint: string
  keywords: string
}

const items: SearchItem[] = [
  ...routes.map((route) => ({
    ...route,
    keywords: `${route.label} ${route.hint} ${route.path === '/smart-rentals' ? 'rent property tenants landlords housing dashboard' : ''} ${route.path === '/akan' ? 'writers opportunities publishing creative' : ''}`,
  })),
  { path: '/contact?product=wifi-billing', label: 'Wi-Fi billing', hint: 'Ask about our in-house billing system', keywords: 'internet hotspot payments billing connectivity' },
  { path: '/contact?product=pos', label: 'POS system', hint: 'Ask about our point-of-sale system', keywords: 'sales retail inventory point of sale business' },
]

export default function SiteSearch() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        triggerRef.current = document.activeElement as HTMLButtonElement | null
        setOpen(true)
      }
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setOpen(false)
    setQuery('')
  }, [pathname])

  useEffect(() => {
    if (!open) {
      triggerRef.current?.focus()
      return
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const normalized = query.trim().toLowerCase()
  const results = items.filter((item) => !normalized || `${item.label} ${item.hint} ${item.keywords}`.toLowerCase().includes(normalized))

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="search-trigger"
        aria-label="Search the site"
        onClick={(event) => { triggerRef.current = event.currentTarget; setOpen(true) }}
      >
        <span aria-hidden>⌕</span><span className="search-trigger__label">Search</span><kbd>⌘K</kbd>
      </button>

      {open && (
        <div className="search-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
          <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="site-search-title">
            <div className="search-dialog__head">
              <div>
                <span className="pill"><i />Find your way around</span>
                <h2 id="site-search-title" className="metal">Search Inventral Tech</h2>
              </div>
              <button type="button" className="search-dialog__close" aria-label="Close search" onClick={() => setOpen(false)}>Esc</button>
            </div>
            <label className="search-input">
              <span aria-hidden>⌕</span>
              <input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search solutions, products, or pages" aria-label="Search pages" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}>Clear</button>}
            </label>
            <div className="search-results" aria-live="polite">
              {results.length ? results.map((item) => (
                <Link key={`${item.path}-${item.label}`} to={item.path} onClick={() => setOpen(false)}>
                  <strong>{item.label}</strong><span>{item.hint}</span><b aria-hidden>↗</b>
                </Link>
              )) : <p className="search-empty">No pages matched “{query}”. Try “products”, “software”, or “contact”.</p>}
            </div>
            <p className="search-dialog__hint">Press <kbd>Esc</kbd> to close · <kbd>⌘K</kbd> or <kbd>Ctrl K</kbd> to open</p>
          </section>
        </div>
      )}
    </>
  )
}
