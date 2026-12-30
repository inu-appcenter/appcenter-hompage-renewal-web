'use client';
import { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ListButton, SectionSubtitle, SectionTitle } from './Components';
import { useActivities } from 'entities/activity';
import { useWorkShop } from 'entities/workshop';
import { AsyncBoundary } from 'shared/error/AsyncBoundary';
import { Carousel } from 'shared/ui/carousel';
import { useMediaQuery } from 'shared/hooks/useMediaQuery';
import { BLUR_DATA_URL } from 'shared/constants/blur';

export const ActivitiesSection = () => {
  return (
    <section id="activity" className="flex flex-col justify-center gap-12 py-20 sm:min-h-screen sm:gap-20 sm:pt-44 sm:pb-24">
      <div className="flex w-full items-center justify-between gap-4 sm:px-3">
        <SectionTitle title="activity" />
        <ListButton href="/activitylist" />
      </div>
      <div className="flex flex-col gap-12 sm:gap-16">
        <div className="flex flex-col gap-4 sm:gap-14">
          <SectionSubtitle className="sm:px-3">OT·세미나·해커톤 등 정기 활동</SectionSubtitle>
          <AsyncBoundary>
            <ActivityCarousel />
          </AsyncBoundary>
        </div>
        <div className="flex flex-col gap-4 sm:gap-14">
          <SectionSubtitle className="sm:px-3">방학마다 함께 떠나는 정기 워크샵</SectionSubtitle>
          <AsyncBoundary>
            <WorkshopCarousel />
          </AsyncBoundary>
        </div>
      </div>
    </section>
  );
};

interface CardData {
  id: number;
  title: string;
  date: string;
  image: string;
  createdDate: string;
  href?: string;
}

const ActivityCarousel = () => {
  const { data } = useActivities();
  return <CardCarousel data={data.map((item) => ({ ...item, date: item.createdDate.slice(0, 10), image: item.thumbnail, href: `/activity/${item.id}` }))} />;
};

const WorkshopCarousel = () => {
  const { data } = useWorkShop();
  return <CardCarousel data={data.map((item) => ({ ...item, date: item.eventDate, image: item.imageUrl }))} />;
};

// 사진은 화면 양 끝까지 이어지고, 첫 카드는 본문 왼쪽 선에 맞춘다 (main의 좌우 여백과 같은 값)
const CAROUSEL_OPTIONS = {
  loop: true,
  dragFree: true,
  align: (viewSize: number) => (viewSize < 640 ? 20 : Math.max(120, (viewSize - 1440) / 2))
};

const CardCarousel = ({ data }: { data: CardData[] }) => {
  const isMobile = useMediaQuery('(max-width: 639px)');
  const sortedData = [...data].sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());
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
      options={CAROUSEL_OPTIONS}
      minSlides={12}
      autoScroll={true}
      autoScrollOptions={scrollOptions}
      pauseOnIntersection={false}
      className="left-1/2 w-screen -translate-x-1/2 py-0 sm:gap-10"
      // 양 끝 20%를 배경으로 흐려지게 (Figma Carousel-FadeGradient 4604:6249)
      viewportClassName="mask-x-from-80% mask-x-to-100%"
      // 간격을 margin으로 두면 embla가 간격 변화를 감지하지 못해 사진이 겹칠 수 있어 padding으로 둔다
      trackClassName=""
      slideClassName="shrink-0 pr-3 sm:pr-4"
      renderItem={(item, _, __, isClone) => <Card data={item} isClone={isClone} />}
    />
  );
};

const Card = ({ data, isClone }: { data: CardData; isClone?: boolean }) => {
  return (
    <div className="group bg-surface-card relative h-36.5 w-65 overflow-hidden rounded-[20px] sm:h-66.75 sm:w-119.5">
      <Image
        draggable={false}
        quality={75}
        src={data.image}
        alt={data.title}
        fill
        sizes="(max-width: 639px) 260px, 478px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
      />
      {/* 아래쪽을 어둡게 해서 글자가 잘 보이게 */}
      <div className="from-surface-base/80 absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t to-transparent px-6 pt-12 pb-5">
        <span className="text-fg-primary text-title-3 line-clamp-1">{data.title}</span>
        <span className="text-fg-caption text-body-5">{data.date}</span>
      </div>
      {data.href && <Link draggable={false} href={data.href} aria-label={data.title} tabIndex={isClone ? -1 : undefined} className="absolute inset-0 z-10" />}
    </div>
  );
};
