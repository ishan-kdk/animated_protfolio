"use client";

import { useEffect, useState } from "react";
import { LOADER_COMPLETE_EVENT } from "./LoaderOverlay";

/**
 * Returns true once the loader has finished (or instantly under reduced
 * motion, since LoaderOverlay finishes immediately in that case). Components
 * key their entrance choreography off this instead of mount time.
 */
export function useLoaderComplete(): boolean {
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const mark = () => setComplete(true);
    window.addEventListener(LOADER_COMPLETE_EVENT, mark);
    // In case the event fired before this effect ran (e.g. fast reload with
    // reduced motion), also check via a one-shot flag on window.
    if (
      typeof (window as { __loaderDone?: boolean }).__loaderDone === "boolean"
    ) {
      setComplete(true);
    }
    return () => window.removeEventListener(LOADER_COMPLETE_EVENT, mark);
  }, []);

  return complete;
}
