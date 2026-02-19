import { useEffect, useState } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360)

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <AnimatePresence>
      {visible && (
        <Motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={scrollTop}
          className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-300/40 bg-slate-900/80 text-cyan-200 backdrop-blur transition hover:text-cyan-100"
          aria-label="Scroll to top"
        >
          ?
        </Motion.button>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop



