'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ListButton, SectionTitle } from './Components';
import { useActivities } from 'entities/activity';
import { AsyncBoundary } from 'shared/error/AsyncBoundary';
import { Carousel } from 'shared/ui/carousel';
import { useMediaQuery } from 'shared/hooks/useMediaQuery';
import { useMemo } from 'react';
import { BLUR_DATA_URL } from 'shared/constants/blur';

export const ActivitiesSection = () => {
  return (
    <section id="activity" className="flex flex-col justify-center gap-8 pt-30 sm:min-h-screen sm:gap-14 sm:pt-44 sm:pb-24">
      <SectionTitle title="activity" className="sm:px-3" />
      <div className="flex w-full items-center justify-between gap-4 sm:px-3">
        <p className="text-fg-caption text-title-1 font-semibold">
          <span className="sm:hidden">활동</span>
          <span className="hidden sm:inline">OT·세미나·해커톤 등 정기 활동</span>
        </p>
        <ListButton href="/activitylist" />
      </div>
      <AsyncBoundary>
        <ActivitiesCarousel />
      </AsyncBoundary>
    </section>
  );
};

const ActivitiesCarousel = () => {
  const { data } = useActivities();
  const isMobile = useMediaQuery('(max-width: 639px)');
  const sortedData = [...data].slice().sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());
  const scrollOptions = useMemo(
    () => ({
      speed: isMobile ? 0.6 : 1.5,
      stopOnInteraction: false,
      stopOnMouseEnter: true
    }),
    [isMobile]
  );

  return (
    <Carousel
      data={sortedData}
      autoScroll={true}
      autoScrollOptions={scrollOptions}
      pauseOnIntersection={false}
      className="gap-3 sm:gap-14"
      trackClassName="gap-4 px-4"
      renderItem={(item) => (
        <div className="group bg-surface-card relative h-20 w-36 overflow-hidden rounded-sm sm:h-66.75 sm:w-119.5 sm:rounded-[20px]">
          <Image
            draggable={false}
            quality={75}
            src={item.thumbnail}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
          />
          <Link draggable={false} href={`/activity/${item.id}`} className="absolute inset-0 z-10">
            <div className="from-surface-base/80 absolute inset-0 bg-linear-to-t via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 flex flex-col gap-0.5 p-2 sm:gap-1 sm:p-6">
              <span className="text-fg-primary text-body-4 sm:text-title-3 line-clamp-1 sm:font-semibold">{item.title}</span>
              <span className="text-fg-caption text-caption-3 sm:text-body-5">{item.createdDate.slice(0, 10)}</span>
            </div>
          </Link>
        </div>
      )}
    />
  );
};
