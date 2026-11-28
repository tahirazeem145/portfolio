"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      ".skill-heading",
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      ".skill-pill",
      { y: 20, scale: 0.95, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        stagger: 0.03,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      }
    );

    const bars = gsap.utils.toArray(".skill-bar-fill") as HTMLElement[];
    bars.forEach((bar) => {
      const width = bar.getAttribute("data-width") || "0%";
      gsap.fromTo(
        bar,
        { width: "0%" },
        {
          width: width,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 88%",
            once: true,
          },
        }
      );
    });
    // Scroll-driven parallax between background glow and skill columns
    gsap.to(".skills-parallax-bg", {
      y: -85,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.8,
      },
    });

    gsap.fromTo(
      ".skills-parallax-left",
      { y: 20 },
      {
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );

    gsap.fromTo(
      ".skills-parallax-right",
      { y: -18 },
      {
        y: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      }
    );
  }, { scope: sectionRef });

  const programming = ["Java", "HTML", "CSS", "JavaScript"];
  const aiTools = [
    { name: "ChatGPT", level: 95 },
    { name: "Antigravity", level: 90 },
    { name: "Gemini", level: 75 },
    { name: "Claude", level: 75 },
  ];
  const frameworks = ["React", "Node.js", "Express.js", "MongoDB"];
  const otherTools = [
    { name: "VS Code", level: 90 },
    { name: "GitHub", level: 85 },
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-24 min-h-screen relative z-10 overflow-hidden">
      <div className="skills-parallax-bg absolute top-16 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 w-full md:pl-20 md:pr-6">
        <div className="skill-heading mb-16">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-gray-400 font-light tracking-wide uppercase">
            "Always Learning. Always Building."
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column: Progress Bars */}
          <div ref={barsRef} className="skills-parallax-left space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-500"></span> AI & Development Tools
              </h3>
              <div className="space-y-6">
                {[...aiTools, ...otherTools].sort((a, b) => b.level - a.level).map((tool, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 font-medium">{tool.name}</span>
                      <span className="text-blue-400 text-sm">{tool.level}%</span>
                    </div>
                    <div className="h-1.5 sm:h-2 w-full bg-white/5 rounded-full overflow-hidden shimmer-card">
                      <div
                        className="skill-bar-fill h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full box-glow"
                        data-width={`${tool.level}%`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Pill Badges */}
          <div className="skills-parallax-right space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-purple-500"></span> Programming Languages
              </h3>
              <div className="flex flex-wrap gap-4">
                {programming.map((lang, idx) => (
                  <div key={idx} className="skill-pill glass shimmer-card px-6 py-3 rounded-full text-white font-medium border border-blue-500/30 hover:border-blue-500 transition-colors shadow-[0_0_15px_rgba(59,130,246,0.1)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                    {lang}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-500"></span> Frameworks & Platforms
              </h3>
              <div className="flex flex-wrap gap-4">
                {frameworks.map((fw, idx) => (
                  <div key={idx} className="skill-pill glass shimmer-card px-6 py-3 rounded-full text-white font-medium border border-purple-500/30 hover:border-purple-500 transition-colors shadow-[0_0_15px_rgba(139,92,246,0.1)] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                    {fw}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
