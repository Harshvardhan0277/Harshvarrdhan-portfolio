import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiDownload } from 'react-icons/fi'
import { navLinks, profile } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = useActiveSection(navLinks.map((link) => link.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (id) => {
    setIsOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-base/80 backdrop-blur-md border-b border-base-border' : 'bg-transparent'
      }`}
    >
      <nav className="container-px mx-auto flex h-16 max-w-6xl items-center justify-between">
        {/* Logo / monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('hero')
          }}
          className="group flex items-center gap-2 font-mono text-sm font-semibold text-ink-primary"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-base-border bg-base-surface text-accent transition-colors group-hover:border-accent/40">
            HS
          </span>
          <span className="hidden sm:inline text-ink-secondary group-hover:text-ink-primary transition-colors">
            harshvardhan<span className="text-accent">.dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`relative px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                activeId === link.id ? 'text-accent' : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {link.label}
              {activeId === link.id && (
                <motion.span
                  layoutId="nav-active-dot"
                  className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                />
              )}
            </button>
          ))}
        </div>

        {/* Resume CTA (desktop) */}
        <a
          href={profile.resumeFile}
          download
          className="hidden items-center gap-2 rounded-md border border-base-border bg-base-surface px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink-primary transition-colors hover:border-accent/50 hover:text-accent md:flex"
        >
          <FiDownload size={14} />
          Resume
        </a>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-base-border text-ink-primary md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-base-border bg-base/95 backdrop-blur-md md:hidden"
          >
            <div className="container-px mx-auto flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`rounded-md px-3 py-3 text-left font-mono text-xs uppercase tracking-wider transition-colors ${
                    activeId === link.id
                      ? 'bg-accent/10 text-accent'
                      : 'text-ink-secondary hover:bg-base-surface hover:text-ink-primary'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <a
                href={profile.resumeFile}
                download
                className="mt-2 flex items-center justify-center gap-2 rounded-md border border-base-border bg-base-surface px-4 py-3 font-mono text-xs uppercase tracking-wider text-ink-primary"
              >
                <FiDownload size={14} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
