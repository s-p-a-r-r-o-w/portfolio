import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { profile } from '../data';

const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Systems', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="navbar-brand">
          SV<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar-link">
              {link.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="navbar-resume"
          >
            <FileText size={14} />
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="navbar-mobile-toggle"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="navbar-mobile-menu" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar-link"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="navbar-resume"
            style={{ alignSelf: 'flex-start' }}
            onClick={() => setMobileOpen(false)}
          >
            <FileText size={14} />
            Resume
          </a>
        </nav>
      )}
    </header>
  );
}
