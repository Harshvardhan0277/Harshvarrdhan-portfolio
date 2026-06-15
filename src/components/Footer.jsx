import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi'
import { profile, navLinks } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  const handleNavClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-base-border">
      <div className="container-px mx-auto flex max-w-6xl flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-3">
          <a href="#hero" className="flex items-center gap-2 font-mono text-sm font-semibold text-ink-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-base-border bg-base-surface text-accent">
              HS
            </span>
            {profile.name}
          </a>
          <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">
            Software Engineer building scalable web applications and APIs with React, Java, and SQL.
          </p>
          <div className="flex items-center gap-4 pt-1 text-ink-muted">
            <a href={`mailto:${profile.email}`} aria-label="Email" className="link-underline">
              <FiMail size={16} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="link-underline">
              <FiLinkedin size={16} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="link-underline">
              <FiGithub size={16} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">Navigate</span>
          <nav className="grid grid-cols-2 gap-2 sm:grid-cols-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="text-left text-sm text-ink-secondary transition-colors hover:text-accent"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">Based in</span>
          <p className="text-sm text-ink-secondary">{profile.location}</p>
          <p className="text-sm text-ink-secondary">Open to remote &amp; relocation</p>
        </div>
      </div>

      <div className="container-px mx-auto max-w-6xl border-t border-base-border py-6">
        <p className="font-mono text-xs text-ink-muted">
          © {year} {profile.name}. Built with React, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  )
}
