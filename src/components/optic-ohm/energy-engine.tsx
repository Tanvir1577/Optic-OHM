'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Flame,
  Zap,
  Wind,
  Gauge,
  Cpu,
} from 'lucide-react';

/* ───────── animated counter hook ───────── */
function useAnimatedCounter(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  const start = useCallback(() => {
    if (started) return;
    setStarted(true);
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * target * 10) / 10);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);

  return { count, start, started };
}

/* ───────── process step badge ───────── */
function ProcessStep({
  number,
  label,
  color,
  delay,
}: {
  number: number;
  label: string;
  color: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      className="flex items-center gap-3"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
        style={{ backgroundColor: `${color}18`, color, border: `1px solid ${color}30` }}
      >
        {number}
      </div>
      <span className="text-xs md:text-sm text-zinc-400">{label}</span>
    </motion.div>
  );
}

/* ───────── waste to electricity pipeline ───────── */
function WasteToElectricityPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-60px' });

  const stages = [
    { label: 'Waste Collection', color: '#f59e0b' },
    { label: 'Incineration / Biogas Processing', color: '#ef4444' },
    { label: 'Heat → Steam → Turbine Rotation', color: '#fbbf24' },
    { label: 'Electricity Generation', color: '#f59e0b' },
  ];

  return (
    <motion.div
      ref={containerRef}
      className="relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Main pipeline visualization */}
      <div className="glass-card rounded-2xl p-4 md:p-6 mb-6 overflow-hidden">
        <svg viewBox="0 0 800 200" className="w-full h-auto" fill="none">
          {/* Background energy glow */}
          <defs>
            <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="flameGrad" x1="50%" y1="100%" x2="50%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.2" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Pipe background */}
          <rect x="80" y="85" width="640" height="30" rx="15" fill="url(#pipeGrad)" />

          {/* Animated flow line */}
          <line
            x1="100"
            y1="100"
            x2="700"
            y2="100"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="8 6"
            className="energy-line"
            opacity="0.5"
          />

          {/* Stage 1: Waste Input */}
          <g>
            <circle cx="100" cy="100" r="35" fill="#f59e0b10" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="88" y="86" width="24" height="18" rx="3" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <line x1="92" y1="90" x2="108" y2="90" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
            <line x1="92" y1="94" x2="108" y2="94" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
            <line x1="92" y1="98" x2="100" y2="98" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
            {/* Waste particles */}
            <circle cx="76" cy="92" r="2" fill="#f59e0b" opacity="0.6">
              <animate attributeName="cx" values="76;90;76" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.2;0.8;0.2" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="70" cy="100" r="1.5" fill="#fbbf24" opacity="0.4">
              <animate attributeName="cx" values="70;88;70" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.1;0.6;0.1" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="74" cy="108" r="1.8" fill="#f59e0b" opacity="0.5">
              <animate attributeName="cx" values="74;86;74" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.2;0.7;0.2" dur="3.5s" repeatCount="indefinite" />
            </circle>
          </g>
          <text x="100" y="155" textAnchor="middle" className="text-[10px]" fill="#f59e0b" opacity="0.8">
            WASTE INPUT
          </text>

          {/* Stage 2: Incineration Chamber */}
          <g>
            <rect x="260" y="72" width="80" height="56" rx="8" fill="#ef444410" stroke="#ef4444" strokeWidth="1.5" />
            {/* Flames */}
            <g style={{ animation: 'flame 0.8s ease-in-out infinite' }}>
              <ellipse cx="285" cy="108" rx="6" ry="12" fill="url(#flameGrad)" opacity="0.8" />
              <ellipse cx="300" cy="108" rx="5" ry="15" fill="url(#flameGrad)" opacity="0.9" />
              <ellipse cx="315" cy="108" rx="6" ry="11" fill="url(#flameGrad)" opacity="0.7" />
            </g>
            {/* Inner chamber detail */}
            <rect x="270" y="78" width="60" height="20" rx="3" fill="none" stroke="#ef4444" strokeWidth="0.8" opacity="0.3" />
            <text x="300" y="92" textAnchor="middle" className="text-[8px]" fill="#ef4444" opacity="0.6">
              1200°C
            </text>
          </g>
          <text x="300" y="155" textAnchor="middle" className="text-[10px]" fill="#ef4444" opacity="0.8">
            COMBUSTION
          </text>

          {/* Stage 3: Steam Turbine */}
          <g>
            <circle cx="500" cy="100" r="35" fill="#fbbf2410" stroke="#fbbf24" strokeWidth="1.5" />
            {/* Spinning turbine blades */}
            <g style={{ animation: 'turbine-spin 2s linear infinite', transformOrigin: '500px 100px' }}>
              <line x1="500" y1="70" x2="500" y2="130" stroke="#fbbf24" strokeWidth="2" opacity="0.6" />
              <line x1="470" y1="100" x2="530" y2="100" stroke="#fbbf24" strokeWidth="2" opacity="0.6" />
              <line x1="479" y1="79" x2="521" y2="121" stroke="#fbbf24" strokeWidth="1.5" opacity="0.4" />
              <line x1="521" y1="79" x2="479" y2="121" stroke="#fbbf24" strokeWidth="1.5" opacity="0.4" />
            </g>
            <circle cx="500" cy="100" r="6" fill="#fbbf24" opacity="0.3">
              <animate attributeName="r" values="5;7;5" dur="1.5s" repeatCount="indefinite" />
            </circle>
            {/* Steam particles */}
            <circle cx="520" cy="88" r="2" fill="#fbbf24" opacity="0.4">
              <animate attributeName="cy" values="88;75;88" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="480" cy="112" r="1.5" fill="#fbbf24" opacity="0.3">
              <animate attributeName="cy" values="112;125;112" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.1;0.4;0.1" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </g>
          <text x="500" y="155" textAnchor="middle" className="text-[10px]" fill="#fbbf24" opacity="0.8">
            TURBINE
          </text>

          {/* Stage 4: Generator Output */}
          <g>
            <circle cx="700" cy="100" r="35" fill="#f59e0b10" stroke="#f59e0b" strokeWidth="1.5" filter="url(#glow)" />
            {/* Lightning bolt */}
            <polygon points="700,76 692,98 700,96 700,124 708,102 700,104" fill="#f59e0b" opacity="0.8">
              <animate attributeName="opacity" values="0.5;1;0.5" dur="1s" repeatCount="indefinite" />
            </polygon>
            {/* Sparks */}
            <circle cx="730" cy="90" r="1.5" fill="#fde68a" opacity="0.6">
              <animate attributeName="opacity" values="0;1;0" dur="0.8s" repeatCount="indefinite" />
              <animate attributeName="r" values="1;3;1" dur="0.8s" repeatCount="indefinite" />
            </circle>
            <circle cx="715" cy="75" r="1" fill="#fde68a" opacity="0.4">
              <animate attributeName="opacity" values="0;0.8;0" dur="1.2s" repeatCount="indefinite" />
              <animate attributeName="r" values="1;2.5;1" dur="1.2s" repeatCount="indefinite" />
            </circle>
          </g>
          <text x="700" y="155" textAnchor="middle" className="text-[10px]" fill="#f59e0b" opacity="0.8">
            GENERATOR
          </text>

          {/* Direction arrows between stages */}
          <polygon points="185,95 195,100 185,105" fill="#f59e0b" opacity="0.5">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="1.5s" repeatCount="indefinite" />
          </polygon>
          <polygon points="375,95 385,100 375,105" fill="#ef4444" opacity="0.5">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="1.5s" begin="0.5s" repeatCount="indefinite" />
          </polygon>
          <polygon points="575,95 585,100 575,105" fill="#fbbf24" opacity="0.5">
            <animate attributeName="opacity" values="0.3;0.7;0.3" dur="1.5s" begin="1s" repeatCount="indefinite" />
          </polygon>
        </svg>
      </div>

      {/* Process steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {stages.map((stage, i) => (
          <ProcessStep
            key={stage.label}
            number={i + 1}
            label={stage.label}
            color={stage.color}
            delay={i * 0.15}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ───────── kite energy system ───────── */
function KiteEnergySystem() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2 }}
    >
      <div className="glass-card rounded-2xl p-4 md:p-6">
        <h4 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
          <Wind className="w-4 h-4 text-amber-400" />
          Airborne Wind Energy System
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mode 1: Drag Mode */}
          <div className="glass-card rounded-xl p-4 relative overflow-hidden">
            <div className="text-xs uppercase tracking-widest text-amber-500/70 mb-3">Mode 1 — Drag</div>
            <svg viewBox="0 0 300 180" className="w-full h-auto" fill="none">
              {/* Sky gradient background */}
              <rect width="300" height="180" fill="#0a0a2a" rx="8" />

              {/* Wind arrows */}
              <g opacity="0.4">
                <line x1="30" y1="30" x2="80" y2="30" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 3" className="energy-line" />
                <polygon points="78,27 84,30 78,33" fill="#fbbf24" />
                <line x1="20" y1="50" x2="70" y2="50" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 3" className="energy-line" />
                <polygon points="68,47 74,50 68,53" fill="#fbbf24" />
                <line x1="35" y1="70" x2="85" y2="70" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 3" className="energy-line" />
                <polygon points="83,67 89,70 83,73" fill="#fbbf24" />
                <text x="55" y="20" textAnchor="middle" className="text-[8px]" fill="#fbbf24" opacity="0.6">WIND</text>
              </g>

              {/* Kite */}
              <g style={{ animation: 'kite-fly 4s ease-in-out infinite' }}>
                <polygon points="150,30 170,55 150,65 130,55" fill="#f59e0b" opacity="0.7" stroke="#fbbf24" strokeWidth="1" />
                {/* Kite tail */}
                <path d="M150,65 Q145,80 155,90 Q148,100 150,110" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.5" />
              </g>

              {/* Tether line */}
              <line x1="150" y1="65" x2="200" y2="140" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" opacity="0.4" />

              {/* Turbine on kite */}
              <circle cx="155" cy="55" r="10" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.6" />
              <g style={{ animation: 'turbine-spin 1.5s linear infinite', transformOrigin: '155px 55px' }}>
                <line x1="155" y1="45" x2="155" y2="65" stroke="#fbbf24" strokeWidth="1.5" opacity="0.7" />
                <line x1="145" y1="55" x2="165" y2="55" stroke="#fbbf24" strokeWidth="1.5" opacity="0.7" />
              </g>

              {/* Ground station */}
              <rect x="185" y="135" width="30" height="15" rx="3" fill="#f59e0b15" stroke="#f59e0b" strokeWidth="1" />
              <text x="200" y="146" textAnchor="middle" className="text-[7px]" fill="#f59e0b">GEN</text>

              {/* Output arrow */}
              <line x1="220" y1="142" x2="270" y2="142" stroke="#f59e0b" strokeWidth="1.5" className="energy-line" opacity="0.5" />
              <polygon points="268,139 274,142 268,145" fill="#f59e0b" opacity="0.5" />
              {/* Lightning bolt icon */}
              <polygon points="282,137 279,143 282,142 278,149 281,143 278,144" fill="#f59e0b" opacity="0.8" />

              {/* Label */}
              <text x="150" y="170" textAnchor="middle" className="text-[9px]" fill="rgba(255,255,255,0.4)">
                Air turbine generates directly
              </text>
            </svg>
          </div>

          {/* Mode 2: Lift Mode */}
          <div className="glass-card rounded-xl p-4 relative overflow-hidden">
            <div className="text-xs uppercase tracking-widest text-amber-500/70 mb-3">Mode 2 — Lift</div>
            <svg viewBox="0 0 300 180" className="w-full h-auto" fill="none">
              {/* Sky gradient background */}
              <rect width="300" height="180" fill="#0a0a2a" rx="8" />

              {/* Wind arrows */}
              <g opacity="0.4">
                <line x1="20" y1="35" x2="70" y2="35" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 3" className="energy-line" />
                <polygon points="68,32 74,35 68,38" fill="#fbbf24" />
                <line x1="25" y1="55" x2="75" y2="55" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 3" className="energy-line" />
                <polygon points="73,52 79,55 73,58" fill="#fbbf24" />
                <text x="50" y="25" textAnchor="middle" className="text-[8px]" fill="#fbbf24" opacity="0.6">WIND</text>
              </g>

              {/* Kite flying figure-eight pattern */}
              <g style={{ animation: 'kite-fly 5s ease-in-out infinite' }}>
                <polygon points="150,25 170,50 150,60 130,50" fill="#f59e0b" opacity="0.7" stroke="#fbbf24" strokeWidth="1" />
                {/* Kite tail */}
                <path d="M150,60 Q143,75 157,85 Q150,95 152,105" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.5" />
              </g>

              {/* Tether cable (thicker) */}
              <line x1="150" y1="60" x2="150" y2="145" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" opacity="0.5">
                <animate attributeName="stroke-dashoffset" values="0;-16" dur="1s" repeatCount="indefinite" />
              </line>

              {/* Winch / Ground generator */}
              <circle cx="150" cy="148" r="18" fill="#f59e0b10" stroke="#f59e0b" strokeWidth="1.5" />
              <g style={{ animation: 'turbine-spin 3s linear infinite', transformOrigin: '150px 148px' }}>
                <line x1="150" y1="133" x2="150" y2="163" stroke="#fbbf24" strokeWidth="1.5" opacity="0.5" />
                <line x1="135" y1="148" x2="165" y2="148" stroke="#fbbf24" strokeWidth="1.5" opacity="0.5" />
              </g>
              <text x="150" y="151" textAnchor="middle" className="text-[7px]" fill="#f59e0b">WINCH</text>

              {/* Cable tension indicator */}
              <g opacity="0.4">
                <line x1="170" y1="100" x2="195" y2="100" stroke="#fbbf24" strokeWidth="0.8" />
                <text x="195" y="103" className="text-[7px]" fill="#fbbf24">TENSION →</text>
              </g>

              {/* Output */}
              <line x1="195" y1="148" x2="250" y2="148" stroke="#f59e0b" strokeWidth="1.5" className="energy-line" opacity="0.5" />
              <polygon points="248,145 254,148 248,151" fill="#f59e0b" opacity="0.5" />
              {/* Lightning bolt icon */}
              <polygon points="262,143 259,149 262,148 258,155 261,149 258,150" fill="#f59e0b" opacity="0.8" />

              <text x="150" y="178" textAnchor="middle" className="text-[9px]" fill="rgba(255,255,255,0.4)">
                Cable pulls ground generator
              </text>
            </svg>
          </div>
        </div>

        {/* Both output to grid */}
        <div className="mt-4 flex items-center justify-center gap-3 text-xs text-zinc-500">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            Both modes feed into the unified electricity grid
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}

