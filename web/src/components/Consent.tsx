// The first-visit banner, and the same choice again wherever you can change your mind.
import { chooseCovers, useConsent } from '../lib/consent.ts';
import { href } from '../lib/router.ts';

export function ConsentBanner() {
  const consent = useConsent();
  if (consent) return null;
  return (
    <section className="consent-banner" aria-label="Cookies and album covers">
      <p>
        <strong>No tracking here:</strong> no ad or analytics cookies. Album covers load from the Internet Archive, which can see your IP address. Allow them? If not, you’ll
        see drawn sleeves. <a href={href('/cookies')}>Cookie policy</a>
      </p>
      <div className="btn-row">
        <button type="button" className="btn btn-small btn-ghost" onClick={() => chooseCovers(true)}>
          Allow album covers
        </button>
        <button type="button" className="btn btn-small btn-ghost" onClick={() => chooseCovers(false)}>
          Essential only
        </button>
      </div>
    </section>
  );
}

/** Shows the current choice and flips it. Used in Settings and on the cookie policy, in either language. */
export function CoverChoice({ lang = 'en' }: { lang?: 'en' | 'he' }) {
  const on = useConsent()?.covers === true;
  const text =
    lang === 'he'
      ? { state: on ? 'עטיפות האלבומים מוצגות.' : 'עטיפות האלבומים לא מוצגות.', action: on ? 'כיבוי עטיפות האלבומים' : 'הפעלת עטיפות האלבומים' }
      : { state: on ? 'Album covers are on.' : 'Album covers are off.', action: on ? 'Turn album covers off' : 'Turn album covers on' };
  return (
    <div className="cover-choice">
      <p role="status">{text.state}</p>
      <button type="button" className="btn btn-small btn-ghost" onClick={() => chooseCovers(!on)}>
        {text.action}
      </button>
    </div>
  );
}
