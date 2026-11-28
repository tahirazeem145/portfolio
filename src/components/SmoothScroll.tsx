"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SmoothScroll = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Initialize Lenis globally with luxury inertia on both desktop wheel and mobile touch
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

    return () => {
      clearTimeout(timeoutId1);
      clearTimeout(timeoutId2);
      document.removeEventListener("click", handleAnchorClick);
      ScrollTrigger.removeEventListener("refresh", handleRefresh);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;
