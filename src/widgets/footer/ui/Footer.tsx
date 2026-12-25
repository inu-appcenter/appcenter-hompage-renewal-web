'use client';
import Link from 'next/link';
import { Mail, Instagram } from 'lucide-react';
import { GitHub } from 'shared/icon/GitHub';
import { KakaoIcon } from 'shared/icon/KakaoIcon';
import { Logo } from 'shared/icon/Logo';

const CONTACTS = [
  { href: 'https://pf.kakao.com/_xgxaSLd', label: '앱센터 카카오톡 채널 방문하기', Icon: KakaoIcon, external: true },
  { href: 'https://instagram.com/inuappcenter', label: '앱센터 인스타그램 방문하기', Icon: Instagram, external: true },
  { href: 'https://github.com/inu-appcenter', label: '앱센터 GitHub 방문하기', Icon: GitHub, external: true },
  { href: 'mailto:inuappcenter@gmail.com', label: '앱센터 이메일 보내기', Icon: Mail, external: false }
];

// Figma Footer(4059:55)
export const Footer = () => {
  return (
    <footer className="relative w-full px-5 py-20 sm:px-[max(7.5rem,calc((100%-90rem)/2))] sm:py-20">
      <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center sm:gap-10">
        <div className="flex flex-col items-start gap-6 sm:gap-10">
          <div className="flex items-end gap-3 sm:gap-5">
            <Logo className="h-8 w-auto sm:h-13.25" />
            <span className="text-brand-logo font-product-design text-fg-secondary">
              <span className="text-brand-primary-cta">IT</span> Innovation <span className="text-brand-primary-cta">lab</span>
            </span>
          </div>

          <p className="text-caption-3 sm:text-body-5 text-fg-subtle">
            인천대학교 IT 이노베이션 랩
            <br />
            인천광역시 아카데미로119 <br className="sm:hidden" />
            4호관 정보전산원(BM컨텐츠관) 107호
          </p>

          <p className="text-caption-3 text-fg-faint">© Copyright 2026 INU IT Innovation LAB. All rights reserved.</p>
        </div>

        <div className="flex flex-col items-start gap-4">
          <h4 className="text-caption-2 text-fg-muted">Contact Us</h4>

          <div className="flex items-center gap-6">
            {CONTACTS.map(({ href, label, Icon, external }) => (
              <Link
                key={href}
                href={href}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="text-surface-muted hover:text-fg-primary transition-colors"
                aria-label={label}
              >
                <Icon className="size-6 sm:size-10" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
