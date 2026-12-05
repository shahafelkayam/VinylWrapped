// Shown once to anyone signed in who hasn't agreed to the current Terms and Privacy Policy:
// accounts from before they existed, and everyone again after a material change.
import { useState, type FormEvent } from 'react';
import { useStore } from '../lib/store.tsx';
import { href, navigate } from '../lib/router.ts';
import { Notice, Stripes } from '../components/bits.tsx';
import { LegalLinks, TermsCheckbox } from '../components/LegalLinks.tsx';

export function TermsGate() {
  const { me, acceptTerms, signOut } = useStore();
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(undefined);
    try {
      await acceptTerms();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  return (
    <main className="login-page is-compact">
      <div className="ticket">
        <Stripes className="ticket-stripes" />
        <form onSubmit={submit}>
          <h1>Before you continue</h1>
          <p>
            Hi @{me?.username}. Please read and agree to our Terms of Use and Privacy Policy to keep using your account. They explain what’s stored, who can see it and
            how to remove it.
          </p>
          <TermsCheckbox checked={agreed} onChange={setAgreed} />
          {error && <Notice tone="error">{error}</Notice>}
          <button className="btn btn-block" type="submit" disabled={busy}>
            {busy ? 'Saving…' : 'Agree and continue'}
          </button>
        </form>
        <p className="muted small gate-exit">
          Don’t agree? You can <a href={href('/settings?section=account')}>delete your account</a>, or{' '}
          <button type="button" className="link-button" onClick={() => void signOut().then(() => navigate('/', { replace: true }))}>
            sign out
          </button>
          .
        </p>
      </div>
      <LegalLinks />
    </main>
  );
}
