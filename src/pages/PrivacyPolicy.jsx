import { motion } from 'framer-motion'

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>

            <p className="mt-5 text-textMuted">
              Your privacy matters. This page explains how information is
              handled when you visit this website.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <div className="space-y-12">

          <section>
            <h2 className="text-2xl font-bold">
              1. Information We Collect
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              This website is primarily an informational portfolio for Farouk
              Adams. No account registration or user profile creation is
              required to browse the website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              2. Contact Information
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              If you choose to contact Farouk Adams through the email,
              LinkedIn, or GitHub links provided on this website, the
              information you voluntarily provide may be processed by the
              respective communication platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              3. Third-Party Services
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              This website may contain links to third-party websites,
              including LinkedIn and GitHub. Those services operate under
              their own privacy policies and terms. Farouk Adams does not
              control how third-party services collect or process information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              4. Website Analytics
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              No additional analytics or tracking service is intentionally
              configured on this portfolio unless explicitly added in the
              future.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              5. Cookies
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              This portfolio does not intentionally use cookies for
              advertising or user profiling.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              6. External Links
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              This website may link to external websites. Once you leave this
              website, the privacy practices of the external website apply.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold">
              7. Changes to This Policy
            </h2>

            <p className="mt-4 leading-8 text-textMuted">
              This privacy policy may be updated as the website develops or
              new features are introduced. Any significant changes will be
              reflected on this page.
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