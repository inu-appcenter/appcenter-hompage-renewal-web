'use client';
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
    <section id="home" className="relative flex h-svh flex-col items-center justify-center gap-16 sm:h-screen sm:items-start">
      <BackgroundAnimation />
      <div className="flex flex-col items-center gap-6 sm:items-start sm:gap-8">
        {/* 모바일은 좌우 여백(40px)을 뺀 폭에 한 줄로 들어가도록 줄인다 */}
        <h1
          aria-label="IT INNOVATION LAB"
          className="text-fg-secondary font-product-design text-[min(2rem,calc((100vw-2.5rem)/11))] leading-none whitespace-nowrap uppercase sm:text-[clamp(2rem,6.25vw,7.5rem)]"
        >
          <span className="text-brand-primary-light">
            <ScrambleText text="IT " />
          </span>
          <ScrambleText text="INNOVATION " startIndex={3} />
          <span className="text-brand-primary-light">
            <ScrambleText text="LAB" startIndex={14} />
          </span>
        </h1>
        <p className="text-fg-secondary text-body-2 sm:text-title-1 text-center break-keep sm:text-left sm:font-semibold">
          <span className="text-brand-primary-cta">IT 이노베이션 랩</span>은 인천대학교 학생들이 <br className="sm:hidden" />
          앱과 서비스를 직접 기획·디자인·개발하는
          <br />
          정보전산원 AI 빅데이터 센터 소속 IT 동아리입니다.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <AnimationButton href="/joinus" prefetch={true} onClick={trackJoinusCtaClick} className="px-5 py-3">
          <span className="text-brand-primary-cta text-caption-2 sm:text-body-1">지원하러 가기</span>
        </AnimationButton>
        <Button href="/projectlist" prefetch={true} color="neutral" variant="ghost" size="large" className="text-caption-2 sm:text-body-1 px-5 sm:h-15.5 sm:px-6">
          프로젝트 둘러보기
        </Button>
      </div>

      <ScrollIndicator />
    </section>
  );
};
