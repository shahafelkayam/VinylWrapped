// Privacy, cookies, terms, accessibility and credits, in Hebrew and English. Open to everyone.
import { en } from '../legal/en.tsx';
import { he } from '../legal/he.tsx';
import { LEGAL_IDS, LEGAL_UPDATED, type LegalId } from '../lib/legal.ts';
import { href, type Route } from '../lib/router.ts';

const DOCS = { en, he };
const UPDATED = { en: 'Last updated', he: 'עדכון אחרון' };

/** Follows the link if it names a language, otherwise the browser's. Not stored anywhere. */
function pickLang(route: Route): 'en' | 'he' {
  const asked = route.query.get('lang');
  if (asked === 'en' || asked === 'he') return asked;
  return navigator.language.toLowerCase().startsWith('he') ? 'he' : 'en';
}

export function LegalPage({ id, route }: { id: LegalId; route: Route }) {
  const lang = pickLang(route);
  const docs = DOCS[lang];
  const doc = docs[id];
  const other = lang === 'he' ? { code: 'en', label: 'English' } : { code: 'he', label: 'עברית' };

  return (
    <div className="page narrow legal-page">
      <div lang={lang} dir={lang === 'he' ? 'rtl' : 'ltr'}>
        <nav className="legal-tabs" aria-label={lang === 'he' ? 'עמודים משפטיים' : 'Legal pages'}>
          {LEGAL_IDS.map((key) => (
            <a key={key} href={href(`/${key}?lang=${lang}`)} className="nav-link" aria-current={key === id ? 'page' : undefined}>
              {docs[key].label}
            </a>
          ))}
          <a href={href(`/${id}?lang=${other.code}`)} className="nav-link legal-lang" lang={other.code} dir={other.code === 'he' ? 'rtl' : 'ltr'} hrefLang={other.code}>
            {other.label}
          </a>
        </nav>
        <article className="card legal-doc">
          <h1>{doc.title}</h1>
          <p className="muted small">
            {UPDATED[lang]}: {LEGAL_UPDATED[lang]}
          </p>
          {doc.intro}
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
