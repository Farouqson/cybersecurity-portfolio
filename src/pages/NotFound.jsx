import { motion } from 'framer-motion'
import { ArrowLeft, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center">
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-security-grid opacity-40" />

        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-surface">
              <ShieldAlert
                className="h-8 w-8 text-accent"
                aria-hidden="true"
              />
            </div>

            <p className="mt-8 font-mono text-sm uppercase tracking-[0.2em] text-accent">
              Error 404
            </p>

            <h1 className="mt-3 text-5xl font-bold sm:text-6xl">
              Page Not Found
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-textMuted">
              The page you're looking for doesn't exist or may have been
              moved. Let's get you back to the main site.
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-bg transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft
                className="h-4 w-4"
                aria-hidden="true"
              />
              Back to Homepage
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}