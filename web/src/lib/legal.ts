// The details the legal pages publish.

/**
 * Shown publicly on the Privacy, Terms, Accessibility and Credits pages. Running your own copy? Put your own here.
 * A test (legal.test.ts) fails while they're empty, and that also stops the Deploy workflow.
 */
export const OPERATOR = {
  /** The person responsible for the site, also named as its accessibility contact. */
  name: 'Shahaf Elkayam',
  /** Where privacy, copyright and accessibility requests go. */
  email: 'shahafe96@gmail.com',
};

/** Bump this when the Terms or Privacy Policy change materially: everyone is asked to agree again. */
export const TERMS_VERSION = '2026-12-05';

/** The "last updated" date shown on every legal page. */
export const LEGAL_UPDATED = { en: 'December 5, 2026', he: '5 בדצמבר 2026' };

export const MINIMUM_AGE = 16;

export type LegalId = 'privacy' | 'cookies' | 'terms' | 'accessibility' | 'credits';

export const LEGAL_IDS: LegalId[] = ['privacy', 'cookies', 'terms', 'accessibility', 'credits'];

export const isLegalPage = (page: string): page is LegalId => (LEGAL_IDS as string[]).includes(page);
