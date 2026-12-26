import { ScrambleText } from 'shared/animation/ScrambleText';
import { Button } from 'shared/ui/button';

export const MainSection = ({ recruitingCount }: { recruitingCount: number }) => {
  const isRecruiting = recruitingCount > 0;
  return (
    <section className="relative flex flex-col justify-center gap-6 py-40 sm:h-screen sm:gap-8 sm:py-0">
      {/* Figma 96px / 행간 100px. 맞는 토큰이 없어 임시로 직접 지정 (토큰 추가 여부 정현님 확인 필요) */}
      <h1 role="heading" aria-level={1} className="text-brand-primary-cta font-product-design text-[2.5rem]/10 sm:text-[6rem]/[6.25rem]">
        <ScrambleText text="Join" />
        <span className="text-fg-primary">
          <ScrambleText text=" U" />
        </span>
        <ScrambleText text="s" />
      </h1>
      <p className="text-fg-secondary text-body-1 hidden sm:block">
        IT 이노베이션 랩은 인천대학교 학생들이 서비스를 직접 기획하고 만들어 운영하는 곳이에요.
        <br />
        {isRecruiting ? '열려 있는 공고를 확인하고 지원해 보세요.' : '지금은 모집 기간이 아니지만, 알림을 신청하면 다음 모집 소식을 받을 수 있어요.'}
      </p>

      <Button href={isRecruiting ? '#recruiting' : '#notify'} color={isRecruiting ? 'primary' : 'neutral'} variant="ghost" size="large" className="hidden sm:block">
        {isRecruiting ? `지금 ${recruitingCount}개 공고 모집 중` : '다음 모집 알림 받기'}
      </Button>
      {/* APNG 애니메이션 보존을 위해 next/image(Cloudflare Image Transformations)를 거치지 않고 원본을 직접 서빙 */}
      <img src="/videos/joinus.png" width={1200} height={675} alt="" aria-hidden="true" className="absolute top-1/2 right-0 -z-10 w-full -translate-y-1/2 opacity-60 sm:w-[62.5%] sm:opacity-100" />
    </section>
  );
};
