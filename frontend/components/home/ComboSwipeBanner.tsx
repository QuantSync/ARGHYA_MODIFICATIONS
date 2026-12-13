'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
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

// Three copies allow seamless infinite sliding in both directions while keeping
// the active card centered on mobile with previous/next card edges peeking.
const MOBILE_CIRCULAR_SLIDES: SwipeAdSlide[] = [
  ...COMBO_SWIPE_SLIDES,
  ...COMBO_SWIPE_SLIDES,
  ...COMBO_SWIPE_SLIDES,
];
const BASE_OFFSET = COMBO_SWIPE_SLIDES.length; // 4

interface ComboSwipeBannerProps {
  intervalMs?: number;
}

export const ComboSwipeBanner: React.FC<ComboSwipeBannerProps> = ({
  intervalMs = 3500,
}) => {
  const [trackIndex, setTrackIndex] = useState(BASE_OFFSET);
  const [isResetting, setIsResetting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  const totalSlides = COMBO_SWIPE_SLIDES.length;
  const activeDotIndex = ((trackIndex % totalSlides) + totalSlides) % totalSlides;

  const normalizeTrackIfNeeded = useCallback((idx: number) => {
    if (idx >= BASE_OFFSET && idx < BASE_OFFSET * 2) return;
    const normalized = BASE_OFFSET + (((idx % totalSlides) + totalSlides) % totalSlides);
    setIsResetting(true);
    setTrackIndex(normalized);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsResetting(false);
      });
    });
  }, [totalSlides]);

  const goToNext = useCallback(() => {
    setTrackIndex((prev) => {
      if (prev >= BASE_OFFSET * 2 + totalSlides - 1) return BASE_OFFSET;
      return prev + 1;
    });
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setTrackIndex((prev) => {
      if (prev <= 0) return BASE_OFFSET + totalSlides - 1;
      return prev - 1;
    });
  }, [totalSlides]);

  useEffect(() => {
    if (totalSlides <= 1 || isPaused || isDragging) return;
    const timer = setInterval(goToNext, intervalMs);
    return () => clearInterval(timer);
  }, [totalSlides, isPaused, isDragging, intervalMs, goToNext]);

  // Fallback normalization if transitionEnd does not fire (e.g. background tab)
  useEffect(() => {
    if (trackIndex >= BASE_OFFSET && trackIndex < BASE_OFFSET * 2) return;
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      normalizeTrackIfNeeded(trackIndex);
    }, 560);
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, [trackIndex, normalizeTrackIfNeeded]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
    const swipeThreshold = 40;
    if (dragOffsetPx <= -swipeThreshold) {
      goToNext();
    } else if (dragOffsetPx >= swipeThreshold) {
      goToPrev();
    }
    pointerStartXRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const handleMobileSlideClick = (idxInTrack: number, href: string) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    // Tapping a peeking side card slides it smoothly to center; tapping centered card opens link
    if (idxInTrack !== trackIndex) {
      setTrackIndex(idxInTrack);
      return;
    }
    router.push(href);
  };

  return (
    <div className="w-full select-none">
      {/* ═══════════════════════════════════════════════════════════════════════
          1. MOBILE VIEW (< md): Centered active card + peeking prev/next edges
          ═══════════════════════════════════════════════════════════════════════ */}
      <div
        className="md:hidden w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          finishDrag();
        }}
      >
        <div
          className="relative w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing py-1"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          {/* Card slot width = 78%; left offset = (100% - 78%)/2 = 11% keeps active card centered
              while 11% of the previous card and 11% of the next card remain visible on both edges */}
          <div
            onTransitionEnd={() => normalizeTrackIfNeeded(trackIndex)}
            className={`flex w-full items-center ${
              isDragging || isResetting
                ? 'transition-none'
                : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
            }`}
            style={{
              transform: `translateX(calc(11% - ${trackIndex * 78}% + ${dragOffsetPx}px))`,
            }}
          >
            {MOBILE_CIRCULAR_SLIDES.map((slide, idx) => {
              const isCentered = idx === trackIndex;
              return (
                <div
                  key={`${slide.src}-m-${idx}`}
                  onClick={() => handleMobileSlideClick(idx, slide.href)}
                  className="w-[78%] shrink-0 px-1.5 cursor-pointer"
                  title={slide.title}
                >
                  <div
                    className={`relative w-full aspect-[2366/1732] rounded-xl overflow-hidden transition-all duration-500 ${
                      isCentered
                        ? 'scale-100 opacity-100 drop-shadow-xl'
                        : 'scale-[0.93] opacity-75'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      width={2366}
                      height={1732}
                      decoding="async"
                      fetchPriority={idx === BASE_OFFSET ? 'high' : 'auto'}
                      className="block w-full h-full object-contain select-none pointer-events-none"
                      draggable={false}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Quick Arrow Controls */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToPrev();
            }}
            aria-label="Previous combo banner"
            className="absolute left-1.5 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full bg-black/55 text-white hover:bg-black active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Next combo banner"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full bg-black/55 text-white hover:bg-black active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Mobile Dot Indicators */}
        <div className="flex items-center justify-center gap-2 mt-3">
          {COMBO_SWIPE_SLIDES.map((slide, idx) => (
            <button
              key={`combo-dot-${slide.src}`}
              type="button"
              onClick={() => setTrackIndex(BASE_OFFSET + idx)}
              aria-label={`Show combo banner ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeDotIndex === idx
                  ? 'w-7 h-2 bg-neutral-900 dark:bg-white'
                  : 'w-2 h-2 bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-500'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          2. LAPTOP / DESKTOP VIEW (>= md): All 4 cards visible left-end to right-end
          ═══════════════════════════════════════════════════════════════════════ */}
      <div className="hidden md:grid md:grid-cols-4 gap-3 lg:gap-4 w-full">
        {COMBO_SWIPE_SLIDES.map((slide, idx) => (
          <Link
            key={slide.src}
            href={slide.href}
            title={slide.title}
            className="group relative block w-full aspect-[2366/1732] rounded-xl lg:rounded-2xl overflow-hidden drop-shadow-md hover:drop-shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={2366}
              height={1732}
              decoding="async"
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              className="block w-full h-full object-contain select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              draggable={false}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ComboSwipeBanner;
