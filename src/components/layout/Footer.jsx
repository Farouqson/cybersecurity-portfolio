import { Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">

        {/* Brand */}
        <div>
          <p className="text-lg font-bold text-textPrimary">
            Farouk Adams
          </p>

          <p className="mt-1 text-sm text-textMuted">
            Cybersecurity Analyst
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">

          {/* Email */}
          <a
            href="mailto:adamsfarouq6@gmail.com"
            aria-label="Email Farouk Adams"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg text-textMuted transition-colors hover:border-accent/40 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            <Mail
              className="h-5 w-5"
              aria-hidden="true"
            />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/farouk-adams-8224b119"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Farouk Adams on LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg text-sm font-semibold text-textMuted transition-colors hover:border-accent/40 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            in
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Farouqson"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Farouk Adams on GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg text-sm font-semibold text-textMuted transition-colors hover:border-accent/40 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            GH
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-textMuted sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {year} Farouk Adams. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <a
              href="#/privacy-policy"
              className="transition-colors hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              Privacy Policy
            </a>

            <a
              href="#/terms-of-use"
              className="transition-colors hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              Terms of Use
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}