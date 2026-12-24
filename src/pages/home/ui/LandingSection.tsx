'use client';
import Link from 'next/link';
import { ScrollIndicator } from './Components';
import { BackgroundAnimation } from './BackgroundAnimation';
import { AnimationButton } from 'shared/ui/animation-button';
import { ScrambleText } from 'shared/animation/ScrambleText';
import { Mixpanel } from 'shared/utils/mixpanel';
import { MIXPANEL_EVENTS } from 'shared/constants/mixpanelEvents';
import { Button } from 'shared/ui/button';

const trackJoinusCtaClick = () => Mixpanel.track(MIXPANEL_EVENTS.JOINUS_LANDING_CTA_CLICK);

export const LandingSection = () => {
  return (
    <section id="home" className="relative flex h-screen flex-col items-center justify-end gap-7 pb-60 sm:items-start sm:justify-center sm:gap-5 sm:pb-0">
      <BackgroundAnimation />
      <h1 aria-label="IT INNOVATION LAB" className="text-fg-secondary font-product-design text-[clamp(2rem,6.25vw,7.5rem)] leading-tight whitespace-nowrap uppercase sm:leading-none">
        <span className="text-brand-primary-light">
          <ScrambleText text="IT " />
        </span>
        <ScrambleText text="INNOVATION " />
        <span className="text-brand-primary-light">
          <ScrambleText text="LAB" />
        </span>
      </h1>
      <div className="text-fg-secondary text-title-1 hidden sm:inline-block">
        <span className="text-brand-primary-cta">IT 이노베이션 랩</span>은 인천대학교 학생들이
        <br />
        앱과 서비스를 직접 기획·디자인·개발하는 IT 동아리입니다.
      </div>

      <p className="text-fg-caption text-body-4 text-center whitespace-nowrap sm:hidden">
        {`오랫동안 사용되어 온 앱센터가 정보전산원 산하 `}
        <br />
        {`AI 빅데이터 센터에 소속된 IT 이노베이션 랩으로 `}
        <br />
        {`명칭이 변경되었습니다.`}
      </p>

      {/** 데스크탑인 경우 */}
      <div className="mt-4 hidden items-center gap-4 sm:flex">
        <AnimationButton href="/joinus" prefetch={true} onClick={trackJoinusCtaClick}>
          <span className="text-fg-primary text-xl/5 font-semibold">지원하러 가기</span>
        </AnimationButton>
        <Button href="/projectlist" prefetch={true} color="neutral" variant="ghost" size="large" className="h-14">
          프로젝트 둘러보기
        </Button>
      </div>

      {/** 모바일인 경우 */}
      <Link
        href="/joinus"
        prefetch={true}
        onClick={trackJoinusCtaClick}
        className="bg-brand-primary-cta border-line-contrast text-fg-on-brand mt-10 rounded-[60px] border px-8 py-4 text-xl/8 font-semibold whitespace-nowrap drop-shadow-[0_0_48px_#00FFBF66] sm:hidden"
      >
        지원하러 가기
      </Link>

      <ScrollIndicator />
    </section>
  );
};
