import { motion } from 'framer-motion'
import { FileText, Download, Mail, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Resume() {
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
              Resume
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              My professional{' '}
              <span className="text-accent">profile.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-textMuted">
              View my professional background, cybersecurity skills, areas
              of interest, and experience through my current CV.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Resume Card */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border bg-surface p-8 md:p-12"
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10">
              <FileText
                className="h-8 w-8 text-accent"
                aria-hidden="true"
              />
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Curriculum Vitae
            </p>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Resume available on request
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-textMuted">
              My current CV can be provided directly. The website will be
              updated with a downloadable resume when the final document is
              added to the project.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:adamsfarouq6@gmail.com?subject=Resume%20Request"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-bg transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Request My Resume
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 font-semibold text-textPrimary transition-colors hover:border-accent/50 hover:text-accent"
              >
                Contact Me
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Profile Snapshot */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
              Focus
            </p>

            <h3 className="mt-3 text-xl font-semibold">
              Cybersecurity Analysis
            </h3>

            <p className="mt-3 text-sm leading-6 text-textMuted">
              Security operations, threat detection, vulnerability
              assessment, and offensive security.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
              Location
            </p>

            <h3 className="mt-3 text-xl font-semibold">
              Kuje, F.C.T, Nigeria
            </h3>

            <p className="mt-3 text-sm leading-6 text-textMuted">
              Based in the Federal Capital Territory, Nigeria.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
              Contact
            </p>

            <h3 className="mt-3 text-xl font-semibold">
              Let's Connect
            </h3>

            <p className="mt-3 text-sm leading-6 text-textMuted">
              Reach out for professional opportunities and cybersecurity
              discussions.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-surface p-8 text-center md:p-12">
          <Download
            className="mx-auto h-7 w-7 text-accent"
            aria-hidden="true"
          />

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Looking for my full profile?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-textMuted">
            Get in touch and I can provide my current CV and additional
            professional information.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-bg transition-transform hover:-translate-y-0.5"
          >
            Get In Touch
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}