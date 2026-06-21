"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X, ChevronDown, Phone, Users } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#0f2e72]/95 backdrop-blur-lg border-b border-white/15 shadow-lg shadow-navy-900/20 py-3"
          : "bg-[#0f2e72]/80 backdrop-blur-md border-b border-white/10 py-5"
      )}
    >
      <div className="container-main flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setIsMobileOpen(false)}>
          <div className="relative w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] overflow-hidden">
            {/* White blur glow behind logo */}
            <div className="absolute w-7 h-7 rounded-full bg-white/60 blur-lg pointer-events-none" />
            <Image
              src="/logo-icon.png"
              alt="CareerCoachIJ Logo"
              width={28}
              height={28}
              className="object-contain relative z-10"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-xl leading-tight text-white tracking-tight">
              CareerCoach<span className="text-accent-400">IJ</span>
            </span>
            <span className="text-[10px] text-white/60 tracking-wider font-medium">
              by Admigo • Germany Study & Career
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = isLinkActive(item.href);
            return (
              <div
                key={item.href}
                className="relative py-2 group"
                onMouseEnter={() => item.children && setActiveDropdown(item.href)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "px-1 py-1.5 text-sm font-medium transition-all duration-200 flex items-center gap-1.5 relative",
                    isActive
                      ? "text-accent-400 font-semibold"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-white/50 group-hover:text-white transition-transform duration-300",
                        activeDropdown === item.href && "rotate-180"
                      )}
                    />
                  )}

                  {/* Underline active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-400 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.href && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-[#0c1f45]/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_60px_-12px_rgba(0,0,0,0.5)] border border-white/[0.08] p-2 z-50"
                    >
                      {/* Subtle inner glow */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
                      
                      <div className="relative space-y-0.5">
                        {item.children.map((child, idx) => {
                          const isChildActive = pathname === child.href;
                          return (
                            <Link
                              key={`${child.href}-${idx}`}
                              href={child.href}
                              className={cn(
                                "flex items-center min-h-[44px] px-4 py-2.5 text-[14px] font-medium rounded-xl transition-all duration-200 relative group/item",
                                isChildActive
                                  ? "text-accent-400 bg-accent-500/[0.08]"
                                  : "text-white/70 hover:text-white hover:bg-white/[0.06]"
                              )}
                            >
                              {/* Active indicator bar */}
                              {isChildActive && (
                                <motion.div
                                  layoutId="dropdownActiveIndicator"
                                  className="absolute left-1.5 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-accent-400 rounded-full"
                                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                />
                              )}
                              <span className={cn(isChildActive && "ml-2")}>
                                {child.label}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* CTA + Mobile Toggle + Personal Brand Indicator */}
        <div className="flex items-center gap-6">
          {/* Personal Brand Trust Badge */}
          <div className="hidden xl:flex items-center gap-2.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors duration-250">
            <div className="relative w-8 h-8 rounded-full gradient-accent flex items-center justify-center text-white font-bold text-xs shadow-inner">
              IJ
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-accent-400 border-2 border-navy-800 rounded-full"></span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold text-white leading-tight">Irshan Jaffer</span>
              <span className="text-[9px] text-accent-400 font-semibold tracking-wide flex items-center gap-0.5">
                <Users className="w-2.5 h-2.5" /> 22K+ Followers
              </span>
            </div>
          </div>

          <Link
            href="/contact"
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent-500 to-emerald-600 text-white rounded-2xl text-sm font-semibold shadow-md hover:shadow-lg hover:shadow-accent-500/25 hover:from-accent-600 hover:to-emerald-700 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Phone className="w-4 h-4" />
            Book Free Consultation
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-navy-900/95 backdrop-blur-lg border-t border-white/10 overflow-hidden"
          >
            <nav className="container-main py-4 space-y-1 max-h-[calc(100vh-80px)] overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const isActive = isLinkActive(item.href);
                return (
                  <div key={item.href}>
                    <div className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileOpen(false)}
                        className={cn(
                          "flex-1 font-medium transition-colors",
                          isActive ? "text-accent-400 font-semibold" : "text-white/80 hover:text-white"
                        )}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === item.href ? null : item.href)}
                          className="p-1 text-white/50 hover:text-white focus:outline-none"
                        >
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 transition-transform duration-200",
                              activeDropdown === item.href && "rotate-180"
                            )}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {item.children && activeDropdown === item.href && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="pl-4 space-y-1 overflow-hidden"
                        >
                          {item.children.map((child, idx) => {
                            const isChildActive = pathname === child.href;
                            return (
                              <Link
                                key={`${child.href}-${idx}`}
                                href={child.href}
                                onClick={() => setIsMobileOpen(false)}
                                className={cn(
                                  "block px-4 py-2 text-sm rounded-lg transition-colors",
                                  isChildActive
                                    ? "text-accent-400 bg-white/5 font-semibold"
                                    : "text-white/60 hover:text-white hover:bg-white/5"
                                )}
                              >
                                {child.label}
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-4 border-t border-white/10 space-y-3">
                {/* Personal brand in mobile menu */}
                <div className="flex items-center gap-3 px-4 py-2">
                  <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center text-white font-bold text-sm shadow-inner">
                    IJ
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold text-white">Irshan Jaffer</span>
                    <span className="text-xs text-accent-400">22K+ Followers on Instagram</span>
                  </div>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-gradient-to-r from-accent-500 to-emerald-600 text-white rounded-2xl text-sm font-semibold shadow-md"
                >
                  <Phone className="w-4 h-4" />
                  Book Free Consultation
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
