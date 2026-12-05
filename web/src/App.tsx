import { useEffect, useRef, type ReactNode } from 'react';
import { useStore } from './lib/store.tsx';
import { href, navigate, useRoute, type Route } from './lib/router.ts';
import { plural } from './lib/format.ts';
import { isLegalPage } from './lib/legal.ts';
import { ViewProvider } from './lib/view.tsx';
import { Notice, Spinner, Stripes } from './components/bits.tsx';
import { Vinyl } from './components/Vinyl.tsx';
import { ConsentBanner } from './components/Consent.tsx';
import { LegalLinks } from './components/LegalLinks.tsx';
import { AuthPage } from './pages/AuthPage.tsx';
import { StatsPage } from './pages/StatsPage.tsx';
import { SpinPage } from './pages/SpinPage.tsx';
import { CratePage } from './pages/CratePage.tsx';
import { RecordPage } from './pages/RecordPage.tsx';
import { AddRecordPage } from './pages/AddRecordPage.tsx';
import { LogPage } from './pages/LogPage.tsx';
import { SettingsPage } from './pages/SettingsPage.tsx';
import { WrappedPage } from './pages/WrappedPage.tsx';
import { PeoplePage } from './pages/PeoplePage.tsx';
import { ProfilePage } from './pages/ProfilePage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { TermsGate } from './pages/TermsGate.tsx';

const NAV: { to: string; page: string; label: string; icon: ReactNode }[] = [
  { to: '/', page: '', label: 'Stats', icon: '◉' },
  { to: '/wrapped', page: 'wrapped', label: 'Wrapped', icon: '★' },
  { to: '/crate', page: 'crate', label: 'Crate', icon: '▤' },
  { to: '/people', page: 'people', label: 'People', icon: <PeopleIcon /> },
  { to: '/add', page: 'add', label: 'Add', icon: '+' },
];

/** Two listeners, drawn to match the text glyphs (a people character would turn into an emoji on iPhones). */
function PeopleIcon() {
  return (
    <svg className="nav-svg" viewBox="0 0 24 24" fill="currentColor">
      <clipPath id="nav-people-behind">
        <path clipRule="evenodd" d="M0 0h24v24H0z M0.6 20a8.4 8 0 0 1 16.8 0z" />
      </clipPath>
      <g clipPath="url(#nav-people-behind)">
        <circle cx="16.8" cy="7.6" r="2.8" />
        <path d="M11.6 20a5.4 7 0 0 1 10.8 0z" />
      </g>
      <circle cx="9" cy="7.5" r="3.6" />
      <path d="M2 20a7 6.6 0 0 1 14 0z" />
    </svg>
  );
}

/** Pages that need an account. Everything else opens for anyone: public profiles, the directory, the legal pages and the 404. */
const PRIVATE_PAGES = new Set(['', 'login', 'signup', 'wrapped', 'crate', 'record', 'add', 'log', 'settings']);

const TITLES: Record<string, string> = {
  '': 'Your stats',
  wrapped: 'Wrapped',
  crate: 'Your crate',
  record: 'Record',
  add: 'Add a record',
  log: 'Logbook',
  settings: 'Settings',
  people: 'People',
  spin: 'Logging a spin',
  spun: 'Spin logged',
  demo: 'Demo',
  privacy: 'Privacy Policy',
  cookies: 'Cookie Policy',
  terms: 'Terms of Use',
  accessibility: 'Accessibility Statement',
  credits: 'Credits and Copyright',
};

function pageTitle(page: string, route: Route, signedIn: boolean): string {
  if (!signedIn && PRIVATE_PAGES.has(page)) return page === 'signup' ? 'Sign up' : 'Sign in';
  if (page === 'u') return `@${route.parts[1] ?? ''}`;
  return Object.hasOwn(TITLES, page) ? TITLES[page] : 'Page not found';
}

export function App() {
  const route = useRoute();
  const { mode } = useStore();
  const page = route.parts[0] ?? '';
  const title = pageTitle(page, route, Boolean(mode));

  useEffect(() => {
    document.title = `${title} · VinylWrapped`;
  }, [title]);

  return (
    <>
      <Screen route={route} page={page} />
      <ConsentBanner />
    </>
  );
}

function Screen({ route, page }: { route: Route; page: string }) {
  const { mode, authReady, backend, needsTerms } = useStore();

  // Email confirmation links arrive with tokens in the URL; Supabase picks them up.
  if (/access_token=|error_description=/.test(route.path) && !route.path.startsWith('/')) return <AuthCallback />;
  if (!authReady) return <Spinner label="Cueing up…" />;

  // Legal pages stay readable, and Settings is how you'd delete an account instead of agreeing.
  if (needsTerms && !isLegalPage(page) && page !== 'settings') return <TermsGate />;

  // Tag scans get their own full-screen experience (and their own sign-in prompt).
  if (page === 'spin' || page === 'spun') return <SpinPage id={route.parts[1] ?? ''} doneListenId={page === 'spun' ? route.parts[2] : undefined} />;
  if (page === 'demo' && !backend) return <DemoLink />;
  if (!mode && PRIVATE_PAGES.has(page)) return <AuthPage initialTab={page === 'signup' ? 'signup' : 'signin'} returnTo={page === 'login' || page === 'signup' ? '/' : undefined} />;

  return (
    <Layout page={page} path={route.path}>
      <Content route={route} page={page} />
    </Layout>
  );
}

/** #/demo: straight into the demo crate (only in builds without a database). */
function DemoLink() {
  const { mode, startDemo } = useStore();
  useEffect(() => {
    if (mode !== 'demo') startDemo();
    navigate('/', { replace: true });
  }, [mode, startDemo]);
  return <Spinner />;
}

