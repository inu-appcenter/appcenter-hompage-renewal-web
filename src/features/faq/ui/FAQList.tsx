'use client';
import { useId, useState } from 'react';
import { ChevronDown, CornerDownRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Faq } from 'entities/faq';

import { PART } from 'shared/constants/part';
import { Part } from 'shared/types/part';
import { Tab } from 'shared/ui/tab';
import { cn } from 'shared/utils/cn';

export const FAQList = ({ data }: { data: Faq[] }) => {
  const [selectedCategory, setSelectedCategory] = useState<Part>('Common');
  const [openId, setOpenId] = useState<number | null>(null);

  const filteredData = data.filter((item) => item.part === selectedCategory);

  const handleCategoryChange = (category: Part) => {
    setSelectedCategory(category);
    setOpenId(null);
  };

  return (
    <div className="flex flex-col gap-6 sm:gap-10">
      <div role="tablist" aria-label="FAQ 카테고리" className="no-scrollbar flex shrink-0 flex-row gap-1 overflow-x-auto sm:gap-5">
        {PART.map((category) => (
          <Tab key={category} active={selectedCategory === category} onClick={() => handleCategoryChange(category)} className="px-3 sm:px-4">
            {category}
          </Tab>
        ))}
      </div>

      <div>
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
      className="bg-surface-elevated group flex flex-col overflow-hidden rounded-[20px]"
    >
      <button
        type="button"
        id={headerId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className={cn(
          'flex w-full cursor-pointer flex-row items-center justify-between gap-1 px-3 py-2 text-left transition-colors',
          isOpen ? 'text-brand-primary-cta' : 'text-fg-tertiary group-hover:text-brand-primary-light'
        )}
      >
        <span className="text-body-4 sm:text-body-2 flex items-center gap-1 break-keep sm:font-medium">
          <span className="text-title-2">Q.</span> {data.question}
        </span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex size-10 shrink-0 items-center justify-center">
          <ChevronDown className="size-6 shrink-0" aria-hidden="true" />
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
