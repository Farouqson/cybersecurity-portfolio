import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Search,
  Bug,
  Network,
  Cloud,
  FileSearch,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
  {
    icon: ShieldCheck,
    title: 'Security Analysis',
    description:
      'Analyzing security environments, identifying potential risks, and developing a clearer understanding of security weaknesses.',
  },
  {
    icon: Search,
    title: 'Threat Detection',
    description:
      'Investigating suspicious activity and analyzing security events to help identify potential threats.',
  },
  {
    icon: Bug,
    title: 'Vulnerability Assessment',
    description:
      'Identifying and assessing vulnerabilities across systems and applications to better understand security exposure.',
  },
  {
    icon: Network,
    title: 'Network Security',
    description:
      'Analyzing network activity and security configurations to identify potential weaknesses and improve defensive visibility.',
  },
  {
    icon: Cloud,
    title: 'Security Operations',
    description:
      'Supporting security operations through monitoring, analysis, investigation, and structured security processes.',
  },
  {
    icon: FileSearch,
    title: 'Offensive Security',
    description:
      'Exploring systems from an attacker perspective through penetration testing and vulnerability-focused security assessment.',
  },
]

export default function Services() {
  return (
    <div className="min-h-screen">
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
              Services
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              Security-focused analysis built around{' '}
              <span className="text-accent">real-world threats.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-textMuted">
              I focus on cybersecurity analysis, threat detection,
              vulnerability assessment, network security, and offensive
              security.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
            Areas of Focus
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            What I focus on
          </h2>

          <p className="mt-4 leading-7 text-textMuted">
            My cybersecurity interests span defensive security operations and
            offensive security assessment, with an emphasis on understanding
            threats and identifying vulnerabilities.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 hover:bg-surfaceHover"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg text-accent transition-colors group-hover:border-accent/40">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="text-xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-textMuted">
                  {service.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-surface p-8 text-center md:p-12">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
            Let's Connect
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Have a security question or opportunity?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-textMuted">
            I'm open to connecting with people and organizations interested
            in cybersecurity, security operations, and security assessment.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-bg transition-transform hover:-translate-y-0.5"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/resume"
              className="inline-flex items-center justify-center rounded-lg border border-border px-5 py-3 font-semibold text-textPrimary transition-colors hover:border-accent/50 hover:text-accent"
            >
              View Resume
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}