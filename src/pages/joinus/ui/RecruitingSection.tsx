'use client';
import Link from 'next/link';
import Image from 'next/image';
import dayjs from 'dayjs';
import { ChevronRight } from 'lucide-react';
import { Recruitment } from 'entities/recruitment';
import { Badge } from 'shared/ui/badge';
import { Logo } from 'shared/icon/Logo';
import { BLUR_DATA_URL } from 'shared/constants/blur';
import { Mixpanel } from 'shared/utils/mixpanel';
import { MIXPANEL_EVENTS, RECRUITMENT_CARD_SOURCE } from 'shared/constants/mixpanelEvents';
import { NotifyForm } from './NotifyForm';

export function RecruitingSection({ data }: { data: Recruitment[] }) {
  return (
    <section id="recruiting" className="flex scroll-mt-40 flex-col gap-6 sm:gap-4">
      <h2 className="text-fg-primary text-headline-1 sm:text-headline-2 sm:px-3">모집 중인 공고</h2>

      {data.length > 0 ? (
        <ul className="flex flex-col gap-4 sm:gap-6">
          {data.map((item) => (
            <li key={item.id}>
              <RecruitingCard data={item} />
            </li>
          ))}
        </ul>
      ) : (
        <div id="notify" className="scroll-mt-40 py-10 sm:p-16">
          <NotifyForm title="지금은 모집 중인 공고가 없어요" description="이메일을 남기면 다음 모집이 시작될 때 가장 먼저 알려드릴게요." />
        </div>
      )}
    </section>
  );
}

function RecruitingCard({ data }: { data: Recruitment }) {
  return (
    <Link
      href={`/joinus/${data.id}`}
      onClick={() => Mixpanel.track(MIXPANEL_EVENTS.RECRUITMENT_CARD_CLICK, { recruitmentId: data.id, title: data.title, status: data.status, source: RECRUITMENT_CARD_SOURCE.FEATURED })}
      className="border-brand-primary-cta bg-surface-default hover:bg-surface-card group flex items-center gap-4 rounded-[20px] border-2 p-4 transition-colors duration-300 sm:gap-12 sm:rounded-[2rem] sm:py-8 sm:pr-10 sm:pl-8"
    >
      <div className="bg-surface-card relative h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-60 sm:w-60">
        {data.thumbnail ? (
          <Image src={data.thumbnail} alt={`${data.title} 포스터`} fill sizes="240px" quality={75} placeholder="blur" blurDataURL={BLUR_DATA_URL} className="object-cover object-top" />
        ) : (
          <div className="flex size-full items-center justify-center p-4">
            <Logo />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-6">
        <div className="flex items-baseline gap-x-3 whitespace-nowrap sm:gap-x-5">
          <span className="text-brand-primary-cta font-product-design text-brand-logo">{data.dday === 0 ? 'D-DAY' : `D-${data.dday}`}</span>
          <span className="text-fg-subtle text-body-1">{dayjs(data.endDate).format('M월 D일')} 마감</span>
        </div>
        <h3 className="text-fg-primary text-headline-2 truncate">{data.title}</h3>
        <div className="flex gap-2 overflow-hidden">
          {data.fields.map((field) => (
            <Badge key={field.id} tone="subtle" variant="outline">
              {field.name}
            </Badge>
          ))}
        </div>
      </div>

      <ChevronRight className="text-fg-muted size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:size-10" aria-hidden="true" />
    </Link>
  );
}
