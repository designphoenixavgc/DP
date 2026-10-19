import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

// Played in this order, back to back, behind the hero copy: VFX, animation, editing, designing.
const HERO_VIDEOS = [
  "/videos/hero/vfx.mp4",
  "/videos/hero/animation.mp4",
  "/videos/hero/editing.mp4",
  "/videos/hero/designing.mp4",
];

// Each clip plays for at most this long before the crossfade to the next one starts.
const MAX_CLIP_SECONDS = 9;
const FADE_SECONDS = 1;

/**
 * Full-bleed background reel for the hero. Keeps at most three <video> elements mounted:
 * the one fading out, the one playing, and the next one buffering, so each cut is a
 * seamless crossfade with no loading gap.
 */
export function HeroBackgroundVideo({ className }: { className?: string }) {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const videoRefs = useRef(new Map<number, HTMLVideoElement>());
  const advancing = useRef(false);

  const count = HERO_VIDEOS.length;
  const next = (current + 1) % count;

  const advance = useCallback(() => {
    if (advancing.current) return;
    advancing.current = true;
    setPrevious(current);
    setCurrent((current + 1) % count);
  }, [current, count]);

  // Start the incoming clip from the top, then drop the outgoing one once the fade is done.
  useEffect(() => {
    advancing.current = false;
    const video = videoRefs.current.get(current);
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    const timer = window.setTimeout(() => setPrevious(null), FADE_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [current]);

  const handleTimeUpdate = (index: number) => (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (index !== current) return;
    const { currentTime, duration } = e.currentTarget;
    const end = Number.isFinite(duration) ? Math.min(duration, MAX_CLIP_SECONDS) : MAX_CLIP_SECONDS;
    if (currentTime >= end - FADE_SECONDS) advance();
  };

  const mounted = [...new Set([previous, current, next].filter((i): i is number => i !== null))];

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {mounted.map((index) => (
        <video
          key={HERO_VIDEOS[index]}
          ref={(el) => {
            if (el) videoRefs.current.set(index, el);
            else videoRefs.current.delete(index);
          }}
          src={HERO_VIDEOS[index]}
          muted
          playsInline
          autoPlay={index === current}
          preload="auto"
          onTimeUpdate={handleTimeUpdate(index)}
          onEnded={index === current ? advance : undefined}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity ease-in-out",
            index === current ? "opacity-100" : "opacity-0",
          )}
          style={{ transitionDuration: `${FADE_SECONDS * 1000}ms` }}
        />
      ))}
    </div>
  );
}
