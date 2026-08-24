import { motion } from 'framer-motion'
import { ArrowRight, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AboutPreview() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative mx-auto flex aspect-square max-w-sm items-center justify-center overflow-hidden rounded-3xl border border-border bg-surface">
              <div
                className="absolute inset-0 bg-security-grid opacity-60"
                aria-hidden="true"
              />

              <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-accent/20 bg-accent/10">
                <UserRound
                  className="h-16 w-16 text-accent"
                  strokeWidth={1.3}
                  aria-hidden="true"
                />
              </div>

              <div
                className="absolute left-8 top-8 h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />

              <div
                className="absolute bottom-12 right-10 h-2 w-2 rounded-full bg-accent/60"
                aria-hidden="true"
              />

              <div
                className="absolute right-8 top-16 h-px w-16 bg-accent/20"
                aria-hidden="true"
              />

              <div
                className="absolute bottom-20 left-8 h-px w-20 bg-accent/20"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-sm uppercase tracking-widest text-accent">
              About Me
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              A security-focused approach to modern technology.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-7 text-textMuted">
              <p>
                I'm Farouk Adams, a cybersecurity professional focused on
                security operations, threat detection, vulnerability
                assessment, network security, and offensive security.
              </p>

              <p>
                My interests span multiple areas of cybersecurity, from
                analyzing security events and identifying vulnerabilities to
                understanding how systems and networks can be better protected.
              </p>
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 font-medium text-accent transition-colors hover:text-textPrimary"
              >
                Learn More About Me
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}