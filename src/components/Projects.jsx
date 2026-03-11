import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi'

const projects = [
  {
    title: 'AI Chat Assistant',
    desc: 'A conversational AI assistant built with LangChain and OpenAI API featuring RAG for context-aware responses.',
    tags: ['Python', 'LangChain', 'OpenAI', 'RAG'],
    github: 'https://github.com/Kaitesi-Immie',
    live: null,
    accent: '#2872a1',
  },
  {
    title: 'Portfolio Website',
    desc: 'This very site — built with React, Tailwind CSS, and Framer Motion for a smooth, modern experience.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    github: 'https://github.com/Kaitesi-Immie',
    live: null,
    accent: '#0ea5e9',
  },
  {
    title: 'Full-Stack Web App',
    desc: 'A responsive full-stack application with Node.js/Express backend and React frontend with REST API.',
    tags: ['Node.js', 'Express', 'React', 'MongoDB'],
    github: 'https://github.com/Kaitesi-Immie',
    live: null,
    accent: '#6366f1',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-pad bg-slate-50/60 dark:bg-slate-900/20">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge">Projects</span>
          <h2 className="section-heading">Things I've built</h2>
          <p className="section-sub">A selection of projects I've worked on. More on my GitHub.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="card p-6 flex flex-col gap-4 group"
            >
              <div
                className="h-11 w-11 rounded-xl flex items-center justify-center"
                style={{ background: p.accent + '18' }}
              >
                <FiCode className="h-5 w-5" style={{ color: p.accent }} />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">{p.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{p.desc}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {p.tags.map(tag => (
                  <span key={tag} className="pill">{tag}</span>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-ocean dark:text-slate-400 dark:hover:text-ocean transition-colors"
                >
                  <FiGithub className="h-3.5 w-3.5" /> Code
                </a>
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-ocean dark:text-slate-400 dark:hover:text-ocean transition-colors"
                  >
                    <FiExternalLink className="h-3.5 w-3.5" /> Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/Kaitesi-Immie"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost inline-flex items-center gap-2"
          >
            <FiGithub className="h-4 w-4" /> View all on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}