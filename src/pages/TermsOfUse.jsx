import { motion } from 'framer-motion'

export default function TermsOfUse() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-security-grid opacity-60" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-accent">
              Legal
            </p>

            <h1 className="text-4xl font-bold sm:text-5xl">
              Terms of Use
            </h1>

            <p className="mt-5 text-textMuted">
              Please review these terms before using this website.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div className="space-y-12">

          <section>
            <h2 className="text-2xl font-bold">
              1. Acceptance of Terms
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              By accessing and using this website, you agree to these Terms
              of Use. If you do not agree with these terms, please do not use
              the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              2. Website Purpose
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              This website is a personal professional portfolio belonging to
              Farouk Adams. It provides information about his cybersecurity
              interests, skills, tools, professional focus, and future
              projects.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              3. Accuracy of Information
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              Information presented on this website is provided for general
              informational purposes. Content may be updated, changed, or
              removed as the portfolio develops.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              4. Intellectual Property
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              Unless otherwise stated, the original content, text, design,
              and materials created specifically for this website belong to
              Farouk Adams. You may not reproduce or redistribute original
              content from this website without appropriate permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              5. Cybersecurity Content
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              Any cybersecurity-related information presented on this
              website is intended for educational, professional, and
              informational purposes. Nothing on this website should be
              interpreted as authorization to access, test, scan, or attack
              systems that you do not own or have explicit permission to
              assess.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              6. External Links
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              This website may contain links to third-party websites such as
              LinkedIn and GitHub. Farouk Adams is not responsible for the
              content, availability, or practices of external websites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              7. Limitation of Liability
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              This website is provided on an "as is" and "as available" basis.
              Farouk Adams makes no guarantee that the website will always be
              available, error-free, or completely accurate.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              8. Changes to These Terms
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              These Terms of Use may be updated as the website develops.
              Updated terms will be published on this page.
            </p>
          </section>

          <section className="border-t border-border pt-8">
            <p className="text-sm text-textMuted">
              Last updated: August 2026
            </p>
          </section>

        </div>
      </section>
    </div>
  )
}