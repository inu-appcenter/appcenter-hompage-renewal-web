'use client';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ScrollContext } from 'entities/scroll';

interface FullPageScrollProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}

// 헤더 메뉴에 없는 섹션은 어떤 메뉴를 강조할지 지정 ('' = 강조 없음)
const ACTIVE_MENU: Record<string, string> = { workshop: 'activity', location: '' };

const scrollToId = (id: string) => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
};

export const FullPageScroll = ({ children, header }: FullPageScrollProps) => {
  const [activeId, setActiveId] = useState('');
  const pathname = usePathname();

  // 화면 가운데에 걸친 섹션을 현재 메뉴로 강조
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveId(ACTIVE_MENU[current.target.id] ?? current.target.id);
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // 헤더 링크가 scroll={false}라서 다른 페이지에서 /#faq로 들어오면 직접 이동
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [pathname]);

  return (
    <ScrollContext.Provider value={{ scrollToId, activeId }}>
      {header}
      {children}
    </ScrollContext.Provider>
  );
};
