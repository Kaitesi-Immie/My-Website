import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load saved theme on first render
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') setDark(true);
    setTimeout(() => setLoading(false), 800); // loading screen delay
  }, []);

  // Update dark mode class on html element
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Show loading screen while loading
  if (loading)
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-[#080f14]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full border-4 border-ocean/20 border-t-ocean animate-spin" />
          <p className="text-sm font-medium tracking-widest uppercase text-slate-400">
            Loading
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-white dark:bg-[#080f14] transition-colors duration-300">
      {/* Navbar with dark mode toggle */}
      <Navbar dark={dark} setDark={setDark} />

      <main>
        {/* Main sections */}
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer with socials */}
      <Footer />
    </div>
  );
}