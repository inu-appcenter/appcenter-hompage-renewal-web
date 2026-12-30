import { ScrambleText } from 'shared/animation/ScrambleText';
import { Bell } from 'shared/icon/Bell';
import { Button } from 'shared/ui/button';

export const MainSection = ({ recruitingCount }: { recruitingCount: number }) => {
  const isRecruiting = recruitingCount > 0;
  return (
    <section className="relative flex flex-col justify-center gap-6 py-40 sm:h-screen sm:gap-10 sm:py-0">
      <h1 role="heading" aria-level={1} className="text-brand-primary-cta font-product-design text-brand-hero sm:px-3">
        <ScrambleText text="Join" />
        <span className="text-fg-primary">
          <ScrambleText text=" U" />
        </span>
        <ScrambleText text="s" />
      </h1>
      <div className="hidden flex-col items-start gap-8 sm:flex">
        <p className="text-fg-secondary text-title-1 px-3">
          {isRecruiting ? '열려 있는 공고를 확인하고 ' : '알림을 신청하고 '}
          <span className="text-brand-primary-cta">IT 이노베이션 랩</span>
          {isRecruiting ? '에 지원해 보세요.' : '의 다음 모집 소식을 받아 보세요.'}
        </p>

        {isRecruiting ? (
          <Button href="#recruiting" color="primary" variant="ghost" size="large">
            {`지금 ${recruitingCount}개 공고 모집 중`}
          </Button>
        ) : (
          <Button href="#notify" color="neutral" variant="ghost" size="large" leadingIcon={<Bell />}>
            다음 모집 알림 신청하기
          </Button>
        )}
      </div>
      {/* APNG 애니메이션 보존을 위해 next/image(Cloudflare Image Transformations)를 거치지 않고 원본을 직접 서빙 */}
      <img
        src="/videos/joinus.png"
        width={1200}
        height={675}
        alt=""
        aria-hidden="true"
        className="absolute top-1/2 right-0 -z-10 w-full -translate-y-1/2 opacity-60 sm:right-[calc((100%-100vw)/2+5rem)] sm:w-[62.5vw] sm:max-w-300 sm:opacity-100"
      />
    </section>
  );
};
