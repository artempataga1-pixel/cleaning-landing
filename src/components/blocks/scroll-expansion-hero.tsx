'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface ScrollExpandMediaProps {
  mediaSrc?: string;
  mediaSrcs?: string[];
  bgImageSrc: string;
  title?: string;
  subtitle?: string;
  scrollToExpand?: string;
  children?: ReactNode;
}

function getImageOpacity(index: number, total: number, progress: number): number {
  if (total === 1) return 1;
  const t    = progress * (total - 1);
  const dist = Math.abs(t - index);
  return Math.max(0, Math.min(1, 1 - (dist - 0.3) / 0.4));
}

export default function ScrollExpandMedia({
  mediaSrc,
  mediaSrcs,
  bgImageSrc,
  title,
  subtitle,
  scrollToExpand,
  children,
}: ScrollExpandMediaProps) {
  const images: string[] =
    mediaSrcs?.length ? mediaSrcs : mediaSrc ? [mediaSrc] : [];

  const scrollMV       = useMotionValue(0);
  const progressRef    = useRef(0);
  const expandedRef    = useRef(false);
  const touchStartY    = useRef(0);
  const isMobileRef    = useRef(false);

  const [showContent, setShowContent] = useState(false);

  // ── Derived values (GPU-only, no React re-render) ─────────────────────────

  const bgOpacity = useTransform(scrollMV, [0, 0.85], [1, 0]);

  const mediaW = useTransform(scrollMV, (v) =>
    300 + v * (isMobileRef.current ? 700 : 1300)
  );
  const mediaH = useTransform(scrollMV, (v) =>
    420 + v * (isMobileRef.current ? 220 : 380)
  );

  // MotionValue<string> — CSS transform, поддерживается framer-motion напрямую
  const spreadVw = isMobileRef.current ? 160 : 130;
  const titleLeft  = useTransform(scrollMV, (v) => `translateX(-${v * spreadVw}vw)`);
  const titleRight = useTransform(scrollMV, (v) => `translateX(${v  * spreadVw}vw)`);
  const hintLeft   = useTransform(scrollMV, (v) => `translateX(-${v * spreadVw}vw)`);
  const hintRight  = useTransform(scrollMV, (v) => `translateX(${v  * spreadVw}vw)`);

  const hintOpacity    = useTransform(scrollMV, [0, 0.35], [1, 0]);
  const overlayOpacity = useTransform(scrollMV, [0, 1], [0.35, 0]);

  const imageOpacities = images.map((_, i) =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useTransform(scrollMV, (v) => getImageOpacity(i, images.length, v))
  );

  // ── Progress updater (не вызывает setState) ────────────────────────────────
  const update = (delta: number) => {
    const next = Math.min(Math.max(progressRef.current + delta, 0), 1);
    progressRef.current = next;
    scrollMV.set(next);
    if (next >= 1 && !expandedRef.current) {
      expandedRef.current = true;
      setShowContent(true);
    }
  };

  // ── Event listeners ────────────────────────────────────────────────────────
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (expandedRef.current && e.deltaY < 0 && window.scrollY <= 5) {
        expandedRef.current = false;
        e.preventDefault();
        return;
      }
      if (!expandedRef.current) {
        e.preventDefault();
        update(e.deltaY * 0.001);
      }
    };

    const onScroll   = () => { if (!expandedRef.current) window.scrollTo(0, 0); };
    const onTouchStart = (e: TouchEvent) => { touchStartY.current = e.touches[0].clientY; };
    const onTouchMove  = (e: TouchEvent) => {
      const delta = touchStartY.current - e.touches[0].clientY;
      if (expandedRef.current && delta < -20 && window.scrollY <= 5) {
        expandedRef.current = false;
        e.preventDefault();
        return;
      }
      if (!expandedRef.current) {
        e.preventDefault();
        update(delta * (delta < 0 ? 0.008 : 0.005));
        touchStartY.current = e.touches[0].clientY;
      }
    };
    const onTouchEnd = () => { touchStartY.current = 0; };

    window.addEventListener('wheel',      onWheel,      { passive: false });
    window.addEventListener('scroll',     onScroll);
    window.addEventListener('touchstart', onTouchStart, { passive: false });
    window.addEventListener('touchmove',  onTouchMove,  { passive: false });
    window.addEventListener('touchend',   onTouchEnd);
    return () => {
      window.removeEventListener('wheel',      onWheel);
      window.removeEventListener('scroll',     onScroll);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove',  onTouchMove);
      window.removeEventListener('touchend',   onTouchEnd);
    };
  }, []);

  useEffect(() => {
    const check = () => { isMobileRef.current = window.innerWidth < 768; };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const firstWord   = title?.split(' ')[0] ?? '';
  const restOfTitle = title?.split(' ').slice(1).join(' ') ?? '';

  const shadowText = '0 2px 6px rgba(0,0,0,0.8), 0 4px 24px rgba(0,0,0,0.6)';
  const titleShadow = '0 2px 30px rgba(255,255,255,1), 0 0 60px rgba(255,255,255,0.8)';

  return (
    <div className='overflow-x-hidden'>
      <section className='relative flex flex-col items-center justify-start min-h-[100dvh]'>
        <div className='relative w-full flex flex-col items-center min-h-[100dvh]'>

          {/* Background */}
          <motion.div
            className='absolute inset-0 z-0 h-full'
            style={{ opacity: bgOpacity, willChange: 'opacity' }}
          >
            <Image
              src={bgImageSrc}
              alt='Background'
              width={1920}
              height={1080}
              className='w-screen h-screen object-cover object-center'
              priority
            />
            <div className='absolute inset-0 bg-white/45' />
          </motion.div>

          <div className='container mx-auto flex flex-col items-center justify-start relative z-10'>
            <div className='flex flex-col items-center justify-center w-full h-[100dvh] relative'>

              {/* Expanding card */}
              <motion.div
                className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-3xl overflow-hidden'
                style={{
                  width:     mediaW,
                  height:    mediaH,
                  maxWidth:  '95vw',
                  maxHeight: '87vh',
                  boxShadow: '0 30px 80px rgba(30,58,95,0.18)',
                  willChange: 'width, height',
                }}
              >
                {images.map((src, i) => (
                  <motion.div
                    key={src}
                    className='absolute inset-0'
                    style={{ opacity: imageOpacities[i], willChange: 'opacity' }}
                  >
                    <Image
                      src={src}
                      alt={`Клининг ${i + 1}`}
                      fill
                      className='object-cover object-center'
                      priority={i === 0}
                    />
                  </motion.div>
                ))}
                <motion.div
                  className='absolute inset-0 bg-black/30'
                  style={{ opacity: overlayOpacity }}
                />
              </motion.div>

              {/* Subtitle / scroll hint */}
              <motion.div
                className='flex flex-col items-center relative z-10 mt-4 gap-1.5'
                style={{ opacity: hintOpacity, willChange: 'opacity' }}
              >
                {subtitle && (
                  <motion.p
                    className='text-xs sm:text-base tracking-[0.2em] uppercase font-semibold'
                    style={{
                      transform: hintLeft,
                      color: '#FFFFFF',
                      textShadow: shadowText,
                      willChange: 'transform',
                    }}
                  >
                    {subtitle}
                  </motion.p>
                )}
                {scrollToExpand && (
                  <motion.p
                    className='text-xs sm:text-sm tracking-widest font-medium'
                    style={{
                      transform: hintRight,
                      color: '#FFFFFF',
                      textShadow: shadowText,
                      willChange: 'transform',
                    }}
                  >
                    {scrollToExpand}
                  </motion.p>
                )}
              </motion.div>

              {/* Title */}
              <div className='flex flex-col items-center justify-center gap-2 w-full relative z-10'>
                <motion.h1
                  className='font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none select-none'
                  style={{
                    transform: titleLeft,
                    color: '#040D1C',
                    textShadow: titleShadow,
                    willChange: 'transform',
                  }}
                >
                  {firstWord}
                </motion.h1>
                <motion.h1
                  className='font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold italic tracking-tight leading-none select-none'
                  style={{
                    transform: titleRight,
                    color: '#040D1C',
                    textShadow: titleShadow,
                    willChange: 'transform',
                  }}
                >
                  {restOfTitle}
                </motion.h1>
              </div>

            </div>

            {/* Content */}
            <motion.section
              className='flex flex-col w-full px-4 sm:px-8 py-8 sm:py-12 md:px-16 lg:py-24'
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.8 }}
            >
              {children}
            </motion.section>
          </div>
        </div>
      </section>
    </div>
  );
}
