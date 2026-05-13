'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView, useSpring, useMotionValue, useTransform } from 'framer-motion';
import {
  Users, Factory, Wind, TreePine, Building2, Sparkles, Zap, Leaf
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Animated counter hook                                              */
/* ------------------------------------------------------------------ */
function useAnimatedCounter(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const spring = useSpring(0, { duration: duration, bounce: 0 });
  const display = useTransform(spring, (v: number) => {
    if (target % 1 !== 0) return v.toFixed(1);
    return Math.round(v).toString();
  });
  const [displayValue, setDisplayValue] = useState('0');

  const start = useCallback(() => {
    if (started) return;
    setStarted(true);
    spring.set(target);
  }, [target, duration, started, spring]);

  useEffect(() => {
    const unsub = display.on('change', (v) => setDisplayValue(v));
    return unsub;
  }, [display]);

  return { displayValue, start, started };
}

/* ------------------------------------------------------------------ */
/*  Building Window Grid                                              */
/* ------------------------------------------------------------------ */
function BuildingWindows({
  cols,
  rows,
  color,
  seed,
}: {
  cols: number;
  rows: number;
  color: string;
  seed: number;
}) {
  const windows: { x: number; y: number; delay: number; w: number; h: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const flickerDelay = ((seed * 7 + r * 13 + c * 19) % 100) / 10;
      windows.push({
        x: c * (wUnit + gap),
        y: r * (wUnit + gap),
        delay: flickerDelay,
        w: wUnit,
        h: wUnit,
      });
    }
  }
  return (
    <>
      {windows.map((win, i) => (
        <rect
          key={i}
          x={win.x}
          y={win.y}
          width={win.w}
          height={win.h}
          rx={1}
          fill={color}
          opacity={0.15}
          style={{ animation: `city-flicker ${2.5 + (i % 5) * 0.3}s ${win.delay}s ease-in-out infinite` }}
        />
      ))}
    </>
  );
}
const wUnit = 4;
const gap = 3;

