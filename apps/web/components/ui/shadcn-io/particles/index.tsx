'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface MousePosition {
  x: number;
  y: number;
}

interface ParticlesProps {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
  color?: string;
  size?: number;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Canvas particle field used as a hover-reveal background on cards.
 * Renders nothing when the user prefers reduced motion.
 */
export function Particles({
  className,
  quantity = 50,
  staticity = 50,
  ease = 80,
  color = '#ffffff',
  size = 0.6,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const circlesRef = useRef<
    Array<{ x: number; y: number; dx: number; dy: number; radius: number }>
  >([]);
  const mousePositionRef = useRef<MousePosition>({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const resizeCanvas = useCallback(() => {
    const container = canvasContainerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const circles = circlesRef.current;
    const target = reducedMotion ? 0 : quantity;
    const nextCount = Math.min(circles.length, Math.floor((rect.width * rect.height) / 10000));

    if (nextCount < circles.length) {
      circles.splice(nextCount);
    } else if (nextCount > circles.length) {
      for (let index = circles.length; index < nextCount; index += 1) {
        circles.push({
          x: rect.width * (0.1 + Math.random() * 0.9),
          y: rect.height * (0.1 + Math.random() * 0.9),
          dx: (Math.random() - 0.5) * 0.1,
          dy: (Math.random() - 0.5) * 0.1,
          radius: size * (0.5 + Math.random()),
        });
      }
    }

    void target;
  }, [quantity, size, reducedMotion]);

  const drawCircles = useCallback(
    (rect: { width: number; height: number }) => {
      const context = contextRef.current;
      if (!context) return;

      context.clearRect(0, 0, rect.width, rect.height);
      context.fillStyle = color;

      for (const circle of circlesRef.current) {
        context.beginPath();
        context.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
        context.fill();
      }
    },
    [color]
  );

  const animate = useCallback(() => {
    const context = contextRef.current;
    const canvas = canvasRef.current;
    if (!context || !canvas) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = color;

    const mouse = mousePositionRef.current;
    const rect = canvas.getBoundingClientRect();

    for (const circle of circlesRef.current) {
      const targetX = mouse.x + (circle.x - mouse.x) * staticity;
      const targetY = mouse.y + (circle.y - mouse.y) * staticity;
      const dist = Math.hypot(circle.x - targetX, circle.y - targetY);
      const factor = (dist - ease) / dist;

      circle.x += circle.dx * factor;
      circle.y += circle.dy * factor;

      if (circle.x < -10) circle.x = rect.width + 10;
      if (circle.x > rect.width + 10) circle.x = -10;
      if (circle.y < -10) circle.y = rect.height + 10;
      if (circle.y > rect.height + 10) circle.y = -10;

      context.beginPath();
      context.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
      context.fill();
    }

    rafRef.current = window.requestAnimationFrame(animate);
  }, [color, ease, staticity]);

  const onMouseMove = useCallback((event: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mousePositionRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }, []);

  const initCanvas = useCallback(() => {
    resizeCanvas();
    drawCircles({ width: canvasRef.current?.width ?? 0, height: canvasRef.current?.height ?? 0 });
  }, [resizeCanvas, drawCircles]);

  // Canvas setup
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    contextRef.current = context;

    const handlePointerMove = (event: MouseEvent) => onMouseMove(event);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, [onMouseMove]);

  // Resize
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => resizeCanvas());
    observer.observe(container);

    return () => observer.disconnect();
  }, [resizeCanvas]);

  // Animation loop, skipped entirely under reduced motion
  useEffect(() => {
    if (reducedMotion) {
      drawCircles({
        width: canvasRef.current?.width ?? 0,
        height: canvasRef.current?.height ?? 0,
      });
      return;
    }

    rafRef.current = window.requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [animate, drawCircles, reducedMotion]);

  // Seed initial positions once mounted
  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  return (
    <div className={cn('pointer-events-none absolute inset-0', className)} aria-hidden="true">
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}

export default Particles;
