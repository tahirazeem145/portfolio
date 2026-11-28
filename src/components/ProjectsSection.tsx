"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink } from "lucide-react";
import { RadialScrollGallery } from "@/components/ui/portfolio-and-image-gallery";
import { Badge } from "@/components/ui/badge";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── Project data ────────────────────────────────────────────────────────────
const projects = [
  {
    id: 1,
    title: "AquaGuard AI",
    tagline: "Multimodal Aquaculture Early Warning & Disease Diagnostics.",
    cat: "AI / Full-Stack",
    description:
      "Multimodal aquaculture early-warning and disease diagnostics platform powered by PyTorch, FastAPI, and React.",
    tech: ["Python", "FastAPI", "PyTorch", "React"],
    img: "/img/projects/aquaguard-ai.jpg",
    link: "https://github.com/tahirazeem145/AquaGuard-AI",
  },
  {
    id: 2,
    title: "RouteWise",
    tagline: "Intelligent Traffic-Aware Route Recommendation Platform.",
    cat: "Backend / API",
    description:
      "API-first routing and traffic advisory platform evaluating route alternatives with live congestion delays and community incident verification.",
    tech: ["JavaScript", "TomTom API", "REST API"],
    img: "/img/projects/routewise.jpg",
    link: "https://github.com/tahirazeem145/Route-Wise",
  },
  {
    id: 3,
    title: "TripNest 2.0",
    tagline: "Social Travel & Discovery Platform.",
    cat: "Full-Stack",
    description:
      "High-performance social travel platform built with React 18, Spring Boot 3.2, and Supabase PostgreSQL for discovering destinations and sharing journeys.",
    tech: ["React", "TypeScript", "Spring Boot", "Supabase"],
    img: "/img/projects/tripnest-2.jpg",
    link: "https://github.com/tahirazeem145/TripNest-2.0",
  },
  {
    id: 4,
    title: "RAGNext",
    tagline: "Version-Aware Document Intelligence Engine.",
    cat: "AI / RAG",
    description:
      "Version-aware RAG engine tracking document revision lineages, detecting conflicting active versions, and grounding AI answers with verifiable citations.",
    tech: ["React", "Node.js", "Express.js", "PostgreSQL"],
    img: "/img/projects/ragnext.jpg",
    link: "https://github.com/Sainathloganathan/RAGNext",
  },
  {
    id: 5,
    title: "Pagani Zonda R",
    tagline: "Cinematic scroll-driven interactive showcase.",
    cat: "Frontend",
    description:
      "Scroll-driven interactive showcase for three ultra-rare variants of the Pagani Zonda R, built with vanilla HTML, CSS, and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    img: "/img/projects/pagani-zonda-r.jpg",
    link: "https://github.com/tahirazeem145/pagani-zonda-r",
  },
];

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({
  project,
  isActive,
  className = "",
}: {
  project: (typeof projects)[0];
  isActive: boolean;
  className?: string;
}) {
  return (
    <div className={`group relative w-[210px] h-[295px] sm:w-[310px] sm:h-[410px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-black/40 backdrop-blur-sm ${className}`}>
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={project.img}
          alt={project.title}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${isActive ? "scale-110" : "scale-100 grayscale-[30%]"
            }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
      </div>

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
        {/* Top row — category badge + link icon */}
        <div className="flex justify-between items-start">
          <Badge
            variant="secondary"
            className="text-[10px] sm:text-xs px-2 py-0.5 sm:px-3 sm:py-1 bg-black/70 backdrop-blur border-white/10 text-gray-300"
          >
            {project.cat}
          </Badge>
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-indigo-500 text-white flex items-center justify-center transition-all duration-500 shadow-lg ${isActive ? "opacity-100 rotate-0" : "opacity-0 -rotate-45"
              }`}
            aria-label={`Open ${project.title}`}
          >
            <ExternalLink className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
          </a>
        </div>

        {/* Bottom content — title, tagline, tech stack */}
        <div
          className={`transition-transform duration-500 ${isActive ? "translate-y-0" : "translate-y-2"
            }`}
        >
          <h3 className="text-lg sm:text-2xl font-bold leading-tight text-white mb-1">
            {project.title}
          </h3>
          <p
            className={`text-gray-400 text-[11px] sm:text-sm leading-relaxed transition-all duration-500 ${isActive ? "opacity-100 max-h-24" : "opacity-0 max-h-0"
              } overflow-hidden`}
          >
            {project.tagline}
          </p>

          {/* Tech stack pills — only visible on hover */}
          <div
            className={`flex flex-wrap gap-1 mt-2.5 transition-all duration-500 ${isActive ? "opacity-100 max-h-20" : "opacity-0 max-h-0"
              } overflow-hidden`}
          >
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[9px] sm:text-[11px] px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded-full bg-white/10 text-gray-300 border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Gradient underline */}
          <div
            className={`h-0.5 bg-gradient-to-r from-indigo-500 to-cyan-400 mt-3 transition-all duration-500 ${isActive ? "w-full opacity-100" : "w-0 opacity-0"
              }`}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
const ProjectsSection = () => {
  const headingRef = useRef<HTMLDivElement>(null);
  const mobilePinRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  // Refresh ScrollTrigger after full page layout settles so positions are accurate
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 1000); // 1s delay gives ample time for the hero's CanvasSequence images to load and register their pin first
    return () => clearTimeout(timer);
  }, []);

  useGSAP(() => {
    if (!headingRef.current) return;

    gsap.fromTo(
      headingRef.current,
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 82%",
        },
      }
    );

    const mm = gsap.matchMedia();
    mm.add("(max-width: 767px)", () => {
      const container = mobilePinRef.current;
      const track = mobileTrackRef.current;
      if (!container || !track) return;

      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - container.clientWidth);

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          start: "center center",
          end: () => `+=${Math.max(getScrollDistance(), 300)}`,
          scrub: 0.4,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => mm.revert();
  }, { scope: headingRef });

  return (
    <section
      id="projects"
      className="relative z-10"
    >
      {/* Section header */}
      <div
        ref={headingRef}
        className="max-w-6xl mx-auto px-6 w-full md:pl-20 md:pr-6 pt-14 pb-2 md:pt-24 md:pb-8"
      >
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
          My <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-xl text-gray-400 font-light tracking-wide uppercase">
          &ldquo;Ideas I turned into Reality.&rdquo;
        </p>
        <p className="hidden md:block text-sm text-gray-500 mt-4 animate-bounce">
          ↓ Scroll to spin the wheel
        </p>
          <p className="md:hidden text-sm text-gray-500 mt-3 animate-bounce">
            ↓ Scroll to slide projects
          </p>
      </div>

        {/* Mobile: pinned horizontal scroll-driven track (moves right-to-left on scroll) */}
        <div ref={mobilePinRef} className="md:hidden overflow-hidden pt-4 pb-10">
          <div
            ref={mobileTrackRef}
            className="flex gap-7 px-6 w-max will-change-transform"
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isActive={true}
                className="!w-[78vw] !max-w-[300px] !h-[380px] shrink-0"
              />
            ))}
          </div>
        </div>

        {/* Desktop: radial scroll wheel */}
        <div className="hidden md:block">
          <RadialScrollGallery
            className="!min-h-[80vh]"
            baseRadius={480}
            mobileRadius={220}
            visiblePercentage={50}
            scrollDuration={2200}
            startTrigger="top top"
          >
            {(hoveredIndex) =>
              projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isActive={hoveredIndex === index}
                />
              ))
            }
          </RadialScrollGallery>
        </div>
    </section>
  );
};

export default ProjectsSection;
