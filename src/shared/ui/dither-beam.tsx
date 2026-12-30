'use client';
import { useEffect, useRef } from 'react';
import { cn } from 'shared/utils/cn';

const CELL = 3; // 픽셀 간격(px)
const DOT = 2; // 픽셀 한 변(px)
const LAP_MS = 3600; // 한 바퀴 도는 시간
const TAIL = 0.42; // 둘레 대비 꼬리 길이
const DUST_MS = 900; // 빛이 지나간 뒤 남은 픽셀이 사라지는 시간
const MAGNET_RADIUS = 48; // 포인터가 픽셀을 끌어당기는 반경(px)
const STATIC_PROGRESS = 0.3; // 동작 줄이기 설정일 때 고정할 위치

// 4×4 Bayer 행렬: 밝기를 픽셀의 켜짐/꺼짐으로 바꾸는 임계값
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((value) => (value + 0.5) / 16);

interface Cell {
  x: number;
  y: number;
  /** 테두리를 따라 잰 위치(0~1) */
  along: number;
  /** 테두리에서 안쪽으로 들어온 정도(가장자리 1, 안쪽 0) */
  edge: number;
  threshold: number;
  seed: number;
  litAt: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
}

/** 알약 모양(반지름 = 높이의 절반) 테두리 근처의 픽셀 목록을 만든다. */
function createCells(width: number, height: number): Cell[] {
  const radius = Math.min(width, height) / 2;
  const straight = Math.max(width - radius * 2, 0);
  const arc = Math.PI * radius;
  const perimeter = straight * 2 + arc * 2;
  const depth = Math.min(height * 0.3, 16);
  const cells: Cell[] = [];

  for (let row = 0; row * CELL < height; row++) {
    for (let col = 0; col * CELL < width; col++) {
      const x = col * CELL;
      const y = row * CELL;
      const cx = x + DOT / 2;
      const cy = y + DOT / 2;
      const axisX = Math.min(Math.max(cx, radius), width - radius);
      const inset = radius - Math.hypot(cx - axisX, cy - radius);
      if (inset < 0 || inset > depth) continue;

      // 왼쪽 위에서 시작해 시계 방향으로 잰다.
      let distance: number;
      if (cx > width - radius) distance = straight + (Math.atan2(cy - radius, cx - axisX) + Math.PI / 2) * radius;
      else if (cx < radius) distance = straight * 2 + arc + (Math.atan2(radius - cy, axisX - cx) + Math.PI / 2) * radius;
      else if (cy < radius) distance = cx - radius;
      else distance = straight + arc + (width - radius - cx);

      cells.push({
        x,
        y,
        along: distance / perimeter,
        edge: 1 - inset / depth,
        threshold: BAYER[(row % 4) * 4 + (col % 4)],
        seed: Math.random(),
        litAt: -Infinity,
        dx: 0,
        dy: 0,
        vx: 0,
        vy: 0
      });
    }
  }
  return cells;
}

/**
 * 부모(알약 모양) 테두리를 따라 도는 픽셀 빛. 포인터가 가까우면 켜진 픽셀이 끌려왔다가 제자리로 돌아간다.
 * 부모는 `relative overflow-hidden rounded-full`이어야 한다.
 */
export function DitherBeam({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !host || !context) return;

    const styles = getComputedStyle(canvas);
    const base = styles.getPropertyValue('--color-brand-primary-cta').trim() || styles.color;
    const highlight = styles.getPropertyValue('--color-fg-primary').trim() || '#ffffff';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let cells: Cell[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let lastTime = 0;
    let pointer: { x: number; y: number } | null = null;

    const draw = (now: number, progress: number, still: boolean) => {
      const step = Math.min((now - lastTime) / 16.7, 2);
      lastTime = now;
      context.clearRect(0, 0, width, height);

      for (const cell of cells) {
        const behind = (progress - cell.along + 1) % 1;
        const tail = behind < TAIL ? (1 - behind / TAIL) ** 1.4 : 0;
        const light = tail * (0.25 + cell.edge * 0.95) * cell.edge;
        const lit = light > cell.threshold * 0.8;
        if (lit) cell.litAt = now;

        // 빛이 지나간 자리에는 일부 픽셀만 남아 서서히 사라진다.
        const dust = !lit && cell.seed > 0.72 ? 1 - (now - cell.litAt) / (DUST_MS * cell.seed) : 0;
        const alpha = lit ? 0.35 + light * 0.65 : dust * 0.45;

        if (!still) {
          let targetX = 0;
          let targetY = 0;
          if (pointer && alpha > 0) {
            const toX = pointer.x - cell.x;
            const toY = pointer.y - cell.y;
            const gap = Math.hypot(toX, toY);
            if (gap < MAGNET_RADIUS) {
              const pull = (1 - gap / MAGNET_RADIUS) * 0.85;
              targetX = toX * pull;
              targetY = toY * pull;
            }
          }
          cell.vx = (cell.vx + (targetX - cell.dx) * 0.12 * step) * 0.78 ** step;
          cell.vy = (cell.vy + (targetY - cell.dy) * 0.12 * step) * 0.78 ** step;
          cell.dx += cell.vx * step;
          cell.dy += cell.vy * step;
        }

        if (alpha <= 0) continue;
        context.globalAlpha = Math.min(alpha, 1);
        context.fillStyle = lit && behind < 0.05 && cell.seed > 0.35 ? highlight : base;
        context.fillRect(cell.x + cell.dx, cell.y + cell.dy, DOT, DOT);
      }
    };

    const tick = (now: number) => {
      draw(now, (now % LAP_MS) / LAP_MS, false);
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (cells.length === 0) return;
      if (reducedMotion.matches) {
        for (const cell of cells) {
          cell.litAt = -Infinity;
          cell.dx = cell.dy = cell.vx = cell.vy = 0;
        }
        draw(performance.now(), STATIC_PROGRESS, true);
      } else if (visible) {
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      cells = createCells(width, height);
      update();
    });

    // 화면 밖에서는 그리지 않는다.
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const handlePointerLeave = () => {
      pointer = null;
    };

    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    host.addEventListener('pointermove', handlePointerMove);
    host.addEventListener('pointerleave', handlePointerLeave);
    reducedMotion.addEventListener('change', update);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      host.removeEventListener('pointermove', handlePointerMove);
      host.removeEventListener('pointerleave', handlePointerLeave);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn('pointer-events-none absolute inset-0 size-full', className)} />;
}
