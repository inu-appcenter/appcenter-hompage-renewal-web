'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, CornerDownRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Faq } from 'entities/faq';

import { PART } from 'shared/constants/part';
import { Part } from 'shared/types/part';
import { Tab } from 'shared/ui/tab';

export const FAQList = ({ data }: { data: Faq[] }) => {
  const [selectedCategory, setSelectedCategory] = useState<Part>('Common');
  const [openId, setOpenId] = useState<number | null>(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const filteredData = data.filter((item) => item.part === selectedCategory);

  // 스크롤 위치에 맞춰 위·아래 흐림을 바꾼다
  const handleScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const maxScroll = list.scrollHeight - list.clientHeight;
    setCanScrollUp(list.scrollTop > 0);
    setCanScrollDown(list.scrollTop < maxScroll - 1);
  };

  // 질문을 펼치거나 파트를 바꿔서 목록 높이가 바뀌면 다시 확인
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const observer = new ResizeObserver(handleScroll);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  const handleCategoryChange = (category: Part) => {
    setSelectedCategory(category);
    setOpenId(null);
    listRef.current?.scrollTo({ top: 0 });
  };

  // 목록 안에서 더 스크롤할 수 있으면 FullPageScroll이 섹션을 넘기지 않게 막는다
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const list = listRef.current;
    if (!list) return;
    const atTop = list.scrollTop <= 0;
    const atBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 1;
    if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) e.stopPropagation();
  };

  // 위에 가려진 질문이 있으면 위쪽 3rem, 아래로 더 있으면 아래쪽 6rem을 흐리게
  const maskTop = canScrollUp ? 'transparent, black 3rem' : 'black, black';
  const maskBottom = canScrollDown ? 'black calc(100% - 6rem), transparent' : 'black, black';

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 sm:gap-10">
      <div role="tablist" aria-label="FAQ 카테고리" className="no-scrollbar flex shrink-0 flex-row overflow-x-auto">
        {PART.map((category) => (
          <Tab key={category} active={selectedCategory === category} onClick={() => handleCategoryChange(category)}>
            {category}
          </Tab>
        ))}
      </div>

      <div
        ref={listRef}
        onScroll={handleScroll}
        onWheel={handleWheel}
        style={{ maskImage: `linear-gradient(to bottom, ${maskTop}, ${maskBottom})` }}
        className="no-scrollbar min-h-0 flex-1 sm:overflow-y-auto"
      >
        <div ref={contentRef}>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={selectedCategory}
              initial="hidden"
              whileInView="show"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08 }
                }
              }}
              className="flex flex-col gap-2 sm:gap-4"
            >
              {filteredData.map((item, index) => (
                <FAQItem key={index} data={item} isOpen={openId === index} onToggle={() => setOpenId(openId === index ? null : index)} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredData.length === 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-fg-subtle text-body-5 mt-10 text-center">
              {selectedCategory} 파트의 FAQ가 없습니다.
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
};

interface FAQItemProps {
  data: Faq;
  isOpen: boolean;
  onToggle: () => void;
}
const FAQItem = ({ data, isOpen, onToggle }: FAQItemProps) => {
  const contentId = useId();
  const headerId = useId();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
      }}
      className="bg-surface-elevated group flex flex-col overflow-hidden rounded-2xl sm:rounded-[20px]"
    >
      <button
        type="button"
        id={headerId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="text-fg-tertiary group-hover:text-brand-primary-light flex w-full cursor-pointer flex-row items-center justify-between gap-2 px-5 py-4 text-left sm:gap-1 sm:px-3 sm:py-2 transition-colors"
      >
        <span className="text-body-4 sm:text-body-2 sm:font-medium">
          <span className="sm:text-title-2 font-bold">Q.</span> {data.question}
        </span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex shrink-0 items-center justify-center sm:size-10">
          <ChevronDown className="size-5 shrink-0 sm:size-6" aria-hidden="true" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={contentId}
            aria-labelledby={headerId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-fg-caption text-body-5 flex flex-row items-start gap-3 px-5 pb-4">
              <CornerDownRight className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              {data.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
