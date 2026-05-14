'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Cog,
  Wrench,
  Cpu,
  Recycle,
  Zap,
  Brain,
  Leaf,
  Handshake,
  ArrowRight,
  Factory,
  Bot,
  DollarSign,
  TrendingDown,
  Building2,
  Users,
} from 'lucide-react';
import { useSimulationStore } from './simulation-store';

/* ─── animated counter hook ─── */
function useCounter(target: number, duration = 2000, startOnView = false) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(!startOnView);
  const raf = useRef<number>(0);

  const start = useCallback(() => setStarted(true), []);

  useEffect(() => {
    if (!started) return;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, started]);

  return { count, start };
}

/* ─── Job node data ─── */
const JOB_NODES = [
  {
    label: 'Operator Jobs',
    icon: Cog,
    description: 'Skilled operators managing factory machinery and production lines.',
    angle: 0,
  },
  {
    label: 'Technician Jobs',
    icon: Wrench,
    description: 'Maintenance and repair specialists keeping systems running.',
    angle: 45,
  },
  {
    label: 'Engineer Jobs',
    icon: Cpu,
    description: 'Design and optimization engineers for AI-driven systems.',
    angle: 90,
  },
  {
    label: 'Recycling Jobs',
    icon: Recycle,
    description: 'Workers in circular economy waste processing facilities.',
    angle: 135,
  },
  {
    label: 'Energy Jobs',
    icon: Zap,
    description: 'Solar, wind, and green energy infrastructure workers.',
    angle: 180,
  },
  {
    label: 'AI Monitoring',
    icon: Brain,
    description: 'Data analysts and AI supervisors ensuring system efficiency.',
    angle: 225,
  },
  {
    label: 'Green Industry',
    icon: Leaf,
    description: 'Environmental specialists in carbon capture and sustainability.',
    angle: 270,
  },
  {
    label: 'Social Business',
    icon: Handshake,
    description: 'Community-driven social enterprise and microfinance roles.',
    angle: 315,
  },
];

