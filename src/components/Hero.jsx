"use client";

import { useEffect, useState } from "react";
import RobotScene from "./Robot";

import { 
  titles,
  EMAIL,
  GITHUB,
  LINKEDIN,
  RESUME
} from "@/data/constants"; 


const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const outlineBtn =
  "px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-primary/40 text-foreground font-medium hover:border-primary hover:text-primary hover:scale-105 transition duration-300 text-sm sm:text-base";

export default function Hero() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = titles[index];

    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setText(current.substring(0, text.length + 1));

        if (text === current) {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        // Deleting
        setText(current.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, index]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-16 py-8 md:py-0 gap-4 md:gap-8 overflow-hidden relative z-[2]">
      {/* LEFT CONTENT */}
      <section className="flex flex-col justify-center items-center md:items-start text-center md:text-left md:w-1/2 space-y-5 md:space-y-6 order-1 md:order-1">

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight text-foreground">
          Hi, I'm <span className="text-primary">Saurabh</span>
        </h1>

        <h2 className="text-base sm:text-lg md:text-3xl font-semibold text-muted min-h-[28px] md:min-h-[40px]">
          <span className="text-foreground">{text}</span>
          <span className="ml-1 animate-pulse text-primary">|</span>
        </h2>

        {/* Status */}
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs sm:text-sm text-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Python Developer at Befisc · Open to new opportunities
        </p>

        <p className="text-muted text-sm sm:text-base md:text-lg max-w-lg leading-relaxed">
          I build backend-heavy web apps that scale: serverless APIs handling
          1000+ requests per second, real-time dashboards for thousands of
          concurrent users, and queries tuned to run 30-40% faster.
        </p>

        <div className="flex gap-3 sm:gap-4 mt-2 md:mt-4 flex-wrap justify-center md:justify-start items-center">

          {/* <Link
            href="/projects"
            className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-primary text-primary-foreground font-medium shadow-[0_10px_30px_-10px_var(--glow)] hover:bg-primary-hover hover:shadow-[0_18px_40px_-12px_var(--glow)] hover:scale-105 transition duration-300 text-sm sm:text-base"
          >
            🚀 View Projects
          </Link> */}

          <a href={RESUME} download className={outlineBtn}>
            Download Resume
          </a>

          <a href={`mailto:${EMAIL}?subject=Hello%20Saurabh`} className={outlineBtn}>
            Contact Me
          </a>
          {/* Social links */}
          <div className="flex items-center gap-5 text-muted">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Saurabh on GitHub"
              className="hover:text-primary transition"
            >
              <GithubIcon />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Saurabh on LinkedIn"
              className="hover:text-primary transition"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>

      </section>

      {/* RIGHT - ROBOT */}
      <section className="md:w-1/2 w-full flex justify-center items-center relative order-2 md:order-2">

        {/* Glow */}
        <div className="absolute w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[450px] md:h-[450px] bg-primary/20 blur-[100px] md:blur-[120px] rounded-full"></div>

        {/* Robot */}
        <div className="w-full max-w-[500px] md:max-w-[600px] z-10 flex justify-center">
          <RobotScene />
        </div>

      </section>

    </div>
  );
}