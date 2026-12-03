'use client';

import React from 'react';
import { useLanguage } from './LanguageContext';

interface BrandLogoProps {
  theme?: 'light' | 'dark';
  compact?: boolean;
  subtitle?: string;
}

export function BrandLogo({ theme = 'light', compact = false, subtitle }: BrandLogoProps) {
  const { isHi } = useLanguage();

  const isDark = theme === 'dark';

  return (
    <div className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
      {/* Glowing Green Leaf Emblem */}
      <div
        className={`relative shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 ${
          compact ? 'w-9 h-9' : 'w-10 h-10 sm:w-12 sm:h-12'
        } ${
          isDark
            ? 'bg-emerald-950/80 border border-emerald-400/50 shadow-[0_0_18px_rgba(52,211,153,0.45)]'
            : 'bg-[#041b36] border border-emerald-400/40 shadow-[0_0_15px_rgba(16,185,129,0.35)] group-hover:shadow-[0_0_22px_rgba(34,197,94,0.55)]'
        }`}
      >
        {/* Ambient radial green glow behind leaf */}
        <div className="absolute inset-1 rounded-lg bg-emerald-400/20 blur-sm pointer-events-none" />

        <svg
          viewBox="0 0 40 40"
          className={`${compact ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8'} relative z-10`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="leafMainGrad" x1="8" y1="32" x2="34" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="50%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#86efac" />
            </linearGradient>
            <linearGradient id="leafSubGrad" x1="10" y1="28" x2="22" y2="12" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#16a34a" />
              <stop offset="100%" stopColor="#4ade80" />
            </linearGradient>
            <filter id="leafGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#leafGlow)">
            {/* Secondary sprouting side leaf */}
            <path
              d="M17.5 27.5C12.2 26.8 8.5 22.8 8 17.5C13.5 17.2 17.6 20.5 18.2 25.5"
              fill="url(#leafSubGrad)"
            />
            {/* Main rising leaf */}
            <path
              d="M18 29C18 19.5 23.5 11.5 32.5 8.5C32.2 18.2 27 26.2 18 29Z"
              fill="url(#leafMainGrad)"
            />
            {/* Crisp luminous central leaf vein & stem */}
            <path
              d="M14 33C16.2 28.2 20.5 20.8 28.5 13.5"
              stroke="#dcfce7"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M17.8 26.2C15.5 23.6 13.4 21.6 10.8 19.8"
              stroke="#bbf7d0"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Stacked Two-Tone Text Matching Reference Image */}
      <div className={`flex flex-col min-w-0 ${isHi ? 'leading-snug py-0.5 font-hindi-display' : 'leading-none'}`}>
        <span
          className={`${
            compact ? 'text-base sm:text-lg' : isHi ? 'text-[17px] sm:text-2xl' : 'text-lg sm:text-2xl'
          } font-extrabold tracking-tight truncate ${
            isDark ? 'text-white' : 'text-[#003D7A]'
          }`}
        >
          {isHi ? 'प्रगति' : 'Pragati'}
        </span>

        <span
          className={`${
            compact ? 'text-[11px] sm:text-xs' : isHi ? 'text-[11.5px] sm:text-[15px]' : 'text-xs sm:text-[14px]'
          } font-bold tracking-tight truncate ${isHi ? 'leading-snug' : 'mt-0.5'} ${
            isDark ? 'text-emerald-400' : 'text-[#0B7D48]'
          }`}
        >
          {isHi ? 'बिज़नेस फाइनेंस' : 'Business Finance'}
        </span>

        {!compact && (
          <span
            className={`text-[9.5px] sm:text-[10.5px] font-semibold tracking-wide truncate ${isHi ? 'leading-snug' : 'mt-0.5'} ${
              isDark ? 'text-slate-300' : 'text-[#003D7A]/90'
            }`}
          >
            {subtitle || (
              <>
                <span className="sm:hidden">{isHi ? 'बिहार • DSA सेवा' : 'Bihar • DSA'}</span>
                <span className="hidden sm:inline">{isHi ? 'बिहार, भारत • पैन-बिहार DSA' : 'Bihar, India • Pan-Bihar DSA'}</span>
              </>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
