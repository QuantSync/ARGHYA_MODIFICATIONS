'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SwipeAdSlide {
  src: string;
  alt: string;
  href: string;
  title: string;
}

const COMBO_SWIPE_SLIDES: SwipeAdSlide[] = [
  {
    src: '/images/swiping_banners/combo_ad_1.png',
    alt: 'Shop Perfect Combos — Hot Deals',
    href: '/products?category=HotDeals',
    title: 'Shop Perfect Combos — Hot Deals',
  },
  {
    src: '/images/swiping_banners/combo_ad_2.png',
    alt: 'Ultimate Combo Sale Under ₹399 — Hot Deals',
    href: '/products?category=HotDeals',
    title: 'Ultimate Combo Sale Under ₹399 — Hot Deals',
  },
  {
    src: '/images/swiping_banners/combo_ad_3.png',
    alt: 'Choose The Combo Save 60% — Hot Deals',
    href: '/products?category=HotDeals',
    title: 'Choose The Combo Save 60% — Hot Deals',
  },
  {
    src: '/images/swiping_banners/combo_ad_4.png',
    alt: 'Continue Shopping Combo — Hot Deals',
    href: '/products?category=HotDeals',
    title: 'Continue Shopping Combo — Hot Deals',
  },
];

interface ComboSwipeBannerProps {
  intervalMs?: number;
}

export const ComboSwipeBanner: React.FC<ComboSwipeBannerProps> = ({
  intervalMs = 3500,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const router = useRouter();
  const totalSlides = COMBO_SWIPE_SLIDES.length;

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (totalSlides <= 1 || isPaused || isDragging) return;
    const timer = setInterval(goToNext, intervalMs);
    return () => clearInterval(timer);
  }, [totalSlides, isPaused, isDragging, intervalMs, goToNext]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only respond to primary mouse button or touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerStartXRef.current = e.clientX;
    didDragRef.current = false;
    setIsDragging(true);
    setDragOffsetPx(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerStartXRef.current === null) return;
    const deltaX = e.clientX - pointerStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      didDragRef.current = true;
    }
    setDragOffsetPx(deltaX);
  };

  const finishDrag = () => {
    if (!isDragging) return;
    const swipeThreshold = 45;
    if (dragOffsetPx <= -swipeThreshold) {
      goToNext();
    } else if (dragOffsetPx >= swipeThreshold) {
      goToPrev();
    }
    pointerStartXRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const handleSlideClick = (href: string) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    router.push(href);
  };

  return (
    <div
      className="w-full max-w-xl sm:max-w-2xl mx-auto select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        finishDrag();
      }}
    >
      <div className="relative group">
        {/* Swiping / Sliding Viewport */}
        <div
          className="relative w-full aspect-[2366/1732] rounded-xl sm:rounded-2xl overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing drop-shadow-xl"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          <div
            className={`flex w-full h-full ${
              isDragging
                ? 'transition-none'
                : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
            }`}
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffsetPx}px))`,
            }}
          >
            {COMBO_SWIPE_SLIDES.map((slide, idx) => (
              <div
                key={slide.src}
                onClick={() => handleSlideClick(slide.href)}
                className="w-full h-full shrink-0 relative cursor-pointer"
                title={slide.title}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={2366}
                  height={1732}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className="block w-full h-full object-contain select-none pointer-events-none"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Left / Right Slide Controls */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goToPrev();
          }}
          aria-label="Previous combo banner"
          className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/55 sm:bg-neutral-900/90 text-white hover:bg-black active:scale-95 transition-all shadow-md cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goToNext();
          }}
          aria-label="Next combo banner"
          className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/55 sm:bg-neutral-900/90 text-white hover:bg-black active:scale-95 transition-all shadow-md cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {COMBO_SWIPE_SLIDES.map((slide, idx) => (
          <button
            key={`combo-dot-${slide.src}`}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Show combo banner ${idx + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              currentIndex === idx
                ? 'w-7 h-2 bg-neutral-900 dark:bg-white'
                : 'w-2 h-2 bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ComboSwipeBanner;
