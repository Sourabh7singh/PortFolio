"use client";

import { motion } from "framer-motion";
import { Code2, Server, Wrench, Sparkles, Coffee, Rocket, Layers, GitBranch } from "lucide-react";
import AnimatedCounter from "../../components/AnimatedCounter";
import { skills,journey } from "@/data/constants";

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };


  return (
    <main className="min-h-screen px-6 md:px-16 py-16 md:py-24 bg-background text-foreground relative z-[2]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-foreground border border-border rounded-full bg-surface"
          >
            About
          </motion.span>
          <h1 className="text-3xl md:text-6xl font-extrabold mb-6 tracking-tight text-foreground">
            About <span className="text-foreground">Me</span>
          </h1>
        </motion.div>

        {/* STATS ROW */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          <AnimatedCounter target={5} suffix="+" label="Projects Built" icon={<Rocket size={28} />} />
          <AnimatedCounter target={18} suffix="+" label="Technologies" icon={<Layers size={28} />} />
          <AnimatedCounter target={500} suffix="+" label="Commits" icon={<GitBranch size={28} />} />
          <AnimatedCounter target={1000} suffix="+" label="Cups of Coffee" icon={<Coffee size={28} />} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* BIO SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-muted leading-relaxed text-lg"
          >
            <p>
              Hi! I'm <span className="text-foreground font-semibold">Saurabh Singh</span>, a passionate Full Stack Developer focused on building highly scalable, performant, and user-centric web applications.
            </p>
            <p>
              I thrive on architecting full digital ecosystems. Whether it's designing a polished glassmorphism interface with Next.js or engineering a real-time hyper-local platform utilizing Socket.io and Redis, I love solving complex engineering challenges.
            </p>
            <div className="flex items-center gap-3 mt-8 p-5 rounded-2xl bg-surface border border-border">
              <Sparkles className="text-foreground w-8 h-8 flex-shrink-0" />
              <p className="text-foreground text-sm md:text-base font-medium">
                "Continuously learning and exploring the edges of modern web capability."
              </p>
            </div>

            {/* JOURNEY TIMELINE */}
            <div className="mt-10">
              <h3 className="text-xl font-bold text-foreground mb-6">My Journey</h3>
              <div className="space-y-0 relative">
                {/* Vertical line */}
                <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-border" />

                {journey.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex gap-4 pb-6 relative"
                  >
                    {/* Dot */}
                    <div className="w-4 h-4 mt-1 rounded-full bg-foreground border-2 border-background flex-shrink-0 z-10" />
                    <div>
                      <span className="text-xs font-bold text-muted tracking-wider">{item.year}</span>
                      <h4 className="text-foreground font-semibold text-sm">{item.title}</h4>
                      <p className="text-subtle text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* SKILLS MATRIX */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Frontend */}
            <motion.div variants={itemVariants} className="p-6 rounded-2xl border border-border bg-surface shadow-sm hover:border-foreground/20 transition-colors duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="text-foreground" />
                <h3 className="text-xl font-bold text-foreground">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.Frontend.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full bg-surface-2 text-foreground border border-border cursor-default hover:border-foreground/30 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Backend */}
            <motion.div variants={itemVariants} className="p-6 rounded-2xl border border-border bg-surface shadow-sm hover:border-foreground/20 transition-colors duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Server className="text-foreground" />
                <h3 className="text-xl font-bold text-foreground">Backend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.Backend.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full bg-surface-2 text-foreground border border-border cursor-default hover:border-foreground/30 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Tools */}
            <motion.div variants={itemVariants} className="p-6 rounded-2xl border border-border bg-surface shadow-sm hover:border-foreground/20 transition-colors duration-300">
              <div className="flex items-center gap-3 mb-4">
                <Wrench className="text-foreground" />
                <h3 className="text-xl font-bold text-foreground">Tools & Architecture</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.Tools.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full bg-surface-2 text-foreground border border-border cursor-default hover:border-foreground/30 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
