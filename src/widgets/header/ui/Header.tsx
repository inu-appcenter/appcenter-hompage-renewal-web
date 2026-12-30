import { cookies } from 'next/headers';
import { LogoLink } from './LogoLink';
import { DesktopHeader } from './DesktopHeader';
import { MobileHeader } from './MobileHeader';

// Figma Header (Pages)(4059:24): 위에서 아래로 갈수록 약해지는 배경 블러(20 → 0, CSS로는 10px → 0)
// CSS에는 점진적 블러가 없어 약한 블러를 겹치고, 각 층을 mask로 다른 높이에서 끊는다
const BLUR_LAYERS = [
  'backdrop-blur-[1.25px] mask-b-from-75% mask-b-to-100%',
  'backdrop-blur-[3.5px] mask-b-from-50% mask-b-to-75%',
  'backdrop-blur-[5px] mask-b-from-25% mask-b-to-50%',
  'backdrop-blur-[6px] mask-b-from-0% mask-b-to-25%'
];

export async function Header() {
  const cookieStore = await cookies();
  const mode = cookieStore.get('role')?.value;

  return (
    <header className="fixed z-9999 flex w-full flex-row items-center justify-between px-8 py-6 sm:px-[max(7.5rem,calc((100%-90rem)/2))] sm:py-10">
      {/* header에 직접 backdrop-filter를 주면 모바일 메뉴의 fixed 기준이 header로 바뀌므로 별도 층으로 둔다 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {BLUR_LAYERS.map((layer) => (
          <div key={layer} className={`absolute inset-0 ${layer}`} />
        ))}
        <div className="from-surface-base absolute inset-0 bg-linear-to-b to-transparent" />
      </div>

      <a href="#main-content" className="bg-brand-primary-cta text-surface-base fixed -top-2499.75 left-0 z-99999 w-40 px-6 py-4 text-center focus:top-0">
        본문 바로가기
      </a>

      <LogoLink />
      <DesktopHeader mode={mode} />
      <MobileHeader mode={mode} />
    </header>
  );
}
