import { motion } from 'framer-motion'
import { Award, ShieldCheck, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Certifications() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-security-grid opacity-60" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-accent">
              Certifications
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              Building expertise through{' '}
              <span className="text-accent">continuous learning.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-textMuted">
              This section will showcase my professional cybersecurity
              certifications and credentials as they are earned.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Current Status */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border bg-surface p-8 md:p-12"
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10">
              <Award
                className="h-8 w-8 text-accent"
                aria-hidden="true"
              />
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Certification Portfolio
            </p>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Certifications coming soon
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-textMuted">
              Professional certifications will be added here as they are
              completed. This portfolio intentionally does not list
              certifications that have not yet been provided or earned.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Learning Focus */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg text-accent">
              <ShieldCheck
                className="h-5 w-5"
                aria-hidden="true"
              />
            </div>

            <h2 className="mt-6 text-2xl font-semibold">
              Cybersecurity Focus
            </h2>

            <p className="mt-3 leading-7 text-textMuted">
              My current areas of interest include security operations,
              threat detection, vulnerability assessment, network security,
              digital forensics, GRC, cloud security, and penetration
              testing.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg text-accent">
              <Award
                className="h-5 w-5"
                aria-hidden="true"
              />
            </div>

            <h2 className="mt-6 text-2xl font-semibold">
              Professional Development
            </h2>

            <p className="mt-3 leading-7 text-textMuted">
              This page is structured to make it easy to add verified
              certifications and credentials as my professional development
              progresses.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-surface p-8 text-center md:p-12">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Want to know more about my work?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-textMuted">
            Explore my skills and cybersecurity areas of focus.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/skills"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-bg transition-transform hover:-translate-y-0.5"
            >
              Explore My Skills
              <ArrowRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-3 font-semibold text-textPrimary transition-colors hover:border-accent/50 hover:text-accent"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}