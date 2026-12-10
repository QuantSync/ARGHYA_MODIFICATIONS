'use client';

/**
 * ViewToggle — Rectangular with rounded corners slider toggle for switching between
 * Horizontal (grid) and Vertical (card) product views.
 *
 * Theme: premium high-contrast monochrome with backdrop blur.
 * Accessibility: role="tablist", keyboard arrow-key navigation, visible focus ring.
 */

import React, { useEffect, useRef, useState } from 'react';
import { LucideIcon, LayoutGrid, Rows3 } from 'lucide-react';

export type ViewMode = 'horizontal' | 'vertical';

interface ViewToggleProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

const OPTIONS: { mode: ViewMode; label: string; icon: LucideIcon }[] = [
  { mode: 'horizontal', label: 'HORIZONTAL VIEW', icon: LayoutGrid },
  { mode: 'vertical',   label: 'VERTICAL VIEW',   icon: Rows3 },
];

export const ViewToggle: React.FC<ViewToggleProps> = ({ viewMode, onChange }) => {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Vertical view is temporarily disabled; keep active thumb locked to Horizontal View.
  const effectiveMode: ViewMode = viewMode === 'vertical' ? 'horizontal' : viewMode;
  const activeIdx = effectiveMode === 'horizontal' ? 0 : 1;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerComingSoon = () => {
    setShowComingSoon(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setShowComingSoon(false);
    }, 3500);
  };

  const handleSelect = (mode: ViewMode) => {
    if (mode === 'vertical') {
      triggerComingSoon();
      return;
    }
    setShowComingSoon(false);
    onChange(mode);
  };

  const handleKeyDown = (e: React.KeyboardEvent, mode: ViewMode) => {
    if (e.key === 'ArrowRight' && mode === 'horizontal') {
      e.preventDefault();
      triggerComingSoon();
    }
    if (e.key === 'ArrowLeft' && mode === 'vertical') {
      e.preventDefault();
      handleSelect('horizontal');
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelect(mode);
    }
  };

  return (
    <div className="relative flex justify-center my-6">
      {/* Outer container — rectangular in shape with rounded corners */}
      <div
        role="tablist"
        aria-label="Product view mode"
        className="relative inline-flex items-center p-1.5 rounded-2xl select-none border border-neutral-700/50 shadow-xl"
        style={{
          background: 'rgba(28, 28, 28, 0.88)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.28)',
        }}
      >
        {/* Sliding thumb — rectangular in shape with rounded corners */}
        <div
          aria-hidden="true"
          className="absolute top-1.5 bottom-1.5 rounded-xl bg-white shadow-md"
          style={{
            width: 'calc(50% - 6px)',
            left: activeIdx === 0 ? '6px' : 'calc(50%)',
            transition: 'left 280ms cubic-bezier(0.16, 1, 0.3, 1)',
            pointerEvents: 'none',
          }}
        />

        {OPTIONS.map(({ mode, label, icon: Icon }) => {
          const isVerticalDisabled = mode === 'vertical';
          const isActive = !isVerticalDisabled && effectiveMode === mode;
          return (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-disabled={isVerticalDisabled || undefined}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleSelect(mode)}
              onKeyDown={(e) => handleKeyDown(e, mode)}
              title={isVerticalDisabled ? 'Vertical View — Coming Soon' : label}
              className={`
                relative z-10 flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl
                text-[11px] sm:text-xs font-bold uppercase tracking-wider
                transition-all duration-200
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
                ${
                  isVerticalDisabled
                    ? 'text-neutral-400 opacity-60 blur-[1.5px] cursor-not-allowed font-medium'
                    : isActive
                    ? 'text-black font-extrabold cursor-pointer'
                    : 'text-neutral-400 hover:text-white font-medium cursor-pointer'
                }
              `}
            >
              <Icon size={14} className={isActive ? 'text-black' : 'text-neutral-400'} />
              <span className="hidden sm:inline whitespace-nowrap">{label}</span>
              <span className="sm:hidden whitespace-nowrap">{mode === 'horizontal' ? 'Horizontal' : 'Vertical'}</span>
            </button>
          );
        })}
      </div>

      {showComingSoon && (
        <div
          role="status"
          aria-live="polite"
          className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black border border-neutral-700/60 dark:border-neutral-300 shadow-lg text-[11px] sm:text-xs font-bold uppercase tracking-widest whitespace-nowrap"
        >
          Vertical View — Coming Soon
        </div>
      )}
    </div>
  );
};
