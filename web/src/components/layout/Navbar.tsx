"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/data/nav";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/cn";

const MENU_EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        isScrolled ? "py-3" : "py-6",
      )}
    >
      <div
        className={cn(
          "mx-auto grid max-w-6xl grid-cols-[auto_1fr_auto] items-center rounded-full px-6 transition-all duration-500 md:grid-cols-3",
          isScrolled ? "glass-strong py-2.5 mx-4 sm:mx-auto" : "bg-transparent py-2",
        )}
      >
        <Link
          href="/"
          className="font-logo text-lg font-semibold tracking-tight justify-self-start"
        >
          DELB<span className="text-gradient">.</span>
        </Link>

        <nav className="hidden items-center justify-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative text-sm transition-colors",
                  isActive ? "text-foreground" : "text-foreground-muted hover:text-foreground",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-gradient-accent transition-all duration-300",
                    isActive ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden justify-self-end md:block">
          <MagneticButton href="/contact" className="!px-5 !py-2.5 !text-xs">
            Start a Project
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative z-[60] col-start-3 flex h-9 w-9 flex-col items-center justify-center justify-self-end gap-[5px] rounded-full text-foreground md:hidden"
        >
          <span
            className="h-px w-5 bg-current transition-transform duration-500"
            style={{
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transform: isOpen ? "rotate(45deg) translateY(9px)" : "none",
            }}
          />
          <span
            className="h-px w-5 bg-current transition-all duration-500"
            style={{
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              opacity: isOpen ? 0 : 1,
              transform: isOpen ? "scale(0.5)" : "none",
            }}
          />
          <span
            className="h-px w-5 bg-current transition-transform duration-500"
            style={{
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transform: isOpen ? "rotate(-45deg) translateY(-9px)" : "none",
            }}
          />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 md:hidden"
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: MENU_EASE }}
              className="glass-strong fixed inset-y-0 right-0 z-50 flex w-[85%] max-w-[340px] flex-col border-l border-white/10 bg-background/95 p-6 pt-24 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-1 flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{
                      duration: 0.4,
                      ease: MENU_EASE,
                      delay: 0.15 + i * 0.075,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-lg px-4 py-3 text-base text-foreground-muted transition-colors hover:bg-white/5 hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.4, ease: MENU_EASE, delay: 0.45 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-full bg-foreground px-4 py-3 text-center text-sm font-medium text-background"
                >
                  Start a Project
                </Link>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
