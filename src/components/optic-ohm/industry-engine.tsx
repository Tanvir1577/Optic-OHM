'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Zap,
  Factory,
  Package,
  Wrench,
  Users,
  Cog,
  ArrowRight,
  ChevronRight,
  AlertTriangle,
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
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, started]);

  return { count, start };
}

/* ─── smoke particle component ─── */
/* Deterministic pseudo-random for SSR hydration consistency */
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + seed * 0.1) * 43758.5453;
  return x - Math.floor(x);
}

function SmokeParticle({ delay, x }: { delay: number; x: number }) {
  const seed = delay * 13 + x * 7;
  const r1 = seededRandom(seed);
  const r2 = seededRandom(seed + 1);
  const r3 = seededRandom(seed + 2);
  return (
    <div
      className="absolute rounded-full"
      style={{
        left: x,
        bottom: 0,
        width: 12 + r1 * 8,
        height: 12 + r2 * 8,
        background: `radial-gradient(circle, rgba(107,114,128,${0.4 + r3 * 0.3}), transparent)`,
        animation: `smoke-rise ${2.5 + r1 * 1.5}s ease-out ${delay}s infinite`,
      }}
    />
  );
}

/* ─── rotating gear SVG ─── */
function GearIcon({ size = 48, color = '#fbbf24', className = '', styleOverride }: { size?: number; color?: string; className?: string; styleOverride?: React.CSSProperties }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ animation: 'spin-slow 4s linear infinite', ...styleOverride }}
    >
      <path
        d="M12 15a3 3 0 100-6 3 3 0 000 6z"
        stroke={color}
        strokeWidth="1.5"
      />
      <path
        d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── conveyor belt segment ─── */
function ConveyorSegment({
  label,
  icon: Icon,
  color,
  delay = 0,
}: {
  label: string;
  icon: React.ElementType;
  color: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center gap-2"
    >
      <div
        className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 relative overflow-hidden"
      >
        {/* Conveyor belt animated stripe */}
        <div className="absolute bottom-0 left-0 right-0 h-2 overflow-hidden rounded-b-xl">
          <svg width="100%" height="8" preserveAspectRatio="none">
            <rect width="200%" height="8" fill="none">
              <animate attributeName="x" from="0" to="-100%" dur="2s" repeatCount="indefinite" />
            </rect>
            <line
              x1="0"
              y1="4"
              x2="200%"
              y2="4"
              stroke={color}
              strokeWidth="2"
              strokeDasharray="8 4"
              style={{ animation: 'dash-move 1s linear infinite' }}
            />
          </svg>
        </div>

        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: `${color}20`, boxShadow: `0 0 15px ${color}30` }}
        >
          <Icon size={20} style={{ color }} />
        </div>
        <span className="text-xs font-medium text-white/80 text-center">{label}</span>

        {/* Moving dots on conveyor */}
        <div className="absolute bottom-3 left-0 right-0 flex gap-3 justify-center">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: color,
                animation: `dash-move 1.5s linear ${i * 0.5}s infinite`,
                opacity: 0.6,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── animated stat card ─── */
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
   MAIN INDUSTRY ENGINE COMPONENT
   ═══════════════════════════════════════════════════ */
