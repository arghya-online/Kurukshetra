import { forwardRef } from 'react';

interface PreloaderProps {
  progress: number;
  loadedCount: number;
  totalCount: number;
}

export const Preloader = forwardRef<HTMLDivElement, PreloaderProps>(
  function Preloader({ progress, loadedCount, totalCount }, ref) {
    const clamped = Math.max(0, Math.min(100, Math.round(progress)));

    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        aria-label={`Loading Kurukshetra experience: ${clamped}%`}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070709]/92 px-6 backdrop-blur-md"
      >
        <div className="flex w-full max-w-md flex-col items-center text-center">
          <span className="font-ui mb-4 text-[10px] font-medium uppercase tracking-[0.42em] text-[#F59E0B]/85">
            K &bull; XVIII
          </span>

          <h1 className="font-display gold-gradient-text text-lg font-black uppercase sm:text-2xl">
            AWAKENING THE EPIC
          </h1>

          {/* 2px Metallic-Gold Progress Bar */}
          <div className="mt-8 h-[2px] w-full overflow-hidden bg-white/10">
            <div
              className="gold-metallic-bg h-full transition-[width] duration-150 ease-out"
              style={{ width: `${clamped}%` }}
            />
          </div>

          <div className="font-ui mt-3 flex w-full items-center justify-between text-[11px] font-normal tracking-[0.26em] text-[#94A3B8]">
            <span>{totalCount > 0 ? `${loadedCount} / ${totalCount} FRAMES` : 'INITIALIZING'}</span>
            <span className="tabular-nums text-[#FDE68A]">{String(clamped).padStart(2, '0')}%</span>
          </div>
        </div>
      </div>
    );
  },
);
