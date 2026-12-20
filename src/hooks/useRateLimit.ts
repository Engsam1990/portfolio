import { useState, useCallback } from 'react';

interface RateLimitConfig {
  maxAttempts: number;
  windowMs: number;
  storageKey: string;
}

interface RateLimitState {
  attempts: number;
  resetTime: number;
}

export const useRateLimit = ({ maxAttempts, windowMs, storageKey }: RateLimitConfig) => {
  const [isBlocked, setIsBlocked] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);

  const getState = useCallback((): RateLimitState => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // Ignore parsing errors
    }
    return { attempts: 0, resetTime: 0 };
  }, [storageKey]);

  const setState = useCallback((state: RateLimitState) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [storageKey]);

  const checkLimit = useCallback((): boolean => {
    const now = Date.now();
    const state = getState();

    // Reset if window has passed
    if (now > state.resetTime) {
      setState({ attempts: 0, resetTime: 0 });
      setIsBlocked(false);
      setRemainingTime(0);
      return true;
    }

    // Check if blocked
    if (state.attempts >= maxAttempts) {
      const remaining = Math.ceil((state.resetTime - now) / 1000);
      setRemainingTime(remaining);
      setIsBlocked(true);
      return false;
    }

    return true;
  }, [getState, setState, maxAttempts]);

  const recordAttempt = useCallback(() => {
    const now = Date.now();
    const state = getState();

    // Reset if window has passed
    if (now > state.resetTime) {
      setState({ attempts: 1, resetTime: now + windowMs });
      return;
    }

    // Increment attempts
    const newAttempts = state.attempts + 1;
    setState({ attempts: newAttempts, resetTime: state.resetTime });

    if (newAttempts >= maxAttempts) {
      const remaining = Math.ceil((state.resetTime - now) / 1000);
      setRemainingTime(remaining);
      setIsBlocked(true);
    }
  }, [getState, setState, maxAttempts, windowMs]);

  const getRemainingAttempts = useCallback((): number => {
    const now = Date.now();
    const state = getState();

    if (now > state.resetTime) {
      return maxAttempts;
    }

    return Math.max(0, maxAttempts - state.attempts);
  }, [getState, maxAttempts]);

  return {
    checkLimit,
    recordAttempt,
    isBlocked,
    remainingTime,
    getRemainingAttempts,
  };
};
