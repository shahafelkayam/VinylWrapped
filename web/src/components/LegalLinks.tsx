import type { ReactNode } from 'react';
import { MINIMUM_AGE } from '../lib/legal.ts';
import { href } from '../lib/router.ts';

const LINKS = [
  ['/privacy', 'Privacy'],
  ['/cookies', 'Cookies'],
  ['/terms', 'Terms'],
  ['/accessibility', 'Accessibility'],
  ['/credits', 'Credits'],
];

export function LegalLinks() {
  return (
    <nav className="legal-links" aria-label="Legal">
      {LINKS.map(([to, label]) => (
        <a key={to} href={href(to)}>
          {label}
        </a>
      ))}
    </nav>
  );
}

/** Opens in a new tab, so following it from a form doesn't lose what you've typed. */
function NewTabLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a href={href(to)} target="_blank" rel="noopener">
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** The agreement behind every account: never ticked for you, and required to continue. */
export function TermsCheckbox({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="check consent-check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} required />
      <span>
        I’m {MINIMUM_AGE} or older and I agree to the <NewTabLink to="/terms">Terms of Use</NewTabLink> and the <NewTabLink to="/privacy">Privacy Policy</NewTabLink>,
        including my data being stored outside Israel.
      </span>
    </label>
  );
}
