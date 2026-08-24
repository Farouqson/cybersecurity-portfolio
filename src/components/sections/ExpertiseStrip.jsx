import { motion } from 'framer-motion'
import {
  ShieldCheck,
  Radar,
  SearchCheck,
  Terminal,
} from 'lucide-react'

const expertise = [
  {
    icon: ShieldCheck,
    title: 'Security Operations',
    description: 'Monitoring and analyzing security activity.',
  },
  {
    icon: Radar,
    title: 'Threat Detection',
    description: 'Identifying suspicious activity and potential threats.',
  },
  {
    icon: SearchCheck,
    title: 'Vulnerability Assessment',
    description: 'Finding and assessing security weaknesses.',
  },
  {
    icon: Terminal,
    title: 'Offensive Security',
    description: 'Exploring systems from an attacker-focused perspective.',
  },
]

export default function ExpertiseStrip() {
  return (
    <section className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {expertise.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="flex items-start gap-4 px-0 py-6 sm:px-6 sm:first:pl-0 lg:py-2"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10">
                  <Icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h2 className="text-sm font-semibold text-textPrimary">
                    {item.title}
                  </h2>

                  <p className="mt-1 text-xs leading-5 text-textMuted">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}