
import React from 'react';
import { AppTheme } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  theme: AppTheme;
}

// Lightweight Inline SVG Components for Theme
const PalmTree = ({ className, style }: { className?: string, style?: React.CSSProperties }) => (
  <svg viewBox="0 0 100 120" className={className} style={style} fill="currentColor">
    <path d="M48 120 Q50 80 52 40 M52 40 L30 35 M52 40 L74 35 M52 40 L25 55 M52 40 L79 55 M52 40 L40 20 M52 40 L64 20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M52 40 C35 30 15 45 10 65 M52 40 C70 30 90 45 95 65 M52 40 C40 10 60 10 52 40 M52 40 C30 15 10 25 5 45 M52 40 C75 15 95 25 98 45" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
  </svg>
);

const Camel = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 60" className={className} fill="currentColor">
    <path d="M10 45 C15 40 25 40 30 45 L40 45 C45 35 55 35 60 45 L80 45 C85 30 95 30 100 40 L100 45 L0 45 Z" opacity="0" />
    <path d="M15 50 L20 50 M35 50 L40 50 M55 50 L60 50 M75 50 L80 50" stroke="currentColor" strokeWidth="2" />
    <path d="M20 50 L25 35 C25 25 45 20 55 30 C65 20 85 25 85 35 L90 50" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M85 35 C90 35 95 25 95 15 C95 10 90 5 85 10" stroke="currentColor" strokeWidth="3" fill="none" />
  </svg>
);

export const Layout: React.FC<LayoutProps> = ({ children, theme }) => {
  const isRamadanTheme = theme === AppTheme.RAMADAN_ANIMATED;
  const isDark = theme === AppTheme.DARK || isRamadanTheme;

  // Static stars to maintain consistency and performance
  const stars = [
    { top: '8%', left: '12%', size: '2px', delay: '0s', dur: '4s' },
    { top: '22%', left: '42%', size: '1.5px', delay: '1s', dur: '5s' },
    { top: '12%', left: '78%', size: '2px', delay: '2s', dur: '6s' },
    { top: '32%', left: '18%', size: '1px', delay: '0.5s', dur: '4.5s' },
    { top: '42%', left: '68%', size: '1.5px', delay: '1.5s', dur: '5.5s' },
    { top: '5%', left: '52%', size: '1px', delay: '2.5s', dur: '7s' },
    { top: '28%', left: '8%', size: '1.2px', delay: '1.2s', dur: '5.2s' },
    { top: '48%', left: '88%', size: '1.8px', delay: '0.8s', dur: '4.8s' },
    { top: '15%', left: '30%', size: '1px', delay: '3s', dur: '6.5s' },
    { top: '38%', left: '55%', size: '1.4px', delay: '0.2s', dur: '4.1s' },
  ];

  return (
    <div className={`min-h-screen transition-all duration-700 no-select ${
      isRamadanTheme ? 'desert-gradient text-amber-50' : 
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-emerald-50 text-slate-900'
    }`}>
      <div className="max-w-md mx-auto min-h-screen shadow-2xl relative overflow-hidden bg-inherit">
        
        {/* Animated Background Elements for Ramadan Theme */}
        {isRamadanTheme && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Stars */}
            {stars.map((s, i) => (
              <div 
                key={i} 
                className="star" 
                style={{ 
                  top: s.top, 
                  left: s.left, 
                  width: s.size, 
                  height: s.size,
                  // @ts-ignore
                  '--delay': s.delay,
                  '--duration': s.dur
                }}
              />
            ))}

            {/* Glowing Crescent Moon */}
            <div className="absolute top-10 right-10 w-16 h-16 bg-amber-100/10 rounded-full blur-xl"></div>
            <div className="absolute top-12 right-12 w-12 h-12 bg-amber-100 rounded-full blur-[0.5px] opacity-90 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
              <div className="absolute top-0 right-3 w-10 h-10 bg-[#020617] rounded-full translate-x-1 -translate-y-1"></div>
            </div>
            
            {/* Sand Breeze Layers */}
            <div className="sand-breeze-layer" style={{ bottom: '22%', animationDuration: '12s' }}></div>
            <div className="sand-breeze-layer" style={{ bottom: '12%', animationDelay: '-7s', animationDuration: '18s' }}></div>

            {/* Desert Dunes */}
            <div className="dune dune-secondary"></div>
            <div className="dune"></div>

            {/* Moving Camel - silhouette loop */}
            <div className="absolute bottom-10 animate-camel w-20 text-amber-950/90">
              <Camel />
            </div>

            {/* Date-Palm Trees Swaying */}
            <div className="absolute bottom-0 left-[-15px] animate-sway opacity-60 w-24 h-32 text-emerald-950">
              <PalmTree />
            </div>
            <div className="absolute bottom-0 left-[25px] animate-sway opacity-30 w-16 h-24 text-emerald-900" style={{ animationDelay: '-3s', animationDuration: '10s' }}>
              <PalmTree />
            </div>
            <div className="absolute bottom-0 right-[-20px] animate-sway opacity-50 w-28 h-40 text-emerald-950" style={{ animationDelay: '-1.5s' }}>
              <PalmTree />
            </div>
            <div className="absolute bottom-0 right-[40px] animate-sway opacity-25 w-20 h-28 text-emerald-900" style={{ animationDelay: '-5s', animationDuration: '12s' }}>
              <PalmTree />
            </div>
          </div>
        )}

        {/* Content Container */}
        <div className="px-5 py-8 pb-24 h-full overflow-y-auto relative z-10 scroll-smooth">
          {children}
        </div>
      </div>
    </div>
  );
};
