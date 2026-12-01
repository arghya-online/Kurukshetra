import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { EmberParticles } from './components/EmberParticles';
import { HudOverlay } from './components/HudOverlay';
import { Preloader } from './components/Preloader';
import { StoryBeats } from './components/StoryBeats';
import type { FrameManifest } from './types/frames';
import { drawImageCover } from './utils/canvasDraw';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function loadFrameImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function App() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const beat1IntroRef = useRef<HTMLDivElement | null>(null);
  const beat1ScrollRef = useRef<HTMLDivElement | null>(null);
  const beat2Ref = useRef<HTMLElement | null>(null);
  const beat3Ref = useRef<HTMLElement | null>(null);
  const beat4Ref = useRef<HTMLDivElement | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);

  const [manifest, setManifest] = useState<FrameManifest | null>(null);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [preloaderMounted, setPreloaderMounted] = useState<boolean>(true);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const images = imagesRef.current;
    let img = images[index];

    // Fallback to nearest cached frame if a frame is still missing
    if (!img) {
      for (let offset = 1; offset < images.length; offset++) {
        if (images[index - offset]) {
          img = images[index - offset];
          break;
        }
        if (images[index + offset]) {
          img = images[index + offset];
          break;
        }
      }
    }

    if (img) {
      drawImageCover(ctx, img, window.innerWidth, window.innerHeight);
    }
  }, []);

  // Size canvas to window.devicePixelRatio for crisp 4K/Retina rendering
  useEffect(() => {
    const syncCanvasSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      renderFrame(currentFrameRef.current);
    };

    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, [renderFrame]);

  // Initialize Lenis smooth scroll synced to gsap.ticker
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';

    const lenis = new Lenis({
      lerp: 0.07,
      smoothWheel: true,
      wheelMultiplier: 0.85,
    });

    lenis.stop();
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.overflow = '';
    };
  }, []);

  // Fetch frames.json manifest, immediately paint frame 1, and preload remaining frames
  useEffect(() => {
    let cancelled = false;

    async function loadManifestAndFrames() {
      try {
        const res = await fetch('/frames.json');
        if (!res.ok) {
          throw new Error(`Failed to load /frames.json (${res.status})`);
        }
        const data = (await res.json()) as FrameManifest;
        if (cancelled || !data.frames?.length) return;

        setManifest(data);
        imagesRef.current = new Array<HTMLImageElement | null>(data.frames.length).fill(null);

        // Immediately load & draw frame_0001.webp on mount so there is never a blank screen
        const firstImg = await loadFrameImage(data.frames[0]);
        if (cancelled) return;
        imagesRef.current[0] = firstImg;
        setLoadedCount(1);
        renderFrame(0);

        // Preload all remaining frames in parallel with bounded concurrency
        let completed = 1;
        let nextIndex = 1;
        const concurrency = 16;

        const worker = async () => {
          while (nextIndex < data.frames.length && !cancelled) {
            const idx = nextIndex++;
            const img = await loadFrameImage(data.frames[idx]);
            if (cancelled) return;
            imagesRef.current[idx] = img;
            completed += 1;
            setLoadedCount(completed);
          }
        };

        await Promise.all(
          Array.from({ length: Math.min(concurrency, data.frames.length - 1) }, () => worker()),
        );

        if (!cancelled) {
          setIsReady(true);
        }
      } catch (err) {
        console.error('Frame preload error:', err);
        if (!cancelled) {
          setIsReady(true);
        }
      }
    }

    void loadManifestAndFrames();

    return () => {
      cancelled = true;
    };
  }, [renderFrame]);

  // Unlock scroll, fade out preloader, and play Beat 1 intro reveal when ready
  useEffect(() => {
    if (!isReady) return;

    document.documentElement.style.overflow = '';
    lenisRef.current?.start();
    ScrollTrigger.refresh();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (preloaderRef.current) {
      gsap.to(preloaderRef.current, {
        autoAlpha: 0,
        duration: prefersReduced ? 0.15 : 0.75,
        ease: 'power2.out',
        onComplete: () => setPreloaderMounted(false),
      });
    } else {
      setPreloaderMounted(false);
    }

    if (beat1IntroRef.current) {
      gsap.fromTo(
        beat1IntroRef.current,
        {
          y: prefersReduced ? 0 : 40,
          filter: prefersReduced ? 'blur(0px)' : 'blur(8px)',
          autoAlpha: 0,
        },
        {
          y: 0,
          filter: 'blur(0px)',
          autoAlpha: 1,
          duration: prefersReduced ? 0.25 : 1.15,
          delay: prefersReduced ? 0 : 0.2,
          ease: 'power3.out',
        },
      );
    }
  }, [isReady]);

  // Bind GSAP ScrollTrigger timelines for continuous frame scrubbing & editorial beats
  useGSAP(
    () => {
      if (!manifest || !trackRef.current) return;

      const totalFrames = manifest.totalFrames;
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          fullMotion: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);
          const yEnter = reduceMotion ? 0 : 40;
          const yExit = reduceMotion ? 0 : -32;
          const blurEnter = reduceMotion ? 'blur(0px)' : 'blur(8px)';

          // 1. Continuous Video Frame Scrubbing (0% -> 100%)
          const playhead = { frame: 0 };
          gsap.to(playhead, {
            frame: totalFrames - 1,
            ease: 'none',
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.6,
              onUpdate: (self) => {
                setScrollProgress(self.progress);
              },
            },
            onUpdate: () => {
              const targetIdx = Math.min(
                totalFrames - 1,
                Math.max(0, Math.round(playhead.frame)),
              );
              if (targetIdx !== currentFrameRef.current) {
                currentFrameRef.current = targetIdx;
                renderFrame(targetIdx);
              }
            },
          });

          // 2. Synchronized Editorial Beats Timeline (0 -> 100 maps directly to 0% -> 100% scroll)
          const beatsTl = gsap.timeline({
            scrollTrigger: {
              trigger: trackRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.6,
            },
          });

          // Beat 1 (0% - 20%): visible at 0%, dissolves 14% -> 20%
          if (beat1ScrollRef.current) {
            beatsTl.fromTo(
              beat1ScrollRef.current,
              { y: 0, filter: 'blur(0px)', autoAlpha: 1 },
              {
                y: yExit,
                filter: blurEnter,
                autoAlpha: 0,
                duration: 6,
                ease: 'power2.in',
              },
              14,
            );
          }

          // Beat 2 (24% - 52%): enters 24% -> 31%, holds, dissolves 45% -> 52%
          if (beat2Ref.current) {
            beatsTl.fromTo(
              beat2Ref.current,
              { y: yEnter, filter: blurEnter, autoAlpha: 0 },
              {
                y: 0,
                filter: 'blur(0px)',
                autoAlpha: 1,
                duration: 7,
                ease: 'power3.out',
              },
              24,
            );
            beatsTl.to(
              beat2Ref.current,
              {
                y: yExit,
                filter: blurEnter,
                autoAlpha: 0,
                duration: 7,
                ease: 'power2.in',
                immediateRender: false,
              },
              45,
            );
          }

          // Beat 3 (56% - 80%): enters 56% -> 63%, holds, dissolves 73% -> 80%
          if (beat3Ref.current) {
            beatsTl.fromTo(
              beat3Ref.current,
              { y: yEnter, filter: blurEnter, autoAlpha: 0 },
              {
                y: 0,
                filter: 'blur(0px)',
                autoAlpha: 1,
                duration: 7,
                ease: 'power3.out',
              },
              56,
            );
            beatsTl.to(
              beat3Ref.current,
              {
                y: yExit,
                filter: blurEnter,
                autoAlpha: 0,
                duration: 7,
                ease: 'power2.in',
                immediateRender: false,
              },
              73,
            );
          }

          // Beat 4 (84% - 100%): enters 84% -> 92%, remains visible through 100%
          if (beat4Ref.current) {
            beatsTl.fromTo(
              beat4Ref.current,
              { y: yEnter, filter: blurEnter, autoAlpha: 0 },
              {
                y: 0,
                filter: 'blur(0px)',
                autoAlpha: 1,
                duration: 8,
                ease: 'power3.out',
              },
              84,
            );
          }

          // Pad timeline duration to exact 100 units (84 + 8 = 92, + 8 = 100)
          beatsTl.to({}, { duration: 8 }, 92);
        },
      );

      return () => mm.revert();
    },
    { dependencies: [manifest, renderFrame], scope: trackRef },
  );

  const handleReplay = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 2.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleJumpToChapter = useCallback((progress: number) => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = maxScroll * progress;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.8 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const activeChapterId = useMemo(() => {
    if (scrollProgress < 0.22) return 'hover';
    if (scrollProgress < 0.54) return 'descent';
    if (scrollProgress < 0.82) return 'chakra';
    return 'finale';
  }, [scrollProgress]);

  const totalCount = manifest?.totalFrames ?? 0;
  const loadPercent = totalCount > 0 ? (loadedCount / totalCount) * 100 : 0;

  return (
    <main className="relative bg-[#070709] text-[#F8FAFC] selection:bg-[#F59E0B]/30 selection:text-[#FDE68A]">
      {preloaderMounted && (
        <Preloader
          ref={preloaderRef}
          progress={loadPercent}
          loadedCount={loadedCount}
          totalCount={totalCount}
        />
      )}

      {/* 850vh Outer Scroll Container */}
      <div ref={trackRef} className="relative w-full" style={{ height: '850vh' }}>
        {/* Sticky 100vw x 100vh Viewport Wrapper */}
        <div className="sticky top-0 h-screen w-screen overflow-hidden bg-[#070709]">
          {/* High-DPI HTML5 Canvas (z-index: 1) */}
          <canvas
            ref={canvasRef}
            aria-label="Kurukshetra interactive epic animation"
            className="absolute inset-0 z-[1] block h-full w-full"
          />

          {/* Floating Golden Ember Particles (z-index: 2) */}
          <EmberParticles />

          {/* Floating Editorial Overlays (z-index: 10) */}
          <StoryBeats
            beat1IntroRef={beat1IntroRef}
            beat1ScrollRef={beat1ScrollRef}
            beat2Ref={beat2Ref}
            beat3Ref={beat3Ref}
            beat4Ref={beat4Ref}
            activeChapterId={activeChapterId}
            onReplay={handleReplay}
            onJumpToChapter={handleJumpToChapter}
          />
        </div>
      </div>

      {/* Minimal HUD (z-index: 20) */}
      <HudOverlay scrollProgress={scrollProgress} isReady={isReady} />
    </main>
  );
}

export default App;