/* ------------------------------------------------------------------ */
/*  Wind Turbine SVG                                                   */
/* ------------------------------------------------------------------ */
function WindTurbineSVG({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      {/* Pole */}
      <line x1="0" y1="0" x2="0" y2="18" stroke="#10b981" strokeWidth="1.5" opacity="0.7" />
      {/* Blades */}
      <g style={{ animation: 'turbine-spin 3s linear infinite', transformOrigin: '0px 0px' }}>
        <line x1="0" y1="-8" x2="0" y2="8" stroke="#34d399" strokeWidth="1.5" opacity="0.8" />
        <line x1="-7" y1="-4" x2="7" y2="4" stroke="#34d399" strokeWidth="1.5" opacity="0.6" />
        <line x1="-7" y1="4" x2="7" y2="-4" stroke="#34d399" strokeWidth="1.5" opacity="0.6" />
      </g>
      <circle cx="0" cy="0" r="2" fill="#10b981" opacity="0.8" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Smoke Stack SVG                                                    */
/* ------------------------------------------------------------------ */
function SmokeStackSVG({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x="-3" y="-12" width="6" height="12" rx="1" fill="#f59e0b" opacity="0.3" />
      {/* Smoke puffs */}
      <circle cx="0" cy="-14" r="2.5" fill="#fbbf24" opacity="0.15">
        <animate attributeName="cy" values="-14;-30" dur="3s" repeatCount="indefinite" />
        <animate attributeName="r" values="2.5;5" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.2;0" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="3" cy="-12" r="2" fill="#fde68a" opacity="0.12">
        <animate attributeName="cy" values="-12;-28" dur="3.5s" begin="0.8s" repeatCount="indefinite" />
        <animate attributeName="r" values="2;4.5" dur="3.5s" begin="0.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.18;0" dur="3.5s" begin="0.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="-2" cy="-16" r="1.8" fill="#fbbf24" opacity="0.1">
        <animate attributeName="cy" values="-16;-32" dur="4s" begin="1.5s" repeatCount="indefinite" />
        <animate attributeName="r" values="1.8;4" dur="4s" begin="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.15;0" dur="4s" begin="1.5s" repeatCount="indefinite" />
      </circle>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Person Icon SVG                                                    */
/* ------------------------------------------------------------------ */
function PersonIconSVG({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g transform={`translate(${x},${y})`} opacity="0.5">
      <circle cx="0" cy="-5" r="2" fill="#22d3ee">
        <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" begin={`${delay}s`} repeatCount="indefinite" />
      </circle>
      <line x1="0" y1="-3" x2="0" y2="3" stroke="#22d3ee" strokeWidth="1.2">
        <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" begin={`${delay}s`} repeatCount="indefinite" />
      </line>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Tree SVG                                                           */
/* ------------------------------------------------------------------ */
function TreeSVG({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <line x1="0" y1="0" x2="0" y2="6" stroke="#4ade80" strokeWidth="1.5" opacity="0.6" />
      <circle cx="0" cy="-3" r="5" fill="#22c55e" opacity="0.3" />
      <circle cx="0" cy="-3" r="3" fill="#4ade80" opacity="0.2" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Data Stream Ground                                                 */
/* ------------------------------------------------------------------ */
function DataStreamGround() {
  const streams = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: (i * 25) + ((i * 7) % 11),
    delay: (i * 0.3) % 5,
    duration: 2 + (i % 4),
  }));

  return (
    <g>
      {streams.map((s) => (
        <rect
          key={s.id}
          x={s.x}
          y="385"
          width={1}
          height={15}
          fill="#10b981"
          opacity="0"
          rx={0.5}
        >
          <animate
            attributeName="opacity"
            values="0;0.6;0"
            dur={`${s.duration}s`}
            begin={`${s.delay}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="y"
            values="385;370"
            dur={`${s.duration}s`}
            begin={`${s.delay}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
      {/* Horizontal data line */}
      <line x1="0" y1="385" x2="1000" y2="385" stroke="#10b981" strokeWidth="0.5" opacity="0.15" />
      <line x1="0" y1="390" x2="1000" y2="390" stroke="#06b6d4" strokeWidth="0.3" opacity="0.1" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Energy Flow Lines                                                  */
/* ------------------------------------------------------------------ */
function EnergyFlowLines() {
  const flows = [
    { path: "M 100,180 C 200,100 350,80 500,60", color: "#10b981", dur: 4 },
    { path: "M 300,170 C 380,120 440,90 500,60", color: "#f59e0b", dur: 3.5 },
    { path: "M 700,170 C 620,120 560,90 500,60", color: "#22d3ee", dur: 4.5 },
    { path: "M 900,180 C 800,100 650,80 500,60", color: "#06b6d4", dur: 5 },
    { path: "M 200,250 C 300,200 400,140 500,100", color: "#34d399", dur: 3.8 },
    { path: "M 800,250 C 700,200 600,140 500,100", color: "#67e8f9", dur: 4.2 },
    { path: "M 150,300 C 250,250 380,180 500,120", color: "#22c55e", dur: 4.5 },
    { path: "M 850,300 C 750,250 620,180 500,120", color: "#a78bfa", dur: 3.7 },
  ];

  return (
    <g>
      {flows.map((f, i) => (
        <path
          key={i}
          d={f.path}
          stroke={f.color}
          strokeWidth="1"
          fill="none"
          opacity="0.2"
          strokeDasharray="4 6"
          className="energy-line"
          style={{ animationDuration: `${f.dur}s` }}
        />
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  City Buildings Data                                                */
/* ------------------------------------------------------------------ */
interface BuildingData {
  x: number;
  width: number;
  height: number;
  zone: 'energy' | 'industry' | 'ai' | 'employment' | 'environment';
  windows: { cols: number; rows: number };
  seed: number;
  hasTurbine?: boolean;
  hasSmokeStack?: boolean;
  hasPeople?: boolean;
  hasTree?: boolean;
}

const buildings: BuildingData[] = [
  // Energy Zone (left) — Green tint
  { x: 15, width: 35, height: 140, zone: 'energy', windows: { cols: 3, rows: 8 }, seed: 1, hasTurbine: true },
  { x: 55, width: 30, height: 100, zone: 'energy', windows: { cols: 2, rows: 6 }, seed: 2 },
  { x: 90, width: 40, height: 170, zone: 'energy', windows: { cols: 3, rows: 10 }, seed: 3, hasTurbine: true },
  { x: 135, width: 28, height: 120, zone: 'energy', windows: { cols: 2, rows: 7 }, seed: 4 },
  { x: 168, width: 34, height: 90, zone: 'energy', windows: { cols: 2, rows: 5 }, seed: 5, hasTurbine: true },

  // Industry Zone (center-left) — Amber tint
  { x: 210, width: 38, height: 160, zone: 'industry', windows: { cols: 3, rows: 9 }, seed: 6, hasSmokeStack: true },
  { x: 252, width: 32, height: 130, zone: 'industry', windows: { cols: 2, rows: 7 }, seed: 7 },
  { x: 288, width: 42, height: 180, zone: 'industry', windows: { cols: 3, rows: 10 }, seed: 8, hasSmokeStack: true },
  { x: 335, width: 30, height: 110, zone: 'industry', windows: { cols: 2, rows: 6 }, seed: 9, hasSmokeStack: true },
  { x: 370, width: 36, height: 145, zone: 'industry', windows: { cols: 3, rows: 8 }, seed: 10 },

  // AI Tower (center) — Purple tint, tallest
  { x: 440, width: 50, height: 250, zone: 'ai', windows: { cols: 4, rows: 14 }, seed: 11 },

  // Employment Zone (center-right) — Cyan tint
  { x: 520, width: 36, height: 150, zone: 'employment', windows: { cols: 3, rows: 8 }, seed: 12, hasPeople: true },
  { x: 560, width: 30, height: 120, zone: 'employment', windows: { cols: 2, rows: 7 }, seed: 13, hasPeople: true },
  { x: 595, width: 40, height: 170, zone: 'employment', windows: { cols: 3, rows: 9 }, seed: 14 },
  { x: 640, width: 28, height: 100, zone: 'employment', windows: { cols: 2, rows: 5 }, seed: 15, hasPeople: true },
  { x: 673, width: 35, height: 140, zone: 'employment', windows: { cols: 2, rows: 8 }, seed: 16 },

  // Environment Zone (right) — Green/Blue tint
  { x: 720, width: 38, height: 130, zone: 'environment', windows: { cols: 3, rows: 7 }, seed: 17, hasTree: true },
  { x: 762, width: 30, height: 155, zone: 'environment', windows: { cols: 2, rows: 8 }, seed: 18, hasTree: true },
  { x: 798, width: 42, height: 110, zone: 'environment', windows: { cols: 3, rows: 6 }, seed: 19, hasTree: true },
  { x: 845, width: 34, height: 145, zone: 'environment', windows: { cols: 2, rows: 8 }, seed: 20, hasTree: true },
  { x: 884, width: 30, height: 95, zone: 'environment', windows: { cols: 2, rows: 5 }, seed: 21, hasTree: true },
];

const zoneColors: Record<string, { fill: string; stroke: string; window: string; glow: string }> = {
  energy: { fill: '#10b98108', stroke: '#10b981', window: '#34d399', glow: 'rgba(16,185,129,0.15)' },
  industry: { fill: '#f59e0b08', stroke: '#f59e0b', window: '#fbbf24', glow: 'rgba(245,158,11,0.15)' },
  ai: { fill: '#8b5cf610', stroke: '#8b5cf6', window: '#a78bfa', glow: 'rgba(139,92,246,0.25)' },
  employment: { fill: '#06b6d408', stroke: '#06b6d4', window: '#22d3ee', glow: 'rgba(6,182,212,0.15)' },
  environment: { fill: '#22c55e08', stroke: '#22c55e', window: '#4ade80', glow: 'rgba(34,197,94,0.15)' },
};

/* ------------------------------------------------------------------ */
/*  Zone Labels                                                        */
/* ------------------------------------------------------------------ */
function ZoneLabels() {
  const labels = [
    { text: 'ENERGY ZONE', x: 95, y: 410, color: '#10b981', targetY: 340 },
    { text: 'INDUSTRY ZONE', x: 310, y: 410, color: '#f59e0b', targetY: 330 },
    { text: 'AI TOWER', x: 465, y: 410, color: '#8b5cf6', targetY: 120 },
    { text: 'EMPLOYMENT ZONE', x: 615, y: 410, color: '#06b6d4', targetY: 310 },
    { text: 'GREEN ZONE', x: 815, y: 410, color: '#22c55e', targetY: 320 },
  ];

  return (
    <g>
      {labels.map((label, i) => (
        <g key={i}>
          {/* Connecting line */}
          <line
            x1={label.x}
            y1={label.targetY + 10}
            x2={label.x}
            y2={label.y - 15}
            stroke={label.color}
            strokeWidth="0.5"
            strokeDasharray="3 3"
            opacity="0.3"
          />
          {/* Dot */}
          <circle cx={label.x} cy={label.targetY + 10} r="2" fill={label.color} opacity="0.6">
            <animate attributeName="r" values="1.5;3;1.5" dur="2s" repeatCount="indefinite" />
          </circle>
          {/* Label bg */}
          <rect
            x={label.x - 45}
            y={label.y - 10}
            width="90"
            height="18"
            rx="9"
            fill="#0a0a1a"
            stroke={label.color}
            strokeWidth="0.5"
            opacity="0.8"
          />
          {/* Label text */}
          <text
            x={label.x}
            y={label.y + 3}
            textAnchor="middle"
            className="text-[8px] font-semibold tracking-wider"
            fill={label.color}
            opacity="0.9"
          >
            {label.text}
          </text>
        </g>
      ))}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Single Building Component                                          */
/* ------------------------------------------------------------------ */
function Building({ data, index }: { data: BuildingData; index: number }) {
  const ref = useRef<SVGGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });
  const colors = zoneColors[data.zone];
  const groundY = 385;

  return (
    <motion.g
      ref={ref}
      initial={{ opacity: 0, y: data.height }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: data.height }}
      transition={{
        duration: 1.2,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Building glow */}
      <rect
        x={data.x - 2}
        y={groundY - data.height - 2}
        width={data.width + 4}
        height={data.height + 4}
        rx={3}
        fill={colors.glow}
        opacity={0.3}
      />

      {/* Building body */}
      <rect
        x={data.x}
        y={groundY - data.height}
        width={data.width}
        height={data.height}
        rx={2}
        fill={colors.fill}
        stroke={colors.stroke}
        strokeWidth="0.8"
        opacity={0.8}
      />

      {/* Windows */}
      <g transform={`translate(${data.x + 5}, ${groundY - data.height + 8})`}>
        <BuildingWindows
          cols={data.windows.cols}
          rows={data.windows.rows}
          color={colors.window}
          seed={data.seed}
        />
      </g>

      {/* Zone-specific decorations */}
      {data.hasTurbine && (
        <WindTurbineSVG x={data.x + data.width / 2} y={groundY - data.height - 5} />
      )}
      {data.hasSmokeStack && (
        <SmokeStackSVG x={data.x + data.width / 2} y={groundY - data.height - 5} />
      )}
      {data.hasPeople && (
        <>
          <PersonIconSVG x={data.x + 8} y={groundY - 12} delay={0} />
          <PersonIconSVG x={data.x + data.width - 8} y={groundY - 12} delay={0.5} />
          <PersonIconSVG x={data.x + data.width / 2} y={groundY - 15} delay={1} />
        </>
      )}
      {data.hasTree && (
        <TreeSVG x={data.x + data.width / 2} y={groundY - 3} />
      )}

      {/* AI Tower special glow */}
      {data.zone === 'ai' && (
        <>
          <rect
            x={data.x - 5}
            y={groundY - data.height - 5}
            width={data.width + 10}
            height={data.height + 10}
            rx={4}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="0.5"
            opacity="0.3"
            style={{ animation: 'glow-pulse-purple 3s ease-in-out infinite' }}
          />
          {/* Pulsing beacon on top */}
          <circle
            cx={data.x + data.width / 2}
            cy={groundY - data.height - 12}
            r="4"
            fill="#8b5cf6"
            opacity="0.6"
          >
            <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </motion.g>
  );
}

/* ------------------------------------------------------------------ */
/*  Statistics Overlay Card                                            */
/* ------------------------------------------------------------------ */
function StatCard({
  label,
  value,
  icon: Icon,
  color,
  delay,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  color: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="absolute z-20"
      style={{
        top: `${12 + (delay * 2.5) % 30}%`,
        left: `${5 + (delay * 18) % 75}%`,
      }}
    >
      <div
        className="glass-card rounded-lg px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3 backdrop-blur-md"
        style={{ borderColor: `${color}25` }}
      >
        <div
          className="shrink-0 flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="h-4 w-4" style={{ color }} />
        </div>
        <div>
          <div className="text-xs sm:text-sm font-bold" style={{ color }}>
            {value}
          </div>
          <div className="text-[10px] sm:text-xs text-white/40">{label}</div>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Animated Statistic Counter                                         */
/* ------------------------------------------------------------------ */
function AnimatedStat({
  label,
  targetValue,
  suffix,
  icon: Icon,
  color,
  delay,
}: {
  label: string;
  targetValue: number;
  suffix: string;
  icon: React.ElementType;
  color: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const { displayValue, start, started } = useAnimatedCounter(targetValue, 2000);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(start, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [inView, start, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="glass-card rounded-xl p-4 text-center"
      style={{ borderColor: `${color}20` }}
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        <Icon className="h-4 w-4" style={{ color }} />
        <span className="text-[10px] uppercase tracking-widest text-white/40">{label}</span>
      </div>
      <div className="text-2xl sm:text-3xl font-bold" style={{ color }}>
        {started ? displayValue : '0'}
        <span className="text-sm sm:text-base ml-1 opacity-70">{suffix}</span>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Smart City View                                               */
/* ------------------------------------------------------------------ */
export default function SmartCityView() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="smart-city"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#050510' }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full opacity-10 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, rgba(16,185,129,0.08) 30%, rgba(6,182,212,0.05) 50%, transparent 70%)',
          }}
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 mb-6 text-xs uppercase tracking-[0.2em] text-zinc-400"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={titleInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            Global Smart City
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            <span className="gradient-text-rainbow">SMART CITY VIEW</span>
          </h2>

          <p className="max-w-2xl mx-auto text-zinc-400 text-sm md:text-base leading-relaxed">
            All five engines working in harmony — energy, industry, AI, employment, and environment 
            creating a living, breathing sustainable city.
          </p>
        </motion.div>

        {/* City Visualization */}
        <motion.div
          className="relative glass-card rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Statistics overlay cards (hidden on mobile to prevent overlap) */}
          <div className="hidden md:block">
            <StatCard label="Population" value="2.4M" icon={Users} color="#a78bfa" delay={1.5} />
            <StatCard label="Active Factories" value="347" icon={Factory} color="#fbbf24" delay={1.8} />
            <StatCard label="Green Spaces" value="89%" icon={Leaf} color="#4ade80" delay={2.1} />
            <StatCard label="Air Quality" value="Excellent" icon={Wind} color="#22d3ee" delay={2.4} />
            <StatCard label="Employment" value="97%" icon={Building2} color="#06b6d4" delay={2.7} />
          </div>

          {/* City SVG */}
          <svg
            viewBox="0 0 950 430"
            className="w-full h-auto"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* AI Tower glow filter */}
              <filter id="aiGlow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {/* Ground gradient */}
              <linearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
              {/* Sky gradient */}
              <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#050510" stopOpacity="1" />
                <stop offset="100%" stopColor="#0a0a2a" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Sky background */}
            <rect width="950" height="430" fill="url(#skyGrad)" />

            {/* Stars */}
            {Array.from({ length: 30 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 31 + 7) % 950}
                cy={(i * 13 + 5) % 200}
                r={0.5 + (i % 3) * 0.3}
                fill="white"
                opacity={0.1 + (i % 4) * 0.05}
              >
                <animate
                  attributeName="opacity"
                  values={`${0.1 + (i % 4) * 0.05};${0.2 + (i % 3) * 0.1};${0.1 + (i % 4) * 0.05}`}
                  dur={`${2 + (i % 3)}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}

            {/* Energy flow lines connecting buildings */}
            <EnergyFlowLines />

            {/* Buildings */}
            {buildings.map((b, i) => (
              <Building key={i} data={b} index={i} />
            ))}

            {/* Ground area */}
            <rect x="0" y="385" width="950" height="45" fill="url(#groundGrad)" />

            {/* Data stream ground animation */}
            <DataStreamGround />

            {/* Zone labels */}
            <ZoneLabels />
          </svg>
        </motion.div>

        {/* Animated Statistics Row */}
        <motion.div
          className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <AnimatedStat label="Population" targetValue={2400} suffix="K" icon={Users} color="#a78bfa" delay={0} />
          <AnimatedStat label="Factories" targetValue={347} suffix="" icon={Factory} color="#fbbf24" delay={0.2} />
          <AnimatedStat label="Green Spaces" targetValue={89} suffix="%" icon={Leaf} color="#4ade80" delay={0.4} />
          <AnimatedStat label="Air Quality" targetValue={98} suffix="/100" icon={Wind} color="#22d3ee" delay={0.6} />
          <AnimatedStat label="Employment" targetValue={97} suffix="%" icon={Building2} color="#06b6d4" delay={0.8} />
        </motion.div>

        {/* Engine Status Row */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          {[
            { label: 'Energy', color: '#10b981', status: 'Online' },
            { label: 'Industry', color: '#f59e0b', status: 'Active' },
            { label: 'AI Core', color: '#8b5cf6', status: 'Optimizing' },
            { label: 'Employment', color: '#06b6d4', status: '97%' },
            { label: 'Environment', color: '#22c55e', status: 'Excellent' },
          ].map((engine) => (
            <div
              key={engine.label}
              className="flex items-center gap-2 glass-card rounded-full px-3 py-1.5 text-xs"
              style={{ borderColor: `${engine.color}20` }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: engine.color }}
              />
              <span className="text-white/50">{engine.label}:</span>
              <span className="font-semibold" style={{ color: engine.color }}>
                {engine.status}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
