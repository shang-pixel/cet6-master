import React, { useEffect, useRef } from 'react';
import { attachLiquidGlass, type LiquidGlassOptions } from '../utils/liquidGlass';

export interface LiquidGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Enable real Chromium SVG refraction displacement map (best on hero/focal cards <= 800px) */
  refract?: boolean;
  /** Custom options forwarded to deepika-builds/liquid-glass */
  glassOptions?: LiquidGlassOptions;
  /** Enable touch/pointer-following 3D perspective tilt + radial specular sheen + Spring damping return */
  tilt?: boolean;
  /** Max tilt angle in degrees (default 7.5) */
  maxTilt?: number;
  /** Optional horizontal drag translation (px) combined cleanly with 3D tilt (e.g., swipeable flashcards) */
  externalOffsetX?: number;
  /** Visual variant */
  variant?: 'default' | 'elevated' | 'pill';
}

interface SpringState {
  rx: number;
  ry: number;
  scale: number;
  vx: number;
  vy: number;
  vs: number;
  gx: number;
  gy: number;
  glare: number;
  targetRx: number;
  targetRy: number;
  targetScale: number;
  targetGx: number;
  targetGy: number;
  targetGlare: number;
  active: boolean;
}

const DEFAULT_GLASS_OPTS: LiquidGlassOptions = {
  scale: -72,
  chroma: 5,
  border: 0.08,
  mapBlur: 12,
  blur: 9,
  saturate: 1.65,
  fallbackBlur: 18,
};

