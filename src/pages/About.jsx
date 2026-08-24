import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Target,
  Search,
  Network,
  LockKeyhole,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const focusAreas = [
  {
    icon: ShieldCheck,
    title: 'Security Operations',
    description:
      'Focused on security analysis, monitoring, threat detection, and understanding how security operations help protect systems and networks.',
  },
  {
    icon: Search,
    title: 'Threat Detection',
    description:
      'Interested in identifying suspicious activity, analyzing security events, and developing a stronger understanding of how threats are detected.',
  },
  {
    icon: Target,
    title: 'Vulnerability Assessment',
    description:
      'Focused on identifying weaknesses in systems and understanding how vulnerabilities can be assessed and addressed.',
  },
  {
    icon: LockKeyhole,
    title: 'Offensive Security',
    description:
      'Developing practical knowledge in penetration testing and security assessment to better understand how systems can be attacked and defended.',
  },
]

const tools = ['Wireshark', 'Splunk', 'Linux', 'Nmap', 'Kali Linux']

export default function About() {
  return (
    <div className="relative overflow-hidden">
      {/* Background security grid */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-security-grid opacity-70"
        aria-hidden="true"
      />

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-accent">
              About Me
            </p>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Building a stronger understanding of cybersecurity, one layer at a
              time.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-textMuted">
              I&apos;m Farouk Adams, a cybersecurity professional focused on
              security operations, threat detection, vulnerability assessment,
              network security, and offensive security.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-accent">
              Who I Am
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Curious, analytical, and security-focused.
            </h2>

            <div className="mt-6 space-y-5 text-base leading-8 text-textMuted">
              <p>
                My focus is cybersecurity and the different layers involved in
                protecting digital systems, networks, and information.
              </p>

              <p>
                I&apos;m particularly interested in security operations,
                detecting threats, investigating vulnerabilities, securing
                networks, and understanding offensive security techniques.
              </p>

              <p>
                My current skill set includes security analysis, penetration
                testing, and vulnerability assessment, supported by practical
                exposure to tools such as Wireshark, Splunk, Linux, Nmap, and
                Kali Linux.
              </p>
            </div>
          </motion.div>

          {/* Profile information card */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-fit rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                <ShieldCheck
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="font-display font-semibold text-textPrimary">
                  Farouk Adams
                </p>
                <p className="text-sm text-textMuted">
                  Cybersecurity Analyst
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-5 border-t border-border pt-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-secondary">
                  Location
                </p>
                <p className="mt-1 text-sm text-textPrimary">
                  Kuje, F.C.T, Nigeria
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-secondary">
                  Primary Focus
                </p>
                <p className="mt-1 text-sm leading-6 text-textMuted">
                  Security Operations, Threat Detection, Vulnerability
                  Assessment &amp; Offensive Security
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-secondary">
                  Tools
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-xs text-textMuted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Focus areas */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-accent">
              Areas of Interest
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Where I&apos;m building my expertise
            </h2>

            <p className="mt-4 leading-7 text-textMuted">
              Cybersecurity is broad, so I&apos;m developing knowledge across
              several areas while maintaining a strong focus on practical
              security analysis.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {focusAreas.map((area, index) => {
              const Icon = area.icon

              return (
                <motion.article
                  key={area.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surfaceHover sm:p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                    <Icon
                      className="h-5 w-5 text-accent"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold">
                    {area.title}
                  </h3>

                  <p className="mt-3 leading-7 text-textMuted">
                    {area.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Current direction */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:p-12"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <Network
                    className="h-5 w-5 text-accent"
                    aria-hidden="true"
                  />

                  <p className="font-mono text-sm uppercase tracking-[0.18em] text-accent">
                    Current Direction
                  </p>
                </div>

                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                  Turning cybersecurity knowledge into practical capability.
                </h2>

                <p className="mt-4 leading-7 text-textMuted">
                  I&apos;m continuing to develop my technical skills through
                  cybersecurity learning, security analysis, vulnerability
                  assessment, and offensive security practice.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-bg transition-all duration-200 hover:bg-accent-dim hover:shadow-lg hover:shadow-accent/10"
              >
                Get In Touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}