'use client';
import { useEffect, useMemo, useRef } from 'react';

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?';
const FRAME_MS = 60;
const FRAMES_PER_CHAR = 2; // 글자 하나가 확정되는 간격
const REVEAL_OFFSET = 12; // 첫 글자가 확정되기 전까지 섞이는 시간

const getInitialScramble = (text: string) =>
  text
    .split('')
    .map((char, i) => (char === ' ' ? char : CHARACTERS[(char.charCodeAt(0) + i * 7) % CHARACTERS.length]))
    .join('');

interface ScrambleTextProps {
  text: string;
  /** 여러 조각으로 나눈 제목에서 앞 조각들의 글자 수. 왼쪽부터 차례로 완성되게 한다 */
  startIndex?: number;
}

/** 글자가 무작위로 바뀌다가 왼쪽부터 완성된다. 화면에 다시 들어올 때마다 재생한다 */
export const ScrambleText = ({ text, startIndex = 0 }: ScrambleTextProps) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const initialText = useMemo(() => getInitialScramble(text), [text]);

  useEffect(() => {
    const span = spanRef.current;
    if (!span) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      span.textContent = text;
      return;
    }

    let interval: ReturnType<typeof setInterval> | undefined;

    const play = () => {
      clearInterval(interval);
      let frame = 0;
      interval = setInterval(() => {
        const revealed = Math.floor((frame - REVEAL_OFFSET) / FRAMES_PER_CHAR) - startIndex;
        span.textContent = text
          .split('')
          .map((char, i) => (char === ' ' || i < revealed ? char : CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]))
          .join('');
        if (revealed >= text.length) clearInterval(interval);
        frame++;
      }, FRAME_MS);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play();
      else clearInterval(interval);
    });
    observer.observe(span);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, [text, startIndex]);

  return <span ref={spanRef}>{initialText}</span>;
};
