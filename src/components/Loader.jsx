import { motion as Motion } from 'framer-motion'

function Loader() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-950">
      <Motion.div
        className="h-12 w-12 rounded-full border-2 border-cyan-400 border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
        aria-label="Loading"
      />
    </div>
  )
}

export default Loader

