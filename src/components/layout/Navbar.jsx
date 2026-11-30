"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../ThemeProvider";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { toggleTheme } = useTheme();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-6 md:px-16 py-5 border-b border-border bg-background/80 backdrop-blur-md">
      <Link href="/">
        <h1 className="text-2xl font-bold text-foreground hover:opacity-80 transition-opacity cursor-pointer">
          Saurabh
        </h1>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-6 text-muted font-medium">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href} 
            className={`hover:text-foreground transition duration-300 ${
              pathname === link.href 
                ? "text-foreground relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-foreground" 
                : ""
            }`}
          >
            {link.name}
          </Link>
        ))}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface transition-colors"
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
          className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface transition-colors z-50"
        >
          <Sun size={24} className="hidden dark:block" />
          <Moon size={24} className="dark:hidden" />
        </button>
        <button 
          className="text-muted hover:text-foreground focus:outline-none z-50"
          onClick={toggleMenu}
          aria-label="Toggle menu"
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
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Link 
                  href={link.href} 
                  className={`text-3xl font-bold tracking-tight ${
                    pathname === link.href 
                      ? "text-foreground" 
                      : "text-muted hover:text-foreground"
                  } transition-colors`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
