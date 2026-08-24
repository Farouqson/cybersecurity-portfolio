import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Bug,
  LockKeyhole,
  Radar,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const projects = [
  {
    icon: Radar,
    category: 'Security Operations',
    title: 'Security Project',
    status: 'Coming Soon',
    description:
      'A future security-focused project will be documented here as practical work is completed.',
    focus: ['Security Analysis', 'Threat Detection'],
  },
  {
    icon: BarChart3,
    category: 'Threat Detection',
    title: 'Threat Detection Lab',
    status: 'Coming Soon',
    description:
      'A future threat detection lab will be documented here with the methodology, tools, findings, and lessons learned.',
    focus: ['Threat Detection', 'Security Monitoring'],
  },
  {
    icon: Bug,
    category: 'Vulnerability Assessment',
    title: 'Vulnerability Assessment Lab',
    status: 'Coming Soon',
    description:
      'A future vulnerability assessment project will document the assessment process and security findings.',
    focus: ['Vulnerability Assessment', 'Penetration Testing'],
  },
]

export default function Projects() {
  return (
    <div className="relative overflow-hidden">
      {/* Security grid */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-security-grid opacity-70"
        aria-hidden="true"
      />

      {/* Header */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
              Projects
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Practical cybersecurity work, documented over time.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-textMuted">
              This portfolio will document cybersecurity projects, labs, and
              practical security assessments as they are completed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project status */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-start gap-4 rounded-xl border border-accent/20 bg-accent/5 p-5 sm:p-6"
          >
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              aria-hidden="true"
            />

            <div>
              <h2 className="font-semibold text-textPrimary">
                Portfolio projects are currently being developed.
              </h2>

              <p className="mt-1 text-sm leading-6 text-textMuted">
                No projects are being presented as completed until they are
                actually available to document.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project cards */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pb-20 lg:pb-28">
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => {
              const Icon = project.icon

              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surfaceHover sm:p-7"
                >
                  {/* Icon */}
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                      <Icon
                        className="h-5 w-5 text-accent"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="rounded-full border border-border bg-bg px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-textMuted">
                      {project.status}
                    </span>
                  </div>

                  {/* Content */}
                  <p className="mt-7 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                    {project.category}
                  </p>

                  <h2 className="mt-2 text-xl font-semibold">
                    {project.title}
                  </h2>

                  <p className="mt-4 flex-1 text-sm leading-7 text-textMuted">
                    {project.description}
                  </p>

                  {/* Focus tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border px-2.5 py-1 text-xs text-textMuted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Placeholder action */}
                  <div className="mt-7 flex items-center gap-2 border-t border-border pt-5 text-sm text-textMuted">
                    <LockKeyhole
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                    <span>Case study will be available when completed.</span>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Future projects CTA */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-surface p-8 text-center sm:p-12"
          >
            <h2 className="text-3xl font-bold sm:text-4xl">
              More practical work will be added here.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-textMuted">
              As I complete cybersecurity labs, assessments, and other
              practical work, this portfolio will grow with detailed project
              case studies.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-bg transition-all duration-200 hover:bg-accent-dim hover:shadow-lg hover:shadow-accent/10"
              >
                Get In Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/skills"
                className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-3 font-medium text-textPrimary transition-colors hover:border-accent/40 hover:text-accent"
              >
                View My Skills
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}