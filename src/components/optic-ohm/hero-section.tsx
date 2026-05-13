'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Briefcase, Leaf, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const statCardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 1.4 + i * 0.15,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const stats = [
  {
    icon: Heart,
    label: 'Zero Poverty',
    gradient: 'gradient-text-emerald',
    glow: 'rgba(16, 185, 129, 0.35)',
    borderColor: 'border-emerald-500/20',
    hoverBorder: 'hover:border-emerald-500/40',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Briefcase,
    label: 'Zero Unemployment',
    gradient: 'gradient-text-amber',
    glow: 'rgba(245, 158, 11, 0.35)',
    borderColor: 'border-amber-500/20',
    hoverBorder: 'hover:border-amber-500/40',
    iconColor: 'text-amber-400',
  },
  {
    icon: Leaf,
    label: 'Zero Carbon',
    gradient: 'gradient-text-cyan',
    glow: 'rgba(6, 182, 212, 0.35)',
    borderColor: 'border-cyan-500/20',
    hoverBorder: 'hover:border-cyan-500/40',
    iconColor: 'text-cyan-400',
  },
];

/* ------------------------------------------------------------------ */
/*  Floating particles                                                 */
/* ------------------------------------------------------------------ */

function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 13) % 100}%`,
    size: Math.max(2, (i % 4) + 1),
    delay: `${(i * 1.7) % 8}s`,
    duration: `${6 + (i % 5)}s`,
    opacity: 0.15 + (i % 3) * 0.1,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-emerald-400"
          style={{
            left: p.left,
            bottom: '-5%',
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `particle-drift ${p.duration} ${p.delay} linear infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Glowing orbs                                                       */
/* ------------------------------------------------------------------ */

