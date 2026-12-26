'use client';
import Link from 'next/link';
import { Mail, Instagram } from 'lucide-react';
import { GitHub } from 'shared/icon/GitHub';
import { KakaoIcon } from 'shared/icon/KakaoIcon';
import { LogoCombination } from 'shared/icon/LogoCombination';

const CONTACTS = [
  { href: 'https://pf.kakao.com/_xgxaSLd', label: '앱센터 카카오톡 채널 방문하기', Icon: KakaoIcon, external: true },
  { href: 'https://instagram.com/inuappcenter', label: '앱센터 인스타그램 방문하기', Icon: Instagram, external: true },
  { href: 'https://github.com/inu-appcenter', label: '앱센터 GitHub 방문하기', Icon: GitHub, external: true },
  { href: 'mailto:inuappcenter@gmail.com', label: '앱센터 이메일 보내기', Icon: Mail, external: false }
];

// Figma Footer(4059:55), Footer (Mobile)(4516:2142)
export const Footer = () => {
  return (
    <footer className="relative flex w-full flex-col items-start gap-8 px-5 py-20 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:px-[max(7.5rem,calc((100%-90rem)/2))]">
      <div className="flex flex-col items-start gap-5 sm:gap-6">
        <LogoCombination className="text-fg-subtle h-9 w-auto sm:h-13" />

        <p className="text-caption-3 sm:text-body-5 text-fg-subtle">
          인천대학교 IT 이노베이션 랩
          <br />
          인천광역시 아카데미로119 <br className="sm:hidden" />
          4호관 정보전산원(BM컨텐츠관) 107호
        </p>

        <div className="flex items-center gap-3">
          {CONTACTS.map(({ href, label, Icon, external }) => (
            <Link
              key={href}
              href={href}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              className="text-surface-muted hover:text-fg-primary flex size-10 items-center transition-colors sm:size-13"
              aria-label={label}
            >
              <Icon className="size-6.25 stroke-[1.2] sm:size-[2.03125rem]" />
            </Link>
          ))}
        </div>
      </div>

      <p className="text-caption-3 text-fg-faint">© 2026 IT Innovation LAB. All rights reserved.</p>
    </footer>
  );
};