/* ───────── energy output stat ───────── */
function EnergyOutputStat() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const { count, start, started } = useAnimatedCounter(247.5, 2500);

  useEffect(() => {
    if (inView) start();
  }, [inView, start]);

  return (
    <motion.div
      ref={ref}
      className="glass-card rounded-2xl p-6 text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        <Gauge className="w-5 h-5 text-amber-400" />
        <span className="text-xs uppercase tracking-[0.15em] text-zinc-500">Total Energy Output</span>
      </div>
      <div className="text-4xl md:text-5xl font-bold gradient-text-amber mb-1">
        {started ? count : '0.0'}
        <span className="text-xl md:text-2xl ml-1">MW</span>
      </div>
      <div className="text-xs text-zinc-600 mt-2">Sustained by waste-to-energy + airborne wind systems</div>

      {/* Mini bar breakdown */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-[10px]">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-amber-500" />
          <span className="text-zinc-500">Waste → Elec: 142.3 MW</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-amber-300" />
          <span className="text-zinc-500">Kite → Elec: 105.2 MW</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ───────── energy flow diagram ───────── */
function EnergyFlowDiagram() {
  return (
    <motion.div
      className="glass-card rounded-2xl p-4 md:p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.1 }}
    >
      <h4 className="text-sm font-semibold text-zinc-300 mb-4 flex items-center gap-2">
        <Cpu className="w-4 h-4 text-amber-400" />
        Energy Flow Overview
      </h4>

      <svg viewBox="0 0 600 160" className="w-full h-auto" fill="none">
        <defs>
          <linearGradient id="gridGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Sources */}
        <g>
          {/* Waste source */}
          <rect x="10" y="20" width="110" height="50" rx="10" fill="#f59e0b10" stroke="#f59e0b" strokeWidth="1" />
          {/* Trash icon */}
          <rect x="23" y="31" width="12" height="12" rx="2" stroke="#f59e0b" strokeWidth="1.2" fill="none" />
          <line x1="26" y1="29" x2="32" y2="29" stroke="#f59e0b" strokeWidth="1.2" />
          <line x1="28" y1="34" x2="28" y2="40" stroke="#f59e0b" strokeWidth="0.8" opacity="0.6" />
          <line x1="31" y1="34" x2="31" y2="40" stroke="#f59e0b" strokeWidth="0.8" opacity="0.6" />
          <text x="65" y="45" textAnchor="middle" className="text-[9px]" fill="#f59e0b">Waste Input</text>
          <text x="65" y="58" textAnchor="middle" className="text-[8px]" fill="rgba(255,255,255,0.3)">142.3 MW</text>

          {/* Wind source */}
          <rect x="10" y="90" width="110" height="50" rx="10" fill="#fbbf2410" stroke="#fbbf24" strokeWidth="1" />
          {/* Wind icon */}
          <path d="M24,106 Q30,100 36,106" stroke="#fbbf24" strokeWidth="1.2" fill="none" />
          <path d="M22,110 Q30,104 38,110" stroke="#fbbf24" strokeWidth="1" fill="none" opacity="0.6" />
          <text x="65" y="115" textAnchor="middle" className="text-[9px]" fill="#fbbf24">Wind Energy</text>
          <text x="65" y="128" textAnchor="middle" className="text-[8px]" fill="rgba(255,255,255,0.3)">105.2 MW</text>
        </g>

        {/* Flow lines from sources to processing */}
        <path d="M120,45 L220,80" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 4" className="energy-line" opacity="0.5" />
        <path d="M120,115 L220,80" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 4" className="energy-line" opacity="0.5" />

        {/* Processing hub */}
        <rect x="220" y="50" width="120" height="60" rx="12" fill="#f59e0b08" stroke="#f59e0b" strokeWidth="1.5">
          <animate attributeName="stroke-opacity" values="0.3;0.7;0.3" dur="3s" repeatCount="indefinite" />
        </rect>
        {/* CPU icon */}
        <rect x="268" y="58" width="12" height="12" rx="2" stroke="#f59e0b" strokeWidth="1.2" fill="none" />
        <line x1="271" y1="58" x2="271" y2="56" stroke="#f59e0b" strokeWidth="1" />
        <line x1="274" y1="58" x2="274" y2="56" stroke="#f59e0b" strokeWidth="1" />
        <line x1="277" y1="58" x2="277" y2="56" stroke="#f59e0b" strokeWidth="1" />
        <line x1="271" y1="70" x2="271" y2="72" stroke="#f59e0b" strokeWidth="1" />
        <line x1="274" y1="70" x2="274" y2="72" stroke="#f59e0b" strokeWidth="1" />
        <line x1="277" y1="70" x2="277" y2="72" stroke="#f59e0b" strokeWidth="1" />
        <text x="280" y="82" textAnchor="middle" className="text-[9px]" fill="#f59e0b">Smart Grid</text>
        <text x="280" y="98" textAnchor="middle" className="text-[8px]" fill="rgba(255,255,255,0.3)">AI Optimized</text>

        {/* Flow from processing to output */}
        <path d="M340,80 L420,45" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 4" className="energy-line" opacity="0.5" />
        <path d="M340,80 L420,115" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 4" className="energy-line" opacity="0.5" />

        {/* Outputs */}
        <g>
          <rect x="420" y="20" width="170" height="50" rx="10" fill="#f59e0b10" stroke="#f59e0b" strokeWidth="1" />
          {/* Zap icon */}
          <polygon points="436,28 433,34 436,33 432,40 435,34 432,35" fill="#f59e0b" opacity="0.8" />
          <text x="505" y="42" textAnchor="middle" className="text-[9px]" fill="#f59e0b">Factories & Industries</text>
          <text x="505" y="58" textAnchor="middle" className="text-[8px]" fill="rgba(255,255,255,0.3)">Green Manufacturing</text>

          <rect x="420" y="90" width="170" height="50" rx="10" fill="#fbbf2410" stroke="#fbbf24" strokeWidth="1" />
          {/* Zap icon */}
          <polygon points="436,98 433,104 436,103 432,110 435,104 432,105" fill="#fbbf24" opacity="0.8" />
          <text x="505" y="112" textAnchor="middle" className="text-[9px]" fill="#fbbf24">Communities</text>
          <text x="505" y="128" textAnchor="middle" className="text-[8px]" fill="rgba(255,255,255,0.3)">Homes & Schools</text>
        </g>

        {/* Grid network lines spreading from outputs */}
        <g opacity="0.2">
          <line x1="590" y1="35" x2="598" y2="25" stroke="#f59e0b" strokeWidth="0.8" />
          <line x1="590" y1="35" x2="598" y2="35" stroke="#f59e0b" strokeWidth="0.8" />
          <line x1="590" y1="35" x2="598" y2="45" stroke="#f59e0b" strokeWidth="0.8" />
          <line x1="590" y1="115" x2="598" y2="105" stroke="#fbbf24" strokeWidth="0.8" />
          <line x1="590" y1="115" x2="598" y2="115" stroke="#fbbf24" strokeWidth="0.8" />
          <line x1="590" y1="115" x2="598" y2="125" stroke="#fbbf24" strokeWidth="0.8" />
        </g>
      </svg>
    </motion.div>
  );
}

/* ───────── main section ───────── */
export default function EnergyEngine() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="energy"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#050510' }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[700px] h-[500px] rounded-full opacity-15 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(245,158,11,0.15) 0%, rgba(251,191,36,0.08) 40%, transparent 70%)',
          }}
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 mb-6 text-xs uppercase tracking-[0.2em] text-zinc-400"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={titleInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Power Generation System
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            <span className="gradient-text-amber">ENERGY ENGINE</span>
          </h2>

          <p className="max-w-2xl mx-auto text-zinc-400 text-sm md:text-base leading-relaxed">
            Dual-source renewable energy system that transforms waste and wind into clean electricity.
            Every megawatt generated creates jobs, powers communities, and eliminates carbon emissions.
          </p>
        </motion.div>

        {/* Energy Output Stat */}
        <div className="mb-12 max-w-md mx-auto">
          <EnergyOutputStat />
        </div>

        {/* Waste to Electricity */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#f59e0b12', border: '1px solid #f59e0b25' }}>
              <Flame className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold gradient-text-amber">Waste to Electricity</h3>
              <p className="text-xs text-zinc-500">Thermal conversion pipeline</p>
            </div>
          </div>
          <WasteToElectricityPipeline />
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

        {/* Kite Energy System */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#f59e0b12', border: '1px solid #f59e0b25' }}>
              <Wind className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold gradient-text-amber">Kite to Electricity</h3>
              <p className="text-xs text-zinc-500">Airborne wind energy system</p>
            </div>
          </div>
          <KiteEnergySystem />
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

        {/* Energy Flow Diagram */}
        <EnergyFlowDiagram />
      </div>
    </section>
  );
}
