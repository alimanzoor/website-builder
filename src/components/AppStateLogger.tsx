'use client';

import { useEffect, useRef } from 'react';

import { useAppStore } from '@/lib/store';
import { useStoreHydrated } from '@/lib/useStoreHydrated';

export function AppStateLogger() {
  const hydrated = useStoreHydrated();
  const loggedRef = useRef(false);

  useEffect(() => {
    if (!hydrated || loggedRef.current) return;
    loggedRef.current = true;
    console.log('Sites state:', useAppStore.getState().sites);
  }, [hydrated]);

  return null;
}
