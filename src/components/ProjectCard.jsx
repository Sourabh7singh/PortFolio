"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, CheckCircle2 } from "lucide-react";

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5 0-1.4-.5-2.5-1.5-3.5.1-.3.4-1.6-.2-3.5 0 0-1-.3-3.3 1.2a11.5 11.5 0 0 0-6 0C7 2.2 6 2.5 6 2.5c-.6 1.9-.3 3.2-.2 3.5-.9 1-1.5 2.1-1.5 3.5 0 5 3 6.2 6 6.5-.4.4-.8 1.1-.9 2.2V22" />
    <path d="M9 20c-4 1-5-2-7-2" />
  </svg>
);

const chipHoverColors = [
  "group-hover:border-green-500/40 group-hover:bg-green-500/10 group-hover:text-green-600 dark:group-hover:text-green-400",
  "group-hover:border-blue-500/40 group-hover:bg-blue-500/10 group-hover:text-blue-600 dark:group-hover:text-blue-400",
  "group-hover:border-amber-500/40 group-hover:bg-amber-500/10 group-hover:text-amber-600 dark:group-hover:text-amber-400",
  "group-hover:border-purple-500/40 group-hover:bg-purple-500/10 group-hover:text-purple-600 dark:group-hover:text-purple-400",
  "group-hover:border-rose-500/40 group-hover:bg-rose-500/10 group-hover:text-rose-600 dark:group-hover:text-rose-400",
];

export default function ProjectCard({ project }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ rotateX, rotateY, glareX, glareY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -8 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col justify-between h-full border border-border bg-surface p-6 md:p-8 rounded-3xl hover:border-green-500/40 hover:shadow-[0_20px_50px_rgba(34,197,94,0.12)] transition-all duration-500"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: "transform 0.15s ease-out",
      }}
    >
      {/* Overlay on hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-green-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Glare / light streak */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(127,127,127,0.10) 0%, transparent 60%)`,
        }}
      />
      
      <div className="relative z-10">
        <h2 className="text-xl md:text-3xl font-bold text-foreground transition-colors duration-300 mb-3">
          {project.live && project.live !== "#" ? (
            <a 
            href={project.live} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 text-foreground hover:text-green-600 dark:hover:text-green-400 transition-all group/link"
            >
              {project.title}
              <ExternalLink size={30} className="group-hover/link:scale-110 transition-transform" />
            </a>
          ) : project.title }
        </h2>
        <p className="text-muted mb-6 text-[13px] md:text-base leading-relaxed">
          {project.description}
        </p>

        {project.features && project.features.length > 0 && (
          <div className="mb-6 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-subtle mb-3">Key Features</h3>
            <ul className="space-y-2">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted transition-colors duration-300 group-hover:text-foreground">
                  <CheckCircle2 size={14} className="mt-1 text-subtle transition-colors duration-300 group-hover:text-green-500 dark:group-hover:text-green-400 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-8 mt-4">
          {project.tech.map((techItem, index) => (
            <span 
              key={index}
              className={`text-[10px] md:text-xs font-bold px-3 py-1 rounded-full bg-surface-2 text-muted border border-border transition-all duration-300 group-hover:-translate-y-0.5 ${chipHoverColors[index % chipHoverColors.length]}`}
            >
              {techItem}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between mt-auto pt-6 border-t border-border">
        <div className="flex items-center gap-4">
          {project.github !== "#" && (
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted hover:text-green-600 dark:hover:text-green-400 transition-all group/link"
            >
              <GithubIcon size={18} className="group-hover/link:scale-110 transition-transform" />
              <span className="font-medium">Source</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
