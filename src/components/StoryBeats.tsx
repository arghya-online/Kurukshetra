import type { RefObject } from 'react';
import { CHAPTERS } from '../types/frames';

interface StoryBeatsProps {
  beat1IntroRef: RefObject<HTMLDivElement | null>;
  beat1ScrollRef: RefObject<HTMLDivElement | null>;
  beat2Ref: RefObject<HTMLElement | null>;
  beat3Ref: RefObject<HTMLElement | null>;
  beat4Ref: RefObject<HTMLDivElement | null>;
  activeChapterId: string;
  onReplay: () => void;
  onJumpToChapter: (progress: number) => void;
}

export function StoryBeats({
  beat1IntroRef,
  beat1ScrollRef,
  beat2Ref,
  beat3Ref,
  beat4Ref,
  activeChapterId,
  onReplay,
  onJumpToChapter,
}: StoryBeatsProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* Seamless atmospheric edge scrims (no hard edges or boxes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#070709]/80 via-[#070709]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#070709]/88 via-[#070709]/40 to-transparent"
      />

      {/* BEAT 1: 0% - 20% Scroll — Top-Center (Krishna descends in golden light) */}
      <div
        ref={beat1ScrollRef}
        className="pointer-events-none absolute inset-0"
        style={{ willChange: 'transform, opacity, filter' }}
      >
        <div
          ref={beat1IntroRef}
          className="relative h-full w-full opacity-0"
          style={{ willChange: 'transform, opacity, filter' }}
        >
          <header
            className="absolute left-1/2 flex w-[90%] max-w-3xl -translate-x-1/2 flex-col items-center text-center"
            style={{ top: '10%' }}
          >
            <p className="font-ui cinematic-text-shadow text-[11px] font-semibold uppercase tracking-[0.35em] text-[#F59E0B]">
              CHAPTER I &bull; THE STILLNESS BEFORE THE STORM
            </p>
            <h1
              className="font-display cinematic-text-shadow mt-3 font-black uppercase text-[#F8FAFC]"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3.25rem)', lineHeight: 1.12 }}
            >
              THE DIVINE ARCHITECT
            </h1>
            <p
              className="font-poetic cinematic-text-shadow mt-4 font-semibold italic text-[#FDE68A]"
              style={{ fontSize: 'clamp(1.15rem, 1.8vw, 1.45rem)', lineHeight: 1.35 }}
            >
              &ldquo;Karmanye vadhikaraste ma phaleshu kadachana&rdquo;
            </p>
            <p
              className="font-ui cinematic-text-shadow mt-2.5 max-w-xl font-light text-[#F8FAFC]/90"
              style={{ fontSize: '0.95rem', lineHeight: 1.65 }}
            >
              Your right is to action alone, never to its fruits. Suspended between mortal fury and
              eternal dharma, the charioteer descends as the horizon ignites.
            </p>
          </header>

          {/* Bottom Cue */}
          <div className="absolute bottom-[7%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
            <div
              aria-hidden="true"
              className="animate-pulse-hairline h-11 w-[1px] bg-gradient-to-b from-[#FDE68A] via-[#F59E0B] to-transparent"
            />
            <span className="font-ui cinematic-text-shadow text-[10px] font-medium uppercase tracking-[0.34em] text-[#FDE68A]/90">
              SCROLL TO DESCEND
            </span>
          </div>
        </div>
      </div>

      {/* BEAT 2: 24% - 52% Scroll — Left Floating Editorial Typography (Krishna on battlefield) */}
      <div className="pointer-events-none absolute bottom-[10%] left-1/2 w-[calc(100%-2.5rem)] max-w-[460px] -translate-x-1/2 md:top-1/2 md:bottom-auto md:left-[6%] md:w-full md:translate-x-0 md:-translate-y-1/2">
        <article
          ref={beat2Ref}
          className="pointer-events-none invisible text-center opacity-0 md:text-left"
          style={{ willChange: 'transform, opacity, filter' }}
        >
          <p className="font-ui cinematic-text-shadow text-[11px] font-semibold uppercase tracking-[0.35em] text-[#F59E0B]">
            CHAPTER II &bull; THE CONVERGENCE
          </p>
          <h2
            className="font-display cinematic-text-shadow mt-2.5 font-bold uppercase text-[#F8FAFC]"
            style={{ fontSize: 'clamp(1.45rem, 2.3vw, 2.1rem)', lineHeight: 1.18 }}
          >
            EIGHTEEN DAYS OF DESTINY
          </h2>
          <p
            className="font-poetic cinematic-text-shadow mt-3.5 font-semibold italic text-[#FDE68A]"
            style={{ fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)', lineHeight: 1.35 }}
          >
            &ldquo;Sukha-duhkhe same kritva, tatah yuddhaya yujyasva&rdquo;
          </p>
          <p
            className="font-ui cinematic-text-shadow mt-2.5 font-light text-[#F8FAFC]/90"
            style={{ fontSize: '0.95rem', lineHeight: 1.7 }}
          >
            Stand equal in triumph and sorrow, untouched by fear or reward. Across the ash-swept
            plains of Kurukshetra, every arrow loosed becomes a test of duty.
          </p>
        </article>
      </div>

      {/* BEAT 3: 56% - 80% Scroll — Right Floating Editorial Typography (Sudarshana Chakra) */}
      <div className="pointer-events-none absolute right-auto bottom-[10%] left-1/2 w-[calc(100%-2.5rem)] max-w-[460px] -translate-x-1/2 md:top-1/2 md:right-[6%] md:bottom-auto md:left-auto md:w-full md:translate-x-0 md:-translate-y-1/2">
        <article
          ref={beat3Ref}
          className="pointer-events-none invisible text-center opacity-0 md:text-right"
          style={{ willChange: 'transform, opacity, filter' }}
        >
          <p className="font-ui cinematic-text-shadow text-[11px] font-semibold uppercase tracking-[0.35em] text-[#F59E0B]">
            CHAPTER III &bull; SUDARSHANA
          </p>
          <h2
            className="font-display cinematic-text-shadow mt-2.5 font-bold uppercase text-[#F8FAFC]"
            style={{ fontSize: 'clamp(1.45rem, 2.3vw, 2.1rem)', lineHeight: 1.18 }}
          >
            THE WHEEL OF ETERNAL TIME
          </h2>
          <p
            className="font-poetic cinematic-text-shadow mt-3.5 font-semibold italic text-[#FDE68A]"
            style={{ fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)', lineHeight: 1.35 }}
          >
            &ldquo;Kalo &rsquo;smi loka-kshaya-krit pravriddho&rdquo;
          </p>
          <p
            className="font-ui cinematic-text-shadow mt-2.5 font-light text-[#F8FAFC]/90"
            style={{ fontSize: '0.95rem', lineHeight: 1.7 }}
          >
            I am Time itself, the mighty destroyer and renewer of worlds. When darkness clouds
            righteousness, the celestial Chakra turns&mdash;illuminating truth through fire and
            devotion.
          </p>
        </article>
      </div>

      {/* BEAT 4: 84% - 100% Scroll — Bottom Floating Verse & Controls (No Box, Upper-Center Clear) */}
      <div className="pointer-events-none absolute bottom-[5%] left-1/2 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2">
        <div
          ref={beat4Ref}
          className="pointer-events-auto invisible flex w-full flex-col items-center text-center opacity-0"
          style={{ willChange: 'transform, opacity, filter' }}
        >
          <blockquote
            className="font-poetic cinematic-text-shadow font-semibold italic text-[#FDE68A]"
            style={{ fontSize: 'clamp(1.15rem, 2.1vw, 1.45rem)', lineHeight: 1.3 }}
          >
            &ldquo;Yada Yada Hi Dharmasya Glanir Bhavati Bharata&rdquo;
          </blockquote>
          <p
            className="font-ui cinematic-text-shadow mt-1.5 max-w-xl font-light text-[#F8FAFC]/88"
            style={{ fontSize: '0.88rem', lineHeight: 1.55 }}
          >
            Whenever righteousness falters and darkness rises, I manifest across the ages to
            restore eternal balance.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onReplay}
              className="gold-metallic-bg font-ui cursor-pointer rounded-xs px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#070709] shadow-[0_0_24px_rgba(245,158,11,0.35)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
            >
              REPLAY JOURNEY
            </button>
          </div>

          {/* Clickable Chapter Jump Pills */}
          <nav
            aria-label="Chapter navigation"
            className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5"
          >
            {CHAPTERS.map((chapter, idx) => {
              const isActive = activeChapterId === chapter.id;
              return (
                <div key={chapter.id} className="flex items-center gap-1.5 sm:gap-2.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[10px] text-[#94A3B8]/50">
                      |
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onJumpToChapter(chapter.progress)}
                    className={`font-ui cinematic-text-shadow cursor-pointer rounded-xs px-2 py-1 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#F59E0B] ${
                      isActive
                        ? 'text-[#FDE68A] underline decoration-[#F59E0B]/70 underline-offset-4'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {chapter.label}
                  </button>
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
