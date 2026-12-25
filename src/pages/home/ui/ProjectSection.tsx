'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ListButton, SectionSubtitle, SectionTitle } from './Components';
import { Project, useProject } from 'entities/project';
import { AsyncBoundary } from 'shared/error/AsyncBoundary';
import { Badge } from 'shared/ui/badge';
import { Logo } from 'shared/icon/Logo';
import { cn } from 'shared/utils/cn';

export const ProjectSection = () => {
  return (
    <section id="project" className="sm:short:gap-8 sm:short:pt-38 sm:short:pb-10 flex flex-col justify-center gap-6 py-20 sm:min-h-screen sm:gap-14 sm:pt-44 sm:pb-24">
      {/* 버튼 위치: 모바일은 제목 줄, 데스크톱은 부제 줄 */}
      <div className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-6 sm:gap-y-5 sm:px-3">
        <SectionTitle title="project" className="sm:col-span-2" />
        <ListButton href="/projectlist" className="sm:order-1" />
        <SectionSubtitle className="col-span-2 sm:col-span-1">IT Innovation LAB에서 만든 서비스</SectionSubtitle>
      </div>
      <AsyncBoundary>
        <ProjectList />
      </AsyncBoundary>
    </section>
  );
};

const AUTO_SCROLL_SPEED = 0.4;

function ProjectList() {
  const { data } = useProject();
  const projects = useMemo(() => [...(data ?? [])].sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()), [data]);

  const listRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0); // 0(맨 위) ~ 1(맨 아래)
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isHoveredRef = useRef(false);
  const pausedUntilRef = useRef(0); // 이 시각까지 자동 흐름 멈춤
  const positionRef = useRef(0); // 자동 흐름 위치 (소수점까지 누적)
  const needsSyncRef = useRef(false); // 사용자가 움직였으면 다음 흐름 때 현재 위치부터
  const pauseRequestedRef = useRef(false); // 사용자가 움직였다는 표시
  const activeIndex = Math.round(progress * Math.max(projects.length - 1, 0));

  const handleScroll = () => {
    const list = listRef.current;
    if (!list || projects.length === 0) return;
    const maxScroll = list.scrollHeight - list.clientHeight;
    setProgress(maxScroll > 0 ? list.scrollTop / maxScroll : 0);
    setCanScrollUp(list.scrollTop > 0);
    setCanScrollDown(list.scrollTop < maxScroll - 1);
  };

  useEffect(() => {
    handleScroll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects]);

  const pauseAutoScroll = () => {
    pauseRequestedRef.current = true;
    needsSyncRef.current = true;
  };

  // 자동 흐름
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame: number;
    const tick = (now: number) => {
      if (pauseRequestedRef.current) {
        pausedUntilRef.current = now + 3000;
        pauseRequestedRef.current = false;
      }
      const list = listRef.current;
      if (list && !isHoveredRef.current && now > pausedUntilRef.current) {
        if (needsSyncRef.current) {
          positionRef.current = list.scrollTop;
          needsSyncRef.current = false;
        }
        const maxScroll = list.scrollHeight - list.clientHeight;
        if (maxScroll > 0) {
          if (positionRef.current >= maxScroll) {
            // 맨 아래에 닿으면 잠깐 쉬었다가 맨 위로
            positionRef.current = 0;
            list.scrollTo({ top: 0, behavior: 'smooth' });
            pausedUntilRef.current = now + 1500;
          } else {
            positionRef.current += AUTO_SCROLL_SPEED;
            list.scrollTop = positionRef.current;
          }
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [projects]);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    setIsHovered(false);
    needsSyncRef.current = true;
  };

  const handleWheel = (e: React.WheelEvent<HTMLUListElement>) => {
    pauseAutoScroll();
    const list = listRef.current;
    if (!list) return;
    const atTop = list.scrollTop <= 0;
    const atBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 1;
    if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) e.stopPropagation();
  };

  const scrollToIndex = (index: number) => {
    pauseAutoScroll();
    const item = listRef.current?.children[index] as HTMLElement | undefined;
    listRef.current?.scrollTo({ top: item?.offsetTop ?? 0, behavior: 'smooth' });
  };

  // 위에 가려진 항목이 있으면 위쪽 3rem, 아래로 더 있으면 아래쪽 6rem을 흐리게
  const maskTop = canScrollUp ? 'transparent, black 3rem' : 'black, black';
  const maskBottom = canScrollDown ? 'black calc(100% - 6rem), transparent' : 'black, black';

  return (
    // 데스크톱은 화면 높이에 맞춰 아이콘과 간격을 줄여 항상 5개가 보이게 한다 (1080px 높이에서 시안 값 84px·24px)
    <div className="relative flex gap-2 [--gap:clamp(0.75rem,3.2vh-10.5px,1.5rem)] [--icon:clamp(3.5rem,8vh-2px,5.25rem)]">
      <ul
        ref={listRef}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onTouchStart={pauseAutoScroll}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ maskImage: `linear-gradient(to bottom, ${maskTop}, ${maskBottom})` }}
        className={cn(
          'no-scrollbar relative flex max-h-112 min-w-0 flex-1 flex-col gap-3 overflow-y-auto sm:max-h-[calc((var(--icon)+1.5rem)*5+var(--gap)*4)] sm:gap-(--gap)',
          isHovered && 'snap-y snap-mandatory'
        )}
      >
        {projects.map((project, index) => (
          <ProjectItem key={project.id} data={project} isActive={index === activeIndex} />
        ))}
      </ul>

      {/* 데스크톱은 목록 바깥 오른쪽 여백에 둔다 */}
      <div className="flex flex-col justify-center gap-2 sm:absolute sm:inset-y-0 sm:left-full sm:ml-6 sm:gap-5">
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            aria-label={`${index + 1}번째 프로젝트로 이동`}
            onClick={() => scrollToIndex(index)}
            className={cn('size-2 rounded-full transition-colors sm:size-3', index === activeIndex ? 'bg-brand-primary-cta' : 'bg-surface-neutral-strong')}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectItem({ data, isActive }: { data: Project; isActive: boolean }) {
  const icon = data.images ? Object.values(data.images)[0] : null;

  return (
    <li className="snap-start">
      <Link
        href={`/project/${data.id}`}
        className={cn('hover:bg-surface-card flex items-center gap-4 rounded-[20px] p-3 transition-colors sm:gap-6 sm:rounded-[2rem]', isActive ? 'bg-surface-card' : 'bg-surface-elevated')}
      >
        <div className="bg-surface-neutral flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl sm:size-(--icon) sm:rounded-[20px]">
          {icon ? <Image src={icon} alt={`${data.title} 아이콘`} width={80} height={80} className="size-full object-cover" /> : <Logo className="size-6" />}
        </div>
        <div className="sm:short:gap-1 flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="text-fg-primary text-title-2 sm:text-title-1 sm:short:text-[1.375rem]/7 truncate sm:font-semibold">{data.title}</span>
            <Badge tone={data.isActive ? 'brand' : 'neutral'} variant="filled" className="text-caption-2 shrink-0 px-2 py-1 font-semibold sm:px-3 sm:py-1.5">
              {data.isActive ? '서비스 이용 가능' : '서비스 종료'}
            </Badge>
          </div>
          <p className="text-fg-secondary text-caption-3 sm:text-body-3 sm:short:text-base truncate">{data.subTitle}</p>
        </div>
      </Link>
    </li>
  );
}