export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  children,
  refract = false,
  glassOptions,
  tilt = true,
  maxTilt = 7.5,
  externalOffsetX = 0,
  variant = 'default',
  className = '',
  style,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const extXRef = useRef<number>(externalOffsetX);

  const springRef = useRef<SpringState>({
    rx: 0,
    ry: 0,
    scale: 1,
    vx: 0,
    vy: 0,
    vs: 0,
    gx: 50,
    gy: 35,
    glare: 0,
    targetRx: 0,
    targetRy: 0,
    targetScale: 1,
    targetGx: 50,
    targetGy: 35,
    targetGlare: 0,
    active: false,
  });

  // Apply real SVG liquid-glass refraction via vendored deepika-builds/liquid-glass
  useEffect(() => {
    if (!refract || !cardRef.current) return;
    const handle = attachLiquidGlass(cardRef.current, {
      ...DEFAULT_GLASS_OPTS,
      ...glassOptions,
    });
    return () => {
      handle?.destroy();
    };
    // Intentionally tied to refract & key scalar options
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    refract,
    glassOptions?.scale,
    glassOptions?.chroma,
    glassOptions?.blur,
    glassOptions?.border,
    glassOptions?.radius,
  ]);

  const applyVisuals = (s: SpringState) => {
    const el = cardRef.current;
    if (!el) return;
    const tx = extXRef.current;
    const swipeRot = tx * 0.04;
    const isAtRest =
      !s.active &&
      tx === 0 &&
      Math.abs(s.rx) < 0.02 &&
      Math.abs(s.ry) < 0.02 &&
      Math.abs(s.scale - 1) < 0.0005;

    if (isAtRest) {
      el.style.transform = '';
      el.style.willChange = 'auto';
    } else {
      el.style.willChange = 'transform';
      el.style.transform = `perspective(880px) translate3d(${tx.toFixed(1)}px, 0, 0) rotateZ(${swipeRot.toFixed(2)}deg) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg) scale3d(${s.scale.toFixed(4)}, ${s.scale.toFixed(4)}, 1)`;
    }

    if (sheenRef.current) {
      sheenRef.current.style.opacity = s.glare.toFixed(3);
      sheenRef.current.style.setProperty('--gx', `${s.gx.toFixed(1)}%`);
      sheenRef.current.style.setProperty('--gy', `${s.gy.toFixed(1)}%`);
    }
    if (rimRef.current) {
      rimRef.current.style.opacity = (s.glare * 0.95).toFixed(3);
      rimRef.current.style.setProperty('--gx', `${s.gx.toFixed(1)}%`);
      rimRef.current.style.setProperty('--gy', `${s.gy.toFixed(1)}%`);
    }
  };

  // Sync external horizontal swipe offset cleanly
  useEffect(() => {
    extXRef.current = externalOffsetX;
    applyVisuals(springRef.current);
  }, [externalOffsetX]);

  const startLoop = () => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const s = springRef.current;
      // Second-order damped spring physics (stiffer while tracking finger, bouncy damped release!)
      const stiffness = s.active ? 280 : 210;
      const damping = s.active ? 26 : 16; // underdamped release creates authentic Apple spring settle

      const ax = -stiffness * (s.rx - s.targetRx) - damping * s.vx;
      const ay = -stiffness * (s.ry - s.targetRy) - damping * s.vy;
      const as = -stiffness * (s.scale - s.targetScale) - (damping + 4) * s.vs;

      s.vx += ax * dt;
      s.vy += ay * dt;
      s.vs += as * dt;

      s.rx += s.vx * dt;
      s.ry += s.vy * dt;
      s.scale += s.vs * dt;

      // Smoothly interpolate specular spotlight coordinates & opacity
      const lerp = 1 - Math.exp(-16 * dt);
      s.gx += (s.targetGx - s.gx) * lerp;
      s.gy += (s.targetGy - s.gy) * lerp;
      s.glare += (s.targetGlare - s.glare) * (s.active ? 1 - Math.exp(-18 * dt) : 1 - Math.exp(-9 * dt));

      applyVisuals(s);

      const settled =
        !s.active &&
        Math.abs(s.rx - s.targetRx) < 0.02 &&
        Math.abs(s.ry - s.targetRy) < 0.02 &&
        Math.abs(s.vx) < 0.04 &&
        Math.abs(s.vy) < 0.04 &&
        Math.abs(s.scale - s.targetScale) < 0.0005 &&
        Math.abs(s.vs) < 0.002 &&
        s.glare < 0.008;

      if (settled) {
        s.rx = s.targetRx;
        s.ry = s.targetRy;
        s.scale = s.targetScale;
        s.vx = 0;
        s.vy = 0;
        s.vs = 0;
        s.glare = 0;
        applyVisuals(s);
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const updatePointerTarget = (clientX: number, clientY: number, pressed: boolean) => {
    if (!tilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const nx = (px - 0.5) * 2; // -1..1
    const ny = (py - 0.5) * 2; // -1..1

    const s = springRef.current;
    s.active = true;
    s.targetRx = -ny * maxTilt;
    s.targetRy = nx * maxTilt;
    s.targetScale = pressed ? 0.988 : 1.008;
    s.targetGx = px * 100;
    s.targetGy = py * 100;
    s.targetGlare = pressed ? 1 : 0.78;
    startLoop();
  };

  const releaseSpring = () => {
    if (!tilt) return;
    const s = springRef.current;
    s.active = false;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetScale = 1;
    s.targetGlare = 0;
    startLoop();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerTarget(e.clientX, e.clientY, true);
    onPointerDown?.(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' || e.buttons > 0) {
      updatePointerTarget(e.clientX, e.clientY, e.buttons > 0);
    }
    onPointerMove?.(e);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    releaseSpring();
    onPointerUp?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    releaseSpring();
    onPointerLeave?.(e);
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    releaseSpring();
    onPointerCancel?.(e);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (t) updatePointerTarget(t.clientX, t.clientY, true);
    onTouchStart?.(e);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (t) updatePointerTarget(t.clientX, t.clientY, true);
    onTouchMove?.(e);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    releaseSpring();
    onTouchEnd?.(e);
  };

  const variantClass =
    variant === 'elevated'
      ? 'lg-card-elevated'
      : variant === 'pill'
      ? 'lg-pill'
      : 'lg-card';

  return (
    <div
      ref={cardRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerCancel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={style}
      className={`relative overflow-hidden ${variantClass} ${className}`}
      {...rest}
    >
      {/* Dynamic touch/pointer-following radial specular sheen */}
      {tilt && (
        <>
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="lg-radial-sheen pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0"
          />
          <div
            ref={rimRef}
            aria-hidden="true"
            className="lg-rim-sheen pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0"
          />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
