export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap"
          >
            SwiftTill
          </a>
          <p className="mt-1 text-xs text-ink-soft">
            Mobile point of sale for independent counters · PCI-DSS Level 1 compliant
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-xs font-medium text-ink-muted">
          <a href="#demo" className="hover:text-ink transition-colors whitespace-nowrap">
            Demo
          </a>
          <a href="#features" className="hover:text-ink transition-colors whitespace-nowrap">
            Features
          </a>
          <a href="#stories" className="hover:text-ink transition-colors whitespace-nowrap">
            Stories
          </a>
          <a href="#pricing" className="hover:text-ink transition-colors whitespace-nowrap">
            Pricing
          </a>
          <a href="mailto:hello@swifttill.app" className="hover:text-ink transition-colors whitespace-nowrap">
            hello@swifttill.app
          </a>
        </nav>

        <p className="text-xs text-ink-soft whitespace-nowrap">
          © 2026 SwiftTill Ltd.
        </p>
      </div>
    </footer>
  );
}
