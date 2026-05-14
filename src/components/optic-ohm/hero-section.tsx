'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const TITLE = 'OPTIC OHM';
const PARTICLE_COUNT = 70;
const LINE_DISTANCE = 120;

/* ------------------------------------------------------------------ */
/*  Canvas Particle Network                                            */
/* ------------------------------------------------------------------ */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);

  const initParticles = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.2 + 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    particlesRef.current = particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(window.innerWidth, window.innerHeight);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const particles = particlesRef.current;

      // Update positions
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
      }

      // Draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINE_DISTANCE) {
            const alpha = (1 - dist / LINE_DISTANCE) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52, 211, 153, ${p.opacity * 0.7})`;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Animated Counter                                                   */
/* ------------------------------------------------------------------ */

function useCounter(target: number, duration = 2000, decimals = 0, suffix = '') {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = eased * target;
      setValue(current);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    // Delay counter start slightly
    const timeout = setTimeout(() => {
      requestAnimationFrame(animate);
    }, 1200);

    return () => clearTimeout(timeout);
  }, [target, duration]);

  const display = decimals > 0 ? value.toFixed(decimals) : Math.round(value);
  return `${display}${suffix}`;
}

/* ------------------------------------------------------------------ */
/*  Stats Data                                                         */
/* ------------------------------------------------------------------ */

const stats = [
  {
    value: 847,
    suffix: '',
    decimals: 0,
    label: 'Tons Carbon Captured Daily',
    color: 'emerald',
    borderClass: 'border-t-emerald-500',
    textClass: 'text-emerald-400',
  },
  {
    value: 97,
    suffix: '%',
    decimals: 0,
    label: 'Employment Rate',
    color: 'cyan',
    borderClass: 'border-t-cyan-400',
    textClass: 'text-cyan-400',
  },
  {
    value: 2.4,
    suffix: 'M',
    decimals: 1,
    label: 'Lives Impacted',
    color: 'amber',
    borderClass: 'border-t-amber-400',
    textClass: 'text-amber-400',
  },
];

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

  const counter1 = useCounter(847, 2200, 0, '');
  const counter2 = useCounter(97, 2000, 0, '%');
  const counter3 = useCounter(2.4, 2400, 1, 'M');
  const counters = [counter1, counter2, counter3];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050510]"
    >
      {/* Canvas particle network */}
      <ParticleField />

      {/* Gradient orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Top-left emerald orb */}
        <div
          className="absolute -left-32 top-[5%] h-[500px] w-[500px] rounded-full opacity-[0.07] blur-[100px]"
          style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)' }}
        />
        {/* Right purple orb */}
        <div
          className="absolute -right-20 top-[35%] h-[400px] w-[400px] rounded-full opacity-[0.05] blur-[80px]"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }}
        />
        {/* Bottom-center cyan orb */}
        <div
          className="absolute bottom-[5%] left-1/3 h-[350px] w-[350px] rounded-full opacity-[0.04] blur-[90px]"
          style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
        />
      </div>

      {/* Content container */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center px-4 text-center"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.2 },
          },
        }}
      >
        {/* --- Nobel Laureate Badge --- */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="mb-8"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] uppercase tracking-[0.15em] text-white/50 backdrop-blur-sm sm:text-xs">
            Nobel Laureate Muhammad Yunus
          </span>
        </motion.div>

        {/* --- Main Title --- */}
        <h1 className="mb-6 flex flex-wrap justify-center overflow-hidden text-6xl font-black uppercase leading-[0.9] tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl">
          {TITLE.split('').map((char, i) => {
            const isSpace = char === ' ';
            if (isSpace) return <span key={i} className="w-[0.2em] sm:w-[0.25em] md:w-[0.3em]" />;
            return (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 60, rotateX: -80 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.35 + i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{
                  background:
                    'linear-gradient(135deg, #10b981 0%, #06b6d4 40%, #8b5cf6 80%, #10b981 100%)',
                  backgroundSize: '300% 300%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'gradient-shift 6s ease infinite',
                  textShadow: '0 0 80px rgba(16,185,129,0.15)',
                  filter: 'drop-shadow(0 0 30px rgba(16,185,129,0.12))',
                }}
              >
                {char}
              </motion.span>
            );
          })}
        </h1>

        {/* --- Tagline --- */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="mb-3 flex flex-col items-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60 sm:text-sm md:text-base">
            The Three Zero Ecosystem
          </p>
          {/* Animated line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 h-px w-32 sm:w-40 md:w-48"
            style={{
              background: 'linear-gradient(90deg, transparent, #10b981, #06b6d4, transparent)',
            }}
          />
        </motion.div>

        {/* --- Description --- */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="mx-auto mt-5 mb-12 max-w-2xl text-sm leading-relaxed text-white/40 sm:text-base md:text-lg"
        >
          Zero Poverty&nbsp;·&nbsp;Zero Unemployment&nbsp;·&nbsp;Zero Net Carbon Emissions
        </motion.p>

        {/* --- Stat Boxes --- */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12, delayChildren: 1.0 },
            },
          }}
          className="mb-14 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className={cn(
                'relative rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-5 backdrop-blur-sm sm:px-6 sm:py-6',
                'border-t-2',
                stat.borderClass
              )}
            >
              <p
                className={cn(
                  'font-mono text-2xl font-bold tracking-tight sm:text-3xl',
                  stat.textClass
                )}
              >
                {counters[i]}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/35 sm:text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* --- CTA Button --- */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          <Button
            onClick={scrollToOverview}
            size="lg"
            className={cn(
              'group relative overflow-hidden rounded-full',
              'border border-emerald-500/30 bg-transparent',
              'px-7 py-5 text-sm font-semibold tracking-wide text-emerald-400',
              'transition-all duration-500',
              'hover:border-emerald-400/60 hover:bg-emerald-500/[0.08] hover:text-emerald-300',
              'hover:shadow-[0_0_40px_rgba(16,185,129,0.2)]',
              'sm:px-9 sm:py-6 sm:text-base'
            )}
          >
            <span className="relative z-10 flex items-center gap-2">
              Enter the Ecosystem
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            {/* Pulse ring */}
            <span
              className="absolute inset-0 rounded-full border border-emerald-400/20"
              style={{ animation: 'breathe 3s ease-in-out infinite' }}
            />
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
