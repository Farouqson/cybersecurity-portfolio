import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

const projectInfo = {
  'security-project': {
    category: 'Security Operations',
    title: 'Security Project',
    description:
      'This project space is reserved for a completed security operations project.',
  },
  'threat-detection-lab': {
    category: 'Threat Detection',
    title: 'Threat Detection Lab',
    description:
      'This project space is reserved for a completed threat detection laboratory project.',
  },
  'vulnerability-assessment-lab': {
    category: 'Vulnerability Assessment',
    title: 'Vulnerability Assessment Lab',
    description:
      'This project space is reserved for a completed vulnerability assessment laboratory project.',
  },
}

export default function ProjectDetail() {
  const { slug } = useParams()

  const project = projectInfo[slug]

  if (!project) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
            Project
          </p>

          <h1 className="mt-4 text-4xl font-bold">
            Project not found
          </h1>

          <p className="mt-4 leading-7 text-textMuted">
            The project you are looking for does not currently exist in this
            portfolio.
          </p>

          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-bg transition-colors hover:bg-accent-dim"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden">
      {/* Security grid */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-security-grid opacity-70"
        aria-hidden="true"
      />

      {/* Header */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-textMuted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-10 max-w-3xl"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-accent">
                {project.category}
              </span>

              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs uppercase tracking-wider text-textMuted">
                Coming Soon
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-textMuted">
              {project.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Placeholder case study */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-[1.5fr_0.5fr]">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-border bg-surface p-7 sm:p-9"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                <BookOpen
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
              </div>

              <h2 className="mt-7 text-2xl font-bold">
                Case study coming soon
              </h2>

              <p className="mt-4 leading-7 text-textMuted">
                This page will become a full technical case study when the
                project is completed. It will document the actual work rather
                than placeholder achievements or invented results.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-bg p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Objective
                  </p>

                  <p className="mt-2 text-sm leading-6 text-textMuted">
                    The real project objective will be documented here.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-bg p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Methodology
                  </p>

                  <p className="mt-2 text-sm leading-6 text-textMuted">
                    The actual methodology and approach will be documented
                    here.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-bg p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Tools
                  </p>

                  <p className="mt-2 text-sm leading-6 text-textMuted">
                    Tools actually used during the project will be listed here.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-bg p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Findings
                  </p>

                  <p className="mt-2 text-sm leading-6 text-textMuted">
                    Verified findings and results will be added here after the
                    project is completed.
                  </p>
                </div>
              </div>
            </motion.article>

            {/* Status card */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="h-fit rounded-2xl border border-border bg-surface p-6 sm:p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                <LockKeyhole
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
              </div>

              <h2 className="mt-5 font-semibold">
                Project status
              </h2>

              <p className="mt-2 text-sm leading-6 text-textMuted">
                This project has not yet been provided as a completed project
                and is therefore intentionally kept as a placeholder.
              </p>

              <div className="mt-6 border-t border-border pt-6">
                <div className="flex items-center gap-2 text-sm">
                  <ShieldCheck
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span className="text-textMuted">
                    No unverified claims
                  </span>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="relative border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-textMuted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Projects
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-textMuted transition-colors hover:text-accent"
          >
            Discuss Cybersecurity
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}