"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../ThemeProvider";

const EMAIL = "souravhsingh2002@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=Hello%20Saurabh`;

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { toggleTheme } = useTheme();

  const toggleMenu = () => setIsOpen((prev) => !prev);

  // "/" only matches exactly; other links also match their sub-routes (e.g. /projects/nova)
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  // Lock page scroll while the mobile menu is open, and let Escape close it
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-6 md:px-16 py-4 md:py-5 border-b border-border bg-background/80 backdrop-blur-md">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 group" onClick={() => setIsOpen(false)}>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground text-lg font-black"
        >
          S
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            Saurabh Singh
          </span>
          <span className="hidden lg:block text-xs text-muted">Full Stack Developer</span>
        </span>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-6 text-muted font-medium">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={`hover:text-foreground transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm ${
              isActive(link.href)
                ? "text-foreground relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:rounded-full after:bg-primary"
                : ""
            }`}
          >
            {link.name}
          </Link>
        ))}

        <a
          href={MAILTO}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Contact
        </a>

        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-2 rounded-lg text-muted hover:text-primary hover:bg-primary/10 transition-colors"
        >
          <Sun size={20} className="hidden dark:block" />
          <Moon size={20} className="dark:hidden" />
        </button>
      </div>

      {/* Mobile Controls */}
      <div className="flex items-center gap-1 md:hidden">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-2 rounded-lg text-muted hover:text-primary hover:bg-primary/10 transition-colors z-50"
        >
          <Sun size={24} className="hidden dark:block" />
          <Moon size={24} className="dark:hidden" />
        </button>
        <button
          className="text-muted hover:text-foreground focus:outline-none z-50"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-0 left-0 w-full h-screen bg-background z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`text-3xl font-bold tracking-tight ${
                    isActive(link.href) ? "text-primary" : "text-muted hover:text-foreground"
                  } transition-colors`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + navLinks.length * 0.05 }}
            >
              <a
                href={MAILTO}
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-lg font-medium hover:bg-primary-hover transition-colors"
              >
                <Mail size={20} />
                Contact
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}