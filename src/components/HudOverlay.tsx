interface HudOverlayProps {
  scrollProgress: number;
  isReady: boolean;
}

export function HudOverlay({ scrollProgress, isReady }: HudOverlayProps) {
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  const percent = Math.round(clamped * 100);
  const formattedPercent = `${String(percent).padStart(2, '0')}%`;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-20 transition-opacity duration-700 ${
        isReady ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Top-Left Monogram */}
      <div className="fixed top-6 left-6 sm:top-8 sm:left-8">
        <span
          className="font-display select-none text-xs font-bold tracking-[0.22em] text-[#F8FAFC] sm:text-sm"
          style={{ opacity: 0.75 }}
        >
          K &bull; XVIII
        </span>
      </div>

      {/* Right-Edge Scroll Spine */}
      <div
        aria-label={`Scroll progress ${formattedPercent}`}
        className="fixed top-1/2 right-[24px] flex -translate-y-1/2 flex-col items-center gap-3"
      >
        <div className="relative h-[120px] w-[2px] overflow-hidden bg-white/15">
          <div
            className="absolute top-0 left-0 w-full bg-[#F59E0B] shadow-[0_0_10px_rgba(245,158,11,0.65)]"
            style={{ height: `${clamped * 100}%` }}
          />
        </div>
        <span className="font-ui text-[10px] font-medium tracking-[0.18em] text-[#F8FAFC]/80 tabular-nums">
          {formattedPercent}
        </span>
      </div>
    </div>
  );
}
