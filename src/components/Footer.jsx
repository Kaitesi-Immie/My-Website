import React from 'react'
import { Link } from 'react-scroll'
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi'

const navLinks = []
const socials = [
  { icon: FiGithub, href: 'https://github.com/Kaitesi-Immie', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/www.linkedin.com/in/immie-kaitesi', label: 'LinkedIn' },
  { icon: FiInstagram, href: 'https://www.instagram.com/k.a.i_t.e.s.i?igsh=MXF3eHU0cnNxamVseg==', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#080f14]">
      <div className="container-main py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-ocean flex items-center justify-center text-white text-sm font-bold">KI</div>
            <span className="font-display text-sm font-semibold text-slate-800 dark:text-slate-100">Kaitesi Immaculate</span>
          </div>

          {/* Nav */}
          <div className="flex gap-5">
            {navLinks.map(l => (
              <Link
                key={l}
                to={l.toLowerCase()}
                smooth
                duration={600}
                offset={-64}
                className="cursor-pointer text-xs text-slate-400 hover:text-ocean dark:hover:text-ocean capitalize transition-colors"
              >
                {l}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex gap-2">
            {socials.map(s => {
              const Icon = s.icon
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="icon-btn">
                  <Icon className="h-3.5 w-3.5" />
                </a>
              )
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Kaitesi Immaculate · Built with React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  )
}