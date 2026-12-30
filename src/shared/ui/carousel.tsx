'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cn } from 'shared/utils/cn';
import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from 'embla-carousel-auto-scroll';
import Autoplay from 'embla-carousel-autoplay';
import { EmblaOptionsType } from 'embla-carousel';

interface CarouselProps<T> {
  data: T[];
  renderItem: (item: T, index: number, isActive?: boolean, isClone?: boolean) => React.ReactNode;
  options?: EmblaOptionsType;
  autoScroll?: boolean;
  autoPlay?: boolean;
  autoPlayOptions?: Parameters<typeof Autoplay>[0];
  autoScrollOptions?: Parameters<typeof AutoScroll>[0];
  pauseOnIntersection?: boolean;
  showTrackButton?: boolean;
  className?: string;
  viewportClassName?: string;
  trackClassName?: string;
  slideClassName?: string;
  overflow?: boolean;
  /** 화면이 넓어도 끊기지 않고 순환하도록 슬라이드를 최소 이 개수까지 반복한다 (점 표시는 원본 개수) */
  minSlides?: number;
}

export const Carousel = <T,>({
  data,
  renderItem,
  options = { loop: true, align: 'start', dragFree: true },
  autoScroll = false,
  autoPlay = false,
  autoPlayOptions = { delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true },
  autoScrollOptions = { speed: 1.5, stopOnInteraction: false, stopOnMouseEnter: true },
  pauseOnIntersection = true,
  showTrackButton = true,
  className,
  viewportClassName,
  trackClassName = 'gap-4 px-4',
  slideClassName = '',
  overflow = true,
  minSlides = 0
}: CarouselProps<T>) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const plugins = useMemo(
    () => [autoScroll && AutoScroll({ ...autoScrollOptions }), autoPlay && Autoplay({ ...autoPlayOptions })].filter(Boolean) as any[],
    [autoScroll, autoPlay, autoPlayOptions, autoScrollOptions]
  );

  const repeat = data.length > 0 ? Math.max(1, Math.ceil(minSlides / data.length)) : 1;
  const slides = useMemo(() => Array.from({ length: repeat }, () => data).flat(), [data, repeat]);

  const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;

    const onInit = () => {
      setScrollSnaps(emblaApi.scrollSnapList());
    };

    const onSelect = () => {
      setActiveIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on('init', onInit).on('reInit', onInit);
    emblaApi.on('select', onSelect).on('reInit', onSelect);

    onInit();
    onSelect();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !pauseOnIntersection || !containerRef.current) return;

    const plugin = emblaApi.plugins().autoScroll || emblaApi.plugins().autoplay;
    if (!plugin) return;

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? plugin.play() : plugin.stop()), { threshold: 0.3 });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [emblaApi, pauseOnIntersection]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      // 반복된 슬라이드 중 지금 보고 있는 묶음 안에서 이동
      const current = emblaApi.selectedScrollSnap();
      emblaApi.scrollTo(repeat > 1 ? current - (current % data.length) + index : index);
    },
    [emblaApi, repeat, data.length]
  );

  const dots = repeat > 1 ? data : scrollSnaps;
  const activeDot = repeat > 1 ? activeIndex % data.length : activeIndex;

  return (
    <div ref={containerRef} className={cn('relative flex flex-col py-6', className)}>
      <div ref={emblaRef} className={cn('overflow-hidden', !overflow && 'overflow-visible', viewportClassName)}>
        <ul className={cn('flex', trackClassName)}>
          {slides.map((item, index) => (
            <li key={index} className={slideClassName} aria-hidden={index >= data.length || undefined}>
              {renderItem(item, index, activeIndex === index, index >= data.length)}
            </li>
          ))}
        </ul>
      </div>

      {showTrackButton && scrollSnaps.length > 0 && (
        <div className="mt-4 flex justify-center gap-2 sm:gap-5">
          {dots.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={cn('size-2 rounded-full transition-all duration-300 sm:size-3', activeDot === index ? 'bg-brand-primary-cta scale-110' : 'bg-surface-neutral-strong')}
              aria-label={`슬라이드 ${index + 1}로 이동`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
