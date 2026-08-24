import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Search,
  Network,
  Terminal,
} from 'lucide-react'

const skillGroups = [
  {
    icon: ShieldCheck,
    title: 'Security Operations',
    description:
      'Core security analysis activities focused on understanding and responding to security events.',
    skills: [
      'Security Analysis',
      'Threat Detection',
      'Incident Response',
    ],
  },
  {
    icon: Search,
    title: 'Vulnerability & Offensive Security',
    description:
      'Identifying weaknesses and applying an offensive-security mindset to security assessment.',
    skills: [
      'Vulnerability Assessment',
      'Penetration Testing',
    ],
  },
  {
    icon: Network,
    title: 'Network & Systems',
    description:
      'Understanding networks, systems, and traffic to identify potential security concerns.',
    skills: [
      'Network Security',
      'Linux',
      'Network Traffic Analysis',
    ],
  },
  {
    icon: Terminal,
    title: 'Security Tools',
    description:
      'Tools currently used for security analysis, network assessment, and security testing.',
    skills: [
      'Wireshark',
      'Splunk',
      'Nmap',
      'Kali Linux',
    ],
  },
]

export default function SkillsGrid() {
  return (
    <section className="bg-surface/30 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-sm uppercase tracking-widest text-accent">
            Skills & Expertise
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Security knowledge built around analysis and assessment.
          </h2>

          <p className="mt-5 text-base leading-7 text-textMuted">
            A growing technical skill set focused on understanding threats,
            assessing vulnerabilities, and strengthening the security of
            systems and networks.
          </p>
        </motion.div>

        {/* Skill cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent/30 hover:bg-surfaceHover sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                    <Icon
                      className="h-5 w-5 text-accent"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>

                  <span className="font-mono text-xs text-textMuted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {group.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-textMuted">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-bg px-3 py-1.5 font-mono text-xs text-textMuted transition-colors group-hover:border-accent/20 group-hover:text-textPrimary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}