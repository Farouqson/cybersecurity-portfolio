import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Activity,
  Search,
  Network,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Security grid background */}
      <div
        className="absolute inset-0 bg-security-grid pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-40">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          
          {/* Hero content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-mono text-xs text-textMuted">
                SECURITY ANALYST
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Farouk Adams
            </h1>

            <p className="mt-5 font-display text-2xl font-medium text-accent sm:text-3xl">
              Cybersecurity Analyst
            </p>

            <h2 className="mt-8 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Analyzing threats. Identifying vulnerabilities. Strengthening
              security.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-textMuted sm:text-lg">
              Cybersecurity professional focused on security operations, threat
              detection, vulnerability assessment, network security, and
              offensive security.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-medium text-bg transition-all hover:-translate-y-0.5 hover:bg-accent-dim"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-surface px-6 py-3.5 font-medium text-textPrimary transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>

          {/* Abstract cybersecurity visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative aspect-square rounded-3xl border border-border bg-surface/80 p-6 shadow-2xl">
              
              {/* Decorative rings */}
              <div
                className="absolute inset-10 rounded-full border border-accent/10"
                aria-hidden="true"
              />

              <div
                className="absolute inset-20 rounded-full border border-accent/15"
                aria-hidden="true"
              />

              {/* Central shield */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-accent/30 bg-accent/10">
                  <ShieldCheck
                    className="h-16 w-16 text-accent"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Floating security indicators */}
              <div className="absolute left-6 top-8 rounded-xl border border-border bg-bg/90 p-3">
                <Activity
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
              </div>

              <div className="absolute right-6 top-20 rounded-xl border border-border bg-bg/90 p-3">
                <Search
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
              </div>

              <div className="absolute bottom-8 left-12 rounded-xl border border-border bg-bg/90 p-3">
                <Network
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
              </div>

              {/* Status panel */}
              <div className="absolute bottom-8 right-6 rounded-xl border border-border bg-bg/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span className="font-mono text-xs text-textMuted">
                    SECURITY FOCUSED
                  </span>
                </div>
              </div>

              {/* Connection lines */}
              <div
                className="absolute left-1/2 top-8 h-20 w-px -translate-x-1/2 bg-accent/10"
                aria-hidden="true"
              />

              <div
                className="absolute bottom-8 left-1/2 h-20 w-px -translate-x-1/2 bg-accent/10"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}