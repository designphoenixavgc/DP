import { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Film,
  Scissors,
  Palette,
  ArrowUpRight,
  Maximize2,
  Minimize2,
  SkipForward,
  SkipBack,
  Layers,
  CheckCircle2,
} from "lucide-react";

import portVfx from "@/assets/portfolio/port-vfx.webp";
import portAnimation from "@/assets/portfolio/port-animation.webp";
import portVideo from "@/assets/portfolio/port-video.webp";
import portMotion from "@/assets/portfolio/port-motion.webp";
import { cn } from "@/lib/utils";

export interface VideoClipItem {
  id: string;
  category: "VFX" | "Animation" | "Editing" | "Designing";
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  poster: string;
  tools: string[];
  courseUrl: string;
  courseName: string;
  accentColor: string;
  glowColor: string;
  durationSec: number;
}

export const HERO_CLIPS: VideoClipItem[] = [
  {
    id: "vfx",
    category: "VFX",
    label: "VFX & CGI",
    badge: "Cinema VFX",
    title: "CGI & Photorealistic Simulation",
    subtitle: "Dune Sandworm VFX • Dynamic particle physics, lighting & 3D compositing",
    videoSrc: "/videos/dune.mp4",
    poster: portVfx,
    tools: ["Houdini", "Nuke", "Mocha Pro", "ACES"],
    courseUrl: "/services/vfx-visual-effects",
    courseName: "VFX & Visual Effects",
    accentColor: "#00d2ff",
    glowColor: "rgba(0, 210, 255, 0.35)",
    durationSec: 9,
  },
  {
    id: "animation",
    category: "Animation",
    label: "3D Animation",
    badge: "Character Rigging",
    title: "3D Character Acting & Mechanics",
    subtitle: "Pixar-grade facial performance, lip-sync, weight distribution & staging",
    videoSrc: "/videos/toy-story.mp4",
    poster: portAnimation,
    tools: ["Blender", "Maya", "ZBrush", "Substance 3D"],
    courseUrl: "/services/animation-masterclass",
    courseName: "3D Animation Masterclass",
    accentColor: "#ff7849",
    glowColor: "rgba(255, 120, 73, 0.35)",
    durationSec: 9,
  },
  {
    id: "editing",
    category: "Editing",
    label: "Video Editing",
    badge: "Film & Sound",
    title: "Cinematic Film Editing & Grading",
    subtitle: "Rhythmic montage, match cuts, sound dynamics & DaVinci color master",
    videoSrc: "/videos/rep-vid.mp4",
    poster: portVideo,
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Sound Mix"],
    courseUrl: "/services/video-editing-post-production",
    courseName: "Video Editing & Post-Production",
    accentColor: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.35)",
    durationSec: 9,
  },
  {
    id: "designing",
    category: "Designing",
    label: "Creative Design",
    badge: "Motion & UI/UX",
    title: "Motion Graphics & UI/UX Systems",
    subtitle: "Kinetic typography, app design systems, prototyping & brand identity",
    videoSrc: "/videos/motion-design.webm",
    poster: portMotion,
    tools: ["Figma", "After Effects", "Illustrator", "Cinema 4D"],
    courseUrl: "/services/motion-graphics-design",
    courseName: "Motion Graphics & UI/UX",
    accentColor: "#c084fc",
    glowColor: "rgba(192, 132, 252, 0.35)",
    durationSec: 9,
  },
];

const categoryIcons = {
  VFX: Sparkles,
  Animation: Film,
  Editing: Scissors,
  Designing: Palette,
};

