import { useEffect, useRef } from 'react';

interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  swayAmplitude: number;
  opacity: number;
  color: string;
  aspect: number;
}

interface PetalShowerProps {
  enabled: boolean;
}

const PETAL_PALETTE = [
  'rgba(157, 116, 184, 0.42)', // soft lavender
  'rgba(128, 76, 158, 0.34)',  // mid plum
  'rgba(196, 165, 219, 0.48)', // lilac mist
  'rgba(91, 44, 111, 0.24)',   // deep plum veil
  'rgba(224, 206, 237, 0.55)', // pale rice-lilac
];

/**
 * Full-viewport non-blocking HTML5 Canvas overlay that renders gentle falling
 * purple flower petals across all pages. Moving the cursor imparts a soft
 * radial repulsion impulse so petals scatter away from hovered UI content.
 */
export function PetalShower({ enabled }: PetalShowerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    if (!enabled) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const configureCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvas();

    const createPetal = (spawnAboveViewport: boolean): PetalParticle => {
      const size = 6 + Math.random() * 8;
      return {
        x: Math.random() * width,
        y: spawnAboveViewport ? -20 - Math.random() * height * 0.4 : Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: 0.45 + Math.random() * 0.65,
        size,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmplitude: 0.25 + Math.random() * 0.45,
        opacity: 0.45 + Math.random() * 0.4,
        color: PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)],
        aspect: 0.55 + Math.random() * 0.3,
      };
    };

    const targetCount = width < 768 ? 22 : 36;
    const petals: PetalParticle[] = Array.from({ length: targetCount }, () =>
      createPetal(false),
    );

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', configureCanvas);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const REPULSE_RADIUS = 135;

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerRef.current;

      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];

        // Organic downward drift + gentle horizontal breeze
        const breeze = Math.sin(time * 0.0011 + p.swayPhase) * p.swayAmplitude;

        // Smooth cursor repulsion: petals gracefully part around the user's pointer
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.1 && distSq < REPULSE_RADIUS * REPULSE_RADIUS) {
            const dist = Math.sqrt(distSq);
            const force = ((REPULSE_RADIUS - dist) / REPULSE_RADIUS) * 1.65;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force * 0.55;
            p.rotationSpeed += (dx > 0 ? 0.004 : -0.004) * force;
          }
        }

        // Damping to restore calm falling motion after scattering
        p.vx *= 0.94;
        p.vy = p.vy * 0.95 + (0.55 + (p.size / 14) * 0.45) * 0.05;
        p.rotationSpeed *= 0.98;
        if (Math.abs(p.rotationSpeed) < 0.008) {
          p.rotationSpeed += (Math.random() - 0.5) * 0.002;
        }

        p.x += p.vx + breeze;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        // Respawn gently above top edge or wrap horizontally
        if (p.y > height + 30) {
          petals[i] = createPetal(true);
          continue;
        }
        if (p.x < -30) p.x = width + 25;
        if (p.x > width + 30) p.x = -25;

        // Draw organic tapered flower petal silhouette
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        ctx.beginPath();
        const w = p.size * p.aspect;
        const h = p.size;
        ctx.moveTo(0, -h);
        ctx.bezierCurveTo(w * 1.4, -h * 0.55, w * 1.15, h * 0.65, 0, h);
        ctx.bezierCurveTo(-w * 1.15, h * 0.65, -w * 1.4, -h * 0.55, 0, -h);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', configureCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
