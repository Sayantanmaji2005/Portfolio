import { useEffect, useState } from 'react';

const COUNTER_NAMESPACE = 'sayantanmaji-portfolio-2026';
const COUNTER_KEY = 'visits';
const HIT_ENDPOINT = `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;
const GET_ENDPOINT = `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;

const CACHE_KEY = 'sm_global_visitor_cache';
const SESSION_KEY = 'sm_global_visit_counted';
const POLL_INTERVAL_MS = 30000;

let activeSyncPromise = null;

const readCachedCount = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
};

const writeCachedCount = (value) => {
  try {
    localStorage.setItem(CACHE_KEY, String(value));
  } catch {
    // ignore storage errors
  }
};

const syncGlobalVisitorCount = async ({ forceReadOnly = false } = {}) => {
  if (!forceReadOnly && activeSyncPromise) {
    return activeSyncPromise;
  }

  const run = async () => {
    let alreadyCounted;
    try {
      alreadyCounted = sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      alreadyCounted = false;
    }

    const shouldHit = !forceReadOnly && !alreadyCounted;
    const url = shouldHit ? HIT_ENDPOINT : GET_ENDPOINT;

    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Counter HTTP ${res.status}`);
    }

    const data = await res.json();
    if (typeof data?.value !== 'number') {
      throw new Error('Invalid counter payload');
    }

    if (shouldHit) {
      try {
        sessionStorage.setItem(SESSION_KEY, 'true');
      } catch {
        // ignore storage restrictions
      }
    }

    writeCachedCount(data.value);
    return data.value;
  };

  if (forceReadOnly) {
    return run();
  }

  activeSyncPromise = run().finally(() => {
    activeSyncPromise = null;
  });
  return activeSyncPromise;
};

export const useVisitorCount = () => {
  const [visitorCount, setVisitorCount] = useState(readCachedCount);
  const [isLoading, setIsLoading] = useState(() => readCachedCount() === null);

  useEffect(() => {
    let isMounted = true;

    const refresh = async (forceReadOnly = false) => {
      try {
        const count = await syncGlobalVisitorCount({ forceReadOnly });
        if (isMounted) {
          setVisitorCount(count);
          setIsLoading(false);
        }
      } catch {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    refresh(false);

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        refresh(true);
      }
    }, POLL_INTERVAL_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refresh(true);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const formattedCount =
    visitorCount !== null ? visitorCount.toLocaleString('en-US') : isLoading ? '...' : '—';

  return {
    visitorCount: visitorCount ?? 0,
    formattedCount,
    isLoading,
  };
};

export default useVisitorCount;
