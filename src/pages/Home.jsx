import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail,
  ChevronDown,
  ExternalLink,
  ArrowRight,
  Award,
  GraduationCap,
  Sparkles,
  Code2,
  Layers,
  Terminal,
  Menu,
  X,
  Copy,
  Check,
  ArrowUp,
  Send,
  Cpu,
} from 'lucide-react'

// Project screenshot assets
import ticTacToeImg from '../assets/projects/tic-tac-toe.png'
import currencyConverterImg from '../assets/projects/currency-converter.png'
import ironforgesGymImg from '../assets/projects/ironforges-gym.jpg'
import saffronRestaurantImg from '../assets/projects/saffron-restaurant.jpg'
import jobTrackerImg from '../assets/projects/job-application-tracker.png'
import logoImg from '../assets/logo.png'

// Lucide-styled GitHub SVG icon component
const Github = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

// Lucide-styled LinkedIn SVG icon component
const Linkedin = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

// Lucide-styled Twitter / X SVG icon component
const Twitter = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const skillCategories = [
  {
    title: 'Frontend Architecture',
    icon: Code2,
    description: 'Component-driven, modular UI development focusing on clean state flow and performance.',
    skills: ['React 19', 'JavaScript (ES6+)', 'TypeScript', 'Next.js', 'HTML5 & Semantics'],
  },
  {
    title: 'Styling & Motion',
    icon: Layers,
    description: 'Modern design systems, responsive micro-interactions, and fluid dark-mode interfaces.',
    skills: ['Tailwind CSS', 'Framer Motion', 'Responsive Design', 'CSS Grid & Flexbox', 'UI/UX Design'],
  },
  {
    title: 'Ecosystem & Tools',
    icon: Terminal,
    description: 'Fast developer tooling, version control workflows, APIs, and client-side storage persistence.',
    skills: ['Vite', 'Git & GitHub', 'REST APIs', 'Firebase', 'LocalStorage API', 'Performance Optimization'],
  },
]

const aboutHighlights = [
  'Clean Architecture',
  'Interactive UI/UX',
  'Component Reusability',
  'Modern Tooling (Vite/Tailwind)',
  'Client-Side Storage Sync',
  'Responsive Layout Mastery',
]

const certifications = [
  {
    id: 1,
    title: 'JavaScript Algorithms and Data Structures (v9)',
    issuer: 'freeCodeCamp',
    badge: 'Official Credential',
    credentialUrl: 'https://www.freecodecamp.org/certification/aftabstackcraft/javascript-v9',
    description:
      'Certified in core programming fundamentals, algorithmic problem solving, ES6+, data structures, and functional programming.',
    skills: ['JavaScript (ES6+)', 'Algorithms', 'Data Structures', 'OOP', 'Functional Programming'],
  },
]

