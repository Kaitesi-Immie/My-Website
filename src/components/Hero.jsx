import React from 'react'
import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi'
import { SiWhatsapp } from 'react-icons/si'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }
})

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full bg-ocean/6 blur-3xl dark:bg-ocean/10" />
        <div className="absolute bottom-0 -left-20 h-80 w-80 rounded-full bg-cloudy/30 blur-3xl dark:bg-ocean/8" />
        <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(#2872a1 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container-main relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-6 items-center pt-24 pb-16 lg:py-0 min-h-screen">

        {/* LEFT */}
        <div className="flex flex-col gap-6 lg:gap-7">
          <motion.div {...fade(0.1)}>
            <span className="badge">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open to opportunities
            </span>
          </motion.div>

          <motion.h1 {...fade(0.2)} className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-slate-900 dark:text-white">
            Hi, I'm<br />
            <span className="text-ocean">Kaitesi</span><br />
            Immaculate<span className="text-ocean">.</span>
          </motion.h1>

          <motion.div {...fade(0.3)} className="flex items-center gap-3">
            <span className="h-px w-8 bg-ocean" />
            <p className="text-lg font-medium text-slate-600 dark:text-slate-300">AI &amp; Software Engineer</p>
          </motion.div>

          <motion.p {...fade(0.4)} className="text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg">
            Building impactful, user-focused solutions that blend creativity, scalability,
            and the power of modern artificial intelligence.
          </motion.p>

          <motion.div {...fade(0.5)} className="flex flex-wrap gap-3">
            <ScrollLink to="projects" smooth duration={700} offset={-64}>
              <button className="btn-primary">
                View my work <FiArrowRight className="h-4 w-4" />
              </button>
            </ScrollLink>
            <ScrollLink to="contact" smooth duration={700} offset={-64}>
              <button className="btn-ghost">Let's collaborate</button>
            </ScrollLink>
          </motion.div>

          <motion.div {...fade(0.6)} className="flex items-center gap-3 pt-1">
            <span className="text-xs uppercase tracking-widest text-slate-400">Find me on</span>
            <div className="flex gap-2">
              <a href="https://github.com/Kaitesi-Immie" target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <FiGithub className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <FiLinkedin className="h-4 w-4" />
              </a>
              <a href="https://wa.me/yournumber" target="_blank" rel="noreferrer" className="icon-btn" aria-label="WhatsApp">
                <SiWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div {...fade(0.7)} className="flex flex-wrap gap-2 pt-1">
            {['Python','React','Node.js','LLM Agents','RAG'].map(t => (
              <span key={t} className="pill">{t}</span>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — photo card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Decorative rings */}
          <div className="absolute inset-0 m-auto h-[460px] w-[460px] rounded-full border border-ocean/10 dark:border-ocean/15" />
          <div className="absolute inset-0 m-auto h-[380px] w-[380px] rounded-full border border-ocean/15 dark:border-ocean/25" />

          {/* Photo frame */}
          <div className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-[340px] lg:h-[420px] rounded-[36px] overflow-hidden border border-slate-200 dark:border-slate-700 shadow-card bg-slate-100 dark:bg-slate-800">
            <img src="/profile.jpg" alt="Kaitesi Immaculate"
              className="h-full w-full object-cover object-top"
              onError={e => {
                e.target.style.display = 'none'
                const el = e.target.parentElement
                el.style.cssText += 'display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px'
                el.innerHTML = `<div style="width:80px;height:80px;background:#2872a1;border-radius:50%;display:flex;align-items:center;justify-content:center"><span style="color:white;font-size:24px;font-weight:700">KI</span></div><p style="color:#94a3b8;font-size:13px;text-align:center;padding:0 20px">Add profile.jpg to public/ folder</p>`
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/50 to-transparent" />
          </div>

          {/* Float badges */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 0.5 }}
            className="absolute left-4 top-12 lg:-left-6 card px-4 py-3 text-sm">
            <p className="text-[10px] uppercase tracking-wide text-slate-400 mb-0.5">Currently at</p>
            <p className="font-semibold text-slate-800 dark:text-slate-100">Turing College</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.05, duration: 0.5 }}
            className="absolute right-4 bottom-20 lg:-right-2 card px-4 py-3 text-sm">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="font-semibold text-slate-800 dark:text-slate-100">Open to work</p>
            </div>
            <p className="text-[11px] text-slate-400">AI & Software roles</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest text-slate-400">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-slate-400 to-transparent" />
      </motion.div>
    </section>
  )
}