export default function IndustryEngine() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const factoryActivity = useSimulationStore((s) => s.factoryActivity);
  const energyLevel = useSimulationStore((s) => s.energyLevel);

  const activeFactories = Math.round(factoryActivity * 2.4);
  const productionOutput = Math.round(factoryActivity * 85);
  const jobsCreated = Math.round(factoryActivity * 38);

  return (
    <section
      id="industry"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{ background: '#050510' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* Ambient glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.06), transparent 70%)' }}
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 mb-6">
            <Factory size={14} className="text-amber-400" />
            <span className="text-xs font-medium text-amber-400 uppercase tracking-wider">
              Engine Module
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text-amber mb-3">
            INDUSTRY ENGINE
          </h2>
          <p className="text-white/50 text-sm md:text-base max-w-lg mx-auto">
            Smart Factory System — Converting energy into goods, services, and employment opportunities
          </p>
        </motion.div>

        {/* ── Process Flow Visualization ── */}
        <div className="relative">
          {/* Energy flow arrow (left) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex absolute -left-2 top-1/2 -translate-y-1/2 flex-col items-center gap-2 z-10"
          >
            <div className="flex items-center gap-1">
              <div className="w-20 h-0.5 bg-gradient-to-r from-transparent to-amber-500/60 relative overflow-hidden">
                <div
                  className="absolute inset-y-0 w-4 h-full"
                  style={{
                    background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)',
                    animation: 'dash-move 0.8s linear infinite',
                  }}
                />
              </div>
              <ChevronRight size={16} className="text-amber-400" />
            </div>
            <span className="text-[10px] text-amber-400/60 font-medium whitespace-nowrap">
              Energy Input
            </span>
          </motion.div>

          {/* Process row */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1.5fr_1fr] gap-6 items-center">
            {/* ── Energy Input Column ── */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex flex-col items-center gap-4"
            >
              <div
                className="glass-card rounded-2xl p-8 flex flex-col items-center gap-4 w-full max-w-xs"
                style={{ animation: 'glow-pulse-amber 3s ease-in-out infinite' }}
              >
                {/* Lightning bolt with glow */}
                <div className="relative">
                  <div
                    className="absolute inset-0 rounded-full blur-xl"
                    style={{ background: 'rgba(251,191,36,0.3)' }}
                  />
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/20 flex items-center justify-center">
                    <Zap size={36} className="text-amber-400" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-sm font-semibold text-amber-300 mb-1">
                    Energy Input
                  </h3>
                  <p className="text-xs text-white/40 leading-relaxed">
                    Electricity flows from the Energy Engine to power smart factories
                  </p>
                </div>

                {/* Energy level bar */}
                <div className="w-full mt-2">
                  <div className="flex justify-between text-[10px] text-white/40 mb-1">
                    <span>Energy Level</span>
                    <span className="text-amber-400">{energyLevel}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${energyLevel}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              </div>

              {/* Arrow down on mobile, right on desktop */}
              <div className="flex lg:hidden items-center gap-1 text-amber-400/40">
                <span className="text-xs">Power Flow</span>
                <ArrowRight size={14} className="rotate-90" />
              </div>
            </motion.div>

            {/* ── Factory Hub + Production Lines ── */}
            <div className="flex flex-col items-center gap-6">
              {/* Main Factory Hub */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="glass-card rounded-2xl p-6 md:p-8 w-full relative overflow-hidden"
                style={{
                  animation: inView ? 'glow-pulse-amber 4s ease-in-out infinite' : 'none',
                }}
              >
                {/* Top amber accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />

                <div className="flex flex-col md:flex-row items-center gap-6">
                  {/* Factory icon + gears */}
                  <div className="relative flex-shrink-0">
                    <div
                      className="absolute inset-0 rounded-full blur-2xl"
                      style={{ background: 'rgba(245,158,11,0.15)' }}
                    />
                    <div className="relative w-28 h-28 rounded-2xl bg-gradient-to-br from-amber-500/10 to-amber-700/5 border border-amber-500/15 flex items-center justify-center overflow-hidden">
                      <Factory size={40} className="text-amber-300 z-10 relative" />
                      {/* Rotating gear in background */}
                      <GearIcon
                        size={90}
                        color="rgba(251,191,36,0.12)"
                        className="absolute -right-2 -bottom-2"
                      />
                      <GearIcon
                        size={50}
                        color="rgba(251,191,36,0.08)"
                        className="absolute -left-1 -top-1"
                        styleOverride={{ animationDirection: 'reverse' }}
                      />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="text-center md:text-left">
                    <h3 className="text-lg font-bold text-amber-200 mb-1">
                      Smart Factories Activate
                    </h3>
                    <p className="text-xs text-white/40 leading-relaxed mb-3">
                      AI-driven manufacturing facilities convert raw energy into products and services.
                      Automated production lines ensure efficiency and quality at scale.
                    </p>
                    {/* Activity indicator */}
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full bg-amber-400"
                        style={{ animation: 'breathe 2s ease-in-out infinite' }}
                      />
                      <span className="text-[11px] text-amber-400/70 font-medium">
                        Factory Activity: {factoryActivity}%
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Production Lines */}
              <div className="w-full">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
                  <span className="text-[10px] text-amber-400/50 font-medium uppercase tracking-widest">
                    Production Lines
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <ConveyorSegment
                    label="Robotics Assembly"
                    icon={Cog}
                    color="#f59e0b"
                    delay={0.3}
                  />
                  <ConveyorSegment
                    label="Machine Operation"
                    icon={Wrench}
                    color="#fbbf24"
                    delay={0.45}
                  />
                  <ConveyorSegment
                    label="Quality Control"
                    icon={Factory}
                    color="#fde68a"
                    delay={0.6}
                  />
                </div>
              </div>
            </div>

            {/* ── Output Column ── */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col gap-4"
            >
              {/* Output boxes */}
              {[
                {
                  icon: Package,
                  label: 'Manufactured Goods',
                  color: '#f59e0b',
                  glow: 'rgba(245,158,11,0.15)',
                },
                {
                  icon: Wrench,
                  label: 'Services',
                  color: '#fbbf24',
                  glow: 'rgba(251,191,36,0.15)',
                },
                {
                  icon: Users,
                  label: 'Job Creation',
                  color: '#fde68a',
                  glow: 'rgba(253,230,138,0.25)',
                  special: true,
                },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                  className="glass-card rounded-xl p-4 flex items-center gap-3"
                  style={{
                    boxShadow: item.special ? `0 0 20px ${item.glow}` : 'none',
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${item.color}15`,
                      border: `1px solid ${item.color}25`,
                    }}
                  >
                    <item.icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white/90">{item.label}</div>
                    <div className="text-[10px] text-white/40">
                      {item.special ? 'Primary Social Impact' : 'Output Stream'}
                    </div>
                  </div>
                  {item.special && (
                    <div
                      className="ml-auto w-2 h-2 rounded-full"
                      style={{
                        background: item.color,
                        animation: 'breathe 2s ease-in-out infinite',
                      }}
                    />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── Pollution Side Effect ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-12 glass-card rounded-2xl p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500/30 via-gray-500/30 to-transparent" />

            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Pollution source label */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <AlertTriangle size={16} className="text-gray-400" />
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Side Effect
                </span>
              </div>

              {/* Factory smoke visualization */}
              <div className="flex-1 flex items-center gap-4">
                {/* Factory icon */}
                <div className="relative flex-shrink-0">
                  <Factory size={28} className="text-amber-500/60" />
                  {/* Smoke particles */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-1">
                    <SmokeParticle delay={0} x={-4} />
                    <SmokeParticle delay={0.4} x={2} />
                    <SmokeParticle delay={0.8} x={8} />
                    <SmokeParticle delay={1.2} x={-2} />
                    <SmokeParticle delay={0.6} x={12} />
                  </div>
                </div>

                {/* Flow arrow */}
                <div className="flex-1 relative h-8">
                  <svg width="100%" height="32" viewBox="0 0 400 32" preserveAspectRatio="none" className="overflow-visible">
                    {/* Main flow line */}
                    <line
                      x1="0"
                      y1="16"
                      x2="380"
                      y2="16"
                      stroke="rgba(107,114,128,0.3)"
                      strokeWidth="1"
                      strokeDasharray="6 4"
                      style={{ animation: 'dash-move 1.5s linear infinite' }}
                    />
                    {/* Arrowhead */}
                    <polygon points="380,16 372,12 372,20" fill="rgba(107,114,128,0.4)" />
                    {/* Particles along the line */}
                    {[80, 160, 240, 320].map((px, i) => (
                      <circle
                        key={i}
                        cx={px}
                        cy={16}
                        r="2"
                        fill="rgba(156,163,175,0.5)"
                      >
                        <animate
                          attributeName="cx"
                          from={px - 40}
                          to={px + 40}
                          dur={`${2 + i * 0.3}s`}
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0;1;1;0"
                          dur={`${2 + i * 0.3}s`}
                          repeatCount="indefinite"
                        />
                      </circle>
                    ))}
                  </svg>

                  {/* Labels along the flow */}
                  <div className="absolute left-1/4 top-1/2 -translate-y-1/2 text-[10px] text-gray-400/60 whitespace-nowrap">
                    CO₂
                  </div>
                  <div className="absolute left-1/2 top-1/2 -translate-y-1/2 text-[10px] text-gray-400/60 whitespace-nowrap">
                    + Dust
                  </div>
                </div>

                {/* Destination */}
                <div className="flex-shrink-0 text-center">
                  <div className="glass-card rounded-lg px-4 py-2 border-gray-500/20">
                    <div className="text-xs text-gray-300 font-medium">
                      → Environment Engine
                    </div>
                    <div className="text-[10px] text-gray-500 mt-0.5">
                      Carbon capture & cleanup
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats Section ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <StatCard
            label="Active Factories"
            value={activeFactories}
            suffix=""
            color="#f59e0b"
            delay={0}
          />
          <StatCard
            label="Production Output"
            value={productionOutput}
            suffix="units/hr"
            color="#fbbf24"
            delay={0.15}
          />
          <StatCard
            label="Jobs Created"
            value={jobsCreated}
            suffix=""
            color="#fde68a"
            delay={0.3}
          />
        </motion.div>

        {/* ── Connection Flow Indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs text-white/30">Energy Engine</span>
            <div className="w-16 h-px bg-gradient-to-r from-amber-500/40 to-transparent" />
            <span className="text-xs text-amber-400/60 font-medium">Industry Engine</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gray-500/40" />
            <span className="text-xs text-white/30">Environment Engine</span>
          </div>
          <p className="text-[10px] text-white/20">
            Energy flows in → Production happens → Emissions flow out for cleanup
          </p>
        </motion.div>
      </div>
    </section>
  );
}
