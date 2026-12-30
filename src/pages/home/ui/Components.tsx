'use client';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { RandomShuffleNumber } from '../animation/RandomShuffleNumber';
import { Button } from 'shared/ui/button';
import { cn } from 'shared/utils/cn';

export const ShuffleItem = ({ title, subNumber, smallSubtitle, index }: { title: string; subNumber: number; smallSubtitle?: string; index: number }) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut'
      }}
      className="bg-surface-default group border-line-divider hover:border-brand-primary-cta flex flex-1 cursor-default flex-col items-center gap-2 rounded-[20px] border-2 px-2 py-5 drop-shadow-[0_0_4px_#EDEDED66] transition-colors duration-500 hover:drop-shadow-[0_0_4px_#57ff8566] sm:gap-6 sm:rounded-[2rem] sm:px-0 sm:py-11.75 sm:drop-shadow-[0_0_16px_#EDEDED66] sm:hover:drop-shadow-[0_0_16px_#57ff8566]"
    >
      <span className="text-fg-secondary group-hover:text-brand-primary-cta text-body-1 whitespace-nowrap duration-500 sm:text-[1.75rem]/7 sm:font-normal">{title}</span>
      <span className="text-fg-secondary group-hover:text-brand-primary-cta flex items-center text-[2rem]/10.5 font-bold whitespace-nowrap duration-500 sm:text-[4.125rem]/16.5 sm:font-medium">
        <RandomShuffleNumber value={subNumber} />
        {smallSubtitle && <small className="ml-1 text-base font-semibold sm:text-[2.5rem]/10 sm:font-medium">{smallSubtitle}</small>}
      </span>
    </motion.li>
  );
};

export const SectionDetailTitle = ({ title, subtitle, className = '' }: { title: string; subtitle: string; className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`flex flex-col items-baseline gap-2 sm:gap-7 ${className}`}
    >
      <h2 className="text-brand-primary-cta text-[1.5rem]/6 font-bold sm:text-[4rem]/16">{title}</h2>
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="text-fg-muted text-brand-section font-medium"
      >
        {subtitle}
      </motion.p>
    </motion.div>
  );
};

export const SectionTitle = ({ title, className = '' }: { title: string; className?: string }) => {
  return (
    <motion.h2
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`text-fg-secondary font-product-design text-[1.5rem]/6 uppercase sm:text-[2.5rem]/10 ${className}`}
    >
      <span className="text-brand-primary-cta">{title.charAt(0)}</span>
      {title.slice(1)}
    </motion.h2>
  );
};

export const SectionSubtitle = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <p className={cn('text-fg-caption text-title-2 sm:text-title-1 sm:font-semibold', className)}>{children}</p>
);

export const ListButton = ({ href, text, className }: { href: string; text?: string; className?: string }) => {
  return (
    <Button
      href={href}
      prefetch={true}
      color="primary"
      variant="ghost"
      size="large"
      trailingIcon={<ChevronRight className="size-6" strokeWidth={2} />}
      className={cn('text-caption-2 sm:text-body-1 shrink-0 gap-0 py-2 pr-1 pl-4 sm:gap-2 sm:py-3 sm:pr-3 sm:pl-6', className)}
    >
      {text || '전체 보기'}
    </Button>
  );
};

export const ScrollIndicator = () => (
  <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
    <div style={{ position: 'relative', width: 3, height: 90 }}>
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          x: '-50%',
          width: 3,
          borderRadius: 2,
          background: 'linear-gradient(to bottom, transparent 0%, #0C4A28 40%, #0FE56E 100%)'
        }}
        initial={{ y: 0, height: 0, opacity: 0 }}
        animate={{
          y: [0, 30, 90],
          height: [0, 60, 0],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: 1.5,
          ease: ['easeIn', 'easeOut'],
          repeat: Infinity,
          repeatDelay: 0.2
        }}
      />
    </div>

    <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease: 'easeOut' }}>
      <motion.span className="text-brand-primary-cta text-body-3 uppercase">Scroll</motion.span>
    </motion.span>
  </div>
);
