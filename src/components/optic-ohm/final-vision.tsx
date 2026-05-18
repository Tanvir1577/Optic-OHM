'use client';

import { useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Activity,
  Target,
  Building2,
  Globe,
  Heart,
  Briefcase,
  Leaf,
  ArrowRight,
  BookOpen,
  Award,
  Quote,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

/* ------------------------------------------------------------------ */
/*  Quote Block — GRAND                                                */
/* ------------------------------------------------------------------ */
function QuoteBlock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.93 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto max-w-5xl px-6 sm:px-10"
    >
      {/* Glass card with gradient border */}
      <div className="relative rounded-2xl p-1">
        {/* Gradient border */}
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(16,185,129,0.4) 0%, rgba(139,92,246,0.4) 30%, rgba(6,182,212,0.4) 60%, rgba(245,158,11,0.4) 100%)',
          }}
        />
        {/* Animated shimmer on border */}
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 40%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.08) 60%, transparent 100%)',
            backgroundSize: '200% 100%',
          }}
          animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: [0, 0, 1, 1] }}
        />
        {/* Inner glass */}
        <div
          className="relative rounded-2xl px-6 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16 text-center"
          style={{
            background: 'rgba(5,5,16,0.85)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Soft glow behind quote */}
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.08) 0%, rgba(16,185,129,0.05) 40%, transparent 70%)',
            }}
          />

          {/* Large quotation marks — opening */}
          <span
            className="absolute top-4 left-6 sm:top-2 sm:left-4 text-8xl sm:text-9xl font-serif leading-none select-none"
            style={{
              background: 'linear-gradient(135deg, #10b981, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              opacity: 0.45,
            }}
          >
            &ldquo;
          </span>

          {/* Large quotation marks — closing */}
          <span
            className="absolute bottom-4 right-6 sm:bottom-2 sm:right-4 text-8xl sm:text-9xl font-serif leading-none select-none"
            style={{
              background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              opacity: 0.45,
            }}
          >
            &rdquo;
          </span>

          {/* Quote text */}
          <p className="relative z-10 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-semibold leading-relaxed sm:leading-relaxed md:leading-relaxed lg:leading-relaxed xl:leading-[1.3]">
            <span className="text-white/80">OPTIC OHM is a fully connected ecosystem where energy, industry, employment and environment work together to achieve </span>
            {/* Zero Poverty — emerald gradient */}
            <span
              className="font-bold"
              style={{
                background: 'linear-gradient(135deg, #10b981, #34d399, #6ee7b7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Zero Poverty
            </span>
            <span className="text-white/50">, </span>
            {/* Zero Unemployment — cyan gradient */}
            <span
              className="font-bold"
              style={{
                background: 'linear-gradient(135deg, #06b6d4, #22d3ee, #67e8f9)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Zero Unemployment
            </span>
            <span className="text-white/50"> and </span>
            {/* Zero Net Carbon Emission — green gradient */}
            <span
              className="font-bold"
              style={{
                background: 'linear-gradient(135deg, #22c55e, #4ade80, #86efac)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Zero Net Carbon Emission
            </span>
            <span className="text-white/60">.</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Pillar Summary Cards                                               */
/* ------------------------------------------------------------------ */
const pillars = [
  {
    icon: Activity,
    title: 'Living Simulation System',
    description:
      'Not just a website — a breathing, real-time ecosystem model that evolves with every interaction',
    color: '#10b981',
    borderColor: 'rgba(16,185,129,0.2)',
  },
  {
    icon: Target,
    title: 'Three Zero Ecosystem',
    description:
      'Zero Poverty, Zero Unemployment, and Zero Net Carbon — a self-reinforcing cycle of prosperity',
    color: '#f59e0b',
    borderColor: 'rgba(245,158,11,0.2)',
  },
  {
    icon: Building2,
    title: 'Futuristic AI City',
    description:
      'AI-powered urban management where every system works in harmony',
    color: '#8b5cf6',
    borderColor: 'rgba(139,92,246,0.2)',
  },
  {
    icon: Globe,
    title: 'Sustainability Platform',
    description:
      'Visualizing and building a sustainable future for all humanity',
    color: '#06b6d4',
    borderColor: 'rgba(6,182,212,0.2)',
  },
];

function PillarCards() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
    >
      {pillars.map((pillar, i) => {
        const Icon = pillar.icon;
        const number = `0${i + 1}`;
        return (
          <motion.div
            key={pillar.title}
            variants={itemVariants}
            className="glass-card group relative rounded-xl p-5 sm:p-6 text-center transition-all duration-500 hover:-translate-y-1"
            style={{
              borderColor: pillar.borderColor,
              borderBottomColor: 'transparent',
            }}
          >
            {/* Bottom border highlight on hover */}
            <div
              className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"
              style={{
                backgroundColor: pillar.color,
                boxShadow: `0 0 12px ${pillar.color}, 0 0 24px ${pillar.color}40`,
              }}
            />

            {/* Glow on hover */}
            <div
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                boxShadow: `0 0 40px ${pillar.color}18, inset 0 0 40px ${pillar.color}08`,
              }}
            />

            {/* Faded number */}
            <span
              className="absolute top-3 left-4 text-3xl font-black leading-none select-none"
              style={{ color: pillar.color, opacity: 0.07 }}
            >
              {number}
            </span>

            <div className="relative z-10">
              <div
                className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: `${pillar.color}12`,
                  border: `1px solid ${pillar.color}25`,
                }}
              >
                <Icon className="h-7 w-7" style={{ color: pillar.color }} />
              </div>
              <h3
                className="mb-2 text-sm sm:text-base font-bold"
                style={{ color: pillar.color }}
              >
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/40 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Three Zero Interconnected Circles — More dramatic                  */
/* ------------------------------------------------------------------ */
function ThreeZeroSymbol() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const circles = [
    { cx: 200, cy: 120, r: 78, label: 'Poverty', color: '#10b981' },
    { cx: 400, cy: 120, r: 78, label: 'Unemployment', color: '#f59e0b' },
    { cx: 300, cy: 290, r: 78, label: 'Carbon', color: '#06b6d4' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-lg"
    >
      <svg ref={ref} viewBox="0 0 600 420" className="w-full h-auto" fill="none">
        <defs>
          {circles.map((c, i) => (
            <linearGradient key={i} id={`zeroGrad${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={c.color} stopOpacity="0.22" />
              <stop offset="100%" stopColor={c.color} stopOpacity="0.05" />
            </linearGradient>
          ))}
          {/* Glow filter for circles */}
          <filter id="circleGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Strong red glow for strikethrough */}
          <filter id="strikeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connecting lines between circles */}
        <line x1="262" y1="135" x2="338" y2="135" stroke="#10b981" strokeWidth="1" opacity="0.3" strokeDasharray="4 3" className="energy-line" />
        <line x1="238" y1="180" x2="362" y2="240" stroke="#f59e0b" strokeWidth="1" opacity="0.3" strokeDasharray="4 3" className="energy-line" />
        <line x1="362" y1="180" x2="238" y2="240" stroke="#06b6d4" strokeWidth="1" opacity="0.3" strokeDasharray="4 3" className="energy-line" />

        {/* Circles with labels */}
        {circles.map((c, i) => (
          <g key={i}>
            {/* Pulsing glow effect behind circle */}
            <motion.circle
              cx={c.cx}
              cy={c.cy}
              r={c.r + 2}
              fill={c.color}
              initial={{ opacity: 0 }}
              animate={
                inView
                  ? {
                      opacity: [0.04, 0.1, 0.04],
                      r: [c.r + 2, c.r + 8, c.r + 2],
                    }
                  : {}
              }
              transition={{
                duration: 3,
                delay: 0.5 + i * 0.2,
                repeat: Infinity,
                ease: [0.42, 0, 0.58, 1],
              }}
              style={{ filter: `blur(10px)` }}
            />

            {/* Circle fill */}
            <motion.circle
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              fill={`url(#zeroGrad${i})`}
              stroke={c.color}
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 0.85 } : {}}
              transition={{ duration: 1.2, delay: 0.3 + i * 0.3 }}
              filter="url(#circleGlow)"
            />

            {/* Outer glow ring — pure CSS animation, no Framer Motion pathLength conflict */}
            <circle
              cx={c.cx}
              cy={c.cy}
              r={c.r + 6}
              fill="none"
              stroke={c.color}
              strokeWidth="0.5"
              strokeDasharray="4 6"
              opacity="0.25"
              style={{
                animation: `spin-slow ${20 + i * 5}s linear infinite`,
                transformOrigin: `${c.cx}px ${c.cy}px`,
              }}
            />

            {/* Label text */}
            <text
              x={c.cx}
              y={c.cy - 8}
              textAnchor="middle"
              className="text-base sm:text-lg font-bold"
              fill={c.color}
              opacity="0.9"
            >
              {c.label}
            </text>

            {/* "ZERO" text */}
            <text
              x={c.cx}
              y={c.cy + 15}
              textAnchor="middle"
              className="text-xs font-bold tracking-widest uppercase"
              fill="white"
              opacity="0.6"
            >
              ZERO
            </text>

            {/* Strikethrough line — BRIGHT RED, thicker, strong glow */}
            <motion.line
              x1={c.cx - c.r * 0.72}
              y1={c.cy}
              x2={c.cx + c.r * 0.72}
              y2={c.cy}
              stroke="#ef4444"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.5 + i * 0.4, ease: [0.22, 1, 0.36, 1] }}
              filter="url(#strikeGlow)"
            />

            {/* "ELIMINATED" text — bigger, brighter */}
            <motion.text
              x={c.cx}
              y={c.cy + 32}
              textAnchor="middle"
              className="text-[10px] font-bold tracking-widest uppercase"
              fill="#ef4444"
              initial={{ opacity: 0, y: c.cy + 26 }}
              animate={inView ? { opacity: 0.9, y: c.cy + 32 } : {}}
              transition={{ duration: 0.4, delay: 2 + i * 0.3 }}
              style={{
                filter: 'drop-shadow(0 0 6px rgba(239,68,68,0.6))',
              }}
            >
              ELIMINATED
            </motion.text>
          </g>
        ))}

        {/* Center "THREE ZEROS" label */}
        <motion.text
          x={300}
          y={205}
          textAnchor="middle"
          className="text-sm font-extrabold tracking-widest uppercase"
          fill="white"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.8 } : {}}
          transition={{ duration: 0.6, delay: 3 }}
          style={{
            textShadow: '0 0 20px rgba(255,255,255,0.3)',
          }}
        >
          THREE ZEROS
        </motion.text>
      </svg>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA Button — More impactful                                        */
/* ------------------------------------------------------------------ */
function CTAButton() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  const handleClick = () => {
    toast.success('Welcome to the movement! Together we build a world of Three Zeros.', {
      description: 'Zero Poverty • Zero Unemployment • Zero Net Carbon',
      duration: 4000,
    });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="text-center"
    >
      <Button
        onClick={handleClick}
        size="lg"
        className="group relative overflow-hidden rounded-full border border-emerald-500/50 bg-emerald-500/15 px-12 py-8 text-xl font-bold text-emerald-400 backdrop-blur-sm transition-all duration-500 hover:border-emerald-400/70 hover:bg-emerald-500/25 hover:text-emerald-300 hover:shadow-[0_0_60px_rgba(16,185,129,0.5)]"
        style={{
          animation: 'glow-pulse 3s ease-in-out infinite',
        }}
      >
        <span className="relative z-10 flex items-center gap-2">
          Join the Movement
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: [0.42, 0, 0.58, 1] }}
            className="inline-block"
          >
            <ArrowRight className="h-5 w-5" />
          </motion.span>
        </span>

        {/* Multiple ripple rings */}
        <span className="absolute inset-0 rounded-full border border-emerald-400/20 animate-[breathe_2.5s_ease-in-out_infinite]" />
        <span className="absolute inset-0 rounded-full border border-emerald-400/14 animate-[breathe_2.5s_ease-in-out_infinite_0.5s]" />
        <span className="absolute inset-0 rounded-full border border-emerald-400/8 animate-[breathe_2.5s_ease-in-out_infinite_1s]" />
      </Button>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Attribution — Dedicated card for Muhammad Yunus                    */
/* ------------------------------------------------------------------ */
function Attribution() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="mx-auto max-w-lg"
    >
      <div
        className="relative rounded-xl px-6 py-5 text-center"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {/* Subtle top gradient line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[1px]"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)',
          }}
        />

        <div className="flex items-center justify-center gap-2 mb-2">
          <Quote className="h-4 w-4 text-white/15 rotate-180" />
          <span className="text-xs text-white/30 uppercase tracking-[0.15em]">
            Inspired by the vision of
          </span>
          <Quote className="h-4 w-4 text-white/15" />
        </div>

        <p className="text-lg sm:text-xl font-bold text-white/60 tracking-wide">
          Muhammad Yunus
        </p>

        <div className="mt-2 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-amber-500/60" />
            <span className="text-xs text-white/35">Nobel Peace Prize Laureate 2006</span>
          </div>
        </div>

        <div className="mt-1.5 flex items-center justify-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5 text-purple-400/50" />
          <span className="text-xs text-white/30 italic">
            Author of &lsquo;A World of Three Zeros&rsquo;
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="mt-auto bg-[#030308]">
      {/* Divider line */}
      <div
        className="w-full h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.15) 25%, rgba(16,185,129,0.15) 50%, rgba(6,182,212,0.15) 75%, transparent 100%)',
        }}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-3 text-center">
          {/* Logo / Title */}
          <p className="text-xs sm:text-sm text-white/30 tracking-wider">
            OPTIC OHM © 2026 — A World of Three Zeros
          </p>
          <p className="text-xs sm:text-sm text-white/30 tracking-wider">
            Built and developed by Tanvir Hussain
          </p>

          {/* Three icons */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Heart className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-[10px] text-emerald-500/60 uppercase tracking-wider">
                Poverty
              </span>
            </div>
            <span className="text-white/10">|</span>
            <div className="flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-[10px] text-amber-500/60 uppercase tracking-wider">
                Unemployment
              </span>
            </div>
            <span className="text-white/10">|</span>
            <div className="flex items-center gap-1.5">
              <Leaf className="h-3.5 w-3.5 text-cyan-500" />
              <span className="text-[10px] text-cyan-500/60 uppercase tracking-wider">
                Carbon
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Final Vision Section                                          */
/* ------------------------------------------------------------------ */
export default function FinalVision() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleInView = useInView(sectionRef, { once: true, margin: '-80px' });

  /* Star field — tiny white dots at low opacity */
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: (i * 7.3 + 13) % 100,
        y: (i * 4.1 + 7) % 100,
        size: Math.max(0.5, (i % 3) * 0.5 + 0.5),
        opacity: 0.04 + (i % 4) * 0.02,
        animDelay: (i * 0.7) % 5,
      })),
    [],
  );

  return (
    <section
      id="final-vision"
      ref={sectionRef}
      className="relative flex min-h-[80vh] flex-col overflow-hidden"
      style={{
        backgroundColor: '#050510',
        background:
          'radial-gradient(ellipse at 50% 30%, rgba(139,92,246,0.12) 0%, rgba(6,182,212,0.06) 30%, rgba(16,185,129,0.03) 50%, #050510 75%)',
      }}
    >
      {/* Noise overlay */}
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Star field */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
              animation: `twinkle ${3 + (star.id % 3)}s ${star.animDelay}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Floating particles — slightly brighter/larger */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }, (_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${(i * 7 + 3) % 100}%`,
              bottom: '-2%',
              width: Math.max(1, (i % 3) + 1.5),
              height: Math.max(1, (i % 3) + 1.5),
              backgroundColor:
                i % 3 === 0
                  ? '#10b981'
                  : i % 3 === 1
                    ? '#8b5cf6'
                    : '#06b6d4',
              opacity: 0.2 + (i % 3) * 0.1,
              animation: `particle-drift ${7 + (i % 4)}s ${(i * 1.3) % 6}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/4 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-[0.07] blur-3xl"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
        />
        <div
          className="absolute right-1/4 top-1/2 w-[400px] h-[300px] rounded-full opacity-[0.05] blur-3xl"
          style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        {/* Section badge */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            The Vision
          </div>
        </motion.div>

        {/* Quote block */}
        <QuoteBlock />

        {/* Divider */}
        <motion.div
          className="my-10 sm:my-14 w-full max-w-md"
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="section-divider" />
        </motion.div>

        {/* Pillar Cards */}
        <div className="w-full max-w-5xl">
          <PillarCards />
        </div>

        {/* Divider */}
        <motion.div
          className="my-10 sm:my-14 w-full max-w-md"
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="section-divider" />
        </motion.div>

        {/* Three Zero Symbol */}
        <div className="w-full max-w-lg mb-10 sm:mb-14">
          <ThreeZeroSymbol />
        </div>

        {/* CTA Button */}
        <CTAButton />

        {/* Attribution Card */}
        <div className="mt-10 sm:mt-14">
          <Attribution />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </section>
  );
}
