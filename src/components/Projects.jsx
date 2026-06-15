import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiClock } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="container-px mx-auto max-w-6xl py-24 sm:py-32">
      <SectionHeading
        eyebrow="Projects"
        heading="Case studies, not screenshots."
        description="Two shipped projects, plus two in-progress builds designed to round out my backend-architecture and real-time-systems experience."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
            className="card flex flex-col p-5 sm:p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-ink-primary sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-accent">{project.tagline}</p>
              </div>
              {project.status === 'planned' ? (
                <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-base-border bg-base px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  <FiClock size={11} />
                  Planned
                </span>
              ) : (
                <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-signal-green/30 bg-signal-green/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-signal-green">
                  Shipped
                </span>
              )}
            </div>

            {/* Problem / Solution */}
            <div className="mt-4 flex flex-col gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Problem
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{project.problem}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  Solution
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{project.solution}</p>
              </div>
            </div>

            {/* Features */}
            <div className="mt-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                Key Features
              </p>
              <ul className="mt-2 flex flex-col gap-1.5">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-2 text-sm leading-relaxed text-ink-secondary">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges */}
            <div className="mt-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                Technical Challenge
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{project.challenges}</p>
            </div>

            {/* Results */}
            <div className="mt-4 rounded-lg border border-accent/20 bg-accent/[0.06] px-3.5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-widest text-accent">Result</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-primary">{project.results}</p>
            </div>

            {/* Tech stack */}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-base-border bg-base px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            {(project.links.github || project.links.demo) && (
              <div className="mt-5 flex gap-4 border-t border-base-border pt-4">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
                  >
                    <FiGithub size={14} /> Source
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
                  >
                    <FiExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}
