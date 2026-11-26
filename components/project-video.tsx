"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type ProjectVideoProps = {
  src: string;
  /** Project title, used in the button's accessible name. */
  title: string;
  /** The still frame (the project screenshot), shown under the clip until it plays. */
  children: ReactNode;
};

/**
 * A short silent project clip that loops only while it's on screen.
 *
 * - Nothing downloads until the clip first scrolls into view (preload="none").
 * - With prefers-reduced-motion or Save-Data it never starts by itself; the still frame
 *   stays, and the button plays it on request.
 * - The pause button covers WCAG 2.2.2 (moving content longer than 5 seconds).
 * - Without JavaScript the still frame shows and the clip stays hidden.
 */
export function ProjectVideo({ src, title, children }: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  /** Whether the clip should play when it's on screen: autoplay preference, then the visitor's choice. */
  const wantsPlay = useRef(false);
  const inView = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    wantsPlay.current = !reducedMotion && !saveData;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (entry.isIntersecting && wantsPlay.current) {
          // Browsers can still refuse (e.g. battery saver); the still frame stays in that case.
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      wantsPlay.current = true;
      video.play().catch(() => {});
    } else {
      wantsPlay.current = false;
      video.pause();
    }
  }

  const Icon = playing ? Pause : Play;

  return (
    <>
      {/* 12% taller than the frame so the scroll parallax never shows an edge. */}
      <div data-parallax className="absolute inset-x-0 -inset-y-[6%]">
        {children}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          // The still frame underneath carries the description.
          aria-hidden="true"
          onPlaying={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          className={`absolute inset-0 size-full object-cover object-top transition-[opacity,transform] duration-500 ease-out motion-safe:group-hover:scale-[1.03] ${
            started ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} the ${title} clip`}
        className="absolute right-3 bottom-3 inline-grid size-11 place-items-center rounded-lg border border-line bg-surface text-ink transition-colors duration-150 hover:border-field"
      >
        <Icon className="size-[1.125rem]" aria-hidden="true" />
      </button>
    </>
  );
}
