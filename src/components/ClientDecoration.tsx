import { useEffect, useState, type ComponentType } from 'react';

// The animated page background, shared by the React pages and the static blog pages.
export const MOTION_PREFERENCE_KEY = 'avc-motion-preference';

function motionIsEnabled() {
  if (typeof window === 'undefined') return false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return !reducedMotion || window.localStorage.getItem(MOTION_PREFERENCE_KEY) === 'enabled';
}

export function ClientDecoration() {
  const [Decoration, setDecoration] = useState<ComponentType | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(motionIsEnabled());
    update();
    media.addEventListener('change', update);
    window.addEventListener('avc-motion-change', update);
    return () => {
      media.removeEventListener('change', update);
      window.removeEventListener('avc-motion-change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !window.matchMedia('(min-width: 768px)').matches) {
      setDecoration(null);
      return;
    }

    let cancelled = false;
    const loadDecoration = () => {
      void import('./NeuralCanvas3D')
        .then(({ NeuralCanvas3D }) => {
          if (!cancelled) setDecoration(() => NeuralCanvas3D);
        })
        .catch(() => {
          // The canvas is decorative, so a failed optional chunk should not affect the page.
        });
    };

    const idleWindow = window as typeof window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const usedIdleCallback = typeof idleWindow.requestIdleCallback === 'function'
      && typeof idleWindow.cancelIdleCallback === 'function';
    const handle = usedIdleCallback
      ? idleWindow.requestIdleCallback!(loadDecoration, { timeout: 1500 })
      : window.setTimeout(loadDecoration, 800);

    return () => {
      cancelled = true;
      if (usedIdleCallback) idleWindow.cancelIdleCallback!(handle);
      else window.clearTimeout(handle);
    };
  }, [enabled]);

  return Decoration ? <Decoration /> : null;
}
