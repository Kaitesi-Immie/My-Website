import React, { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { FiSun, FiMoon, FiMenu, FiX, FiGithub, FiLinkedin } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['About','Skills','Projects','Contact']

export default function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/90 dark:bg-[#080f14]/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/60'
        : 'bg-transparent'
    }`}>
      <div className="container-main flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="hero" smooth duration={600} className="cursor-pointer flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-xl bg-ocean flex items-center justify-center text-white text-sm font-bold shadow-soft">KI</div>
          <span className="font-display text-sm font-semibold text-slate-800 dark:text-slate-100 hidden sm:block">
            Kaitesi Immaculate
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <Link key={l} to={l.toLowerCase()} smooth duration={600} offset={-64}
              spy activeClass="text-ocean"
              className="cursor-pointer text-sm font-medium text-slate-600 hover:text-ocean dark:text-slate-400 dark:hover:text-ocean transition-colors">
              {l}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setDark(p => !p)} className="icon-btn" aria-label="Toggle theme">
            {dark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
          </button>
          <button onClick={() => setOpen(p => !p)} className="icon-btn md:hidden" aria-label="Menu">
            {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-[#080f14]/95 backdrop-blur-md">
            <div className="container-main py-4 flex flex-col gap-1">
              {links.map(l => (
                <Link key={l} to={l.toLowerCase()} smooth duration={600} offset={-64}
                  onClick={() => setOpen(false)}
                  className="cursor-pointer block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-ocean/8 hover:text-ocean dark:text-slate-300 dark:hover:bg-ocean/15 dark:hover:text-ocean transition-colors">
                  {l}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}