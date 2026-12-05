import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { routes } from '../lib/routes'

const origin = 'https://inventraltech.co.ke'
const defaultDescription = 'Inventral Tech designs software, digital products and useful technology for Africa’s future.'
const metadata: Record<string, { title: string; description: string; keywords: string }> = {
  '/': { title: 'Inventral Tech — Engineering Tomorrow. Today.', description: 'Inventral Tech designs software for clients and builds digital products of its own, from platforms to connected devices.', keywords: 'software development Kenya, digital products Africa, technology company Nairobi' },
  '/solutions': { title: 'Technology Solutions for Businesses | Inventral Tech', description: 'Custom software, websites, web applications, AI, IoT and digital solutions built around how your organisation works.', keywords: 'software company Kenya, web development Nairobi, AI solutions Kenya, IoT technology' },
  '/products': { title: 'Digital Products Built by Inventral Tech', description: 'Explore Smart Rentals and Inventral Wi-Fi, live digital products owned and operated by Inventral Tech, alongside Inventral POS in development.', keywords: 'Smart Rentals, Inventral Wi-Fi, Wi-Fi billing Kenya, hotspot management, POS system' },
  '/smart-rentals': { title: 'Smart Rentals | Property Management Technology', description: 'Smart Rentals is Inventral Tech’s property and rental management application for operations, tenants, rent tracking and administration.', keywords: 'property management Kenya, rental management software, tenant management' },
  '/products/inventral-wifi': { title: 'Inventral Wi-Fi | Wi-Fi Billing and Network Management', description: 'Inventral Wi-Fi is a multi-tenant Wi-Fi billing and network management SaaS platform for hotspot businesses, ISPs and network operators.', keywords: 'Inventral Wi-Fi, Wi-Fi billing Kenya, MikroTik hotspot management, M-Pesa internet access, voucher management' },
  '/inventral-pos': { title: 'Inventral POS | Point-of-Sale Software', description: 'Explore Inventral POS, an Inventral Tech product for sales, inventory and day-to-day business operations.', keywords: 'POS system Kenya, inventory management software, point of sale Nairobi' },
  '/projects': { title: 'Projects and Client Work | Inventral Tech', description: 'See selected digital platforms and client work developed by Inventral Tech.', keywords: 'web development projects Kenya, digital platform development, HMG Realty' },
  '/about': { title: 'About Inventral Tech', description: 'Learn how Inventral Tech builds useful software for clients and digital products for Africa’s future.', keywords: 'about Inventral Tech, technology company Nairobi, software company Africa' },
  '/team': { title: 'The Inventral Tech Team', description: 'Meet the people building Inventral Tech’s software, digital products and technology solutions.', keywords: 'Inventral Tech team, Iarn Etyang, software developers Kenya' },
  '/research': { title: 'Research and Innovation | Inventral Tech', description: 'Explore Inventral Tech’s experiments with emerging technology, connected devices and practical innovation.', keywords: 'technology research Kenya, innovation Africa, IoT research' },
  '/contact': { title: 'Contact Inventral Tech', description: 'Tell Inventral Tech what you want to build. Reach us directly by WhatsApp or email.', keywords: 'contact Inventral Tech, software quote Kenya, WhatsApp software developer' },
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = metadata[pathname] ?? { title: 'Page not found | Inventral Tech', description: defaultDescription, keywords: '' }
    const url = `${origin}${pathname === '/' ? '/' : pathname}`
    const image = `${origin}/inventral-logo-1200.png`
    const missing = !routes.some((route) => route.path === pathname)

    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'keywords', page.keywords)
    setMeta('name', 'robots', missing ? 'noindex, follow' : 'index, follow')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'Inventral Tech')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:image:alt', 'Inventral Tech logo')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', image)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [pathname])

  return null
}
