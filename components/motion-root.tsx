"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * <main>, plus every scroll and pointer animation on the page (GSAP).
 * Elements opt in with data attributes, so section components stay server components:
 *
 *   data-hero-copy       hero text drifts up as the hero scrolls away
 *   data-split           section title: lines rise out of a mask
 *   data-reveal          fades up when it enters the viewport (batched, staggered)
 *   data-parallax        drifts inside its frame while scrolling
 *   data-timeline-line   draws downward as you scroll the experience list
 *   data-magnetic        leans toward the cursor (fine pointers only)
 *
 * Nothing runs with prefers-reduced-motion: everything is shown in its final state.
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia(root.current ?? undefined);

      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", finePointer: "(pointer: fine)" },
        (context) => {
          const { motion, finePointer } = context.conditions as { motion: boolean; finePointer: boolean };
          if (!motion) return;

          // Hero: the copy drifts up a little as the hero scrolls away.
          const hero = q("#top")[0];
          if (hero) {
            gsap.to(q("[data-hero-copy]"), {
              y: -56,
              ease: "none",
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
            });
          }

          // Section titles: each line rises out of a mask.
          for (const title of q("[data-split]")) {
            SplitText.create(title, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (split) =>
                gsap.from(split.lines, {
                  yPercent: 110,
                  duration: 0.9,
                  ease: "power4.out",
                  stagger: 0.08,
                  scrollTrigger: { trigger: title, start: "top 88%", once: true },
                }),
            });
          }

          // Content blocks fade up in small staggered groups.
          const reveals = q("[data-reveal]");
          gsap.set(reveals, { opacity: 0, y: 28 });
          ScrollTrigger.batch(reveals, {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
          });

          // Project screenshots drift inside their frames.
          for (const layer of q("[data-parallax]")) {
            gsap.fromTo(
              layer,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: { trigger: layer.parentElement, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }

          // The experience timeline draws as you read down it.
          for (const line of q("[data-timeline-line]")) {
            gsap.fromTo(
              line,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: { trigger: line.parentElement, start: "top 75%", end: "bottom 55%", scrub: true },
              },
            );
          }

          if (!finePointer) return;

          // Magnetic buttons lean toward the cursor and settle back on leave.
          const cleanups: Array<() => void> = [];
          for (const element of q("[data-magnetic]") as HTMLElement[]) {
            const xTo = gsap.quickTo(element, "x", { duration: 0.5, ease: "power3.out" });
            const yTo = gsap.quickTo(element, "y", { duration: 0.5, ease: "power3.out" });
            const onMove = (event: PointerEvent) => {
              const rect = element.getBoundingClientRect();
              xTo((event.clientX - (rect.left + rect.width / 2)) * 0.22);
              yTo((event.clientY - (rect.top + rect.height / 2)) * 0.32);
            };
            const onLeave = () => {
              xTo(0);
              yTo(0);
            };
            element.addEventListener("pointermove", onMove);
            element.addEventListener("pointerleave", onLeave);
            cleanups.push(() => {
              element.removeEventListener("pointermove", onMove);
              element.removeEventListener("pointerleave", onLeave);
            });
          }
          return () => cleanups.forEach((cleanup) => cleanup());
        },
      );
    },
    { scope: root },
  );

  return (
    <main id="main" ref={root}>
      {children}
    </main>
  );
}
