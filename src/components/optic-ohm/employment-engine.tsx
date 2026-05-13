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

/* ─── Network node tooltip ─── */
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

  return (
    <g
      className="cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Pulse ring */}
      <circle
        cx={cx}
        cy={cy}
        r={radius + 6}
        fill="none"
        stroke="rgba(6,182,212,0.2)"
        strokeWidth="1"
        style={{ animation: `breathe 3s ease-in-out ${delay}s infinite` }}
      />

      {/* Node background */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="rgba(6,182,212,0.08)"
        stroke="rgba(6,182,212,0.4)"
        strokeWidth="1.5"
        style={{
          transition: 'all 0.3s ease',
          fillOpacity: hovered ? 0.2 : 0.08,
          strokeOpacity: hovered ? 0.8 : 0.4,
        }}
      />

      {/* Icon placeholder (colored dot) */}
      <circle
        cx={cx}
        cy={cy}
        r={4}
        fill="#22d3ee"
        style={{ animation: `breathe 2.5s ease-in-out ${delay * 0.7}s infinite` }}
      />

      {/* Label */}
      <text
        x={cx}
        y={cy + radius + 16}
        textAnchor="middle"
        fill="rgba(255,255,255,0.6)"
        fontSize="9"
        fontWeight="500"
        fontFamily="system-ui, sans-serif"
      >
        {node.label}
      </text>

      {/* Tooltip on hover */}
      {hovered && (
        <foreignObject
          x={cx - 75}
          y={cy - radius - 52}
          width={150}
          height={44}
        >
          <div className="glass-card rounded-lg p-2 text-center border border-cyan-500/30"
            style={{ background: 'rgba(6,182,212,0.1)', backdropFilter: 'blur(8px)' }}
          >
            <div className="text-[10px] text-cyan-300 font-semibold mb-0.5">{node.label}</div>
            <div className="text-[9px] text-white/50 leading-tight">{node.description}</div>
          </div>
        </foreignObject>
      )}
    </g>
  );
}

