import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Bug,
  Network,
  Terminal,
  Search,
  Activity,
  Radar,
  Server,
} from 'lucide-react'

const skillGroups = [
  {
    icon: ShieldCheck,
    title: 'Security Operations',
    description:
      'Core security analysis capabilities focused on understanding, monitoring, and responding to security activity.',
    skills: [
      {
        name: 'Security Analysis',
        icon: Search,
        description: 'Analyzing security activity and identifying potential security concerns.',
      },
      {
        name: 'Threat Detection',
        icon: Radar,
        description: 'Developing the ability to identify suspicious activity and potential threats.',
      },
      {
        name: 'Incident Response',
        icon: Activity,
        description: 'Understanding the processes involved in investigating and responding to security incidents.',
      },
    ],
  },
  {
    icon: Bug,
    title: 'Vulnerability & Offensive Security',
    description:
      'Security assessment skills focused on discovering weaknesses and understanding offensive security techniques.',
    skills: [
      {
        name: 'Vulnerability Assessment',
        icon: Search,
        description: 'Identifying and assessing weaknesses that could affect systems or applications.',
      },
      {
        name: 'Penetration Testing',
        icon: Bug,
        description: 'Developing practical knowledge of testing systems for exploitable weaknesses.',
      },
    ],
  },
  {
    icon: Network,
    title: 'Network & Systems',
    description:
      'Foundational knowledge focused on networks, operating systems, and security visibility.',
    skills: [
      {
        name: 'Network Security',
        icon: Network,
        description: 'Understanding security principles applied to networks and connected systems.',
      },
      {
        name: 'Linux',
        icon: Terminal,
        description: 'Working with Linux environments as part of cybersecurity practice.',
      },
      {
        name: 'Network Traffic Analysis',
        icon: Activity,
        description: 'Examining network traffic to understand communication and identify unusual activity.',
      },
    ],
  },
  {
    icon: Server,
    title: 'Security Tools',
    description:
      'Tools currently included in my cybersecurity learning and practical workflow.',
    skills: [
      {
        name: 'Wireshark',
        icon: Network,
        description: 'Network protocol analysis and traffic inspection.',
      },
      {
        name: 'Splunk',
        icon: Radar,
        description: 'Security data analysis and investigation.',
      },
      {
        name: 'Nmap',
        icon: Search,
        description: 'Network discovery and security assessment.',
      },
      {
        name: 'Kali Linux',
        icon: Terminal,
        description: 'Security-focused Linux environment used for cybersecurity practice.',
      },
    ],
  },
]

export default function Skills() {
  return (
    <div className="relative overflow-hidden">
      {/* Security grid background */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-security-grid opacity-70"
        aria-hidden="true"
      />

      {/* Page header */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
              Skills &amp; Capabilities
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Cybersecurity skills built around analysis and security.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-textMuted">
              My current cybersecurity skill set spans security analysis,
              vulnerability assessment, penetration testing, network security,
              and security tooling.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills overview */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-2">
            {skillGroups.map((group, groupIndex) => {
              const GroupIcon = group.icon

              return (
                <motion.article
                  key={group.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: groupIndex * 0.08,
                  }}
                  className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surfaceHover sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                      <GroupIcon
                        className="h-5 w-5 text-accent"
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h2 className="text-xl font-semibold">
                        {group.title}
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-textMuted">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 space-y-3">
                    {group.skills.map((skill) => {
                      const SkillIcon = skill.icon

                      return (
                        <div
                          key={skill.name}
                          className="rounded-xl border border-border bg-bg/60 p-4 transition-colors duration-200 hover:border-accent/30"
                        >
                          <div className="flex items-start gap-3">
                            <SkillIcon
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                              aria-hidden="true"
                            />

                            <div>
                              <h3 className="text-sm font-semibold text-textPrimary">
                                {skill.name}
                              </h3>

                              <p className="mt-1 text-sm leading-6 text-textMuted">
                                {skill.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Tools strip */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-surface p-8 sm:p-10"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-sm uppercase tracking-[0.18em] text-accent">
                  Tools
                </p>

                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Technologies I currently work with
                </h2>
              </div>

              <div className="flex flex-wrap gap-3 lg:max-w-xl lg:justify-end">
                {['Wireshark', 'Splunk', 'Linux', 'Nmap', 'Kali Linux'].map(
                  (tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-border bg-bg px-4 py-2.5 font-mono text-sm text-textMuted transition-colors hover:border-accent/40 hover:text-textPrimary"
                    >
                      {tool}
                    </span>
                  ),
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Note */}
      <section className="relative border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="mx-auto max-w-3xl text-center text-sm leading-7 text-textMuted">
            This page represents my current skills and areas of development.
            As I gain additional practical experience, projects, and
            certifications, this section will be updated accordingly.
          </p>
        </div>
      </section>
    </div>
  )
}