const projects = [
  {
    id: 1,
    title: 'Tic Tac Toe Game',
    description:
      'A simple and responsive Tic-Tac-Toe game built with React. Features turn-based gameplay, winner detection, draw detection, and a reset option. Built as a hands-on project to practice React state management and event handling.',
    tech: ['Html', 'Css', 'js', 'react.js'],
    githubUrl: 'https://github.com/aftabstackcraft/tic-tac-toe-game',
    liveUrl: 'https://tictactoegameaftab.netlify.app/',
    image: ticTacToeImg,
    isUpcoming: false,
  },
  {
    id: 2,
    title: 'Currency Converter',
    description:
      'A responsive currency converter built with React. Features multiple currency options, real-time UI updates, and memoized calculations using useMemo. Created to practice React state management, controlled inputs, and performance optimization.',
    tech: ['Html', 'Css', 'Js', 'React.js'],
    githubUrl: 'https://github.com/aftabstackcraft/currency-converter',
    liveUrl: 'https://currencyconverteraf.netlify.app/',
    image: currencyConverterImg,
    isUpcoming: false,
  },
  {
    id: 3,
    title: 'IronForges Gym Site',
    description:
      'A modern, responsive gym website built with HTML, CSS, and vanilla JavaScript, featuring a premium fitness-focused UI, responsive layouts, program sections, trainer profiles, membership plans, and interactive navigation.',
    tech: ['html', 'css', 'javascript'],
    githubUrl: 'https://github.com/aftabstackcraft/IronForges-Gym-site',
    liveUrl: 'https://aftabstackcraft.github.io/IronForges-Gym-site/',
    image: ironforgesGymImg,
    isUpcoming: false,
  },
  {
    id: 4,
    title: 'Saffron Restaurant',
    description:
      'I have Build a restaurant site with the help of ai. currently learning javascript so this is just for learning website.',
    tech: ['Html', 'css', 'js'],
    githubUrl: 'https://github.com/aftabstackcraft/Saffron-Restaurant',
    liveUrl: 'https://aftabstackcraft.github.io/Saffron-Restaurant/',
    image: saffronRestaurantImg,
    isUpcoming: false,
  },
  {
    id: 5,
    title: 'Job Application Tracker App',
    description:
      'A simple job application tracker built with HTML, CSS, and vanilla JavaScript to manage applications, statuses, interviews, and job search progress.',
    tech: ['html', 'css', 'js', 'localstorage'],
    githubUrl: 'https://github.com/aftabstackcraft/Job-Application-Tracker',
    liveUrl: 'https://aftabstackcraft.github.io/Job-Application-Tracker/',
    image: jobTrackerImg,
    isUpcoming: false,
  },
  {
    id: 6,
    title: 'Coming Soon',
    description:
      'react js se bana hua ek behtar app jo dummy data se bana hoga sirf or sirf vite or react ka use karke ye demo project hoga mera',
    tech: ['html', 'css', 'js', 'react.js', 'vite hoga'],
    githubUrl: 'n/a',
    liveUrl: 'n/a',
    image: null,
    isUpcoming: true,
  },
]

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const emailAddress = 'aftab.devstack@gmail.com'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2200)
  }

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      href: 'https://github.com/aftabstackcraft',
      ariaLabel: 'Visit GitHub profile',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/aftabstackcraft/',
      ariaLabel: 'Visit LinkedIn profile',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://x.com/aftabstackcraft',
      ariaLabel: 'Visit Twitter profile',
    },
    {
      name: 'Mail',
      icon: Mail,
      href: `mailto:${emailAddress}`,
      ariaLabel: 'Send an email',
    },
  ]

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 1. Navbar with Glassmorphism & Mobile Menu */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 text-lg sm:text-xl font-bold tracking-tight text-white hover:opacity-95 transition-opacity group"
          >
            <div className="relative">
              <img
                src={logoImg}
                alt="Aftab Shaikh Logo"
                className="w-9 h-9 rounded-full object-cover border border-cyan-500/40 group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.4)] transition-all duration-300"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-900" />
            </div>
            <span>
              Aftab<span className="text-cyan-400">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <Link
              to="/archive"
              className="text-xs uppercase tracking-wider font-semibold text-cyan-400 border border-cyan-500/30 px-3 py-1.5 rounded-full hover:bg-cyan-500/10 hover:border-cyan-400 transition-all"
            >
              Archive
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden bg-slate-900/95 border-b border-slate-800 backdrop-blur-xl px-4 py-4 space-y-2 overflow-hidden shadow-2xl"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-slate-800/70">
                <Link
                  to="/archive"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-cyan-400 hover:bg-slate-800/60 transition-colors"
                >
                  View Full Project Archive →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. Hero Section (#home) */}
      <main
        id="home"
        className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-20 sm:pt-16 pb-12"
      >
        {/* Ambient background glows */}
        <div
          className="pointer-events-none absolute -top-24 left-1/4 -translate-x-1/2 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-cyan-500/20 blur-[90px] sm:blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 translate-x-1/2 w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full bg-blue-600/20 blur-[100px] sm:blur-[140px]"
          aria-hidden="true"
        />

        <section className="relative z-10 flex flex-col items-center max-w-4xl mx-auto text-center">
          {/* Brand Logo Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-6 relative group"
          >
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_35px_rgba(6,182,212,0.35)] group-hover:shadow-[0_0_45px_rgba(6,182,212,0.5)] transition-all duration-300">
              <img
                src={logoImg}
                alt="Aftab Shaikh"
                className="w-full h-full rounded-full object-cover bg-slate-900"
              />
            </div>
          </motion.div>

          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="mb-6 sm:mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs sm:text-sm font-medium shadow-[0_0_20px_rgba(6,182,212,0.25)] backdrop-blur-md hover:border-cyan-400/60 transition-all duration-300">
              <span className="text-sm sm:text-base">🚀</span>
              <span>Available for Freelance Work</span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-5 sm:mb-6 leading-tight"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Aftab
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="text-sm sm:text-lg md:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed mb-8 sm:mb-10 px-2"
          >
            A passionate Frontend Developer &amp; Product Engineer building modern,
            high-performance web applications with React.
          </motion.p>

          {/* Social Buttons Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
            className="flex items-center justify-center gap-4 sm:gap-5"
          >
            {socialLinks.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.ariaLabel}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center bg-slate-800/80 border border-slate-700/80 text-slate-300 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:text-cyan-400 hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                >
                  <Icon className="w-5 h-5" />
                </a>
              )
            })}
          </motion.div>
        </section>

        {/* Bottom Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
          className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors duration-200 cursor-pointer group"
        >
          <span className="text-[11px] sm:text-xs uppercase tracking-widest font-medium text-slate-400 group-hover:text-cyan-400 transition-colors">
            About Me
          </span>
          <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 animate-bounce" />
        </motion.a>
      </main>

      {/* 3. About Me Section (#about) */}
      <section id="about" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-12 sm:mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight flex items-center gap-3">
              About Me
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
          </motion.div>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Column: Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/70 text-xs font-medium text-cyan-300">
              <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>BCA Student &amp; Self-Taught Developer</span>
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              I am a BCA student at IGNOU and a passionate self-taught Frontend Developer based in
              India. I specialize in building highly responsive, interactive web applications using
              modern JavaScript and React. My approach focuses on clean architecture, smooth UI/UX,
              and solving real-world problems through code.
            </p>

            <div className="pt-2 grid grid-cols-3 gap-3 text-center sm:text-left sm:flex sm:items-center sm:gap-6 text-sm text-slate-400">
              <div className="p-3 sm:p-0 rounded-lg bg-slate-800/40 sm:bg-transparent border border-slate-700/50 sm:border-0">
                <span className="block text-xl sm:text-2xl font-bold text-white font-mono">100%</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider">Dedication</span>
              </div>
              <div className="p-3 sm:p-0 rounded-lg bg-slate-800/40 sm:bg-transparent border border-slate-700/50 sm:border-0">
                <span className="block text-xl sm:text-2xl font-bold text-cyan-400 font-mono">React</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider">Modern Tech</span>
              </div>
              <div className="p-3 sm:p-0 rounded-lg bg-slate-800/40 sm:bg-transparent border border-slate-700/50 sm:border-0">
                <span className="block text-xl sm:text-2xl font-bold text-white font-mono">India</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider">Based</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Engineering Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-5 sm:p-8 backdrop-blur-md shadow-xl"
          >
            <div className="flex items-center gap-2 mb-5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Sparkles className="w-4 h-4" />
              <span>Engineering Philosophy &amp; Focus</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {aboutHighlights.map((item) => (
                <div
                  key={item}
                  className="px-3.5 py-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-200 text-xs sm:text-sm font-medium hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-300 transition-all duration-300 flex items-center gap-2.5 backdrop-blur-sm"
                >
                  <Cpu className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Full Skills & Tech Stack Section (#skills) - RESTORED & EXPANDED */}
      <section id="skills" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-12 sm:mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-2 mb-2 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
              <Code2 className="w-4 h-4" />
              <span>Technical Proficiency</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight flex items-center gap-3">
              Skills &amp; Tech Stack
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4 mb-4" />
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              A comprehensive toolkit of languages, libraries, and frameworks I use to craft modern,
              robust web applications.
            </p>
          </motion.div>
        </div>

        {/* 3 Bento Cards for Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 sm:p-7 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] transition-all duration-300 flex flex-col justify-between group backdrop-blur-sm"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-105 group-hover:border-cyan-400 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {category.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700/40">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/80 text-cyan-300 border border-cyan-500/20 group-hover:border-cyan-500/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* 5. Certifications Section (#certifications) */}
      <section
        id="certifications"
        className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="flex flex-col items-center mb-12 sm:mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight flex items-center gap-3">
              Certifications &amp; Achievements
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
          </motion.div>
        </div>

        {/* 2-Column Responsive Layout with Certificate Right-Aligned */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Credential Context & Growth */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/70 text-xs font-medium text-cyan-300">
              <Award className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Verified Credential</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Demonstrated Problem Solving &amp; Modern JS
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Earned after rigorous hands-on coding challenges and real-world projects on
              freeCodeCamp. Verifies a deep understanding of core programming logic, algorithms,
              and modern JavaScript architectures.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-medium text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>More advanced certifications currently in progress</span>
            </div>
          </motion.div>

          {/* Right Column: Featured Certificate Card (Right-Aligned) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex justify-end"
          >
            {certifications.map((item) => (
              <a
                key={item.id}
                href={item.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full max-w-lg ml-auto bg-slate-800/50 border border-cyan-500/30 hover:border-cyan-400/80 rounded-2xl p-6 sm:p-7 hover:scale-[1.02] hover:shadow-[0_10px_35px_rgba(6,182,212,0.2)] transition-all duration-300 flex flex-col justify-between group backdrop-blur-md relative overflow-hidden text-left"
              >
                {/* Subtle corner glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-500/20 transition-all" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-950/70 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-colors shadow-inner">
                      <Award className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold text-cyan-400/90 mb-3">
                    {item.issuer}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded text-[11px] font-medium bg-slate-900/80 text-slate-300 border border-slate-700/70 group-hover:border-cyan-500/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-700/50 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-400 font-mono">Recipient: aftabstackcraft</span>
                  <span className="inline-flex items-center gap-1 text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. Featured Projects Section (#projects) */}
      <section
        id="projects"
        className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="flex flex-col items-center mb-12 sm:mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight flex items-center gap-3">
              Featured Projects
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
          </motion.div>
        </div>

        {/* Responsive Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800/40 border border-slate-700/50 rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] hover:border-cyan-500/50 transition-all duration-300 flex flex-col group"
            >
              {/* Project Image Container */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950/80 border-b border-slate-700/50">
                {project.image ? (
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {/* Subtle dark gradient overlay for sleek contrast and professional aesthetic */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
                  </div>
                ) : (
                  <div className="relative w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex flex-col items-center justify-center p-4">
                    <div className="absolute w-28 h-28 bg-cyan-500/10 rounded-full blur-xl pointer-events-none" />
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center mb-2 shadow-inner group-hover:border-cyan-500/50 transition-colors">
                      <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                    </div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-slate-300">
                      Demo in Progress
                    </span>
                    <span className="text-[11px] text-slate-500 mt-0.5">
                      React &amp; Vite Showcase
                    </span>
                  </div>
                )}

                {/* Number Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-slate-300 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>#{project.id}</span>
                </div>

                {project.isUpcoming ? (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-cyan-950/90 text-cyan-300 border border-cyan-500/50 shadow-md backdrop-blur-md">
                    Upcoming
                  </span>
                ) : (
                  project.liveUrl &&
                  project.liveUrl !== 'n/a' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/80 hover:bg-cyan-500 text-slate-300 hover:text-slate-950 border border-slate-700/60 hover:border-cyan-400 transition-all opacity-0 group-hover:opacity-100 shadow-lg backdrop-blur-md"
                      title="Open Live Preview"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 sm:mt-2.5 mb-4 sm:mb-5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="px-2 sm:px-2.5 py-0.5 rounded-md text-[11px] sm:text-xs font-medium bg-slate-900/60 text-cyan-300 border border-cyan-500/20"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Icon Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-700/40">
                    {project.githubUrl && project.githubUrl !== 'n/a' ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-xs font-medium"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github className="w-4 h-4" />
                        <span>Code</span>
                      </a>
                    ) : (
                      <span className="text-slate-500 flex items-center gap-1.5 text-xs font-medium cursor-default">
                        <Github className="w-4 h-4 opacity-40" />
                        <span>Code (Soon)</span>
                      </span>
                    )}

                    {project.liveUrl && project.liveUrl !== 'n/a' ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-xs font-medium"
                        aria-label={`${project.title} live demo`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="text-slate-500 flex items-center gap-1.5 text-xs font-medium cursor-default">
                        <ExternalLink className="w-4 h-4 opacity-40" />
                        <span>Demo (Soon)</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Button: View Full Project Archive */}
        <div className="mt-12 sm:mt-14 flex justify-center">
          <Link
            to="/archive"
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full border border-cyan-500/40 bg-transparent text-cyan-400 font-medium text-xs sm:text-sm hover:bg-cyan-500/10 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 group"
          >
            <span>View Full Project Archive</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </section>

      {/* 7. Contact Section (#contact) */}
      <section id="contact" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight flex items-center gap-3">
              Get In Touch
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-800/40 border border-slate-700/60 rounded-2xl p-6 sm:p-12 text-center backdrop-blur-md shadow-2xl relative overflow-hidden"
        >
          {/* Subtle ambient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-cyan-500/10 blur-3xl pointer-events-none" />

          <p className="text-base sm:text-xl text-slate-300 font-normal max-w-xl mx-auto leading-relaxed mb-8">
            I&apos;m currently open to new freelance opportunities, collaborations, and frontend
            developer roles. Feel free to reach out and let&apos;s talk!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            {/* Prominent Say Hello Button */}
            <a
              href={`mailto:${emailAddress}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-300 active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Say Hello</span>
            </a>

            {/* Quick Copy Email Button */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium text-slate-300 bg-slate-900/80 border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy: {emailAddress}</span>
                </>
              )}
            </button>
          </div>

          {/* Social Badges Row */}
          <div className="flex items-center justify-center gap-4 pt-6 border-t border-slate-700/50">
            {socialLinks.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.ariaLabel}
                  className="p-2.5 rounded-full bg-slate-900/60 border border-slate-700/60 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* 8. Footer */}
      <footer className="py-8 border-t border-slate-800/80 text-center text-xs text-slate-500 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src={logoImg}
              alt="Aftab Logo"
              className="w-6 h-6 rounded-full object-cover border border-slate-700/80"
            />
            <p>© {new Date().getFullYear()} Aftab Shaikh (aftabstackcraft). All rights reserved.</p>
          </div>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  )
}
