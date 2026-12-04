export type Route = { path: string; label: string; title: string; hint: string }

export const routes: Route[] = [
  { path: '/', label: 'Home', title: 'Inventral Tech', hint: 'Start here' },
  { path: '/solutions', label: 'Solutions', title: 'Solutions', hint: 'What we build for clients' },
  { path: '/products', label: 'Products', title: 'Products', hint: 'What we build and own' },
  { path: '/smart-rentals', label: 'Smart Rentals', title: 'Smart Rentals', hint: 'Property and rental management' },
  { path: '/wifi-billing', label: 'WiFi Billing', title: 'WiFi Billing', hint: 'Hotspot and billing management' },
  { path: '/inventral-pos', label: 'Inventral POS', title: 'Inventral POS', hint: 'Point-of-sale and inventory' },
  { path: '/akan', label: 'AKAN', title: 'AKAN', hint: 'Opportunities for writers' },
  { path: '/projects', label: 'Projects', title: 'Projects', hint: 'Client work and case studies' },
  { path: '/about', label: 'About', title: 'About us', hint: 'Who we are and what we believe' },
  { path: '/team', label: 'Team', title: 'Our team', hint: 'The founding team' },
  { path: '/research', label: 'Research & Innovation', title: 'Research & Innovation', hint: 'What we are exploring' },
  { path: '/contact', label: 'Contact', title: 'Contact', hint: 'Start a conversation' },
]

/** Links shown in the desktop bar. The menu lists every route. */
export const primaryNav = ['/solutions', '/products', '/projects', '/about', '/team', '/research']

export function pathFromHash(hash: string) {
  const name = hash.replace(/^#/, '')
  return routes.find((r) => r.path === `/${name}`)?.path ?? '/'
}
