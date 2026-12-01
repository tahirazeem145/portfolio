import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tahirazeemportfolio.vercel.app"),
  title: {
    default: "Tahir Azeem (Tahir Azeem R) | Software Engineer Portfolio",
    template: "%s | Tahir Azeem",
  },
  description:
    "Official portfolio of Tahir Azeem (tahirazeem / Tahir Azeem R) — Software Engineer & Full-Stack Developer building scalable web applications, React & Node.js systems, and AI-powered solutions.",
  keywords: [
    "tahirazeem",
    "Tahir Azeem",
    "Tahir Azeem R",
    "tahirazeem145",
    "Tahir Azeem portfolio",
    "Tahir Azeem Software Engineer",
    "Software Engineer",
    "Full-Stack Developer",
    "React Developer",
    "Node.js Developer",
    "BOCT",
    "JJCET",
  ],
  authors: [{ name: "Tahir Azeem R", url: "https://tahirazeemportfolio.vercel.app" }],
  creator: "Tahir Azeem R",
  publisher: "Tahir Azeem R",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://tahirazeemportfolio.vercel.app",
    siteName: "Tahir Azeem Portfolio",
    title: "Tahir Azeem (tahirazeem) | Software Engineer Portfolio",
    description:
      "Explore the portfolio, projects, skills, and resume of Tahir Azeem R — Software Engineer specializing in scalable full-stack web apps and AI-integrated solutions.",
    images: [
      {
        url: "/img/portfolioimg/project thumb.png",
        width: 1200,
        height: 630,
        alt: "Tahir Azeem — Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tahir Azeem (tahirazeem) | Software Engineer Portfolio",
    description:
      "Official portfolio of Tahir Azeem R — Software Engineer & Full-Stack Developer.",
    images: ["/img/portfolioimg/project thumb.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "wTq82baHRDElzcp7Dps6Xk5FFeSjp2Df5rb-C0iLo6I",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://tahirazeemportfolio.vercel.app/#person",
      name: "Tahir Azeem R",
      alternateName: ["Tahir Azeem", "tahirazeem", "tahirazeem145"],
      url: "https://tahirazeemportfolio.vercel.app",
      jobTitle: "Software Engineer",
      description:
        "Software Engineer and Full-Stack Developer specializing in Java, JavaScript, React, Node.js, Express.js, MongoDB, and AI-integrated systems.",
      email: "mailto:tahirazeems145s@gmail.com",
      sameAs: [
        "https://github.com/tahirazeem145",
        "https://www.linkedin.com/in/tahirazeem-r",
      ],
      worksFor: {
        "@type": "Organization",
        name: "BOCT",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "J.J. College of Engineering and Technology",
      },
      knowsAbout: [
        "Software Engineering",
        "Full-Stack Web Development",
        "Java",
        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://tahirazeemportfolio.vercel.app/#website",
      url: "https://tahirazeemportfolio.vercel.app",
      name: "Tahir Azeem Portfolio",
      description: "Official Software Engineer portfolio of Tahir Azeem R (tahirazeem).",
      publisher: {
        "@id": "https://tahirazeemportfolio.vercel.app/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <SmoothScroll />
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
