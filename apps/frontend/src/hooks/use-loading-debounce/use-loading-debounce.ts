import {
  LOADING_DEBOUNCE_DELAY,
  LOADING_MINIMUM_DURATION,
} from '@constants/loading-debounce.ts';
import { useEffect, useRef, useState } from 'react';

/**
 * Custom React hook that debounces loading state to prevent skeleton flashes.
 *
 * Behavior:
 * - If loading changes from true to false within LOADING_DEBOUNCE_DELAY ms, returns false
 * - If loading remains true beyond LOADING_DEBOUNCE_DELAY ms, becomes true after that delay
 * - When loading becomes false, checks whether LOADING_MINIMUM_DURATION has elapsed
 * - If not enough time has elapsed, waits for the remainder to prevent flashing
 *
 * @param isLoading - Boolean indicating whether loading is in progress
 * @returns boolean - true if loading should be shown, otherwise false
 */
export default function useLoadingDebounce(isLoading: boolean): boolean {
  const [showLoading, setShowLoading] = useState(false);
  const loadingStartTimeRef = useRef<number | null>(null);
  const loadingVisibleStartTimeRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Clear the previous timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (isLoading) {
      // Record the start time when isLoading becomes true, if not already recorded
      loadingStartTimeRef.current ??= Date.now();

      // Set a timer to show loading after LOADING_DEBOUNCE_DELAY
      timerRef.current = setTimeout(() => {
        // Check whether loading is still active after the delay
        if (isLoading) {
          setShowLoading(true);
          loadingVisibleStartTimeRef.current = Date.now();
        }
      }, LOADING_DEBOUNCE_DELAY);
      // When isLoading becomes false
    } else if (loadingStartTimeRef.current !== null) {
      const loadingDuration = Date.now() - loadingStartTimeRef.current;

      if (loadingDuration < LOADING_DEBOUNCE_DELAY) {
        // Loading lasted less than the delay, so never show it
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setShowLoading(false);
        loadingStartTimeRef.current = null;
        loadingVisibleStartTimeRef.current = null;
      } else if (loadingVisibleStartTimeRef.current !== null) {
        // Loading was visible; check whether the minimum duration has elapsed
        const visibleDuration = Date.now() - loadingVisibleStartTimeRef.current;

        if (visibleDuration >= LOADING_MINIMUM_DURATION) {
          // Enough time has elapsed, so hide loading immediately
          setShowLoading(false);
          loadingStartTimeRef.current = null;
          loadingVisibleStartTimeRef.current = null;
        } else {
          // Not enough time has elapsed, so wait for the remainder
          const remainingTime = LOADING_MINIMUM_DURATION - visibleDuration;
          timerRef.current = setTimeout(() => {
            setShowLoading(false);
            loadingStartTimeRef.current = null;
            loadingVisibleStartTimeRef.current = null;
          }, remainingTime);
        }
      } else {
        // Loading was not yet visible but lasted longer than the delay
        // This can happen if loading stops just as it is about to become visible
        setShowLoading(false);
        loadingStartTimeRef.current = null;
        loadingVisibleStartTimeRef.current = null;
      }
    } else {
      // If loading was not in progress, hide it immediately
      setShowLoading(false);
      loadingVisibleStartTimeRef.current = null;
    }

    // Cleanup function
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isLoading]);

  // Clean up when the component unmounts
  useEffect(
    () => () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    },
    [],
  );

  return showLoading;
}
