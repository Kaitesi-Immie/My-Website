import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiHtml5,
  SiReact,
  SiNextdotjs,
  SiFlutter,
  SiOpenai,
  SiStreamlit,
  SiGit,
  SiGithub
} from 'react-icons/si'
import { FiCpu, FiDatabase, FiZap, FiUsers, FiCode, FiLayers, FiPackage } from 'react-icons/fi'
import { TbVectorTriangle, TbBrain, TbApi } from 'react-icons/tb'

const tabs = [
  {
    id: 'dev', label: 'Development', icon: FiCode,
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: null },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: null },
      { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FiCode, color: '#1572B6' },  // Replaced missing icon
      { name: 'Pug', icon: FiCode, color: '#A86454' },   // Replaced missing icon
    ],
  },
  {
    id: 'ai', label: 'AI & ML', icon: TbBrain,
    skills: [
      { name: 'Prompt Engineering', icon: FiZap, color: '#2872a1' },
      { name: 'LLMs', icon: TbBrain, color: '#2872a1' },
      { name: 'OpenAI API', icon: SiOpenai, color: null },
      { name: 'LangChain', icon: FiLayers, color: '#2872a1' },
      { name: 'RAG', icon: FiDatabase, color: '#2872a1' },
      { name: 'Vector Databases', icon: TbVectorTriangle, color: '#2872a1' },
      { name: 'AI Agents', icon: FiCpu, color: '#2872a1' },
      { name: 'Streamlit', icon: SiStreamlit, color: '#FF4B4B' },
      { name: 'API Integration', icon: TbApi, color: '#2872a1' },
      { name: 'ML & Data Analysis', icon: FiLayers, color: '#2872a1' },
    ],
  },
  {
    id: 'tools', label: 'Tools & Soft Skills', icon: FiUsers,
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: null },
      { name: 'Agile / Scrum', icon: FiUsers, color: '#2872a1' },
      { name: 'Debugging', icon: FiCode, color: '#2872a1' },
      { name: 'Communication', icon: FiZap, color: '#2872a1' },
      { name: 'Problem-Solving', icon: TbBrain, color: '#2872a1' },
      { name: 'Teamwork', icon: FiUsers, color: '#2872a1' },
      { name: 'Time Management', icon: FiPackage, color: '#2872a1' },
    ],
  },
]

export default function Skills() {
  const [active, setActive] = useState('dev')
  const current = tabs.find(t => t.id === active)

  return (
    <section id="skills" className="section-pad">
      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
          <span className="badge">Skills</span>
          <h2 className="section-heading">Tools &amp; technologies</h2>
          <p className="section-sub">The stack I use to bring ideas to life.</p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map(t => {
            const Icon = t.icon
            return (
              <button key={t.id} onClick={() => setActive(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  active === t.id
                    ? 'bg-ocean text-white shadow-soft'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-ocean hover:text-ocean dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-ocean dark:hover:text-ocean'
                }`}>
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">

            {current.skills.map((skill, i) => {
              const Icon = skill.icon
              return (
                <motion.div key={skill.name}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  className="card group flex items-center gap-3 p-4 cursor-default">

                  <Icon
                    className="h-5 w-5 flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ color: skill.color || 'currentColor' }}
                  />

                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-ocean dark:group-hover:text-ocean transition-colors leading-tight">
                    {skill.name}
                  </span>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}