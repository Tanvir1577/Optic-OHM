'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Activity,
  Target,
  Building2,
  Globe,
  Heart,
  Briefcase,
  Leaf,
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
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ------------------------------------------------------------------ */
/*  Quote Block                                                        */
/* ------------------------------------------------------------------ */
function QuoteBlock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto max-w-4xl px-6 py-10 sm:px-10 sm:py-14 text-center"
    >
      {/* Large quotation marks */}
      <span
        className="absolute top-2 left-4 sm:top-0 sm:left-2 text-7xl sm:text-8xl font-serif leading-none select-none"
        style={{
          background: 'linear-gradient(135deg, #10b981, #8b5cf6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          opacity: 0.3,
        }}
      >
        &ldquo;
      </span>
      <span
        className="absolute bottom-2 right-4 sm:bottom-0 sm:right-2 text-7xl sm:text-8xl font-serif leading-none select-none"
        style={{
          background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          opacity: 0.3,
        }}
      >
        &rdquo;
      </span>

      {/* Quote text */}
      <p
        className="relative z-10 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-relaxed sm:leading-relaxed md:leading-relaxed"
        style={{
          background:
            'linear-gradient(135deg, #10b981, #06b6d4, #8b5cf6, #f59e0b)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        OPTIC OHM is a fully connected ecosystem where energy, industry, employment 
        and environment work together to achieve{' '}
        <span className="font-bold">Zero Poverty</span>,{' '}
        <span className="font-bold">Zero Unemployment</span> and{' '}
        <span className="font-bold">Zero Net Carbon Emission</span>.
      </p>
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
    description: 'Not just a website, but a breathing ecosystem model',
    color: '#10b981',
    borderColor: 'rgba(16,185,129,0.2)',
  },
  {
    icon: Target,
    title: 'Three Zero Ecosystem',
    description: 'Zero Poverty, Zero Unemployment, Zero Net Carbon',
    color: '#f59e0b',
    borderColor: 'rgba(245,158,11,0.2)',
  },
  {
    icon: Building2,
    title: 'Futuristic AI City',
    description: 'AI-powered intelligent urban management',
    color: '#8b5cf6',
    borderColor: 'rgba(139,92,246,0.2)',
  },
  {
    icon: Globe,
    title: 'Sustainability Platform',
    description: 'Visualizing a sustainable future for all',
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
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
    >
      {pillars.map((pillar, i) => {
        const Icon = pillar.icon;
        return (
          <motion.div
            key={pillar.title}
            variants={itemVariants}
            className="glass-card glass-card-hover group relative rounded-xl p-5 sm:p-6 text-center transition-all duration-500"
            style={{ borderColor: pillar.borderColor }}
          >
            {/* Glow on hover */}
            <div
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                boxShadow: `0 0 30px ${pillar.color}15, inset 0 0 30px ${pillar.color}08`,
              }}
            />
            <div className="relative z-10">
              <div
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${pillar.color}12`, border: `1px solid ${pillar.color}25` }}
              >
                <Icon className="h-6 w-6" style={{ color: pillar.color }} />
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
/*  Three Zero Interconnected Circles                                 */
/* ------------------------------------------------------------------ */
function ThreeZeroSymbol() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const circles = [
    { cx: 200, cy: 130, r: 70, label: 'Poverty', color: '#10b981', lineEnd: { x: 300, y: 180 } },
    { cx: 400, cy: 130, r: 70, label: 'Unemployment', color: '#f59e0b', lineEnd: { x: 300, y: 260 } },
    { cx: 300, cy: 290, r: 70, label: 'Carbon', color: '#06b6d4', lineEnd: { x: 200, y: 180 } },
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
              <stop offset="0%" stopColor={c.color} stopOpacity="0.2" />
              <stop offset="100%" stopColor={c.color} stopOpacity="0.05" />
            </linearGradient>
          ))}
          {/* Strikethrough gradient */}
          <linearGradient id="strikeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
            <stop offset="50%" stopColor="#ef4444" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Connecting lines between circles */}
        <line x1="260" y1="150" x2="340" y2="150" stroke="#10b981" strokeWidth="1" opacity="0.3" strokeDasharray="4 3" className="energy-line" />
        <line x1="240" y1="190" x2="360" y2="240" stroke="#f59e0b" strokeWidth="1" opacity="0.3" strokeDasharray="4 3" className="energy-line" />
        <line x1="340" y1="190" x2="240" y2="240" stroke="#06b6d4" strokeWidth="1" opacity="0.3" strokeDasharray="4 3" className="energy-line" />

        {/* Circles with labels */}
        {circles.map((c, i) => (
          <g key={i}>
            {/* Circle fill */}
            <motion.circle
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              fill={`url(#zeroGrad${i})`}
              stroke={c.color}
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 0.8 } : {}}
              transition={{ duration: 1.2, delay: 0.3 + i * 0.3 }}
              style={{ filter: `drop-shadow(0 0 10px ${c.color}30)` }}
            />

            {/* Outer glow ring */}
            <motion.circle
              cx={c.cx}
              cy={c.cy}
              r={c.r + 5}
              fill="none"
              stroke={c.color}
              strokeWidth="0.5"
              opacity="0.2"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5 + i * 0.3 }}
              style={{
                strokeDasharray: '4 6',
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

            {/* Strikethrough line animation */}
            <motion.line
              x1={c.cx - c.r * 0.7}
              y1={c.cy}
              x2={c.cx + c.r * 0.7}
              y2={c.cy}
              stroke="#ef4444"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.5 + i * 0.4, ease: 'easeOut' }}
              style={{
                filter: 'drop-shadow(0 0 4px rgba(239,68,68,0.5))',
              }}
            />

            {/* "ELIMINATED" micro-text */}
            <motion.text
              x={c.cx}
              y={c.cy + 30}
              textAnchor="middle"
              className="text-[8px] font-bold tracking-widest uppercase"
              fill="#ef4444"
              initial={{ opacity: 0, y: c.cy + 25 }}
              animate={inView ? { opacity: 0.7, y: c.cy + 30 } : {}}
              transition={{ duration: 0.4, delay: 2 + i * 0.3 }}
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
/*  CTA Button                                                         */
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
        className="group relative overflow-hidden rounded-full border border-emerald-500/40 bg-emerald-500/15 px-10 py-7 text-lg font-bold text-emerald-400 backdrop-blur-sm transition-all duration-500 hover:border-emerald-400/60 hover:bg-emerald-500/25 hover:text-emerald-300 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)]"
        style={{
          animation: 'glow-pulse 3s ease-in-out infinite',
        }}
      >
        <span className="relative z-10">Join the Movement</span>
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full border border-emerald-400/15 animate-[breathe_2.5s_ease-in-out_infinite]" />
        <span className="absolute inset-0 rounded-full border border-emerald-400/10 animate-[breathe_2.5s_ease-in-out_infinite_0.6s]" />
      </Button>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-[#030308]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-3 text-center">
          {/* Logo / Title */}
          <p className="text-xs sm:text-sm text-white/30 tracking-wider">
            OPTIC OHM &copy; 2025 &mdash; A World of Three Zeros
          </p>

          {/* Three icons */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Heart className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-[10px] text-emerald-500/60 uppercase tracking-wider">Poverty</span>
            </div>
            <span className="text-white/10">|</span>
            <div className="flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-[10px] text-amber-500/60 uppercase tracking-wider">Unemployment</span>
            </div>
            <span className="text-white/10">|</span>
            <div className="flex items-center gap-1.5">
              <Leaf className="h-3.5 w-3.5 text-cyan-500" />
              <span className="text-[10px] text-cyan-500/60 uppercase tracking-wider">Carbon</span>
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

  return (
    <section
      id="final-vision"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col overflow-hidden"
      style={{
        backgroundColor: '#050510',
        background:
          'radial-gradient(ellipse at 50% 30%, rgba(139,92,246,0.12) 0%, rgba(6,182,212,0.06) 30%, rgba(16,185,129,0.03) 50%, #050510 75%)',
      }}
    >
      {/* Noise overlay */}
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 15 }, (_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${(i * 7 + 3) % 100}%`,
              bottom: '-2%',
              width: Math.max(1, (i % 3) + 1),
              height: Math.max(1, (i % 3) + 1),
              backgroundColor:
                i % 3 === 0
                  ? '#10b981'
                  : i % 3 === 1
                    ? '#8b5cf6'
                    : '#06b6d4',
              opacity: 0.15 + (i % 3) * 0.08,
              animation: `particle-drift ${7 + (i % 4)}s ${(i * 1.3) % 6}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/4 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-[0.06] blur-3xl"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}
        />
        <div
          className="absolute right-1/4 top-1/2 w-[400px] h-[300px] rounded-full opacity-[0.04] blur-3xl"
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
          className="my-12 sm:my-16 w-full max-w-md"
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
          className="my-12 sm:my-16 w-full max-w-md"
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="section-divider" />
        </motion.div>

        {/* Three Zero Symbol */}
        <div className="w-full max-w-lg mb-12 sm:mb-16">
          <ThreeZeroSymbol />
        </div>

        {/* CTA Button */}
        <CTAButton />

        {/* Attribution */}
        <motion.p
          className="mt-10 sm:mt-14 text-center text-xs sm:text-sm text-white/20 max-w-lg mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Inspired by the vision of Nobel Laureate{' '}
          <span className="text-white/40 font-semibold">Muhammad Yunus</span>{' '}
          &mdash; A World of Three Zeros
        </motion.p>
      </div>

      {/* Footer */}
      <Footer />
    </section>
  );
}
