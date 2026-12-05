import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Header from './components/Header'
import Footer from './components/Footer'
import Loader from './components/Loader'
import { routes } from './lib/routes'
import Home from './pages/Home'
import About from './pages/About'
import Team from './pages/Team'
import Solutions from './pages/Solutions'
import Products from './pages/Products'
import SmartRentals from './pages/SmartRentals'
import Projects from './pages/Projects'
import Research from './pages/Research'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import ProductDetail from './pages/ProductDetail'
import InventralWifi from './pages/InventralWifi'
import WhatsAppFloat from './components/WhatsAppFloat'
import Seo from './components/Seo'

export default function App() {
  const location = useLocation()
  const reduce = useReducedMotion()
  const route = routes.find((r) => r.path === location.pathname)

  useEffect(() => {
    document.title = !route || route.path === '/' ? 'Inventral Tech' : `${route.title} | Inventral Tech`
  }, [route])

  return (
    <>
      <Seo />
      <Loader />
      <button className="skip" onClick={() => document.getElementById('main')?.focus()}>Skip to content</button>
      <Header />
      <WhatsAppFloat />
      {!reduce && (
        <motion.div
          key={`sweep-${location.pathname}`}
          aria-hidden
          className="sweep"
          initial={{ scaleX: 0, opacity: 1, originX: 0 }}
          animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
          transition={{ duration: 0.9, times: [0, 0.55, 1], ease: 'easeInOut' }}
        />
      )}
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.div
          key={location.pathname}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.22 } }}
        >
          <main id="main" tabIndex={-1}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/team" element={<Team />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/products" element={<Products />} />
              <Route path="/smart-rentals" element={<SmartRentals />} />
              <Route path="/products/inventral-wifi" element={<InventralWifi />} />
              <Route path="/wifi-billing" element={<Navigate to="/products/inventral-wifi" replace />} />
              <Route path="/inventral-pos" element={<ProductDetail pathname="/inventral-pos" />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/research" element={<Research />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </>
  )
}
