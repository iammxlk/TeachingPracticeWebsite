'use client';

import { useEffect, type ReactNode } from 'react';

// Module scope survives client navigations but is false on the server and on
// the first hydration, so the first paint never carries the wipe.
let hasNavigated = false;

const PANELS = 6;

/**
 * Wraps each route (via app/template.tsx). On client navigations, a row of
 * glass panels sweeps up off the screen to reveal the new page, which settles
 * in with a slight depth tilt. First load shows the page directly.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const play = hasNavigated;

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <>
      {play ? (
        <div className="route-wipe" aria-hidden="true">
          {Array.from({ length: PANELS }, (_, i) => (
            <span key={i} style={{ animationDelay: `${i * 45}ms` }} />
          ))}
        </div>
      ) : null}
      <div className={play ? 'route-enter' : undefined}>{children}</div>
    </>
  );
}
