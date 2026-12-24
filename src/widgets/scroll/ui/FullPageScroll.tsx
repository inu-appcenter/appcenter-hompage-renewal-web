'use client';
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { ScrollContext } from 'entities/scroll';
import { useMediaQuery } from 'shared/hooks/useMediaQuery';

// 화면보다 긴 섹션은 앞 내용이 헤더에 가려지지 않도록 화면의 70%씩 넘긴다
const LONG_SECTION_STEP = 0.7;

// 헤더 메뉴에 없는 섹션은 어떤 메뉴를 강조할지 지정 ('' = 강조 없음)
const ACTIVE_MENU: Record<string, string> = { workshop: 'activity', location: '' };

interface FullPageScrollProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}
export const FullPageScroll = ({ children, header }: FullPageScrollProps) => {
  const [currentY, setCurrentY] = useState(0);
  const [activeId, setActiveId] = useState('');
  const [isChanging, setIsChanging] = useState(false);
  const isMobile = useMediaQuery('(max-width: 1040px)');

  const isAnimating = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ id: '', offset: 0 }); // 현재 섹션과 그 안에서 내려온 거리
  const pathname = usePathname();

  const getSections = () => Array.from(containerRef.current?.querySelectorAll<HTMLElement>('section[id]') ?? []);

  const getMaxScroll = () => Math.max(0, (containerRef.current?.scrollHeight ?? 0) - window.innerHeight);

  useEffect(() => {
    if (isMobile) return;

    const current = getSections().findLast((section) => section.offsetTop <= currentY + 1);
    const id = current?.id ?? '';
    positionRef.current = { id, offset: currentY - (current?.offsetTop ?? 0) };
    setActiveId(ACTIVE_MENU[id] ?? id);
  }, [currentY, isMobile]);

  // FAQ를 펼치거나 창 크기가 바뀌어 섹션 높이가 달라지면 보던 섹션 안에 머물도록 위치를 맞춘다
  useEffect(() => {
    const container = containerRef.current;
    if (isMobile || !container) return;

    const observer = new ResizeObserver(() => {
      const sections = getSections();
      const index = sections.findIndex((section) => section.id === positionRef.current.id);
      if (index < 0) return;

      const { offsetTop, offsetHeight } = sections[index];
      const isLast = index === sections.length - 1;
      const maxOffset = isLast ? Infinity : Math.max(0, offsetHeight - window.innerHeight);
      setCurrentY(Math.min(offsetTop + Math.min(positionRef.current.offset, maxOffset), getMaxScroll()));
    });
    Array.from(container.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [isMobile, pathname]);

  // 페이지 변경 시 초기화
  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setIsChanging(true);
    isAnimating.current = false;

    const handleHashScroll = () => {
      const hash = window.location.hash;

      if (hash) {
        const targetId = hash.replace('#', '');
        const element = document.getElementById(targetId);

        if (element) {
          setCurrentY(element.offsetTop);
        }
      } else {
        setCurrentY(0);
      }

      setTimeout(() => {
        setIsChanging(false);
      }, 100);
    };

    const timer = setTimeout(handleHashScroll, 50);
    return () => clearTimeout(timer);
  }, [pathname]);

  const scrollToId = (id: string) => {
    if (isMobile) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (!containerRef.current) return;
    const element = document.getElementById(id);

    if (element) {
      const targetY = element.offsetTop;

      if (targetY !== currentY) {
        isAnimating.current = true;
        setCurrentY(targetY);
      }
    }
  };

  const scrollToNext = (direction: 1 | -1) => {
    if (!containerRef.current || isMobile) return;

    const viewHeight = window.innerHeight;
    const maxScroll = getMaxScroll();

    // 멈출 위치: 각 섹션의 시작, 화면보다 긴 섹션의 중간과 끝, 페이지 맨 아래
    const stops = getSections().flatMap(({ offsetTop, offsetHeight }) => {
      const overflow = Math.max(0, offsetHeight - viewHeight);
      const steps = Math.ceil(overflow / (viewHeight * LONG_SECTION_STEP));
      return Array.from({ length: steps + 1 }, (_, i) => offsetTop + (steps ? (overflow * i) / steps : 0));
    });
    stops.push(maxScroll);

    const candidates = stops.filter((stop) => stop <= maxScroll);
    const nextY = (direction > 0 ? candidates.find((stop) => stop > currentY + 1) : candidates.findLast((stop) => stop < currentY - 1)) ?? currentY;

    if (nextY !== currentY) {
      isAnimating.current = true;
      setCurrentY(nextY);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (isMobile || isAnimating.current || isChanging) return;
    if (Math.abs(e.deltaY) < 20) return;
    scrollToNext(e.deltaY > 0 ? 1 : -1);
  };

  return (
    <ScrollContext.Provider value={{ scrollToId, activeId }}>
      {header}
      <motion.div
        className={`inset-0 ${isMobile ? 'relative overflow-y-auto' : 'fixed overscroll-none'} touch-pan-y`}
        onWheel={handleWheel}
        ref={containerRef}
        animate={{ y: isMobile ? 0 : -currentY }}
        transition={isChanging || isMobile ? { duration: 0 } : { duration: 0.8, ease: [0.6, 0.01, -0.05, 0.95] }}
        onAnimationComplete={() => {
          isAnimating.current = false;
        }}
      >
        {children}
      </motion.div>
    </ScrollContext.Provider>
  );
};
