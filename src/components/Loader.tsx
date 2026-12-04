import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Logo from './Logo'

const KEY = 'inventral-intro-seen'

/** Short brand intro, shown once per browser session. */
export default function Loader() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem(KEY) } catch { return true }
  })

  const dismiss = () => {
    setShow(false)
    try { sessionStorage.setItem(KEY, '1') } catch { /* storage unavailable */ }
  }

  useEffect(() => {
    if (!show) return
    const t = window.setTimeout(dismiss, reduce ? 200 : 900)
    return () => window.clearTimeout(t)
  }, [show, reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" role="status" aria-label="Loading Inventral Tech" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }}>
          <div className="loader__inner">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <Logo size={84} animate />
            </motion.div>
            <motion.span className="loader__word" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.4 }}>
              Inventral Tech
            </motion.span>
            <div className="loader__bar"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease: 'easeInOut' }} /></div>
            <button className="loader__skip" type="button" onClick={dismiss}>Skip intro</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
