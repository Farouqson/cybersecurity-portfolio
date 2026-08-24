import { motion } from 'framer-motion'
import {
  ArrowRight,
  FlaskConical,
  SearchCode,
  ShieldAlert,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const projects = [
  {
    icon: ShieldAlert,
    number: '01',
    title: 'Security Project',
    status: 'Coming Soon',
    description:
      'A cybersecurity project will be added here as the portfolio develops.',
  },
  {
    icon: SearchCode,
    number: '02',
    title: 'Threat Detection Lab',
    status: 'Coming Soon',
    description:
      'A practical threat detection project will be documented here.',
  },
  {
    icon: FlaskConical,
    number: '03',
    title: 'Vulnerability Assessment Lab',
    status: 'Coming Soon',
    description:
      'A vulnerability assessment project will be documented here.',
  },
]

export default function FeaturedProjects() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-sm uppercase tracking-widest text-accent">
              Selected Work
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Featured Projects
            </h2>

            <p className="mt-5 text-base leading-7 text-textMuted">
              Practical cybersecurity work and technical labs will be
              documented here as the portfolio grows.
            </p>
          </div>

          <Link
            to="/projects"
            className="group inline-flex shrink-0 items-center gap-2 font-medium text-accent transition-colors hover:text-textPrimary"
          >
            View All Projects
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        {/* Project cards */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent/30 hover:bg-surfaceHover sm:p-7"
              >
                {/* Top metadata */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-textMuted">
                    PROJECT / {project.number}
                  </span>

                  <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                    {project.status}
                  </span>
                </div>

                {/* Icon */}
                <div className="mt-10 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-bg transition-colors group-hover:border-accent/30">
                  <Icon
                    className="h-6 w-6 text-accent"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-textMuted">
                  {project.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-xs text-textMuted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
                  Portfolio entry pending
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}