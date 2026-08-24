import { motion } from 'framer-motion'
import { ArrowRight, FileText, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CTABanner() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-accent/20 bg-surface px-6 py-14 sm:px-10 sm:py-16 lg:px-16"
        >
          {/* Background security grid */}
          <div
            className="absolute inset-0 bg-security-grid opacity-60"
            aria-hidden="true"
          />

          {/* Decorative glow */}
          <div
            className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/5 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <p className="font-mono text-sm uppercase tracking-widest text-accent">
              Get In Touch
            </p>

            <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-4xl lg:text-5xl">
              Let's Talk Security
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-textMuted sm:text-lg">
              Interested in cybersecurity, security operations, or security
              assessment? Let's connect and start a conversation.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-medium text-bg transition-all hover:-translate-y-0.5 hover:bg-accent-dim"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/resume"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-bg px-6 py-3.5 font-medium text-textPrimary transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View Resume
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}