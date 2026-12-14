import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface DotPoint {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface InteractiveDotGridProps {
  spacing?: number;
  dotRadius?: number;
  interactionRadius?: number;
  maxDisplacement?: number;
  className?: string;
}

function parseCssColor(value: string, fallback: RGB): RGB {
  const trimmed = value.trim();
  if (trimmed.startsWith('#')) {
    const hex = trimmed.slice(1);
    if (hex.length === 3) {
      return {
        r: parseInt(hex[0] + hex[0], 16),
        g: parseInt(hex[1] + hex[1], 16),
        b: parseInt(hex[2] + hex[2], 16),
      };
    }
    if (hex.length === 6) {
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16),
      };
    }
  }
  const rgbMatch = trimmed.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (rgbMatch) {
    return {
      r: Number(rgbMatch[1]),
      g: Number(rgbMatch[2]),
      b: Number(rgbMatch[3]),
    };
  }
  return fallback;
}

/**
 * Reusable subtle interactive dot-grid Canvas background.
 * Dots sit cleanly in a regular grid and smoothly gravitate toward the cursor on pointer devices,
 * pausing its animation frame automatically when resting, off-screen, or in reduced-motion mode.
 */
export function InteractiveDotGrid({
  spacing = 24,
  dotRadius = 1.05,
  interactionRadius = 155,
  maxDisplacement = 18,
  className = '',
}: InteractiveDotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const dotsRef = useRef<DotPoint[]>([]);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });
  const colorsRef = useRef<{ base: RGB; accent: RGB }>({
    base: { r: 208, g: 215, b: 222 },
    accent: { r: 26, g: 127, b: 55 },
  });
  const rafRef = useRef<number | null>(null);
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const supportsFinePointer =
      typeof window !== 'undefined' &&
      (window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches);
    const interactiveEnabled = supportsFinePointer && !prefersReducedMotion;

    const readThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.classList.contains('dark');
      const baseFallback: RGB = isDark ? { r: 48, g: 54, b: 61 } : { r: 208, g: 215, b: 222 };
      const accentFallback: RGB = isDark ? { r: 63, g: 185, b: 80 } : { r: 26, g: 127, b: 55 };

      colorsRef.current = {
        base: parseCssColor(styles.getPropertyValue('--border-subtle'), baseFallback),
        accent: parseCssColor(styles.getPropertyValue('--accent-primary'), accentFallback),
      };
    };

    const buildDots = (width: number, height: number) => {
      const offset = spacing / 2;
      const nextDots: DotPoint[] = [];
      for (let y = offset; y < height; y += spacing) {
        for (let x = offset; x < width; x += spacing) {
          nextDots.push({ baseX: x, baseY: y, x, y, vx: 0, vy: 0 });
        }
      }
      dotsRef.current = nextDots;
    };

    const drawFrame = () => {
      const { width, height } = sizeRef.current;
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const dots = dotsRef.current;
      const pointer = pointerRef.current;
      const { base, accent } = colorsRef.current;
      const rSqLimit = interactionRadius * interactionRadius;

      let needsNextFrame = false;
      const springK = 0.14;
      const damping = 0.72;

      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];
        let targetX = dot.baseX;
        let targetY = dot.baseY;
        let proximity = 0;

        if (interactiveEnabled && pointer.active) {
          const dx = pointer.x - dot.baseX;
          const dy = pointer.y - dot.baseY;
          const distSq = dx * dx + dy * dy;

          if (distSq > 0.001 && distSq < rSqLimit) {
            const dist = Math.sqrt(distSq);
            const normalized = 1 - dist / interactionRadius;
            // Smooth quadratic gravitational pull stronger when closer to cursor
            const strength = normalized * normalized;
            const pull = strength * maxDisplacement;
            targetX = dot.baseX + (dx / dist) * pull;
            targetY = dot.baseY + (dy / dist) * pull;
            proximity = normalized;
          }
        }

        if (interactiveEnabled) {
          const ax = (targetX - dot.x) * springK;
          const ay = (targetY - dot.y) * springK;
          dot.vx = (dot.vx + ax) * damping;
          dot.vy = (dot.vy + ay) * damping;
          dot.x += dot.vx;
          dot.y += dot.vy;

          if (
            Math.abs(targetX - dot.x) > 0.04 ||
            Math.abs(targetY - dot.y) > 0.04 ||
            Math.abs(dot.vx) > 0.02 ||
            Math.abs(dot.vy) > 0.02
          ) {
            needsNextFrame = true;
          } else {
            dot.x = targetX;
            dot.y = targetY;
            dot.vx = 0;
            dot.vy = 0;
          }
        }

        // Blend dot color smoothly from subtle border tone to accent green near cursor
        const colorMix = proximity * 0.85;
        const r = Math.round(base.r + (accent.r - base.r) * colorMix);
        const g = Math.round(base.g + (accent.g - base.g) * colorMix);
        const b = Math.round(base.b + (accent.b - base.b) * colorMix);
        const alpha = 0.85 + proximity * 0.15;
        const radius = dotRadius + proximity * 0.65;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (interactiveEnabled && visibleRef.current && (pointer.active || needsNextFrame)) {
        rafRef.current = window.requestAnimationFrame(drawFrame);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null && visibleRef.current && !document.hidden) {
        rafRef.current = window.requestAnimationFrame(drawFrame);
      }
    };

    const stopLoop = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(0, Math.floor(rect.width));
      const height = Math.max(0, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (
        width === sizeRef.current.width &&
        height === sizeRef.current.height &&
        dpr === sizeRef.current.dpr
      ) {
        return;
      }

      sizeRef.current = { width, height, dpr };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      buildDots(width, height);
      drawFrame();
    };

    readThemeColors();
    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const isVisible = Boolean(entries[0]?.isIntersecting);
        visibleRef.current = isVisible;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      readThemeColors();
      drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (visibleRef.current) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactiveEnabled || e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
      pointerRef.current.active = true;
      startLoop();
    };

    const handlePointerLeave = () => {
      if (!interactiveEnabled) return;
      pointerRef.current.active = false;
      startLoop();
    };

    if (interactiveEnabled) {
      container.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave);
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (interactiveEnabled) {
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, [spacing, dotRadius, interactionRadius, maxDisplacement, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 block ${className}`}
    />
  );
}
