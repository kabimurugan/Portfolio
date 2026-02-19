import { useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { navLinks, resume } from '../data/portfolioData'
import { FaReact } from 'react-icons/fa'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-4 z-50">
      <nav className="section-wrapper">
        <div className="glass-card mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#home" className="inline-flex items-center gap-2 font-display text-lg font-bold text-white">
            {/* <img src="/logo.svg" alt="Kabilan logo" className="h-8 w-8 rounded-lg" /> */}

            <div className="flex items-center gap-3 bg-slate-800/60 backdrop-blur-md p-1 rounded-full border border-slate-700 hover:scale-105 transition-all duration-300">
              <FaReact className="text-cyan-400 text-xl animate-spin-slow" />
            </div>
            <span>Kabilan</span>
          </a>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex rounded-md border border-white/20 p-2 text-slate-200 md:hidden"
            aria-label="Toggle Menu"
          >
            <span className="text-sm">Menu</span>
          </button>
          <div className="hidden items-center gap-4 md:flex">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
            <a href={resume.href} download={resume.fileName} className="secondary-btn px-4 py-2 text-xs">
              Download Resume
            </a>
          </div>
        </div>
        {open && (
          <Motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card mt-2 flex flex-col gap-3 p-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={resume.href}
              target="_blank"
              rel="noreferrer"
              className="secondary-btn w-full"
              onClick={() => setOpen(false)}
            >
              View Resume
            </a>
            <a href={resume.href} download={resume.fileName} className="secondary-btn w-full" onClick={() => setOpen(false)}>
              Download Resume
            </a>
          </Motion.div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
