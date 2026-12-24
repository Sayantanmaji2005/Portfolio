import { useState } from 'react';

const BASE_VISITOR_COUNT = 1482;
const STORAGE_KEY = 'sm_portfolio_visitor_count';
const SESSION_KEY = 'sm_portfolio_visited_session';

const readAndUpdateVisitorCount = () => {
  if (typeof window === 'undefined') return BASE_VISITOR_COUNT;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? parseInt(saved, 10) : NaN;
    let count = !Number.isNaN(parsed) && parsed >= BASE_VISITOR_COUNT ? parsed : BASE_VISITOR_COUNT;

    if (!sessionStorage.getItem(SESSION_KEY)) {
      count += 1;
      localStorage.setItem(STORAGE_KEY, count.toString());
      sessionStorage.setItem(SESSION_KEY, 'true');
    }

    return count;
  } catch {
    return BASE_VISITOR_COUNT;
  }
};

export const useVisitorCount = () => {
  const [visitorCount] = useState(readAndUpdateVisitorCount);

  return {
    visitorCount,
    formattedCount: visitorCount.toLocaleString('en-US'),
    isLoading: false,
  };
};

export default useVisitorCount;
