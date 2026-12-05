// The visitor's choice about album covers: the one thing this site would otherwise load from someone
// else's servers without being asked to. Loading a cover shows your IP address to the Internet Archive,
// so covers stay off until you say yes. A plain store, because <Cover> and <Vinyl> are used everywhere.
import { useSyncExternalStore } from 'react';
import { storage, type Consent } from './config.ts';

const listeners = new Set<() => void>();
let current = storage.consent();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useConsent(): Consent | undefined {
  return useSyncExternalStore(subscribe, () => current);
}

export function useCoversAllowed(): boolean {
  return useConsent()?.covers === true;
}

export function chooseCovers(covers: boolean) {
  current = { covers, at: new Date().toISOString() };
  try {
    storage.setConsent(current);
  } catch {
    // Storage is blocked (e.g. some private modes): the choice lasts until this tab closes.
  }
  for (const listener of listeners) listener();
}
