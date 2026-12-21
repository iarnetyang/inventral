export type ProductStatus = 'live' | 'in-development' | 'concept'
export type ProductKey = 'smart-rentals' | 'wifi-billing' | 'inventral-pos'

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
  preview: 'rentals' | 'wifi' | 'pos'
  screenshot: string
  launchUrl: string | undefined
}

const configuredUrl = (value: string | undefined) => value?.trim() || undefined

export const products: Product[] = [
  {
    key: 'smart-rentals',
    name: 'Smart Rentals',
    shortName: 'Smart Rentals',
    route: '/smart-rentals',
    status: 'live',
    statusLabel: 'Live application',
    accent: '#34d3a9',
    description: 'A property and rental management system for property operations, tenant records, rent tracking and administration.',
    audience: 'Property owners, managers and letting teams who need a clearer view of their units and monthly rent.',
    features: ['Property operations', 'Tenant management', 'Rent tracking', 'Administration'],
    preview: 'rentals',
    screenshot: '/smart-rentals-dashboard.png',
    launchUrl: configuredUrl(import.meta.env.VITE_SMART_RENTALS_URL) ?? 'https://smartrent-6xyv6lm3.manus.space/',
  },
  {
    key: 'wifi-billing',
    name: 'Inventral Wi-Fi',
    shortName: 'Inventral Wi-Fi',
    route: '/products/inventral-wifi',
    status: 'live',
    statusLabel: 'Live application',
    accent: '#60a5fa',
    description: 'A multi-tenant Wi-Fi billing and network management SaaS platform for hotspot businesses, ISPs and network operators.',
    audience: 'Hotspot owners, cyber cafés, hostels, apartments, restaurants, Wi-Fi resellers, ISPs and network operators.',
    features: ['MikroTik router and network management', 'Wi-Fi packages, pricing and bandwidth controls', 'Bulk voucher generation and management', 'M-Pesa payments and automated access', 'Customer, staff and session management', 'Sales analytics and business reports', 'Multi-location and multi-business support'],
    preview: 'wifi',
    screenshot: '/inventral-wifi-dashboard.png',
    launchUrl: configuredUrl(import.meta.env.VITE_WIFI_BILLING_URL) ?? 'https://invwifi-bfytxgrn.manus.space/',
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
    screenshot: '/inventral-pos-dashboard.png',
    launchUrl: configuredUrl(import.meta.env.VITE_INVENTRAL_POS_URL) ?? 'https://inventralpos-uccsjzyv.manus.space/',
  },
]

export function getProduct(key: string) {
  return products.find((product) => product.key === key)
}

export function getProductByRoute(pathname: string) {
  return products.find((product) => product.route === pathname)
}