/* ─── Hub-and-Spoke Network SVG ─── */
function EmploymentNetwork({ inView }: { inView: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 500, height: 500 });

  useEffect(() => {
    if (svgRef.current?.parentElement) {
      const w = svgRef.current.parentElement.clientWidth;
      const size = Math.min(w, 500);
      setDimensions({ width: size, height: size });
    }
  }, []);

  const cx = dimensions.width / 2;
  const cy = dimensions.height / 2;
  const orbitRadius = Math.min(cx, cy) * 0.62;
  const nodeRadius = 22;

  return (
    <div className="w-full flex justify-center">
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        className="overflow-visible"
      >
        {/* Animated connection lines from center to each node */}
        {JOB_NODES.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const nx = cx + Math.cos(rad) * orbitRadius;
          const ny = cy + Math.sin(rad) * orbitRadius;

          return (
            <line
              key={`line-${i}`}
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              stroke="rgba(6,182,212,0.15)"
              strokeWidth="1"
              strokeDasharray="4 4"
              style={{
                animation: `dash-move 2s linear ${i * 0.2}s infinite`,
              }}
            />
          );
        })}

        {/* Center glow */}
        <circle
          cx={cx}
          cy={cy}
          r={45}
          fill="rgba(6,182,212,0.05)"
          style={{ animation: 'breathe 3s ease-in-out infinite' }}
        />
        <circle
          cx={cx}
          cy={cy}
          r={32}
          fill="rgba(6,182,212,0.1)"
          stroke="rgba(6,182,212,0.4)"
          strokeWidth="1.5"
          style={{ animation: 'breathe 2.5s ease-in-out infinite' }}
        />

        {/* Center label */}
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          fill="#22d3ee"
          fontSize="8"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
          letterSpacing="1"
        >
          EMPLOYMENT
        </text>
        <text
          x={cx}
          y={cy + 8}
          textAnchor="middle"
          fill="#22d3ee"
          fontSize="8"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
          letterSpacing="1"
        >
          NETWORK
        </text>

        {/* Orbit ring (decorative) */}
        <circle
          cx={cx}
          cy={cy}
          r={orbitRadius}
          fill="none"
          stroke="rgba(6,182,212,0.06)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />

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
              delay={i * 0.25}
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
    { h: 60, w: 24, delay: 0 },
    { h: 90, w: 20, delay: 0.3 },
    { h: 45, w: 28, delay: 0.6 },
    { h: 110, w: 18, delay: 0.9 },
    { h: 70, w: 26, delay: 1.2 },
    { h: 55, w: 22, delay: 0.4 },
    { h: 85, w: 16, delay: 0.7 },
    { h: 40, w: 30, delay: 1.0 },
    { h: 95, w: 20, delay: 0.5 },
    { h: 50, w: 24, delay: 0.8 },
    { h: 75, w: 22, delay: 1.1 },
    { h: 35, w: 26, delay: 0.2 },
  ];

  // Network dots across city
  const networkDots = [
    { x: 30, y: 20 },
    { x: 65, y: 35 },
    { x: 110, y: 15 },
    { x: 150, y: 45 },
    { x: 190, y: 25 },
    { x: 230, y: 50 },
    { x: 270, y: 18 },
    { x: 310, y: 40 },
    { x: 350, y: 30 },
  ];

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Skyline */}
      <div className="relative h-40 flex items-end justify-center gap-1">
        {buildings.map((b, i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            {/* Windows that flicker on */}
            <div
              className="relative overflow-hidden rounded-t-sm"
              style={{ width: b.w, height: b.h }}
            >
              {/* Building body */}
              <div
                className="absolute inset-0 rounded-t-sm"
                style={{
                  background: `linear-gradient(180deg, rgba(6,182,212,${0.03 + i * 0.005}), rgba(6,182,212,0.08))`,
                  border: '1px solid rgba(6,182,212,0.1)',
                }}
              />

              {/* Windows grid */}
              <div className="absolute inset-1 grid grid-cols-2 gap-0.5 p-0.5">
                {Array.from({ length: Math.floor((b.h * b.w) / 80) }).map((_, wi) => (
                  <div
                    key={wi}
                    className="rounded-sm"
                    style={{
                      width: '100%',
                      aspectRatio: '1',
                      background: 'rgba(6,182,212,0.15)',
                      animation: `city-flicker ${2 + Math.random() * 3}s ease-in-out ${b.delay + wi * 0.15}s infinite`,
                      minHeight: 3,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Ground reflection */}
            <div
              className="w-full h-1 rounded-b-sm"
              style={{ background: 'rgba(6,182,212,0.05)' }}
            />
          </div>
        ))}

        {/* Network dots overlay */}
        {networkDots.map((dot, i) => (
          <svg
            key={`dot-${i}`}
            className="absolute"
            style={{ left: dot.x, top: dot.y }}
            width="10"
            height="10"
          >
            <circle
              cx="5"
              cy="5"
              r="3"
              fill="rgba(34,211,238,0.6)"
              style={{ animation: `node-pulse 2s ease-in-out ${i * 0.3}s infinite` }}
            />
          </svg>
        ))}

        {/* Connection lines between dots */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 60">
          {networkDots.slice(0, -1).map((dot, i) => {
            const next = networkDots[i + 1];
            return (
              <line
                key={`conn-${i}`}
                x1={dot.x + 5}
                y1={dot.y + 5}
                x2={next.x + 5}
                y2={next.y + 5}
                stroke="rgba(6,182,212,0.08)"
                strokeWidth="0.5"
                strokeDasharray="2 3"
                style={{ animation: `dash-move 3s linear ${i * 0.2}s infinite` }}
              />
            );
          })}
        </svg>
      </div>

      {/* Label */}
      <p className="text-center text-[11px] text-cyan-400/50 mt-2 font-medium">
        Workforce Expansion — City Lights Turning On
      </p>
    </div>
  );
}

/* ─── Transformation flow ─── */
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
    <div className="w-full overflow-x-auto pb-2">
      <div className="flex items-center gap-2 min-w-[600px] justify-center px-4">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center gap-2">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-lg px-3 py-2 flex items-center gap-2 flex-shrink-0"
              style={{ borderColor: `${step.color}15` }}
            >
              <step.icon size={14} style={{ color: step.color }} />
              <span className="text-[11px] text-white/60 font-medium whitespace-nowrap">
                {step.label}
              </span>
            </motion.div>
            {i < steps.length - 1 && (
              <ArrowRight size={12} className="text-white/15 flex-shrink-0" />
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
      className="glass-card rounded-xl p-4 text-center"
      style={{ animation: inView ? `stat-reveal 0.6s ease ${delay}s both` : 'none' }}
    >
      <div className="text-2xl font-bold font-mono" style={{ color }}>
        {count.toLocaleString()}
        <span className="text-sm ml-1 opacity-70">{suffix}</span>
      </div>
      <div className="text-xs text-white/50 mt-1">{label}</div>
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

      {/* Ambient glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[180px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.05), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 mb-6">
            <Users size={14} className="text-cyan-400" />
            <span className="text-xs font-medium text-cyan-400 uppercase tracking-wider">
              Engine Module
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text-cyan mb-3">
            EMPLOYMENT ENGINE
          </h2>
          <p className="text-white/50 text-sm md:text-base max-w-lg mx-auto">
            Job Creation Network — Connecting industries, green energy, and social business to eliminate
            unemployment
          </p>
        </motion.div>

        {/* ── Hub-and-Spoke Network ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="glass-card rounded-2xl p-6 md:p-8 mb-10 relative overflow-hidden"
        >
          {/* Top accent */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

          <div className="flex flex-col items-center gap-6">
            <h3 className="text-sm font-semibold text-cyan-300/80 uppercase tracking-wider">
              Job Type Network
            </h3>
            <p className="text-xs text-white/30 max-w-md text-center">
              Each node represents a job sector created by the Three Zeros ecosystem. Hover over any
              node to learn more.
            </p>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-3 mb-2">
              {JOB_NODES.slice(0, 4).map((node) => (
                <div key={node.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-cyan-400/60" />
                  <span className="text-[10px] text-white/40">{node.label}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {JOB_NODES.slice(4).map((node) => (
                <div key={node.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-cyan-400/60" />
                  <span className="text-[10px] text-white/40">{node.label}</span>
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
            <span className="text-[10px] text-cyan-400/40 font-medium uppercase tracking-widest whitespace-nowrap">
              Economic Transformation Flow
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          </div>

          <div className="glass-card rounded-xl p-4">
            <TransformationFlow />
          </div>
        </motion.div>

        {/* ── City Visualization ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="glass-card rounded-2xl p-6 md:p-8 mb-10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          <div className="flex items-center gap-2 mb-6">
            <Building2 size={16} className="text-cyan-400/70" />
            <h3 className="text-sm font-semibold text-cyan-300/80">City Visualization</h3>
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
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/30">Industry Engine</span>
            <div className="w-16 h-px bg-gradient-to-r from-amber-500/40 via-cyan-500/40 to-transparent" />
            <span className="text-xs text-cyan-400/60 font-medium">Employment Engine</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-purple-500/40" />
            <span className="text-xs text-white/30">Poverty Zero</span>
          </div>
          <p className="text-[10px] text-white/20">
            Industrial output creates jobs → Jobs generate income → Income eliminates poverty
          </p>
        </motion.div>
      </div>
    </section>
  );
}
