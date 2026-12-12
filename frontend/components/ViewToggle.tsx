'use client';

/**
 * ViewToggle — Displays the active Horizontal (grid) product view control.
 *
 * Theme: premium high-contrast monochrome with backdrop blur.
 */

import React from 'react';
import { LayoutGrid } from 'lucide-react';

export type ViewMode = 'horizontal' | 'vertical';

interface ViewToggleProps {
  viewMode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export const ViewToggle: React.FC<ViewToggleProps> = ({ onChange }) => {
  return (
    <div className="flex justify-center my-6">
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
        <button
          type="button"
          role="tab"
          aria-selected={true}
          onClick={() => onChange('horizontal')}
          className="relative z-10 flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl bg-white text-black shadow-md text-[11px] sm:text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <LayoutGrid size={14} className="text-black" />
          <span className="hidden sm:inline whitespace-nowrap">HORIZONTAL VIEW</span>
          <span className="sm:hidden whitespace-nowrap">Horizontal</span>
        </button>
      </div>
    </div>
  );
};
