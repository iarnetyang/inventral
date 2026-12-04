export type ProductStatus = 'live' | 'in-development' | 'concept'
export type ProductKey = 'smart-rentals' | 'wifi-billing' | 'inventral-pos' | 'akan'

export type Product = {
  key: ProductKey
  name: string
  shortName: string
  route: string
  status: ProductStatus
  statusLabel: string
  accent: string
  description: string
  audience: string
  features: string[]
  preview: 'rentals' | 'wifi' | 'pos' | 'akan'
  launchUrl: string | undefined
}

const configuredUrl = (value: string | undefined) => value?.trim() || undefined

export const products: Product[] = [
  {
    key: 'smart-rentals',
    name: 'Smart Rentals',
    shortName: 'Smart Rentals',
    route: '/smart-rentals',
    status: 'concept',
    statusLabel: 'Concept · not live',
    accent: '#34d3a9',
    description: 'A property and rental management system for property operations, tenant records, rent tracking and administration.',
    audience: 'Property owners, managers and letting teams who need a clearer view of their units and monthly rent.',
    features: ['Property operations', 'Tenant management', 'Rent tracking', 'Administration'],
    preview: 'rentals',
    launchUrl: configuredUrl(import.meta.env.VITE_SMART_RENTALS_URL),
  },
  {
    key: 'wifi-billing',
    name: 'WiFi Billing System',
    shortName: 'WiFi Billing',
    route: '/wifi-billing',
    status: 'in-development',
    statusLabel: 'In development',
    accent: '#60a5fa',
    description: 'A WiFi hotspot and billing management system for controlling access, plans, payments and subscriber activity.',
    audience: 'Internet service providers, hotspot operators and venues that need to manage paid WiFi access.',
    features: ['Hotspot and subscriber management', 'Access plans and vouchers', 'Billing and payment tracking', 'Usage visibility'],
    preview: 'wifi',
    launchUrl: configuredUrl(import.meta.env.VITE_WIFI_BILLING_URL),
  },
  {
    key: 'inventral-pos',
    name: 'Inventral POS',
    shortName: 'Inventral POS',
    route: '/inventral-pos',
    status: 'in-development',
    statusLabel: 'In development',
    accent: '#c084fc',
    description: 'A point-of-sale and inventory management system designed to keep sales, stock and daily business operations together.',
    audience: 'Retailers and growing businesses that want a dependable view of sales and inventory.',
    features: ['Sales and receipts', 'Inventory management', 'Product and pricing control', 'Operational reporting'],
    preview: 'pos',
    launchUrl: configuredUrl(import.meta.env.VITE_INVENTRAL_POS_URL),
  },
  {
    key: 'akan',
    name: 'AKAN',
    shortName: 'AKAN',
    route: '/akan',
    status: 'concept',
    statusLabel: 'Concept · not live',
    accent: '#f5b544',
    description: 'A writing opportunities and competitions platform connecting writers with funded tasks, competitions and client work.',
    audience: 'Writers, sponsors and organisations looking for a more discoverable way to share creative opportunities.',
    features: ['Funded writing tasks', 'Writing competitions', 'Client work', 'Searchable opportunities'],
    preview: 'akan',
    launchUrl: configuredUrl(import.meta.env.VITE_AKAN_URL),
  },
]

export function getProduct(key: string) {
  return products.find((product) => product.key === key)
}

export function getProductByRoute(pathname: string) {
  return products.find((product) => product.route === pathname)
}
