'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RecruitmentList } from 'entities/recruitment';
import { Badge } from 'shared/ui/badge';
import { Logo } from 'shared/icon/Logo';
import { BLUR_DATA_URL } from 'shared/constants/blur';
import { cn } from 'shared/utils/cn';
import { Mixpanel } from 'shared/utils/mixpanel';
import { MIXPANEL_EVENTS, RECRUITMENT_CARD_SOURCE } from 'shared/constants/mixpanelEvents';

const ITEM_PER_PAGE = 5;

export function ListSection({ data }: { data: RecruitmentList[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [direction, setDirection] = useState(0);

  const totalPages = Math.ceil(data.length / ITEM_PER_PAGE);
  const currentItems = data.slice((currentPage - 1) * ITEM_PER_PAGE, currentPage * ITEM_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    setDirection(newPage > currentPage ? 1 : -1);
    setCurrentPage(newPage);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <section className="flex flex-col gap-6 py-20 sm:gap-8 sm:py-30">
      <div className="flex flex-col gap-4 sm:px-3">
        <h2 className="text-fg-primary text-headline-2">지난 공고</h2>
        <p className="text-fg-muted text-body-5">이전 기수가 어떤 분야를 모집했는지 참고해 보세요.</p>
      </div>

      <div className="overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.ul
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex flex-col gap-3"
          >
            {currentItems.map((item) => (
              <li key={item.id}>
                <Item data={item} />
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />}
    </section>
  );
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-5">
      <button
        aria-label="이전 페이지"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="text-fg-muted hover:text-brand-primary-cta transition-colors disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronLeft />
      </button>

      <div className="flex gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
          <button
            aria-label={`리스트 ${number}로 이동`}
            key={number}
            onClick={() => onPageChange(number)}
            className={cn(
              'group text-body-4 relative flex size-8 items-center justify-center transition-colors',
              currentPage === number ? 'text-brand-primary-cta' : 'text-fg-primary hover:text-brand-primary-cta/80'
            )}
          >
            {number}
            <div className="bg-brand-primary-cta absolute right-0 bottom-0 left-0 mx-auto h-0.5 w-4 origin-center scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
          </button>
        ))}
      </div>

      <button
        aria-label="다음 페이지"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="text-fg-muted hover:text-brand-primary-cta transition-colors disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronRight />
      </button>
    </div>
  );
}

const STATUS_LABEL: Record<RecruitmentList['status'], string> = {
  AUTO: '모집 예정',
  RECRUITING: '모집중',
  WAITING: '모집 대기',
  CLOSED: '모집 완료'
};

const Item = ({ data }: { data: RecruitmentList }) => {
  return (
    <Link
      href={`/joinus/${data.id}`}
      onClick={() => Mixpanel.track(MIXPANEL_EVENTS.RECRUITMENT_CARD_CLICK, { recruitmentId: data.id, title: data.title, status: data.status, source: RECRUITMENT_CARD_SOURCE.LIST })}
      className="bg-surface-card hover:ring-line-default flex items-center gap-4 rounded-[20px] p-3 transition-shadow duration-300 ring-inset hover:ring-1 sm:gap-7 sm:p-6"
    >
      <div className="bg-surface-neutral relative h-14 w-14 shrink-0 overflow-hidden rounded-[12px] sm:h-24 sm:w-24 sm:rounded-xl">
        {data.thumbnail ? (
          <Image src={data.thumbnail} alt="" fill sizes="112px" quality={75} placeholder="blur" blurDataURL={BLUR_DATA_URL} className="object-cover object-top" />
        ) : (
          <div className="flex size-full items-center justify-center p-3">
            <Logo />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:gap-2">
        <div className="flex items-center gap-2.5">
          <span className="text-fg-primary text-title-2 truncate">{data.title}</span>
          <Badge tone={data.status === 'RECRUITING' ? 'brand' : 'neutral'} variant="filled" className="shrink-0">
            {STATUS_LABEL[data.status]}
          </Badge>
        </div>
        <p className="text-fg-muted text-body-2 truncate">{data.fieldNames.join(', ')}</p>
      </div>
    </Link>
  );
};
