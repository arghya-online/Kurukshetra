import { useEffect, useRef } from 'react';

interface Ember {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  hueShift: number;
}

const EMBER_COUNT = 42;

function createEmber(width: number, height: number, spawnAtBottom: boolean): Ember {
  return {
    x: Math.random() * width,
    y: spawnAtBottom ? height + Math.random() * 60 : Math.random() * height,
    radius: 0.9 + Math.random() * 2.1,
    speedY: 16 + Math.random() * 32,
    swayAmp: 8 + Math.random() * 18,
    swayFreq: 0.4 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.22 + Math.random() * 0.55,
    hueShift: Math.random(),
  };
}

export function EmberParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = window.devicePixelRatio || 1;
    let embers: Ember[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (embers.length === 0) {
        embers = Array.from({ length: EMBER_COUNT }, () => createEmber(width, height, false));
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < embers.length; i++) {
        const ember = embers[i];

        if (!prefersReducedMotion) {
          ember.y -= ember.speedY * dt;
          if (ember.y < -20) {
            embers[i] = createEmber(width, height, true);
            continue;
          }
        }

        const driftX = prefersReducedMotion
          ? 0
          : Math.sin(t * ember.swayFreq + ember.phase) * ember.swayAmp;
        const px = ember.x + driftX;
        const py = ember.y;

        // Soft fade near top and bottom edges
        const edgeFade = Math.min(1, Math.max(0, py / (height * 0.15))) *
          Math.min(1, Math.max(0, (height - py) / (height * 0.12)));
        const flicker = prefersReducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(t * 2.4 + ember.phase * 2);
        const alpha = ember.alpha * edgeFade * flicker;

        if (alpha <= 0.01) continue;

        const glowRadius = ember.radius * 4.2;
        const gradient = ctx.createRadialGradient(px, py, 0, px, py, glowRadius);
        const coreColor = ember.hueShift > 0.45 ? '253, 230, 138' : '245, 158, 11';
        const midColor = '217, 119, 6';

        gradient.addColorStop(0, `rgba(${coreColor}, ${alpha})`);
        gradient.addColorStop(0.35, `rgba(${midColor}, ${alpha * 0.55})`);
        gradient.addColorStop(1, 'rgba(217, 119, 6, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(px, py, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  );
}