export function HeroVideoReel({ className }: { className?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTheater, setIsTheater] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentClip = HERO_CLIPS[currentIndex] ?? HERO_CLIPS[0]!;
  const IconComponent = categoryIcons[currentClip.category] ?? Sparkles;

  // Advance to next video
  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_CLIPS.length);
    setProgress(0);
    setIsVideoLoaded(false);
  }, []);

  // Jump to previous video
  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_CLIPS.length) % HERO_CLIPS.length);
    setProgress(0);
    setIsVideoLoaded(false);
  }, []);

  // Select specific clip
  const handleSelectClip = (index: number) => {
    if (index === currentIndex) return;
    setCurrentIndex(index);
    setProgress(0);
    setIsVideoLoaded(false);
  };

  // Toggle play / pause
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Toggle mute
  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    videoRef.current.muted = newMuted;
    setIsMuted(newMuted);
  };

  // Toggle theater full-view
  const toggleTheater = () => {
    setIsTheater((prev) => !prev);
  };

  // Close theater on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isTheater) {
        setIsTheater(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isTheater]);

  // Load and play whenever currentClip changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = isMuted;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser autoplay restriction fallback
          setIsPlaying(false);
        });
    }
  }, [currentIndex, isMuted]);

  // Sequential countdown timer driving the progress bar & auto-advancement
  useEffect(() => {
    if (!isPlaying || isHovered) return;

    const durationMs = currentClip.durationSec * 1000;
    const intervalMs = 50;
    const step = (intervalMs / durationMs) * 100;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          handleNext();
          return 0;
        }
        return next;
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isPlaying, isHovered, currentIndex, currentClip.durationSec, handleNext]);

  return (
    <>
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-2xl md:rounded-3xl border border-white/15 bg-[#0C0B0A]/95 p-2 sm:p-2.5 shadow-2xl backdrop-blur-2xl transition-all duration-500",
          className,
        )}
        style={{
          boxShadow: `0 24px 60px -15px ${currentClip.glowColor}, 0 0 0 1px rgba(255,255,255,0.08)`,
        }}
      >
        {/* Ambient Top Glow reflecting the active clip */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-44 w-3/4 -translate-x-1/2 rounded-full blur-[80px] transition-colors duration-700 opacity-60"
          style={{ backgroundColor: currentClip.accentColor }}
        />

        {/* =========================================================================
            HEADER: Studio Live HUD & Tabs
           ========================================================================= */}
        <div className="relative z-10 flex flex-col gap-2 p-1.5 sm:p-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-red-500/80" />
                <span className="relative size-2.5 rounded-full bg-red-500" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/90">
                Studio Reel Preview
              </span>
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-semibold text-white/70">
                0{currentIndex + 1} / 0{HERO_CLIPS.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Animated audio bars indicator */}
              <div
                className="flex items-end gap-0.5 h-3 px-1.5 py-0.5 rounded bg-white/5 border border-white/10"
                title={isPlaying ? "Playing Reel" : "Paused"}
              >
                <span
                  className={cn(
                    "w-0.5 rounded-full bg-white/70 transition-all",
                    isPlaying ? "animate-[bounce_0.8s_infinite_alternate] h-2.5" : "h-1",
                  )}
                />
                <span
                  className={cn(
                    "w-0.5 rounded-full bg-coral transition-all",
                    isPlaying ? "animate-[bounce_1.1s_infinite_alternate_0.2s] h-3" : "h-1.5",
                  )}
                />
                <span
                  className={cn(
                    "w-0.5 rounded-full bg-white/70 transition-all",
                    isPlaying ? "animate-[bounce_0.9s_infinite_alternate_0.4s] h-2" : "h-1",
                  )}
                />
              </div>

              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/80">
                4K Master
              </span>
            </div>
          </div>

          {/* Category Tabs with Animated Sequential Progress Bars */}
          <div className="grid grid-cols-4 gap-1 sm:gap-2">
            {HERO_CLIPS.map((clip, idx) => {
              const TabIcon = categoryIcons[clip.category];
              const isActive = idx === currentIndex;
              const isPast = idx < currentIndex;

              return (
                <button
                  key={clip.id}
                  onClick={() => handleSelectClip(idx)}
                  className={cn(
                    "relative flex flex-col items-center justify-center gap-0.5 sm:gap-1 rounded-xl px-1 sm:px-2 py-1.5 sm:py-2 text-center transition-all duration-300",
                    isActive
                      ? "bg-white/15 text-white ring-1 ring-white/25 shadow-lg"
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/90",
                  )}
                >
                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <TabIcon
                      className={cn(
                        "size-3 sm:size-3.5 transition-transform duration-300",
                        isActive && "scale-110",
                      )}
                      style={{ color: isActive ? clip.accentColor : "inherit" }}
                    />
                    <span className="text-[10px] sm:text-xs font-semibold tracking-tight whitespace-nowrap">
                      {clip.category}
                    </span>
                  </div>

                  {/* Micro Progress Bar on each tab */}
                  <div className="relative h-0.5 sm:h-1 w-full overflow-hidden rounded-full bg-white/10 mt-0.5">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full transition-all duration-75"
                      style={{
                        backgroundColor: clip.accentColor,
                        width: isActive ? `${progress}%` : isPast ? "100%" : "0%",
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            VIDEO CINEMA SCREEN
           ========================================================================= */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl md:rounded-2xl bg-black">
          {/* Active Video Element */}
          <video
            ref={videoRef}
            src={currentClip.videoSrc}
            poster={currentClip.poster}
            muted={isMuted}
            playsInline
            autoPlay
            loop
            preload="metadata"
            onLoadedData={() => setIsVideoLoaded(true)}
            onEnded={handleNext}
            onClick={togglePlay}
            className="size-full object-cover transition-opacity duration-500 cursor-pointer"
          />

          {/* Film Grain & Cinema Vignette Gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 md:from-black/95 md:via-black/40 md:to-black/20" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl md:rounded-2xl" />

          {/* Top Left Discipline Badge inside video */}
          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex items-center gap-1.5 sm:gap-2 z-10">
            <span
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-black backdrop-blur-md shadow-md"
              style={{ backgroundColor: currentClip.accentColor }}
            >
              <IconComponent className="size-2.5 sm:size-3 text-black" />
              {currentClip.label}
            </span>
            <span className="hidden sm:inline-flex rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white/80 ring-1 ring-white/20 backdrop-blur-md">
              {currentClip.badge}
            </span>
          </div>

          {/* Floating Sound Control Badge (prompts user to unmute) */}
          <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex items-center gap-1.5 sm:gap-2 z-10">
            <button
              onClick={toggleMute}
              className={cn(
                "inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-xs font-medium backdrop-blur-md transition-all duration-300 ring-1",
                isMuted
                  ? "bg-black/70 text-white/80 ring-white/20 hover:bg-black/90 hover:text-white"
                  : "bg-coral text-white ring-coral/50 shadow-lg shadow-coral/30",
              )}
            >
              {isMuted ? (
                <>
                  <VolumeX className="size-3 sm:size-3.5 text-coral" />
                  <span className="hidden sm:inline text-[11px]">Unmute</span>
                </>
              ) : (
                <>
                  <Volume2 className="size-3 sm:size-3.5" />
                  <span className="hidden sm:inline text-[11px]">Sound On</span>
                </>
              )}
            </button>

            <button
              onClick={toggleTheater}
              title="Expand Theater View"
              className="grid size-7 sm:size-8 place-items-center rounded-full bg-black/60 text-white/80 ring-1 ring-white/20 backdrop-blur-md hover:bg-black hover:text-white transition-colors"
            >
              <Maximize2 className="size-3 sm:size-3.5" />
            </button>
          </div>

          {/* Big Centered Play/Pause Overlay Icon when paused */}
          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 z-10 grid place-items-center bg-black/40 backdrop-blur-[2px] transition-all"
            >
              <div className="grid size-14 sm:size-16 place-items-center rounded-full bg-coral/95 text-white shadow-2xl shadow-coral/50 ring-4 ring-white/20 transition-transform duration-300 hover:scale-110">
                <Play className="size-6 sm:size-7 translate-x-0.5 fill-white text-white" />
              </div>
            </button>
          )}

          {/* Mobile Overlay: minimal bottom bar so video is 100% visible */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex md:hidden items-center justify-between p-2.5 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
            <div className="flex items-center gap-1.5 text-white/90 text-xs font-medium truncate">
              <span className="font-cine font-bold text-sm tracking-wide text-white truncate">
                {currentClip.title}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-white/80 shrink-0">
              <button
                onClick={togglePlay}
                className="grid size-6 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                {isPlaying ? <Pause className="size-3" /> : <Play className="size-3 fill-white" />}
              </button>
            </div>
          </div>

          {/* Desktop HUD Bar overlaying video */}
          <div className="absolute inset-x-0 bottom-0 z-10 hidden md:flex flex-col justify-end p-4 lg:p-5 bg-gradient-to-t from-black/95 via-black/70 to-transparent">
            {/* Title & Description */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="max-w-md">
                <h3 className="font-cine text-xl sm:text-2xl font-bold tracking-wide text-white leading-tight">
                  {currentClip.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-white/75 sm:text-sm">
                  {currentClip.subtitle}
                </p>

                {/* Software tool pills */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/50 mr-1">
                    Industry Stack:
                  </span>
                  {currentClip.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/90 ring-1 ring-white/15"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Course Action Link */}
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  to={currentClip.courseUrl}
                  className="inline-flex items-center gap-1.5 rounded-full bg-coral px-4 py-2 text-xs font-bold text-white shadow-lg shadow-coral/30 hover:bg-coral-deep transition-all duration-300 hover:scale-105"
                >
                  <span>Explore Course</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Quick Playback Bar at bottom */}
            <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-white/15 pt-2.5 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  className="text-white hover:text-coral transition-colors"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
                </button>
                <button
                  onClick={handlePrev}
                  className="text-white/70 hover:text-white transition-colors"
                  title="Previous Clip"
                >
                  <SkipBack className="size-3.5" />
                </button>
                <button
                  onClick={handleNext}
                  className="text-white/70 hover:text-white transition-colors"
                  title="Next Clip"
                >
                  <SkipForward className="size-3.5" />
                </button>

                <span className="text-[11px] font-mono text-white/50 ml-1">
                  {isPlaying ? (isHovered ? "Paused on Hover" : "Auto-cycling") : "Paused"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-white/50">
                  {currentClip.courseName}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Info Card (Cleanly placed below video screen, never obscuring the artwork) */}
        <div className="flex md:hidden flex-col gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10 mt-2">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-cine text-lg font-bold tracking-wide text-white">
                {currentClip.title}
              </h3>
              <span className="text-[10px] font-mono text-white/45 shrink-0">
                {currentClip.courseName}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-white/70 leading-relaxed">
              {currentClip.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[9px] uppercase font-bold tracking-wider text-white/45 mr-1">
              Tools:
            </span>
            {currentClip.tools.map((t) => (
              <span
                key={t}
                className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-semibold text-white/85"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="grid size-7 place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 transition-colors"
                title="Previous"
              >
                <SkipBack className="size-3.5" />
              </button>
              <button
                onClick={togglePlay}
                className="grid size-7 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5 fill-white" />}
              </button>
              <button
                onClick={handleNext}
                className="grid size-7 place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 transition-colors"
                title="Next"
              >
                <SkipForward className="size-3.5" />
              </button>
            </div>

            <Link
              to={currentClip.courseUrl}
              className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-coral/30"
            >
              <span>Explore Course</span>
              <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>

        {/* Micro stats banner below video container */}
        <div className="mt-2 grid grid-cols-3 divide-x divide-white/10 rounded-xl bg-white/5 p-2 text-center text-xs">
          <div>
            <span className="block font-bold text-white">100% Practical</span>
            <span className="text-[10px] text-white/50">Industry Pipeline</span>
          </div>
          <div>
            <span className="block font-bold text-coral">1:1 Dedicated</span>
            <span className="text-[10px] text-white/50">Live Studio Mentor</span>
          </div>
          <div>
            <span className="block font-bold text-emerald-400">Production Ready</span>
            <span className="text-[10px] text-white/50">Portfolio Outcome</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          THEATER / EXPANDED FULL-SCREEN MODAL
         ========================================================================= */}
      {isTheater && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8 backdrop-blur-2xl">
          <div className="relative flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0c0b0a] shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold text-black"
                  style={{ backgroundColor: currentClip.accentColor }}
                >
                  <IconComponent className="size-3.5" />
                  {currentClip.category}
                </span>
                <span className="font-cine text-xl font-bold text-white">
                  {currentClip.title}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={toggleMute}
                  className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                >
                  {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                </button>
                <button
                  onClick={() => setIsTheater(false)}
                  className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                  title="Close (Esc)"
                >
                  <Minimize2 className="size-4" />
                </button>
              </div>
            </div>

            {/* Modal Video Player */}
            <div className="relative aspect-video w-full bg-black">
              <video
                src={currentClip.videoSrc}
                poster={currentClip.poster}
                muted={isMuted}
                autoPlay
                controls
                playsInline
                className="size-full object-contain"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 bg-white/5 p-4 text-sm">
              <div>
                <p className="font-semibold text-white">{currentClip.subtitle}</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {currentClip.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-white/10 px-2 py-0.5 text-xs text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to={currentClip.courseUrl}
                  onClick={() => setIsTheater(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-coral px-5 py-2.5 text-xs font-bold text-white hover:bg-coral-deep shadow-lg"
                >
                  View Course Details <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
