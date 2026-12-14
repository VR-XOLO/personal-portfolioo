import { useMemo } from 'react';

interface WebGLCapability {
  supported: boolean;
  isConstrained: boolean;
}

/**
 * Checks whether WebGL is available and whether the device appears hardware-constrained.
 */
export function useWebGLSupport(): WebGLCapability {
  return useMemo(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return { supported: false, isConstrained: true };
    }

    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2', { powerPreference: 'default' }) ||
        canvas.getContext('webgl', { powerPreference: 'default' });

      const supported = Boolean(gl);
      const cores = navigator.hardwareConcurrency ?? 4;
      const isSmallScreen = window.innerWidth < 480;
      const isConstrained = cores <= 2 || isSmallScreen;

      return { supported, isConstrained };
    } catch {
      return { supported: false, isConstrained: true };
    }
  }, []);
}
