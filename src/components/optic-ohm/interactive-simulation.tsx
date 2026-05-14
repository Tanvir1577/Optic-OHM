'use client';

import { useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useSimulationStore } from './simulation-store';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import {
  Heart,
  Cloud,
  Brain,
  Activity,
  Zap,
  Factory,
  Leaf,
  Users,
  Play,
  Pause,
  RotateCcw,
  Target,
  Shield,
  Gauge,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Helper: status label from a 0–100 value                            */
/* ------------------------------------------------------------------ */
function statusLabel(
  value: number,
  lowerIsBetter: boolean
): {
  text: string;
  color: string;
} {
  if (lowerIsBetter) {
    if (value <= 30)
      return { text: 'Low', color: 'text-emerald-400' };
    if (value <= 60)
      return { text: 'Medium', color: 'text-amber-400' };
    return { text: 'High', color: 'text-red-400' };
  }
  if (value >= 70)
    return { text: 'Optimal', color: 'text-emerald-400' };
  if (value >= 40)
    return { text: 'Moderate', color: 'text-amber-400' };
  return { text: 'Low', color: 'text-red-400' };
}

/* ------------------------------------------------------------------ */
/*  Control Slider sub-component                                      */
/* ------------------------------------------------------------------ */
interface ControlSliderProps {
  label: string;
  icon: React.ReactNode;
  value: number;
  onChange: (v: number) => void;
  colorClass: string;
  glowColor: string;
}

function ControlSlider({
  label,
  icon,
  value,
  onChange,
  colorClass,
  glowColor,
}: ControlSliderProps) {
  return (
    <div className="glass-card rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${glowColor}20` }}
          >
            {icon}
          </span>
          <span className="text-xs font-medium tracking-wider text-white/60 uppercase">
            {label}
          </span>
        </div>
        {/* Plain span - NO key prop, NO motion to avoid re-animation on every tick */}
        <span
          className="font-mono text-lg font-bold"
          style={{ color: glowColor }}
        >
          {Math.round(value)}
        </span>
      </div>

      <div className={`slider-${colorClass}`}>
        <Slider
          value={[value]}
          onValueChange={([v]: number[]) => onChange(v)}
          min={0}
          max={100}
          step={1}
          className="w-full"
        />
      </div>

      {/* Thin track indicator */}
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full transition-all duration-200"
          style={{ backgroundColor: glowColor, width: `${value}%` }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Metric Card sub-component                                         */
/* ------------------------------------------------------------------ */
interface MetricCardProps {
  title: string;
  icon: React.ReactNode;
  value: number;
  color: string;
  lowerIsBetter: boolean;
  iconBg: string;
}

function MetricCard({
  title,
  icon,
  value,
  color,
  lowerIsBetter,
  iconBg,
}: MetricCardProps) {
  const status = statusLabel(value, lowerIsBetter);
  const roundedValue = Math.round(value * 10) / 10;

  return (
    <div className="glass-card glass-card-hover rounded-xl p-5 transition-all">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${iconBg}25` }}
          >
            {icon}
          </span>
          <span className="text-xs font-medium tracking-wider text-white/50 uppercase">
            {title}
          </span>
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider ${status.color}`}
          style={{ backgroundColor: `${iconBg}15` }}
        >
          {status.text}
        </span>
      </div>

      {/* Big number — plain span, no key, no motion */}
      <div className="mb-3 flex items-baseline gap-1">
        <span
          className="font-mono text-3xl font-bold tracking-tight"
          style={{ color }}
        >
          {roundedValue.toFixed(1)}
        </span>
        <span className="text-sm text-white/30">%</span>
      </div>

      {/* Progress bar — CSS transition instead of motion for smooth updates */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full transition-all duration-300 ease-out"
          style={{
            backgroundColor: lowerIsBetter
              ? value > 60
                ? '#ef4444'
                : value > 30
                  ? '#f59e0b'
                  : '#10b981'
              : color,
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Three Zeros Bar sub-component                                     */
/* ------------------------------------------------------------------ */
interface ZeroBarProps {
  label: string;
  progress: number;
  color: string;
  glowColor: string;
  icon: React.ReactNode;
}

function ZeroBar({ label, progress, color, glowColor, icon }: ZeroBarProps) {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="glass-card rounded-xl p-4">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-md"
            style={{ backgroundColor: `${glowColor}20` }}
          >
            {icon}
          </span>
          <span className="text-xs font-semibold tracking-wider text-white/70">
            {label}
          </span>
        </div>
        <span
          className="font-mono text-sm font-bold"
          style={{ color }}
        >
          {Math.round(clampedProgress)}%
        </span>
      </div>

      {/* Main progress bar */}
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-300 ease-out"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 12px ${glowColor}`,
            width: `${clampedProgress}%`,
          }}
        />
      </div>

      {/* Completion badge */}
      {clampedProgress >= 90 && (
        <div className="mt-2 flex items-center gap-1">
          <Target className="h-3 w-3" style={{ color }} />
          <span className="text-[10px] font-bold tracking-wider" style={{ color }}>
            NEARLY ACHIEVED
          </span>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main InteractiveSimulation Component                              */
/* ------------------------------------------------------------------ */
export default function InteractiveSimulation() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  /* Individual zustand selectors to avoid re-renders on every tick */
  const isRunning = useSimulationStore((s) => s.isRunning);
  const energyLevel = useSimulationStore((s) => s.energyLevel);
  const factoryActivity = useSimulationStore((s) => s.factoryActivity);
  const carbonAbsorption = useSimulationStore((s) => s.carbonAbsorption);
  const employmentRate = useSimulationStore((s) => s.employmentRate);
  const povertyLevel = useSimulationStore((s) => s.povertyLevel);
  const pollutionLevel = useSimulationStore((s) => s.pollutionLevel);
  const aiEfficiency = useSimulationStore((s) => s.aiEfficiency);
  const tickCount = useSimulationStore((s) => s.tickCount);
  const tick = useSimulationStore((s) => s.tick);
  const toggleRunning = useSimulationStore((s) => s.toggleRunning);
  const setEnergyLevel = useSimulationStore((s) => s.setEnergyLevel);
  const setFactoryActivity = useSimulationStore((s) => s.setFactoryActivity);
  const setCarbonAbsorption = useSimulationStore((s) => s.setCarbonAbsorption);
  const setEmploymentRate = useSimulationStore((s) => s.setEmploymentRate);

  /* Tick loop — isRunning ref to avoid re-subscribing effect */
  const isRunningRef = useRef(isRunning);
  const tickRef = useRef(tick);

  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      tickRef.current();
    }, 100);
    return () => clearInterval(interval);
  }, [isRunning]);

  /* Reset */
  const handleReset = useCallback(() => {
    useSimulationStore.setState({
      energyLevel: 65,
      factoryActivity: 55,
      carbonAbsorption: 50,
      employmentRate: 50,
      povertyLevel: 55,
      pollutionLevel: 45,
      aiEfficiency: 60,
      tickCount: 0,
    });
  }, []);

  /* Derived values for Three Zeros */
  const zeroPoverty = useMemo(() => 100 - povertyLevel, [povertyLevel]);
  const zeroUnemployment = useMemo(
    () => employmentRate,
    [employmentRate]
  );
  const zeroCarbon = useMemo(
    () => 100 - pollutionLevel,
    [pollutionLevel]
  );

  /* System balance score */
  const systemBalance = useMemo(() => {
    const raw =
      (100 - povertyLevel) * 0.3 +
      (100 - pollutionLevel) * 0.3 +
      employmentRate * 0.2 +
      aiEfficiency * 0.2;
    return Math.round(raw * 10) / 10;
  }, [
    povertyLevel,
    pollutionLevel,
    employmentRate,
    aiEfficiency,
  ]);

  return (
    <section
      id="simulation"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#050510] py-20 lg:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute right-1/3 top-1/3 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />
        {/* Subtle grid */}
        <div className="bg-grid-pattern absolute inset-0 opacity-30" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-1.5">
            <Gauge className="h-3.5 w-3.5 text-purple-400" />
            <span className="text-xs font-medium tracking-wider text-purple-300">
              REAL-TIME ENGINE
            </span>
          </div>
          <h2 className="gradient-text-purple mb-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            INTERACTIVE SIMULATION
          </h2>
          <p className="mx-auto max-w-2xl text-base text-white/40 sm:text-lg">
            Control the ecosystem. Adjust parameters and watch the Three Zeros
            converge in real time.
          </p>
        </motion.div>

        {/* Main Layout: 2 columns */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* ====== LEFT: CONTROL PANEL ====== */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <Shield className="h-5 w-5 text-purple-400" />
              <h3 className="gradient-text-purple text-xl font-bold tracking-wider sm:text-2xl">
                CONTROL PANEL
              </h3>
              {isRunning && (
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-emerald-400">
                    LIVE
                  </span>
                </span>
              )}
            </div>

            <div className="space-y-4">
              {/* Energy Level */}
              <ControlSlider
                label="Energy Level"
                icon={<Zap className="h-4 w-4 text-emerald-400" />}
                value={energyLevel}
                onChange={setEnergyLevel}
                colorClass="emerald"
                glowColor="#10b981"
              />

              {/* Factory Activity */}
              <ControlSlider
                label="Factory Activity"
                icon={<Factory className="h-4 w-4 text-amber-400" />}
                value={factoryActivity}
                onChange={setFactoryActivity}
                colorClass="amber"
                glowColor="#f59e0b"
              />

              {/* Carbon Absorption */}
              <ControlSlider
                label="Carbon Absorption"
                icon={<Leaf className="h-4 w-4 text-green-400" />}
                value={carbonAbsorption}
                onChange={setCarbonAbsorption}
                colorClass="green"
                glowColor="#22c55e"
              />

              {/* Employment Rate */}
              <ControlSlider
                label="Employment Rate"
                icon={<Users className="h-4 w-4 text-cyan-400" />}
                value={employmentRate}
                onChange={setEmploymentRate}
                colorClass="cyan"
                glowColor="#06b6d4"
              />
            </div>

            {/* Play/Pause + Reset */}
            <div className="mt-6 flex items-center gap-3">
              <Button
                onClick={toggleRunning}
                className="relative flex-1 items-center justify-center gap-2 rounded-xl py-4 sm:py-6 text-sm sm:text-base font-bold tracking-wider uppercase transition-all"
                style={{
                  background: isRunning
                    ? 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05))'
                    : 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))',
                  border: isRunning
                    ? '1px solid rgba(239,68,68,0.3)'
                    : '1px solid rgba(16,185,129,0.3)',
                  color: isRunning ? '#f87171' : '#34d399',
                }}
              >
                <span className="flex items-center gap-2">
                  {isRunning ? (
                    <>
                      <Pause className="h-5 w-5" />
                      Pause Simulation
                    </>
                  ) : (
                    <>
                      <Play className="h-5 w-5" />
                      Run Simulation
                    </>
                  )}
                </span>
              </Button>

              <Button
                onClick={handleReset}
                className="rounded-xl px-5 py-4 sm:py-6 text-white/50 transition-all hover:bg-white/5 hover:text-white/80"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <RotateCcw className="h-5 w-5" />
              </Button>
            </div>

            {/* Tick counter */}
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-[10px] font-medium tracking-widest text-white/20 uppercase">
                Tick #{tickCount}
              </span>
            </div>
          </motion.div>

          {/* ====== RIGHT: LIVE DASHBOARD ====== */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <Activity className="h-5 w-5 text-emerald-400" />
              <h3 className="gradient-text-emerald text-xl font-bold tracking-wider sm:text-2xl">
                LIVE ECOSYSTEM STATUS
              </h3>
            </div>

            {/* 2x2 Metric Cards */}
            <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <MetricCard
                title="Poverty Level"
                icon={<Heart className="h-4 w-4 text-emerald-400" />}
                value={povertyLevel}
                color="#10b981"
                lowerIsBetter
                iconBg="#10b981"
              />
              <MetricCard
                title="Pollution Level"
                icon={<Cloud className="h-4 w-4 text-amber-400" />}
                value={pollutionLevel}
                color="#f59e0b"
                lowerIsBetter
                iconBg="#f59e0b"
              />
              <MetricCard
                title="AI Efficiency"
                icon={<Brain className="h-4 w-4 text-purple-400" />}
                value={aiEfficiency}
                color="#8b5cf6"
                lowerIsBetter={false}
                iconBg="#8b5cf6"
              />
              {/* System Balance — special card */}
              <div className="glass-card glass-card-hover relative overflow-hidden rounded-xl p-5 transition-all">
                {/* Animated gradient background */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-10"
                  style={{
                    background:
                      'linear-gradient(135deg, #10b981, #06b6d4, #8b5cf6, #f59e0b, #10b981)',
                    backgroundSize: '300% 300%',
                    animation: 'gradient-shift 4s ease infinite',
                  }}
                />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                        <Activity className="h-4 w-4 text-white" />
                      </span>
                      <span className="text-xs font-medium tracking-wider text-white/50 uppercase">
                        System Balance
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider ${
                        systemBalance >= 70
                          ? 'text-emerald-400'
                          : systemBalance >= 40
                            ? 'text-amber-400'
                            : 'text-red-400'
                      }`}
                      style={{
                        backgroundColor:
                          systemBalance >= 70
                            ? 'rgba(16,185,129,0.15)'
                            : systemBalance >= 40
                              ? 'rgba(245,158,11,0.15)'
                              : 'rgba(239,68,68,0.15)',
                      }}
                    >
                      {systemBalance >= 70
                        ? 'EXCELLENT'
                        : systemBalance >= 40
                          ? 'MODERATE'
                          : 'CRITICAL'}
                    </span>
                  </div>

                  {/* Big number — plain span */}
                  <div className="mb-2 flex items-baseline gap-1">
                    <span className="gradient-text-rainbow font-mono text-4xl font-black tracking-tight">
                      {systemBalance.toFixed(1)}
                    </span>
                    <span className="text-sm text-white/30">%</span>
                  </div>

                  {/* Progress bar with rainbow */}
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full transition-all duration-300 ease-out"
                      style={{
                        background:
                          'linear-gradient(90deg, #10b981, #06b6d4, #8b5cf6)',
                        boxShadow:
                          '0 0 10px rgba(16,185,129,0.4), 0 0 20px rgba(6,182,212,0.3)',
                        width: `${systemBalance}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ====== THREE ZEROS VISUALIZATION ====== */}
            <div className="mb-2 flex items-center gap-2">
              <Target className="h-4 w-4 text-cyan-400" />
              <span className="text-xs font-bold tracking-widest text-white/40 uppercase">
                Three Zeros Progress
              </span>
            </div>

            <div className="space-y-3">
              <ZeroBar
                label="ZERO POVERTY"
                progress={zeroPoverty}
                color="#10b981"
                glowColor="rgba(16,185,129,0.5)"
                icon={<Heart className="h-3.5 w-3.5 text-emerald-400" />}
              />
              <ZeroBar
                label="ZERO UNEMPLOYMENT"
                progress={zeroUnemployment}
                color="#06b6d4"
                glowColor="rgba(6,182,212,0.5)"
                icon={<Users className="h-3.5 w-3.5 text-cyan-400" />}
              />
              <ZeroBar
                label="ZERO CARBON"
                progress={zeroCarbon}
                color="#22c55e"
                glowColor="rgba(34,197,94,0.5)"
                icon={<Leaf className="h-3.5 w-3.5 text-green-400" />}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