/** Lands here from an emailed link; Supabase reads the tokens, then we continue. */
function AuthCallback() {
  useEffect(() => {
    if (/error_description=/.test(location.hash)) return; // AuthPage shows the message
    const t = setTimeout(() => navigate('/', { replace: true }), 1200);
    return () => clearTimeout(t);
  }, []);
  if (/error_description=/.test(location.hash)) return <AuthPage />;
  return <Spinner label="Signing you in…" />;
}

/** Stats / Wrapped / Crate / Record pages, for whichever library the surrounding view provides. */
function ViewPages({ parts, route }: { parts: string[]; route: Route }) {
  switch (parts[0] ?? '') {
    case '':
      return <StatsPage route={route} />;
    case 'wrapped':
      return <WrappedPage yearParam={parts[1]} play={route.query.get('play') === '1'} />;
    case 'crate':
      return <CratePage />;
    case 'record':
      return <RecordPage id={parts[1] ?? ''} />;
    default:
      return <NotFound />;
  }
}

function Content({ route, page }: { route: Route; page: string }) {
  const { mode, status, error, refresh, library } = useStore();

  if (page === 'u') {
    const username = route.parts[1] ?? '';
    const sub = route.parts.slice(2);
    return (
      <ProfilePage username={username} subPath={sub.length ? `/${sub.join('/')}` : ''}>
        <ViewPages parts={sub} route={route} />
      </ProfilePage>
    );
  }
  if (page === 'people') return <PeoplePage />;
  if (isLegalPage(page)) return <LegalPage id={page} route={route} />;

  if (status === 'loading' || (status === 'idle' && mode === 'live')) return <Spinner label="Cueing up your crate…" />;
  if (status === 'error') {
    return (
      <div className="page narrow">
        <Notice tone="error">
          Couldn't load your crate: {error}{' '}
          <button className="link-button" onClick={() => void refresh()}>
            Try again
          </button>
        </Notice>
      </div>
    );
  }

  switch (page) {
    case '':
    case 'login':
    case 'signup':
    case 'wrapped':
    case 'crate':
    case 'record':
      return (
        <ViewProvider value={{ library, readOnly: false, base: '' }}>
          <ViewPages parts={page === 'login' || page === 'signup' ? [] : route.parts} route={route} />
        </ViewProvider>
      );
    case 'add':
      return <AddRecordPage route={route} key={route.query.toString()} />;
    case 'log':
      return <LogPage />;
    case 'settings':
      return <SettingsPage route={route} />;
    default:
      return <NotFound />;
  }
}

function NotFound() {
  return (
    <div className="page narrow">
      <section className="card quiet-card">
        <Vinyl size={110} />
        <div>
          <h1>Page not found</h1>
          <p>This page skipped: the link may be wrong or out of date.</p>
          <a className="btn" href={href('/')}>
            Go to the home page
          </a>
        </div>
      </section>
    </div>
  );
}

function Layout({ page, path, children }: { page: string; path: string; children: ReactNode }) {
  const { mode, me, pending, error, status, clearError } = useStore();
  const signedOut = !mode;
  const nav = signedOut ? NAV.filter((n) => n.page === 'people') : NAV;
  const mainRef = useRef<HTMLElement>(null);
  const lastPath = useRef(path);

  // The page changes without a reload, so tell keyboard and screen reader users by moving focus to the new content.
  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    mainRef.current?.focus({ preventScroll: true });
  }, [path]);

  return (
    <div className="app">
      {/* A button rather than a #main link: hashes are this site's routes. */}
      <button type="button" className="skip-link" onClick={() => mainRef.current?.focus()}>
        Skip to main content
      </button>
      <header className="topbar">
        <a href={href('/')} className="logo">
          <Vinyl size={30} spinning={pending.length > 0} speed={1.6} className="logo-disc" />
          <span className="logo-vinyl">Vinyl</span>
          <span className="logo-wrapped">Wrapped</span>
        </a>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.to} href={href(n.to)} className="nav-link" aria-current={page === n.page ? 'page' : undefined}>
              <span className="nav-icon" aria-hidden="true">
                {n.icon}
              </span>
              <span>{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="topbar-end">
          {pending.length > 0 && <span className="pressing-chip">saving {plural(pending.length, 'change')}…</span>}
          {mode === 'demo' && <span className="demo-chip">demo</span>}
          {signedOut ? (
            <a href={href('/login')} className="btn btn-small">
              Sign in
            </a>
          ) : (
            <a
              href={href('/settings')}
              className="settings-link"
              aria-current={page === 'settings' ? 'page' : undefined}
              aria-label={me ? `Settings for @${me.username}` : 'Settings'}
              title={me ? `@${me.username}` : 'Settings'}
            >
              {me ? (me.displayName ?? me.username).charAt(0).toUpperCase() : '⚙'}
            </a>
          )}
        </div>
      </header>
      <Stripes />
      {status === 'ready' && error && (
        <div className="page">
          <Notice tone="warn">
            {error}{' '}
            <button className="link-button" onClick={clearError}>
              Dismiss
            </button>
          </Notice>
        </div>
      )}
      <main id="main" ref={mainRef} tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <span>VinylWrapped · side B ends here</span>
        {!signedOut && (
          <span className="footer-links">
            <a href={href('/log')}>Logbook</a>
            <a href={href('/settings?section=nfc')}>NFC setup</a>
          </span>
        )}
        <LegalLinks />
      </footer>
    </div>
  );
}
