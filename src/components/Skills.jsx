import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="container-px mx-auto max-w-6xl py-24 sm:py-32">
      <SectionHeading
        eyebrow="Skills"
        heading="The toolkit, grouped by how I actually use it."
        description="Proficiency bars are a quick scan aid, not a competition — every skill here has been used in a shipped project or production codebase."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: gi * 0.07, ease: 'easeOut' }}
            className="card p-5"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-col gap-3.5">
              {group.items.map((item) => (
                <li key={item.name}>
                  <div className="flex items-center justify-between text-sm text-ink-primary">
                    <span>{item.name}</span>
                  </div>
                  <div className="mt-1.5 flex h-1.5 gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`flex-1 rounded-full ${
                          idx < item.level ? 'bg-accent' : 'bg-base-border'
                        }`}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
