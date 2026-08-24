import { motion } from 'framer-motion'
import {
  Radio,
  BarChart3,
  Terminal,
  Radar,
  Shield,
} from 'lucide-react'

const tools = [
  {
    icon: Radio,
    name: 'Wireshark',
    category: 'Network Analysis',
  },
  {
    icon: BarChart3,
    name: 'Splunk',
    category: 'Security Monitoring',
  },
  {
    icon: Terminal,
    name: 'Linux',
    category: 'Operating System',
  },
  {
    icon: Radar,
    name: 'Nmap',
    category: 'Network Scanning',
  },
  {
    icon: Shield,
    name: 'Kali Linux',
    category: 'Security Testing',
  },
]

export default function ToolsSection() {
  return (
    <section className="border-y border-border bg-surface/30 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="font-mono text-sm uppercase tracking-widest text-accent">
            Tools & Technologies
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Tools I work with
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-textMuted">
            A selection of tools and technologies currently used across
            security analysis, network assessment, monitoring, and security
            testing.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {tools.map((tool, index) => {
            const Icon = tool.icon

            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                }}
                whileHover={{ y: -3 }}
                className="group rounded-xl border border-border bg-surface p-5 text-center transition-colors duration-300 hover:border-accent/30 hover:bg-surfaceHover"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-bg transition-colors group-hover:border-accent/30">
                  <Icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display font-semibold text-textPrimary">
                  {tool.name}
                </h3>

                <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-textMuted">
                  {tool.category}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}