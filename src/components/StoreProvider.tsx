'use client';

import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/store';
import { hydrate, loadFromStorage } from '@/store/leadsSlice';

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const hydrated = useRef(false);

  useEffect(() => {
    if (!hydrated.current) {
      const stored = loadFromStorage();
      if (stored.length > 0) {
        store.dispatch(hydrate(stored));
      }
      hydrated.current = true;
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}

