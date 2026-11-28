"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SmoothScroll = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return;
    }

    // Prevent duplicate Lenis instances under React Strict Mode
    if (lenisRef.current) {
      lenisRef.current.destroy();
      lenisRef.current = null;
    }

    // Initialize Lenis globally with momentum inertia on desktop wheel & mobile touch
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.055,
      touchInertiaExponent: 2.3,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.6,
      infinite: false,
      autoResize: true,
    });
    lenisRef.current = lenis;

    // Synchronize Lenis scroll events with GSAP ScrollTrigger on the exact same RAF tick
    lenis.on("scroll", ScrollTrigger.update);
    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Route #section anchor clicks through lenis.scrollTo()
    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      event.preventDefault();
      if (href === "#") {
        lenis.scrollTo(0, { duration: 1.2 });
        return;
      }

      const sectionEl = document.querySelector(href);
      if (sectionEl) {
        lenis.scrollTo(sectionEl as HTMLElement, { duration: 1.2 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // Sync Lenis resize whenever ScrollTrigger recalculates layout
    const handleRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", handleRefresh);
    ScrollTrigger.refresh();

    // Delayed refreshes to handle dynamic content & preloader settle
    const timeoutId1 = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      lenis.resize();
    }, 1000);

    const timeoutId2 = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      lenis.resize();
    }, 3200);

      const cleanup = () => {
        clearTimeout(timeoutId1);
        clearTimeout(timeoutId2);
        document.removeEventListener("click", handleAnchorClick);
        ScrollTrigger.removeEventListener("refresh", handleRefresh);
        gsap.ticker.remove(updateLenis);
        if (lenisRef.current) {
          lenisRef.current.destroy();
          lenisRef.current = null;
        }
      };

      // Tear down Lenis immediately if user enables reduced motion
      const handleMotionChange = (e: MediaQueryListEvent) => {
        if (e.matches) {
          cleanup();
        }
      };
      motionQuery.addEventListener("change", handleMotionChange);

      return () => {
        motionQuery.removeEventListener("change", handleMotionChange);
        cleanup();
      };
    }, []);

  return null;
};

export default SmoothScroll;