function GlowingOrbs() {
  const orbs = [
    {
      size: 'w-72 h-72 sm:w-96 sm:h-96',
      color: 'bg-emerald-500',
      top: '10%',
      left: '-10%',
      opacity: 'opacity-[0.07]',
      animation: 'animate-[glow-pulse_6s_ease-in-out_infinite]',
    },
    {
      size: 'w-56 h-56 sm:w-80 sm:h-80',
      color: 'bg-purple-500',
      top: '50%',
      right: '-8%',
      opacity: 'opacity-[0.06]',
      animation: 'animate-[glow-pulse-purple_8s_ease-in-out_infinite]',
    },
    {
      size: 'w-48 h-48 sm:w-64 sm:h-64',
      color: 'bg-cyan-500',
      bottom: '10%',
      left: '20%',
      opacity: 'opacity-[0.05]',
      animation: 'animate-[glow-pulse-cyan_7s_ease-in-out_infinite]',
    },
    {
      size: 'w-40 h-40 sm:w-52 sm:h-52',
      color: 'bg-amber-500',
      top: '25%',
      right: '25%',
      opacity: 'opacity-[0.04]',
      animation: 'animate-[glow-pulse-amber_9s_ease-in-out_infinite]',
    },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <div
          key={i}
          className={cn(
            'absolute rounded-full blur-3xl',
            orb.size,
            orb.color,
            orb.opacity,
            orb.animation
          )}
          style={{ top: orb.top, left: orb.left, right: orb.right, bottom: orb.bottom }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Orbiting SVG rings                                                 */
/* ------------------------------------------------------------------ */

function OrbitalRings() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <svg
        className="absolute opacity-30"
        width="600"
        height="600"
        viewBox="0 0 600 600"
        fill="none"
        style={{ width: 'min(80vw, 600px)', height: 'min(80vw, 600px)' }}
      >
        {/* Outer orbit - slow spin */}
        <g style={{ animation: 'spin-slow 30s linear infinite', transformOrigin: '300px 300px' }}>
          <circle cx="300" cy="300" r="260" stroke="url(#orbitGrad1)" strokeWidth="0.5" strokeDasharray="4 8" />
          <circle cx="300" cy="40" r="4" fill="#10b981" opacity="0.8" />
          <circle cx="300" cy="560" r="3" fill="#34d399" opacity="0.6" />
        </g>

        {/* Middle orbit - reverse spin */}
        <g style={{ animation: 'spin-reverse 22s linear infinite', transformOrigin: '300px 300px' }}>
          <circle cx="300" cy="300" r="200" stroke="url(#orbitGrad2)" strokeWidth="0.5" strokeDasharray="6 10" />
          <circle cx="100" cy="300" r="3.5" fill="#8b5cf6" opacity="0.7" />
          <circle cx="500" cy="300" r="3" fill="#a78bfa" opacity="0.5" />
        </g>

        {/* Inner orbit */}
        <g style={{ animation: 'spin-slow 15s linear infinite', transformOrigin: '300px 300px' }}>
          <circle cx="300" cy="300" r="140" stroke="url(#orbitGrad3)" strokeWidth="0.5" strokeDasharray="3 6" />
          <circle cx="300" cy="160" r="2.5" fill="#06b6d4" opacity="0.7" />
        </g>

        {/* Decorative connecting lines */}
        <line x1="300" y1="40" x2="100" y2="300" stroke="#10b981" strokeWidth="0.2" opacity="0.2" />
        <line x1="500" y1="300" x2="300" y2="160" stroke="#8b5cf6" strokeWidth="0.2" opacity="0.2" />

        {/* Gradient defs */}
        <defs>
          <linearGradient id="orbitGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="orbitGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="orbitGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero Section                                                       */
/* ------------------------------------------------------------------ */

export default function HeroSection() {
  const scrollToOverview = () => {
    const el = document.getElementById('three-zero');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="noise-overlay relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050510]"
    >
      {/* Hex grid background */}
      <div className="bg-hex-pattern pointer-events-none absolute inset-0" />

      {/* Glowing orbs */}
      <GlowingOrbs />

      {/* Particles */}
      <Particles />

      {/* Orbital rings */}
      <OrbitalRings />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center px-4 text-center"
      >
        {/* Main title */}
        <motion.h1
          variants={itemVariants}
          className="gradient-text-rainbow mb-6 text-5xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl"
        >
          OPTIC OHM
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="mb-4 text-xl font-semibold tracking-wide sm:text-2xl md:text-3xl"
          style={{
            background: 'linear-gradient(135deg, #10b981, #34d399, #6ee7b7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          A World of Three Zeros
        </motion.p>

        {/* Description line 1 */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mb-2 max-w-2xl text-sm leading-relaxed text-white/50 sm:text-base md:text-lg"
        >
          The New Economics of Zero Poverty, Zero Unemployment, and Zero Net
          Carbon Emissions
        </motion.p>

        {/* Description line 2 */}
        <motion.p
          variants={itemVariants}
          className="mb-10 text-xs text-white/30 sm:text-sm md:text-base"
        >
          Based on the Vision of Nobel Laureate Muhammad Yunus
        </motion.p>

        {/* CTA Button */}
        <motion.div variants={itemVariants}>
          <Button
            onClick={scrollToOverview}
            size="lg"
            className="group relative overflow-hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-8 py-6 text-base font-semibold text-emerald-400 backdrop-blur-sm transition-all duration-500 hover:border-emerald-400/50 hover:bg-emerald-500/20 hover:text-emerald-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] sm:px-10 sm:py-7 sm:text-lg"
          >
            <span className="relative z-10">Explore the System</span>
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full border border-emerald-400/20 animate-[breathe_2.5s_ease-in-out_infinite]" />
            <span className="absolute inset-0 rounded-full border border-emerald-400/10 animate-[breathe_2.5s_ease-in-out_infinite_0.5s]" />
          </Button>
        </motion.div>

        {/* Stat cards */}
        <motion.div
          className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-3"
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                custom={i}
                variants={statCardVariants}
                className={cn(
                  'glass-card glass-card-hover flex flex-col items-center gap-3 rounded-xl border p-5 transition-all duration-500 sm:p-6',
                  stat.borderColor,
                  stat.hoverBorder
                )}
                style={{ boxShadow: `0 0 20px ${stat.glow}` }}
              >
                <div
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 sm:h-14 sm:w-14',
                    stat.iconColor
                  )}
                >
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <span
                  className={cn(
                    'text-base font-bold tracking-wide sm:text-lg',
                    stat.gradient
                  )}
                >
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.button
          onClick={scrollToOverview}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-white/20 transition-colors hover:text-white/40"
          aria-label="Scroll to overview"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.button>
      </motion.div>
    </section>
  );
}
