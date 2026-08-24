import { motion } from 'framer-motion'
import {
  Mail,
  MapPin,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react'

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'adamsfarouq6@gmail.com',
    href: 'mailto:adamsfarouq6@gmail.com',
    external: false,
  },
  {
    icon: ExternalLink,
    label: 'LinkedIn',
    value: 'linkedin.com/in/farouk-adams-8224b119',
    href: 'https://linkedin.com/in/farouk-adams-8224b119',
    external: true,
  },
  {
    icon: ExternalLink,
    label: 'GitHub',
    value: 'github.com/Farouqson',
    href: 'https://github.com/Farouqson',
    external: true,
  },
]

export default function Contact() {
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
              Contact
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              Let's talk{' '}
              <span className="text-accent">security.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-textMuted">
              Interested in cybersecurity, security operations, security
              assessment, or simply want to connect? Feel free to reach out.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
              Get In Touch
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Start a conversation.
            </h2>

            <p className="mt-5 leading-7 text-textMuted">
              I'm interested in connecting with professionals, security
              teams, organizations, and others who share an interest in
              cybersecurity and technology.
            </p>

            <div className="mt-8 flex items-center gap-3 text-textMuted">
              <MapPin
                className="h-5 w-5 text-accent"
                aria-hidden="true"
              />

              <span>Kuje, F.C.T, Nigeria</span>
            </div>
          </motion.div>

          {/* Contact Cards */}
          <div className="space-y-4">
            {contactMethods.map((method, index) => {
              const Icon = method.icon

              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.external ? '_blank' : undefined}
                  rel={
                    method.external
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  whileHover={{ x: 4 }}
                  className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 hover:bg-surfaceHover"
                  aria-label={`Contact Farouk Adams via ${method.label}`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-accent">
                      <Icon
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm text-textMuted">
                        {method.label}
                      </p>

                      <p className="mt-1 truncate font-medium text-textPrimary">
                        {method.value}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="ml-4 h-5 w-5 shrink-0 text-textMuted transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </motion.a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Email CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-surface p-8 md:p-12">

          <div className="absolute inset-0 bg-security-grid opacity-30" />

          <div className="relative text-center">
            <Mail
              className="mx-auto h-7 w-7 text-accent"
              aria-hidden="true"
            />

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Prefer email?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-textMuted">
              Send me a message directly and I'll get back to you.
            </p>

            <a
              href="mailto:adamsfarouq6@gmail.com"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-bg transition-transform hover:-translate-y-0.5"
            >
              Send Me an Email

              <ArrowUpRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}