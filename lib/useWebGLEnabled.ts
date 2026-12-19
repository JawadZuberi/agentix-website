"use client";

import { useEffect, useState } from "react";

/**
 * Decides whether to mount the heavy WebGL hero. Returns false on the server,
 * for users who prefer reduced motion, and on small/low-power screens — those
 * get the lightweight CSS fallback instead. Re-evaluates on resize.
 */
export function useWebGLEnabled() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const eligible = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let supported: boolean | undefined;
    const evaluate = () => {
      if (!eligible.matches || (navigator.hardwareConcurrency ?? 8) < 2) {
        setEnabled(false);
        return;
      }
      if (supported === undefined) {
        try {
          const gl = document.createElement("canvas").getContext("webgl2");
          supported = !!gl;
          gl?.getExtension("WEBGL_lose_context")?.loseContext();
        } catch { supported = false; }
      }
      setEnabled(supported);
    };
    evaluate();
    eligible.addEventListener("change", evaluate);
    return () => eligible.removeEventListener("change", evaluate);
  }, []);

  return enabled;
}
