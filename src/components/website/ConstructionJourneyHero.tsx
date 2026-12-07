"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface ConstructionStageData {
  id: number;
  image: string;
  altText: string;
  objectPosition: string;
}

export const CONSTRUCTION_STAGES: ConstructionStageData[] = [
  {
    id: 1,
    image: "/images/hero-new/first.jpg",
    altText: "Excavation and site preparation for a new building development",
    objectPosition: "center 55%",
  },
  {
    id: 2,
    image: "/images/hero-new/second.jpg",
    altText: "Reinforced foundation rebar grid being prepared on a construction site",
    objectPosition: "center 55%",
  },
  {
    id: 3,
    image: "/images/hero-new/third.jpg",
    altText: "Structural frame of a high-rise building under construction",
    objectPosition: "center 20%",
  },
  {
    id: 4,
    image: "/images/hero-new/fourth.jpg",
    altText: "Construction workers tying reinforcement steel on site",
    objectPosition: "center 50%",
  },
  {
    id: 5,
    image: "/images/hero-new/fifth.jpg",
    altText: "Completed contemporary office tower with a glass facade",
    objectPosition: "center 65%",
  },
];

/**
 * Full-bleed image layer. The construction photography fills the entire
 * available viewport on every screen size. Each stage has a tuned focal
 * point so the important part of the building or site stays in frame.
 */
function StageImage({
  stage,
  priority = false,
  topInset = false,
}: {
  stage: ConstructionStageData;
  priority?: boolean;
  topInset?: boolean;
}) {
  return (
    <div
      className={
        topInset
          ? "absolute inset-x-0 bottom-0 top-[72px]"
          : "absolute inset-0"
      }
    >
      <Image
        src={stage.image}
        alt={stage.altText}
        fill
        sizes="100vw"
        priority={priority}
        unoptimized
        className="object-cover"
        style={{ objectPosition: stage.objectPosition }}
      />
    </div>
  );
}

export function ConstructionJourneyHero() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  useEffect(() => {
    if (!isMounted || prefersReducedMotion) return;

    // Register GSAP plugins safely on client
    gsap.registerPlugin(ScrollTrigger);

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const ctx = gsap.context(() => {
      const stageElements = gsap.utils.toArray<HTMLElement>(".stage-layer");
      const totalStages = stageElements.length;

      // Master scroll-driven timeline using pure CSS sticky for pinning
      // and GSAP ScrollTrigger purely for scroll interpolation (ZERO DOM reparenting)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });

      // Initially set up first stage active, others transparent
      stageElements.forEach((el, index) => {
        gsap.set(el, { opacity: index === 0 ? 1 : 0, scale: index === 0 ? 1 : 1.05 });
      });

      // Animate image transitions sequentially across scroll intervals
      for (let i = 0; i < totalStages - 1; i++) {
        const nextIdx = i + 1;

        // Crossfade image layers with subtle scale
        tl.to(
          stageElements[i],
          {
            opacity: 0,
            scale: 1.04,
            duration: 1,
            ease: "power2.inOut",
          },
          `stage-${i}`
        );

        tl.to(
          stageElements[nextIdx],
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power2.inOut",
          },
          `stage-${i}`
        );
      }
    }, wrapper);

    return () => {
      ctx.revert(); // GSAP context cleanup
    };
  }, [isMounted, prefersReducedMotion]);

  // Reduced motion alternative: a simple, ordered image sequence with no animation
  if (isMounted && prefersReducedMotion) {
    return (
      <section
        aria-label="OAKS AFRICA GROUP construction journey"
        className="relative w-full bg-brand-navy"
      >
        {CONSTRUCTION_STAGES.map((stage, index) => (
          <div
            key={stage.id}
            className="relative w-full h-[65vh] sm:h-[80vh] lg:h-screen overflow-hidden"
          >
            <StageImage stage={stage} priority={index === 0} />
          </div>
        ))}
      </section>
    );
  }

  return (
    <div
      ref={wrapperRef}
      role="region"
      aria-label="OAKS AFRICA GROUP construction journey"
      className="relative w-full h-[380vh] sm:h-[440vh] lg:h-[500vh]"
    >
      {/* Sticky Viewport: Natively pinned at top: 0 while scrolling through the wrapper */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-brand-navy select-none">
        {/* Five layered full-bleed construction images */}
        <div className="absolute inset-0 w-full h-full">
          {CONSTRUCTION_STAGES.map((stage, index) => (
            <div
              key={stage.id}
              className="stage-layer absolute inset-0 w-full h-full will-change-transform"
            >
              <StageImage stage={stage} priority={index === 0} topInset />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
