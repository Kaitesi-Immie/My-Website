import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiSend, FiMessageCircle, FiArrowRight, FiLinkedin, FiGithub, FiInstagram, FiPhone } from 'react-icons/fi'

const socials = [
  { name: 'WhatsApp',  icon: FiPhone,     href: 'https://wa.me/+256752843200',           label: 'Chat on WhatsApp',       hoverColor: '#25D366' },
  { name: 'Email',     icon: FiMail,      href: 'mailto:kaitesiimmie@gmail.com',              label: 'kaitesiimmie@gmail.com',         hoverColor: '#2872a1' },
  { name: 'LinkedIn',  icon: FiLinkedin,  href: 'https://linkedin.com/in/www.linkedin.com/in/immie-kaitesi', label: 'immie-kaitesi', hoverColor: '#0A66C2' },
  { name: 'GitHub',    icon: FiGithub,    href: 'https://github.com/Kaitesi-Immie',  label: 'Kaitesi-Immie',          hoverColor: '#333' },
  { name: 'Instagram', icon: FiInstagram, href: 'https://www.instagram.com/k.a.i_t.e.s.i?igsh=MXF3eHU0cnNxamVseg==', label: 'Kaitesi Immie',           hoverColor: '#E1306C' },
  // Threads icon removed to avoid missing SiThreads
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const set = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = e => {
    e.preventDefault()
    const s = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const b = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:kaitesiimmie@gmail.com?subject=${s}&body=${b}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section-pad">
      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
          <span className="badge">Contact</span>
          <h2 className="section-heading">Let's work together</h2>
          <p className="section-sub">Open to new opportunities, collaborations, and conversations. Don't hesitate to reach out!</p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-start">

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100 mb-6">
              <FiSend className="h-4 w-4 text-ocean" /> Send a message
            </h3>
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Name</label>
                  <input name="name" value={form.name} onChange={set} placeholder="Your name"
                    className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Email</label>
                  <input name="email" type="email" value={form.email} onChange={set} placeholder="you@email.com"
                    className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Message</label>
                <textarea name="message" value={form.message} onChange={set} rows={5}
                  placeholder="Tell me about your project..." className="input-field resize-none" />
              </div>
              <button onClick={submit} className="btn-primary w-full justify-center">
                {sent ? '✓ Opening mail client...' : <><FiSend className="h-4 w-4" /> Send message</>}
              </button>
            </div>
          </motion.div>

          {/* Socials */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h3 className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100 mb-5">
              <FiMessageCircle className="h-4 w-4 text-ocean" /> Or find me on
            </h3>
            <div className="space-y-3">
              {socials.map((s, i) => {
                const Icon = s.icon
                return (
                  <motion.a key={s.name} href={s.href}
                    target={s.name !== 'Email' ? '_blank' : undefined} rel="noreferrer"
                    initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.4 }}
                    className="card group flex items-center gap-4 p-4 hover:-translate-y-0.5 cursor-pointer"
                    style={{ '--hover': s.hoverColor }}>
                    <div className="h-10 w-10 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 transition-colors group-hover:text-[var(--hover)] group-hover:border-[var(--hover)]/30">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{s.name}</p>
                      <p className="text-xs text-slate-400 truncate">{s.label}</p>
                    </div>
                    <FiArrowRight className="h-4 w-4 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}