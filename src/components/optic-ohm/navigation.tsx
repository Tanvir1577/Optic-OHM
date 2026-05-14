'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Overview', href: '#three-zero' },
  { label: 'Energy', href: '#energy' },
  { label: 'Industry', href: '#industry' },
  { label: 'Employment', href: '#employment' },
  { label: 'Environment', href: '#environment' },
  { label: 'AI Core', href: '#ai-core' },
  { label: 'Simulation', href: '#simulation' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    setScrolled(scrollTop > 50);
    setScrollProgress(progress);

    // Determine active section
    const sections = navLinks.map((link) => link.href.replace('#', ''));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Main nav bar */}
      <nav
        className={cn(
          'transition-all duration-500 ease-out',
          scrolled
            ? 'bg-[#050510]/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-emerald-500/5'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center gap-2.5"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 ring-1 ring-emerald-500/20 transition-all duration-300 group-hover:bg-emerald-500/20 group-hover:ring-emerald-500/40 md:h-10 md:w-10">
                <Zap className="h-5 w-5 text-emerald-400 md:h-6 md:w-6" />
                <div className="absolute inset-0 rounded-lg bg-emerald-400/5 blur-md transition-all duration-300 group-hover:bg-emerald-400/10 group-hover:blur-lg" />
              </div>
              <span
                className="text-lg font-bold tracking-wider md:text-xl"
                style={{
                  background:
                    'linear-gradient(135deg, #10b981, #34d399, #6ee7b7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))',
                }}
              >
                OPTIC OHM
              </span>
            </a>

            {/* Desktop nav links */}
            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    'relative rounded-md px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-emerald-400',
                    activeSection === link.href.replace('#', '')
                      ? 'text-emerald-400'
                      : 'text-white/60'
                  )}
                >
                  {link.label}
                  {activeSection === link.href.replace('#', '') && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-emerald-400"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Mobile hamburger */}
            <div className="flex lg:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative text-white/70 hover:bg-white/5 hover:text-emerald-400"
                  >
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[300px] border-white/5 bg-[#0a0a1a]/95 backdrop-blur-2xl"
                >
                  <SheetHeader className="pt-8 pb-4">
                    <SheetTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-emerald-400" />
                      <span
                        className="text-lg font-bold tracking-wider"
                        style={{
                          background:
                            'linear-gradient(135deg, #10b981, #34d399)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        OPTIC OHM
                      </span>
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-1 px-4">
                    {navLinks.map((link, i) => (
                      <motion.button
                        key={link.href}
                        initial={{ x: 30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                        onClick={() => handleNavClick(link.href)}
                        className={cn(
                          'flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition-all duration-200',
                          activeSection === link.href.replace('#', '')
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : 'text-white/60 hover:bg-white/5 hover:text-white'
                        )}
                      >
                        <div
                          className={cn(
                            'h-1.5 w-1.5 rounded-full transition-colors',
                            activeSection === link.href.replace('#', '')
                              ? 'bg-emerald-400'
                              : 'bg-white/20'
                          )}
                        />
                        {link.label}
                      </motion.button>
                    ))}
                  </div>
                  <SheetFooter className="px-4 pt-6">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <p className="text-center text-xs text-white/30">
                      A World of Three Zeros
                    </p>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Scroll progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-purple-500"
            style={{ width: `${scrollProgress}%` }}
            transition={{ duration: 0.1, ease: 'linear' }}
          />
        </div>
      </nav>
    </motion.header>
  );
}