/* ─── Network node with dramatic hover ─── */
function NetworkNode({
  node,
  cx,
  cy,
  radius,
  delay,
}: {
  node: (typeof JOB_NODES)[0];
  cx: number;
  cy: number;
  radius: number;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  const IconComp = node.icon;

  return (
    <motion.g
      className="cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{
        scale: hovered ? 1.3 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ originX: `${cx}px`, originY: `${cy}px` }}
    >
      {/* Animated breathing ring */}
      <circle
        cx={cx}
        cy={cy}
        r={radius + 12}
        fill="none"
        stroke="rgba(6,182,212,0.35)"
        strokeWidth="1.5"
        style={{
          animation: `breathe 3s ease-in-out ${delay}s infinite`,
          transformOrigin: `${cx}px ${cy}px`,
        }}
      />
      {/* Second ring for extra glow */}
      <circle
        cx={cx}
        cy={cy}
        r={radius + 18}
        fill="none"
        stroke="rgba(6,182,212,0.12)"
        strokeWidth="1"
        strokeDasharray="3 5"
        style={{
          animation: `breathe 4s ease-in-out ${delay + 0.5}s infinite`,
          transformOrigin: `${cx}px ${cy}px`,
        }}
      />

      {/* Node background circle */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill={hovered ? 'rgba(6,182,212,0.18)' : 'rgba(6,182,212,0.08)'}
        stroke={hovered ? 'rgba(34,211,238,0.9)' : 'rgba(6,182,212,0.5)'}
        strokeWidth={hovered ? '2.5' : '1.5'}
        style={{
          transition: 'all 0.3s ease',
          filter: hovered ? 'drop-shadow(0 0 12px rgba(34,211,238,0.6))' : 'drop-shadow(0 0 4px rgba(6,182,212,0.2))',
        }}
      />

      {/* Icon via foreignObject */}
      <foreignObject
        x={cx - 14}
        y={cy - 14}
        width={28}
        height={28}
        style={{ pointerEvents: 'none' }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: hovered ? '#67e8f9' : '#22d3ee',
            transition: 'color 0.3s ease',
          }}
        >
          <IconComp size={20} strokeWidth={1.8} />
        </div>
      </foreignObject>

      {/* Label */}
      <text
        x={cx}
        y={cy + radius + 18}
        textAnchor="middle"
        fill={hovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.7)'}
        fontSize="11"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
        style={{ transition: 'fill 0.3s ease' }}
      >
        {node.label}
      </text>

      {/* Tooltip on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.g
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
          >
            <foreignObject
              x={cx - 90}
              y={cy - radius - 68}
              width={180}
              height={56}
            >
              <div
                className="rounded-lg p-3 text-center"
                style={{
                  background: 'rgba(6,182,212,0.15)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(34,211,238,0.35)',
                  boxShadow: '0 4px 24px rgba(6,182,212,0.2)',
                }}
              >
                <div className="text-xs text-cyan-300 font-bold mb-1">{node.label}</div>
                <div className="text-[10px] text-white/60 leading-relaxed">{node.description}</div>
              </div>
            </foreignObject>
          </motion.g>
        )}
      </AnimatePresence>
    </motion.g>
  );
}

/* ─── Hub-and-Spoke Network SVG ─── */
function EmploymentNetwork({ inView }: { inView: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 600 });

  useEffect(() => {
    const updateSize = () => {
      if (svgRef.current?.parentElement) {
        const w = svgRef.current.parentElement.clientWidth;
        const size = Math.min(w, 700);
        setDimensions({ width: size, height: size });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const cx = dimensions.width / 2;
  const cy = dimensions.height / 2;
  const orbitRadius = Math.min(cx, cy) * 0.65;
  const centerRadius = 55;
  const nodeRadius = 38;

  return (
    <div className="w-full flex justify-center">
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        className="overflow-visible"
      >
        {/* Defs for glow filters */}
        <defs>
          <filter id="glow-cyan-strong" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-cyan-center" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(34,211,238,0.25)" />
            <stop offset="70%" stopColor="rgba(6,182,212,0.08)" />
            <stop offset="100%" stopColor="rgba(6,182,212,0.02)" />
          </radialGradient>
          <radialGradient id="centerGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(34,211,238,0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Orbit ring — dashed and clearly visible */}
        <circle
          cx={cx}
          cy={cy}
          r={orbitRadius}
          fill="none"
          stroke="rgba(6,182,212,0.18)"
          strokeWidth="1.5"
          strokeDasharray="8 6"
          style={{
            animation: 'dash-move 4s linear infinite',
            transformOrigin: `${cx}px ${cy}px`,
          }}
        />

        {/* Connection lines from center to each node */}
        {JOB_NODES.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const nx = cx + Math.cos(rad) * orbitRadius;
          const ny = cy + Math.sin(rad) * orbitRadius;

          return (
            <g key={`line-${i}`}>
              {/* Static base line */}
              <line
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke="rgba(6,182,212,0.15)"
                strokeWidth="2"
              />
              {/* Animated flowing dash overlay */}
              <line
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke="rgba(34,211,238,0.55)"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                strokeLinecap="round"
                style={{
                  animation: `dash-move 2.5s linear ${i * 0.25}s infinite`,
                }}
              />
              {/* Flowing dot along the line */}
              <circle r="4" fill="#22d3ee" opacity="0.7" filter="url(#glow-cyan-strong)">
                <animateMotion
                  dur={`${2.5 + i * 0.3}s`}
                  repeatCount="indefinite"
                  path={`M${cx},${cy} L${nx},${ny}`}
                />
              </circle>
            </g>
          );
        })}

        {/* Center outer glow halo */}
        <circle
          cx={cx}
          cy={cy}
          r={centerRadius + 30}
          fill="url(#centerGlowGrad)"
          style={{
            animation: 'breathe 3.5s ease-in-out infinite',
            transformOrigin: `${cx}px ${cy}px`,
          }}
        />

        {/* Center glow ring */}
        <circle
          cx={cx}
          cy={cy}
          r={centerRadius + 10}
          fill="none"
          stroke="rgba(34,211,238,0.3)"
          strokeWidth="2"
          strokeDasharray="4 4"
          style={{
            animation: 'dash-move 3s linear infinite',
          }}
        />

        {/* Center main circle */}
        <circle
          cx={cx}
          cy={cy}
          r={centerRadius}
          fill="url(#centerGrad)"
          stroke="rgba(34,211,238,0.6)"
          strokeWidth="2.5"
          filter="url(#glow-cyan-center)"
          style={{
            animation: 'breathe 3s ease-in-out infinite',
            transformOrigin: `${cx}px ${cy}px`,
          }}
        />

        {/* Center inner circle */}
        <circle
          cx={cx}
          cy={cy}
          r={centerRadius - 15}
          fill="none"
          stroke="rgba(34,211,238,0.2)"
          strokeWidth="1"
          style={{
            animation: 'breathe 2.5s ease-in-out 0.5s infinite',
            transformOrigin: `${cx}px ${cy}px`,
          }}
        />

        {/* Center label */}
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          fill="#22d3ee"
          fontSize="12"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
          letterSpacing="2"
        >
          EMPLOYMENT
        </text>
        <text
          x={cx}
          y={cy + 10}
          textAnchor="middle"
          fill="#67e8f9"
          fontSize="11"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
          letterSpacing="2"
        >
          NETWORK
        </text>
        {/* Small pulsing dot at center */}
        <circle cx={cx} cy={cy + 24} r="3" fill="#22d3ee" opacity="0.6" style={{ animation: 'node-pulse 2s ease-in-out infinite' }} />

        {/* Job nodes */}
        {JOB_NODES.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const nx = cx + Math.cos(rad) * orbitRadius;
          const ny = cy + Math.sin(rad) * orbitRadius;

          return (
            <NetworkNode
              key={node.label}
              node={node}
              cx={nx}
              cy={ny}
              radius={nodeRadius}
              delay={i * 0.3}
            />
          );
        })}
      </svg>
    </div>
  );
}

/* ─── City skyline ─── */
function CitySkyline() {
  const buildings = [
    { h: 60, w: 28, delay: 0.0, seed: 1 },
    { h: 100, w: 22, delay: 0.2, seed: 2 },
    { h: 75, w: 32, delay: 0.4, seed: 3 },
    { h: 130, w: 20, delay: 0.6, seed: 4 },
    { h: 85, w: 30, delay: 0.8, seed: 5 },
    { h: 55, w: 26, delay: 1.0, seed: 6 },
    { h: 110, w: 24, delay: 0.3, seed: 7 },
    { h: 50, w: 34, delay: 0.5, seed: 8 },
    { h: 95, w: 22, delay: 0.7, seed: 9 },
    { h: 70, w: 28, delay: 0.9, seed: 10 },
    { h: 140, w: 18, delay: 0.1, seed: 11 },
    { h: 65, w: 30, delay: 0.4, seed: 12 },
    { h: 120, w: 22, delay: 0.6, seed: 13 },
    { h: 80, w: 26, delay: 0.8, seed: 14 },
    { h: 50, w: 32, delay: 1.0, seed: 15 },
    { h: 90, w: 24, delay: 0.2, seed: 16 },
    { h: 105, w: 20, delay: 0.5, seed: 17 },
    { h: 60, w: 28, delay: 0.7, seed: 18 },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto overflow-x-auto">
      {/* Skyline container — responsive scaling */}
      <div className="relative flex items-end justify-center gap-[3px] md:gap-1 min-w-[400px] sm:min-w-0 scale-[0.55] sm:scale-75 md:scale-100 origin-bottom" style={{ height: 180 }}>
        {buildings.map((b, i) => (
          <div key={i} className="flex flex-col items-center gap-0">
            {/* Building */}
            <div
              className="relative overflow-hidden rounded-t-sm"
              style={{ width: b.w, height: b.h }}
            >
              {/* Building body */}
              <div
                className="absolute inset-0 rounded-t-sm"
                style={{
                  background: `linear-gradient(180deg, rgba(6,182,212,${0.04 + i * 0.006}), rgba(6,182,212,${0.1 + i * 0.004}))`,
                  border: '1px solid rgba(6,182,212,0.15)',
                  borderTop: '1px solid rgba(34,211,238,0.25)',
                }}
              />

              {/* Windows grid */}
              <div className="absolute inset-1 grid grid-cols-2 gap-[2px] p-[2px]">
                {Array.from({ length: Math.floor((b.h * b.w) / 70) }).map((_, wi) => (
                  <div
                    key={wi}
                    className="rounded-[1px]"
                    style={{
                      width: '100%',
                      aspectRatio: '1',
                      background: 'rgba(34,211,238,0.25)',
                      animation: `city-flicker ${2 + (b.seed + wi) % 3}s ease-in-out ${b.delay + wi * 0.12}s infinite`,
                      minHeight: 3,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Network dots overlay */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 180">
          {/* Connection lines */}
          <line x1="40" y1="30" x2="120" y2="20" stroke="rgba(34,211,238,0.2)" strokeWidth="1" strokeDasharray="3 4" style={{ animation: 'dash-move 3s linear infinite' }} />
          <line x1="120" y1="20" x2="210" y2="40" stroke="rgba(34,211,238,0.18)" strokeWidth="1" strokeDasharray="3 4" style={{ animation: 'dash-move 3s linear 0.5s infinite' }} />
          <line x1="210" y1="40" x2="310" y2="15" stroke="rgba(34,211,238,0.2)" strokeWidth="1" strokeDasharray="3 4" style={{ animation: 'dash-move 3s linear 1s infinite' }} />
          <line x1="310" y1="15" x2="420" y2="35" stroke="rgba(34,211,238,0.18)" strokeWidth="1" strokeDasharray="3 4" style={{ animation: 'dash-move 3s linear 1.5s infinite' }} />
          <line x1="420" y1="35" x2="530" y2="25" stroke="rgba(34,211,238,0.2)" strokeWidth="1" strokeDasharray="3 4" style={{ animation: 'dash-move 3s linear 2s infinite' }} />

          {/* Dots at endpoints */}
          {[
            { x: 40, y: 30, delay: 0 },
            { x: 120, y: 20, delay: 0.3 },
            { x: 210, y: 40, delay: 0.6 },
            { x: 310, y: 15, delay: 0.9 },
            { x: 420, y: 35, delay: 1.2 },
            { x: 530, y: 25, delay: 1.5 },
          ].map((dot, i) => (
            <circle
              key={`nd-${i}`}
              cx={dot.x}
              cy={dot.y}
              r="4"
              fill="rgba(34,211,238,0.7)"
              style={{ animation: `node-pulse 2s ease-in-out ${dot.delay}s infinite` }}
            />
          ))}
        </svg>
      </div>

      {/* Ground line with glow */}
      <div
        className="w-full h-[2px] mt-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.3), rgba(34,211,238,0.5), rgba(34,211,238,0.3), transparent)',
          boxShadow: '0 0 12px rgba(34,211,238,0.2)',
        }}
      />

      {/* Ground reflection */}
      <div
        className="w-full h-4 mt-px opacity-30"
        style={{
          background: 'linear-gradient(180deg, rgba(6,182,212,0.12), transparent)',
          maskImage: 'linear-gradient(180deg, black, transparent)',
          WebkitMaskImage: 'linear-gradient(180deg, black, transparent)',
        }}
      />

      {/* Label */}
      <p className="text-center text-xs text-cyan-400/60 mt-3 font-medium">
        Workforce Expansion — City Lights Turning On
      </p>
    </div>
  );
}

/* ─── Transformation flow (responsive wrapping grid) ─── */
function TransformationFlow() {
  const steps = [
    { icon: Factory, label: 'Factories', color: '#f59e0b' },
    { icon: Zap, label: 'Energy', color: '#fbbf24' },
    { icon: Leaf, label: 'Green Industries', color: '#22c55e' },
    { icon: Bot, label: 'AI', color: '#06b6d4' },
    { icon: Cog, label: 'Job Creation', color: '#22d3ee' },
    { icon: DollarSign, label: 'Income', color: '#67e8f9' },
    { icon: TrendingDown, label: 'Poverty Reduction', color: '#a78bfa' },
  ];

  return (
    <div className="w-full">
      {/* Desktop: single row, mobile: wrapping grid */}
      <div className="grid grid-cols-2 sm:flex sm:items-center sm:gap-2 sm:justify-center gap-2">
        {steps.map((step, i) => (
          <div key={step.label} className="contents sm:flex sm:items-center sm:gap-2">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card rounded-lg px-3 py-2.5 flex items-center gap-2.5"
              style={{ borderColor: `${step.color}25` }}
            >
              <step.icon size={16} style={{ color: step.color, flexShrink: 0 }} />
              <span className="text-xs text-white/70 font-medium whitespace-nowrap">
                {step.label}
              </span>
            </motion.div>
            {/* Arrow: only show on desktop between items, or at end of first row on mobile */}
            {i < steps.length - 1 && (
              <div className="hidden sm:flex items-center">
                <ArrowRight size={14} className="text-cyan-400/30" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Animated stat card ─── */
function StatCard({
  label,
  value,
  suffix,
  color,
  delay = 0,
}: {
  label: string;
  value: number;
  suffix: string;
  color: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const { count, start } = useCounter(value, 2200, true);

  useEffect(() => {
    if (inView) start();
  }, [inView, start]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay }}
      className="glass-card rounded-xl p-4 md:p-6 text-center"
      style={{ animation: inView ? `stat-reveal 0.6s ease ${delay}s both` : 'none' }}
    >
      <div className="text-3xl md:text-4xl font-bold font-mono" style={{ color }}>
        {count.toLocaleString()}
        <span className="text-base md:text-lg ml-1 opacity-70">{suffix}</span>
      </div>
      <div className="text-xs md:text-sm text-white/50 mt-2">{label}</div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN EMPLOYMENT ENGINE COMPONENT
   ═══════════════════════════════════════════════════ */
export default function EmploymentEngine() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const employmentRate = useSimulationStore((s) => s.employmentRate);
  const povertyLevel = useSimulationStore((s) => s.povertyLevel);

  const totalEmploymentRate = Math.round(employmentRate * 0.85 + 15);
  const activeWorkforce = Math.round(employmentRate * 342);
  const povertyReduction = Math.round(100 - povertyLevel);

  return (
    <section
      id="employment"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{ background: '#050510' }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-hex-pattern opacity-20" />

      {/* Large ambient glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[200px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.07), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header with prominent badge ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          {/* Animated badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-8"
            style={{
              boxShadow: '0 0 20px rgba(6,182,212,0.15)',
              animation: 'breathe 4s ease-in-out infinite',
            }}
          >
            <Users size={16} className="text-cyan-400" />
            <span className="text-xs font-bold text-cyan-300 uppercase tracking-widest">
              Engine Module
            </span>
          </motion.div>

          {/* Large gradient title */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black gradient-text-cyan mb-4 tracking-tight">
            EMPLOYMENT
            <br />
            ENGINE
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/40 font-medium max-w-md mx-auto">
            Job Creation Network
          </p>
          <p className="text-sm text-white/25 max-w-lg mx-auto mt-2">
            Connecting industries, green energy, and social business to eliminate unemployment
          </p>
        </motion.div>

        {/* ── Hub-and-Spoke Network ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="glass-card rounded-2xl p-4 md:p-8 mb-10 relative overflow-hidden"
        >
          {/* Top accent */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

          <div className="flex flex-col items-center gap-6">
            <h3 className="text-base md:text-lg font-bold text-cyan-300 uppercase tracking-wider">
              Job Type Network
            </h3>
            <p className="text-xs text-white/30 max-w-md text-center">
              Each node represents a job sector created by the Three Zeros ecosystem. Hover over any
              node to learn more.
            </p>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 mb-2">
              {JOB_NODES.map((node) => (
                <div key={node.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-cyan-400/70" />
                  <span className="text-[11px] text-white/45">{node.label}</span>
                </div>
              ))}
            </div>

            <EmploymentNetwork inView={inView} />
          </div>
        </motion.div>

        {/* ── Transformation Flow ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
            <span className="text-[11px] text-cyan-400/50 font-semibold uppercase tracking-widest whitespace-nowrap">
              Economic Transformation Flow
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          </div>

          <div className="glass-card rounded-xl p-4 md:p-6">
            <TransformationFlow />
          </div>
        </motion.div>

        {/* ── City Visualization ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="glass-card rounded-2xl p-4 md:p-8 mb-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

          <div className="flex items-center gap-2.5 mb-6">
            <Building2 size={18} className="text-cyan-400/80" />
            <h3 className="text-base font-bold text-cyan-300/90">City Visualization</h3>
          </div>

          <CitySkyline />
        </motion.div>

        {/* ── Stats Section ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <StatCard
            label="Total Employment Rate"
            value={totalEmploymentRate}
            suffix="%"
            color="#06b6d4"
            delay={0}
          />
          <StatCard
            label="Active Workforce"
            value={activeWorkforce}
            suffix=",XXX"
            color="#22d3ee"
            delay={0.15}
          />
          <StatCard
            label="Poverty Reduction"
            value={povertyReduction}
            suffix="%"
            color="#67e8f9"
            delay={0.3}
          />
        </motion.div>

        {/* ── Connection Flow Indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-xs text-white/30">Industry Engine</span>
            <div className="w-16 h-px bg-gradient-to-r from-amber-500/40 via-cyan-500/40 to-transparent" />
            <span className="text-xs text-cyan-400/70 font-semibold">Employment Engine</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-purple-500/40" />
            <span className="text-xs text-white/30">Poverty Zero</span>
          </div>
          <p className="text-[11px] text-white/20 text-center">
            Industrial output creates jobs → Jobs generate income → Income eliminates poverty
          </p>
        </motion.div>
      </div>
    </section>
  );
}
