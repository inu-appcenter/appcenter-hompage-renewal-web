import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// globals.css의 타이포그래피 토큰(--text-*)을 font-size로 등록한다.
// 등록하지 않으면 tailwind-merge가 text-body-1을 색상 클래스로 보고 text-fg-primary와 충돌시켜 지운다.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'brand-hero',
        'brand-page-title',
        'brand-section',
        'brand-logo',
        'display-1',
        'headline-1',
        'headline-2',
        'title-1',
        'title-2',
        'title-3',
        'body-1',
        'body-2',
        'body-3',
        'body-4',
        'body-5',
        'caption-1',
        'caption-2',
        'caption-3'
      ]
    }
  }
});

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};
