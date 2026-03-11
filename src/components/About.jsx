import React from 'react'
import { motion } from 'framer-motion'
import { FiZap, FiUsers, FiTarget, FiCpu } from 'react-icons/fi'

const values = [
  { icon: FiZap,    title: 'Purposeful Building',  desc: 'Creating technology that is efficient, meaningful, and genuinely helpful.' },
  { icon: FiCpu,    title: 'AI-Driven Thinking',   desc: 'Using AI to improve productivity, simplify complex tasks, and help people.' },
  { icon: FiUsers,  title: 'Collaboration First',  desc: 'Strong communicator who thrives in diverse, agile team environments.' },
  { icon: FiTarget, title: 'Always Learning',      desc: 'Continuously building and refining my craft across software and AI.' },
]

const stats = [
  { value: '10+', label: 'Technologies' },
  { value: 'AI',  label: 'Specialization' },
  { value: '∞',   label: 'Curiosity' },
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-slate-50/60 dark:bg-slate-900/20">
      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
          <span className="badge">About me</span>
          <h2 className="section-heading">Building solutions that<br />
            <span className="bg-gradient-to-r from-ocean to-sky-400 bg-clip-text text-transparent">solve real problems</span>
          </h2>
          <p className="section-sub">
            Passionate about building thoughtful digital solutions where creativity meets engineering.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-start">
          {/* Bio */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }} className="space-y-5">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I'm an AI and Software Engineer with a passion for building thoughtful digital solutions
              that solve real problems. I enjoy creating intuitive, user-friendly systems — from
              applications and websites to AI-powered tools — that make technology more useful and accessible.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              My approach combines creativity with strong technical skills developed over time,
              allowing me to design and develop solutions that are both functional and meaningful.
              I am particularly interested in using AI and software to improve productivity,
              simplify complex tasks, and create experiences that genuinely help people.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I am always learning, building, and refining my craft — with the goal of creating
              technology that is not only efficient but also purposeful.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map(s => (
                <div key={s.label} className="card p-4 text-center">
                  <p className="font-display text-2xl text-ocean">{s.value}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Value cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card p-5">
                <div className="mb-3 h-10 w-10 rounded-xl bg-ocean/10 dark:bg-ocean/20 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-ocean" />
                </div>
                <p className="font-semibold text-sm text-slate-800 dark:text-slate-100 mb-1.5">{title}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
