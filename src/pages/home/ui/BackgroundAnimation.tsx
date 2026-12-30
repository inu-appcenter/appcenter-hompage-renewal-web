'use client';
import { useRef, useEffect } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'motion/react';

export const BackgroundAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 150 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 150 });

  useEffect(() => {
    const pointer = { x: 0, y: 0 };

    // 배경이 페이지와 함께 스크롤되므로 화면 좌표를 배경 기준 좌표로 바꾼다
    const updateSpotlight = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set(pointer.x - rect.left);
      mouseY.set(pointer.y - rect.top);
    };
    const handleMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      updateSpotlight();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', updateSpotlight, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', updateSpotlight);
    };
  }, [mouseX, mouseY]);

  const maskImage = useTransform([smoothX, smoothY], ([x, y]) => `radial-gradient(circle 450px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0) 100%)`);

  return (
    <div ref={containerRef} className="pointer-events-none absolute top-0 left-1/2 -z-10 h-svh w-screen -translate-x-1/2 overflow-hidden bg-black sm:h-screen">
      {/* 모바일은 마우스가 없어 빛이 키보드 위를 지나가는 영상을 쓴다. 동작 줄이기 설정이면 정지 이미지만 보여준다 */}
      <div className="absolute inset-0 bg-[url(/images/landing-mobile.webp)] bg-cover bg-center opacity-70 motion-safe:hidden sm:hidden" />
      <video autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover opacity-70 motion-reduce:hidden sm:hidden">
        <source src="/videos/landing-mobile.webm" type="video/webm" media="(max-width: 639px)" />
        <source src="/videos/landing-mobile.mp4" type="video/mp4" media="(max-width: 639px)" />
      </video>

      {/* 데스크톱은 어둡게 깔고 마우스 주변만 밝힌다 */}
      <div className="absolute inset-0 hidden bg-[url(/images/landing.webp)] bg-cover bg-center opacity-10 sm:block" />

      <motion.div
        className="absolute inset-0 z-10 hidden sm:block"
        style={{
          WebkitMaskImage: maskImage,
          maskImage: maskImage
        }}
      >
        <img src="/images/landing.webp" alt="검은 배경에 네온 초록색 윤곽선으로 그려진 키보드 자판 이미지" className="absolute inset-0 h-full w-full object-cover" />
      </motion.div>

      {/* 스포트라이트(z-10)까지 덮어야 다음 섹션과의 경계가 보이지 않는다 */}
      <div className="via-surface-base/50 to-surface-base absolute inset-0 z-20 bg-linear-to-b from-transparent via-80% to-96%" />
    </div>
  );
};
