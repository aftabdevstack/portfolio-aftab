import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Sparkles } from 'lucide-react'

// Project screenshot assets
import ticTacToeImg from '../assets/projects/tic-tac-toe.png'
import currencyConverterImg from '../assets/projects/currency-converter.png'
import ironforgesGymImg from '../assets/projects/ironforges-gym.jpg'
import saffronRestaurantImg from '../assets/projects/saffron-restaurant.jpg'
import jobTrackerImg from '../assets/projects/job-application-tracker.png'
import logoImg from '../assets/logo.png'

// Lucide-styled GitHub SVG icon component
const Github = ({ className = 'w-4 h-4' }) => (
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

const archiveProjects = [
  {
    year: '2024',
    title: 'Tic Tac Toe Game',
    tech: ['Html', 'Css', 'js', 'react.js'],
    githubUrl: 'https://github.com/aftabstackcraft/tic-tac-toe-game',
    liveUrl: 'https://tictactoegameaftab.netlify.app/',
    image: ticTacToeImg,
  },
  {
    year: '2024',
    title: 'Currency Converter',
    tech: ['Html', 'Css', 'Js', 'React.js'],
    githubUrl: 'https://github.com/aftabstackcraft/currency-converter',
    liveUrl: 'https://currencyconverteraf.netlify.app/',
    image: currencyConverterImg,
  },
  {
    year: '2024',
    title: 'IronForges Gym Site',
    tech: ['html', 'css', 'javascript'],
    githubUrl: 'https://github.com/aftabstackcraft/IronForges-Gym-site',
    liveUrl: 'https://aftabstackcraft.github.io/IronForges-Gym-site/',
    image: ironforgesGymImg,
  },
  {
    year: '2024',
    title: 'Saffron Restaurant',
    tech: ['Html', 'css', 'js'],
    githubUrl: 'https://github.com/aftabstackcraft/Saffron-Restaurant',
    liveUrl: 'https://aftabstackcraft.github.io/Saffron-Restaurant/',
    image: saffronRestaurantImg,
  },
  {
    year: '2024',
    title: 'Job Application Tracker App',
    tech: ['html', 'css', 'js', 'localstorage'],
    githubUrl: 'https://github.com/aftabstackcraft/Job-Application-Tracker',
    liveUrl: 'https://aftabstackcraft.github.io/Job-Application-Tracker/',
    image: jobTrackerImg,
  },
  {
    year: '2024',
    title: 'Coming Soon',
    tech: ['html', 'css', 'js', 'react.js', 'vite hoga'],
    githubUrl: 'n/a',
    liveUrl: 'n/a',
    image: null,
  },
]

export default function ProjectArchive() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Simplified Glassmorphism Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white hover:opacity-95 transition-opacity group"
          >
            <div className="relative">
              <img
                src={logoImg}
                alt="Aftab Shaikh Logo"
                className="w-8 h-8 rounded-full object-cover border border-cyan-500/40 group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.4)] transition-all duration-300"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border-2 border-slate-900" />
            </div>
            <span>
              Aftab<span className="text-cyan-400">.dev</span>
            </span>
          </Link>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-semibold text-cyan-400">
              Repository Index
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Project Archive
          </h1>
          <p className="text-slate-400 max-w-2xl text-base sm:text-lg leading-relaxed">
            A complete record of my web development journey, earlier experiments, and public GitHub
            repositories.
          </p>
        </motion.header>

        {/* Compact Responsive Table / List View */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="overflow-hidden rounded-xl border border-slate-800 bg-slate-800/30 backdrop-blur-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/60 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <th scope="col" className="py-4 px-6">
                    Year
                  </th>
                  <th scope="col" className="py-4 px-6">
                    Project Title
                  </th>
                  <th scope="col" className="py-4 px-6 hidden sm:table-cell">
                    Tech Stack
                  </th>
                  <th scope="col" className="py-4 px-6 text-right">
                    Link
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-sm">
                {archiveProjects.map((project) => (
                  <tr
                    key={project.title}
                    className="hover:bg-slate-800/50 transition-colors duration-150 group"
                  >
                    {/* Year */}
                    <td className="py-4 px-6 font-mono text-cyan-400 text-xs font-medium">
                      {project.year}
                    </td>

                    {/* Title */}
                    <td className="py-4 px-6 font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      <div className="flex items-center gap-3">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-10 h-10 rounded-lg object-cover object-top border border-slate-700/70 shrink-0 group-hover:border-cyan-500/50 transition-colors shadow-sm"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-slate-800/80 border border-slate-700/70 flex items-center justify-center shrink-0">
                            <Sparkles className="w-4 h-4 text-cyan-400" />
                          </div>
                        )}
                        <div>
                          <div>{project.title}</div>
                          {/* Mobile Tech Stack Pill list */}
                          <div className="sm:hidden flex flex-wrap gap-1 mt-1.5">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-900/80 text-cyan-300 border border-cyan-500/20"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Desktop Tech Stack */}
                    <td className="py-4 px-6 hidden sm:table-cell">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-900/80 text-cyan-300 border border-cyan-500/20"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Links */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                        {project.githubUrl && project.githubUrl !== 'n/a' ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} source code`}
                            className="text-slate-400 hover:text-cyan-400 transition-colors p-1"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        ) : (
                          <span className="text-slate-600 p-1 cursor-default" title="Coming Soon">
                            <Github className="w-4 h-4 opacity-40" />
                          </span>
                        )}

                        {project.liveUrl && project.liveUrl !== 'n/a' ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} live preview`}
                            className="text-slate-400 hover:text-cyan-400 transition-colors p-1"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        ) : (
                          <span className="text-slate-600 p-1 cursor-default" title="Coming Soon">
                            <ExternalLink className="w-4 h-4 opacity-40" />
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800/80 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Aftab. All rights reserved.</p>
      </footer>
    </div>
  )
}

