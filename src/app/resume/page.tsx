import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Tahir Azeem R (tahirazeem) — Software Engineer | Full-Stack Developer.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#010101] text-white py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-white/25 text-sm font-medium text-gray-200 hover:text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>

          <div className="flex items-center gap-3">
            <a
              href="/Tahir_Azeem_R_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 hover:border-blue-400/50 text-sm font-medium text-gray-200 hover:text-white transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Open PDF
            </a>
            <a
              href="/Tahir_Azeem_R_Resume.pdf"
              download="Tahir_Azeem_R_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold shadow-lg hover:shadow-purple-500/30 transition-all"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          </div>
        </div>

        {/* Resume Document Sheet */}
        <article className="bg-white text-neutral-900 rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12 leading-relaxed">
          {/* Header */}
          <header className="text-center border-b border-neutral-300 pb-4 mb-5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
              TAHIR AZEEM R
            </h1>
            <p className="text-sm sm:text-base font-medium text-neutral-700 mt-1">
              Software Engineer | Full-Stack Developer
            </p>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1.5">
              Tiruchirappalli, Tamil Nadu, India | 8610638708 |{" "}
              <a href="mailto:tahirazeems145s@gmail.com" className="hover:underline">
                tahirazeems145s@gmail.com
              </a>
            </p>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/tahirazeem-r"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                linkedin.com/in/tahirazeem-r
              </a>{" "}
              | GitHub:{" "}
              <a
                href="https://github.com/tahirazeem145"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                github.com/tahirazeem145
              </a>{" "}
              | Portfolio:{" "}
              <a
                href="https://tahirazeemportfolio.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                tahirazeemportfolio.vercel.app
              </a>
            </p>
          </header>

          {/* Professional Summary */}
          <section className="mb-5">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-neutral-800">
              Computer Science and Engineering undergraduate and full-stack developer with hands-on
              experience in Java, JavaScript, React.js, Spring Boot, Node.js, and Supabase. Built
              and deployed 15+ web applications and contributed to early-stage startup product
              development as a co-founder. Strong foundation in Object-Oriented Programming, Data
              Structures and Algorithms, REST API development, authentication, and database
              management. Seeking a Software Engineer or Full-Stack Developer role to build
              scalable, reliable software.
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mb-5">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
              Technical Skills
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-neutral-800">
              <li>
                <span className="font-semibold">Programming Languages:</span> Java, JavaScript
              </li>
              <li>
                <span className="font-semibold">Frontend:</span> React.js, HTML5, CSS3, Bootstrap,
                Responsive Web Design
              </li>
              <li>
                <span className="font-semibold">Backend:</span> Spring Boot, Node.js, Express.js,
                REST APIs, API Integration
              </li>
              <li>
                <span className="font-semibold">Database and Authentication:</span> Supabase, SQL,
                Supabase Auth
              </li>
              <li>
                <span className="font-semibold">Computer Science Fundamentals:</span> Data
                Structures and Algorithms, Object-Oriented Programming (OOP), Problem Solving
              </li>
              <li>
                <span className="font-semibold">Tools and Platforms:</span> Git, GitHub, VS Code,
                Postman, Vercel, Render
              </li>
              <li>
                <span className="font-semibold">AI Tools:</span> ChatGPT, Claude, Gemini, Google
                Antigravity
              </li>
            </ul>
          </section>

          {/* Experience */}
          <section className="mb-5">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
              Experience
            </h2>
            <div>
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h3 className="text-xs sm:text-sm font-bold text-neutral-900">
                  Co-founder and Developer | BOCT (AI Startup)
                </h3>
                <span className="text-xs sm:text-sm text-neutral-600">2025 - 2026</span>
              </div>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-xs sm:text-sm text-neutral-800">
                <li>
                  Co-founded an early-stage AI venture focused on conversational AI chatbots and
                  customer support automation.
                </li>
                <li>
                  Developed and deployed chatbot solutions for customer support use cases.
                </li>
                <li>Built the BOCT B1 Intelligence Engine, the company&apos;s AI product.</li>
                <li>Led product planning and development of AI-based digital solutions.</li>
                <li>
                  Mentored interns through structured frontend development tasks and hands-on
                  project work.
                </li>
              </ul>
            </div>
          </section>

          {/* Projects */}
          <section className="mb-5">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
              Projects
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-neutral-800">
              <div>
                <h3 className="font-bold text-neutral-900">
                  TripNest 2.0 | Full-Stack Social Travel Platform | React.js, Spring Boot,
                  Supabase, REST APIs
                </h3>
                <ul className="list-disc pl-5 mt-1 space-y-0.5">
                  <li>
                    Developed a full-stack social travel platform where users connect through travel
                    posts and interactions.
                  </li>
                  <li>Implemented secure user authentication with Supabase Auth.</li>
                  <li>
                    Built user profiles, post creation, search, follow system, notifications, and
                    saved posts.
                  </li>
                  <li>
                    Integrated frontend and backend and deployed the application on Vercel and
                    Render.
                  </li>
                  <li>
                    GitHub:{" "}
                    <a
                      href="https://github.com/tahirazeem145/TripNest-2.0"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline"
                    >
                      github.com/tahirazeem145/TripNest-2.0
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-neutral-900">
                  RAGNext | Retrieval-Augmented Generation (RAG) Project | AI, Document Intelligence
                </h3>
                <ul className="list-disc pl-5 mt-1 space-y-0.5">
                  <li>
                    Worked on a document intelligence solution to address outdated and conflicting
                    information in AI-generated responses.
                  </li>
                  <li>
                    Focused on version-aware document retrieval to identify the most relevant
                    approved document versions.
                  </li>
                  <li>
                    Explored evidence-grounded responses and source-level traceability to improve
                    answer reliability.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-neutral-900">
                  Route Wise | Intelligent Traffic Route Advisory | React.js, TomTom APIs,
                  Hackathon Project
                </h3>
                <ul className="list-disc pl-5 mt-1 space-y-0.5">
                  <li>
                    Contributed to a smart route advisory solution comparing alternative routes by
                    distance, estimated travel time, and congestion.
                  </li>
                  <li>Integrated traffic data using TomTom APIs for route analysis.</li>
                  <li>
                    Presented three alternative routes with congestion indicators to support route
                    selection.
                  </li>
                  <li>Contributed to technical solution design and the hackathon presentation.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-neutral-900">
                  Personal Portfolio Website | React.js, HTML, CSS, JavaScript
                </h3>
                <ul className="list-disc pl-5 mt-1 space-y-0.5">
                  <li>
                    Designed and developed a responsive portfolio website showcasing software
                    projects and technical skills.
                  </li>
                  <li>Implemented interactive animations and 3D visual elements.</li>
                  <li>
                    Live:{" "}
                    <a
                      href="https://tahirazeemportfolio.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline"
                    >
                      tahirazeemportfolio.vercel.app
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="mb-5">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
              Education
            </h2>
            <p className="text-xs sm:text-sm font-bold text-neutral-900">
              Bachelor of Engineering (B.E.) in Computer Science and Engineering
            </p>
            <p className="text-xs sm:text-sm text-neutral-700">
              J.J. College of Engineering and Technology (Autonomous), Tiruchirappalli | 2024 -
              2028 (Expected) | CGPA: 8.40 / 10
            </p>
          </section>

          {/* Achievements and Activities */}
          <section className="mb-5">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
              Achievements and Activities
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-neutral-800">
              <li>
                Built and shipped 15+ web projects across frontend development and AI-assisted
                applications.
              </li>
              <li>
                Solved 50+ problems on LeetCode, strengthening Data Structures and Algorithms
                skills.
              </li>
              <li>
                Grew a LinkedIn network to 7,000+ connections through consistent technical content.
              </li>
              <li>
                Founded Tomorrow&apos;s Code, a technology newsletter with 3,000+ subscribers across
                five published editions.
              </li>
              <li>Participated in Smart India Hackathon (SIH).</li>
            </ul>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-1 mb-2">
              Certifications
            </h2>
            <ul className="list-disc pl-5 text-xs sm:text-sm text-neutral-800">
              <li>Frontend Development: HTML, Great Learning</li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
