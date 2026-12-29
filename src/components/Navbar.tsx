import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onSelectAccess: () => void;
}

const NAV_LINKS = [
  { href: '#demo', label: 'Demo' },
  { href: '#features', label: 'Features' },
  { href: '#stories', label: 'Stories' },
  { href: '#pricing', label: 'Pricing' },
];

export function Navbar({ onSelectAccess }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleAccessClick = () => {
    setMobileOpen(false);
    onSelectAccess();
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          SwiftTill
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-ink underline-offset-4 hover:underline transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#access"
            onClick={handleAccessClick}
            className="hidden sm:inline-flex items-center justify-center h-10 px-4 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Get Early Access
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line text-ink hover:bg-subtle transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-surface">
          <nav aria-label="Mobile" className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-ink-muted hover:text-ink border-b border-line/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#access"
              onClick={handleAccessClick}
              className="mt-3 inline-flex items-center justify-center h-11 px-5 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors whitespace-nowrap"
            >
              Get Early Access
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
