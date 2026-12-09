// Typed bridge around the vendored deepika-builds/liquid-glass module (MIT)
import './liquid-glass.js';

export interface LiquidGlassOptions {
  /** Displacement strength; negative = magnifying bulge (-60 subtle, -112 default, -180 dramatic) */
  scale?: number;
  /** RGB chromatic fringe stagger; 0 disables */
  chroma?: number;
  /** Neutral interior inset as a fraction of the smaller side */
  border?: number;
  /** Edge-curvature softness (px) of the displacement map */
  mapBlur?: number;
  /** Backdrop blur (px) behind the glass interior */
  blur?: number;
  /** Backdrop saturation boost */
  saturate?: number;
  /** Corner radius override (px); defaults to computed border-radius */
  radius?: number | null;
  /** Frosted blur fallback (px) on Safari/Firefox */
  fallbackBlur?: number;
}

export interface LiquidGlassHandle {
  supported: boolean;
  refresh: () => void;
  destroy: () => void;
}

declare global {
  interface Window {
    liquidGlass?: (el: Element, opts?: LiquidGlassOptions) => LiquidGlassHandle;
  }
}

export function attachLiquidGlass(
  el: HTMLElement | null,
  opts?: LiquidGlassOptions
): LiquidGlassHandle | null {
  if (!el || typeof window === 'undefined' || typeof window.liquidGlass !== 'function') {
    return null;
  }
  return window.liquidGlass(el, opts);
}
