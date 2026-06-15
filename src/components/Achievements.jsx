import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { achievements } from '../data/content'

export default function Achievements() {
  return (
    <section id="achievements" className="container-px mx-auto max-w-6xl py-24 sm:py-32">
      <SectionHeading
        eyebrow="Achievements"
        heading="Credentials that back up the claims."
        description="Academic standing, a competitive national exam, an international research placement, and a couple of national rankings."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
            className="card flex flex-col gap-3 p-5 transition-colors hover:border-accent/30"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                <FiAward size={18} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                {item.tag}
              </span>
            </div>
            <h3 className="font-display text-base font-semibold text-ink-primary">{item.title}</h3>
            <p className="text-sm leading-relaxed text-ink-secondary">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
