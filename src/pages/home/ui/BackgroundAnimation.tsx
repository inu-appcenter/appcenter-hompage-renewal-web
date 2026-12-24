'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'motion/react';

export const BackgroundAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isEnding, setIsEnding] = useState(false);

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

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const ending = video.duration - video.currentTime < 1.0;
    setIsEnding((prev) => (prev !== ending ? ending : prev));
  }, []);

  const maskImage = useTransform([smoothX, smoothY], ([x, y]) => `radial-gradient(circle 450px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0) 100%)`);

  return (
    <div ref={containerRef} className="pointer-events-none absolute top-0 left-1/2 -z-10 h-screen w-screen -translate-x-1/2 overflow-hidden bg-black">
      <div
        className="absolute inset-0 hidden bg-cover bg-center opacity-10 sm:block"
        style={{
          backgroundImage: 'url(/images/landing.webp)'
        }}
      />

      <motion.div
        className="absolute inset-0 z-10 hidden sm:block"
        style={{
          WebkitMaskImage: maskImage,
          maskImage: maskImage
        }}
      >
        <img src="/images/landing.webp" alt="검은 배경에 네온 초록색 윤곽선으로 그려진 키보드 자판 이미지" className="absolute inset-0 h-full w-full object-cover" />
      </motion.div>

      <video ref={videoRef} poster="/images/landing.webp" autoPlay muted loop playsInline onTimeUpdate={handleTimeUpdate} className="h-full w-full object-cover sm:hidden">
        <source src="/videos/landing.webm" type="video/webm" />
        <source src="/videos/landing.mp4" type="video/mp4" />
        {/* Fallback content for unsupported browsers */}
      </video>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: isEnding ? 1 : 0 }} className="pointer-events-none absolute inset-0 bg-black" />

      {/* 스포트라이트(z-10)까지 덮어야 다음 섹션과의 경계가 보이지 않는다 */}
      <div className="via-surface-base/50 to-surface-base absolute inset-0 z-20 bg-linear-to-b from-transparent via-80% to-96%" />
    </div>
  );
};
