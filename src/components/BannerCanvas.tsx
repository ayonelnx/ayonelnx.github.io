import React, { useEffect, useRef } from 'react';

export type WeatherType = 'snow' | 'rain';

interface BannerCanvasProps {
  weather: WeatherType;
  isBirthday: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  length: number;
  alpha: number;
  rotation: number;
  vRot: number;
  shape: 'flake' | 'ribbon' | 'glint';
  wobble: number;
  wobbleSpeed: number;
}

export const BannerCanvas: React.FC<BannerCanvasProps> = ({ weather, isBirthday }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const createParticle = (initialRandomY = false): Particle => {
      if (isBirthday) {
        // Silvery-white monochrome confetti ribbons + luminous particles
        const roll = Math.random();
        const shape: Particle['shape'] =
          roll < 0.45 ? 'ribbon' : roll < 0.78 ? 'flake' : 'glint';
        return {
          x: Math.random() * (width + 120) - 60,
          y: initialRandomY ? Math.random() * height : -20 - Math.random() * 60,
          vx: (Math.random() - 0.5) * 0.65,
          vy: 0.65 + Math.random() * 1.35,
          size: shape === 'ribbon' ? 3.2 + Math.random() * 4.2 : 1.5 + Math.random() * 2.4,
          length: 6 + Math.random() * 7,
          alpha: 0.35 + Math.random() * 0.55,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.055,
          shape,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.02 + Math.random() * 0.03,
        };
      }

      if (weather === 'rain') {
        const depth = Math.random();
        return {
          x: Math.random() * (width + 200) - 100,
          y: initialRandomY ? Math.random() * height : -30 - Math.random() * 80,
          vx: 1.4 + depth * 1.1,
          vy: 7.5 + depth * 6.5,
          size: 0.7 + depth * 0.75,
          length: 13 + depth * 18,
          alpha: 0.12 + depth * 0.28,
          rotation: 0,
          vRot: 0,
          shape: 'flake',
          wobble: 0,
          wobbleSpeed: 0,
        };
      }

      // Default: Atmospheric wind-swept night snow (matching the reference hero aesthetic)
      const depth = Math.random();
      return {
        x: Math.random() * (width + 240) - 120,
        y: initialRandomY ? Math.random() * height : -20 - Math.random() * 60,
        vx: 0.65 + depth * 1.25,
        vy: 1.15 + depth * 2.15,
        size: 0.9 + depth * 1.9,
        length: 3.5 + depth * 7.5,
        alpha: 0.16 + depth * 0.48,
        rotation: 0,
        vRot: 0,
        shape: 'flake',
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.012 + Math.random() * 0.02,
      };
    };

    const init = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const densityDivisor = isBirthday ? 11 : weather === 'rain' ? 9 : 10;
      const count = Math.min(180, Math.max(65, Math.floor(width / densityDivisor)));
      particles = Array.from({ length: count }, () => createParticle(true));
    };

    init();

    const handleResize = () => {
      init();
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.wobble += p.wobbleSpeed;

        if (isBirthday) {
          p.x += p.vx + Math.sin(p.wobble) * 0.45;
          p.y += p.vy;
          p.rotation += p.vRot;

          // Fade smoothly near bottom edge
          const bottomFade = p.y > height * 0.72 ? 1 - (p.y - height * 0.72) / (height * 0.28) : 1;
          const finalAlpha = Math.max(0, p.alpha * bottomFade);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          if (p.shape === 'ribbon') {
            // Tumbling silver-white confetti rectangle
            const scaleY = Math.cos(p.wobble * 1.7);
            const shade = scaleY >= 0 ? 255 : 195;
            ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${finalAlpha.toFixed(3)})`;
            ctx.fillRect(-p.size, (-p.size * 0.55) * Math.abs(scaleY), p.size * 2, Math.max(1.2, p.size * 1.1 * Math.abs(scaleY)));
          } else if (p.shape === 'glint') {
            // Crisp 4-point silver star glint
            const twinkle = 0.55 + 0.45 * Math.sin(p.wobble * 2.4);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(finalAlpha * twinkle).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-p.size * 1.7, 0);
            ctx.lineTo(p.size * 1.7, 0);
            ctx.moveTo(0, -p.size * 1.7);
            ctx.lineTo(0, p.size * 1.7);
            ctx.stroke();
          } else {
            // Soft silvery luminous orb
            ctx.fillStyle = `rgba(245, 245, 245, ${finalAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        } else if (weather === 'rain') {
          p.x += p.vx;
          p.y += p.vy;

          const bottomFade = p.y > height * 0.7 ? 1 - (p.y - height * 0.7) / (height * 0.3) : 1;
          const finalAlpha = Math.max(0, p.alpha * bottomFade);

          ctx.strokeStyle = `rgba(235, 235, 235, ${finalAlpha.toFixed(3)})`;
          ctx.lineWidth = p.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 1.7, p.y - p.length);
          ctx.stroke();
        } else {
          // Wind-swept snow streaks + soft flakes (matches reference image)
          const sway = Math.sin(p.wobble) * 0.32;
          p.x += p.vx + sway;
          p.y += p.vy;

          const bottomFade = p.y > height * 0.68 ? 1 - (p.y - height * 0.68) / (height * 0.32) : 1;
          const finalAlpha = Math.max(0, p.alpha * bottomFade);

          ctx.strokeStyle = `rgba(255, 255, 255, ${finalAlpha.toFixed(3)})`;
          ctx.lineWidth = p.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - (p.vx + sway) * 2.1, p.y - p.vy * 2.1);
          ctx.stroke();
        }

        if (p.y > height + 24 || p.x > width + 120 || p.x < -120) {
          particles[i] = createParticle(false);
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [weather, isBirthday]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
