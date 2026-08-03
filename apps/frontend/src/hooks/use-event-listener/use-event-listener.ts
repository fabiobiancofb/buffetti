import { useEffect, useRef, type RefObject } from 'react';

// Overload: window event (no element ref)
export function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (e: WindowEventMap[K]) => void,
): void;

// Overload: HTML element event (with element ref)
export function useEventListener<
  K extends keyof HTMLElementEventMap,
  T extends HTMLElement,
>(
  eventName: K,
  handler: (e: HTMLElementEventMap[K]) => void,
  element: RefObject<T | null>,
): void;

// Implementation
export function useEventListener(
  eventName: string,
  handler: (e: Event) => void,
  element?: RefObject<HTMLElement | null>,
) {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const targetElement = element?.current ?? globalThis;

    if (!targetElement?.addEventListener) {
      return;
    }

    const eventListener = (event: Event) => {
      savedHandler.current(event);
    };
    targetElement.addEventListener(eventName, eventListener);

    return () => {
      targetElement.removeEventListener(eventName, eventListener);
    };
  }, [eventName, element]);
}
