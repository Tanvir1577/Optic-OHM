'use client'

import { useRef, useEffect, useState, useMemo } from 'react'
import { motion, useInView, useSpring, useMotionValue, useTransform } from 'framer-motion'
import {
  Search,
  Brain,
  Scale,
  Activity,
  Cpu,
  Zap,
  ArrowRight,
  ArrowDown,
  BarChart3,
  TrendingUp,
  Wifi,
  ShieldCheck,
} from 'lucide-react'

/* ─── Animated Gauge ─── */
function Gauge({ label, value, maxVal = 100, color = '#8b5cf6', delay = 0 }: {
  label: string
  value: number
  maxVal?: number
  color?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const percentage = (value / maxVal) * 100
  const circumference = 2 * Math.PI * 36
  const motionVal = useMotionValue(0)
  const springControls = useSpring(motionVal, { duration: 2000 + delay * 200, bounce: 0.1 })
  const rounded = useTransform(motionVal, (v) => Math.round(v))
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    return rounded.on('change', (v) => setDisplay(v))
  }, [rounded])

  useEffect(() => {
    if (isInView) {
      springControls.set(percentage)
    }
  }, [isInView, springControls, percentage])

  return (
    <div ref={ref} className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          {/* Background ring */}
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="4"
          />
          {/* Value ring */}
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (circumference * percentage) / 100}
            style={{
              transition: 'stroke-dashoffset 2s ease-out',
              filter: `drop-shadow(0 0 4px ${color}60)`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-white">{display}%</span>
        </div>
      </div>
      <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-mono text-center leading-tight">
        {label}
      </span>
    </div>
  )
}

/* ─── Data Stream Column ─── */
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + seed * 0.1) * 43758.5453;
  return x - Math.floor(x);
}

function DataColumn({ delay = 0 }: { delay?: number }) {
  const chars = useMemo(() => {
    const pool = '0123456789ABCDEF.:;|/<>{}[]@#$%^&*'
    const lines: string[] = []
    for (let i = 0; i < 20; i++) {
      let line = ''
      for (let j = 0; j < 8; j++) {
        line += pool[Math.floor(seededRandom(delay * 100 + i * 8 + j) * pool.length)]
      }
      lines.push(line)
    }
    return lines
  }, [delay])

  return (
    <div className="w-6 h-32 overflow-hidden relative font-mono text-[7px] text-purple-500/30 leading-3">
      <div
        className="absolute"
        style={{
          animation: `data-scroll ${4 + delay * 0.5}s linear ${delay}s infinite`,
        }}
      >
        {chars.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        {chars.map((line, i) => (
          <div key={`dup-${i}`}>{line}</div>
        ))}
      </div>
    </div>
  )
}

/* ─── Neural Network Lines ─── */
const NEURAL_LINE_COORDS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => ({
  x2: Math.round((200 + Math.cos((angle * Math.PI) / 180) * 180) * 100) / 100,
  y2: Math.round((200 + Math.sin((angle * Math.PI) / 180) * 180) * 100) / 100,
}))

function NeuralLines() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
      {/* Radial lines from center */}
      {NEURAL_LINE_COORDS.map((coords, i) => (
        <line
          key={i}
          x1="200"
          y1="200"
          x2={coords.x2}
          y2={coords.y2}
          stroke="rgba(139, 92, 246, 0.15)"
          strokeWidth="1"
          style={{ animation: `neural-pulse ${2 + i * 0.15}s ease-in-out ${i * 0.1}s infinite` }}
        />
      ))}
    </svg>
  )
}

/* ─── AI Action Card ─── */
function AIActionCard({
  step,
  title,
  icon: Icon,
  description,
  color,
  visualType,
}: {
  step: number
  title: string
  icon: typeof Search
  description: string
  color: string
  visualType: 'scan' | 'tree' | 'balance'
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: 'easeOut' } },
      }}
      className="glass-card rounded-xl p-5 relative group hover:border-purple-500/20 transition-colors duration-300"
    >
      {/* Step badge */}
      <div
        className="absolute -top-3 -left-2 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
        style={{
          background: `${color}20`,
          border: `1px solid ${color}40`,
          color,
        }}
      >
        {step}
      </div>

      <div className="flex flex-col sm:flex-row items-start gap-4">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            backgroundColor: `${color}10`,
            boxShadow: `0 0 20px ${color}15`,
          }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-white mb-1">{title}</h4>
          <p className="text-[11px] text-zinc-400 leading-relaxed mb-3">{description}</p>

          {/* Mini visual */}
          <div className="w-full h-16 rounded-lg overflow-hidden bg-black/30 border border-white/5">
            {visualType === 'scan' && <ScanVisual />}
            {visualType === 'tree' && <TreeVisual />}
            {visualType === 'balance' && <BalanceVisual />}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Scan Visual: scanning line across city grid ─── */
function ScanVisual() {
  return (
    <div className="relative w-full h-full p-2">
      {/* Mini city grid */}
      <svg className="w-full h-full" viewBox="0 0 120 50">
        {/* Buildings */}
        <rect x="10" y="30" width="8" height="20" fill="rgba(139,92,246,0.15)" rx="1" />
        <rect x="20" y="20" width="6" height="30" fill="rgba(139,92,246,0.2)" rx="1" />
        <rect x="28" y="25" width="10" height="25" fill="rgba(139,92,246,0.12)" rx="1" />
        <rect x="42" y="15" width="8" height="35" fill="rgba(139,92,246,0.18)" rx="1" />
        <rect x="54" y="28" width="6" height="22" fill="rgba(139,92,246,0.14)" rx="1" />
        <rect x="64" y="18" width="10" height="32" fill="rgba(139,92,246,0.22)" rx="1" />
        <rect x="78" y="24" width="8" height="26" fill="rgba(139,92,246,0.16)" rx="1" />
        <rect x="90" y="30" width="12" height="20" fill="rgba(139,92,246,0.13)" rx="1" />
        <rect x="106" y="22" width="8" height="28" fill="rgba(139,92,246,0.19)" rx="1" />
        {/* Scan line */}
        <line
          x1="0"
          y1="25"
          x2="120"
          y2="25"
          stroke="#8b5cf6"
          strokeWidth="1.5"
          opacity="0.8"
          style={{ animation: 'scan-line 2s ease-in-out infinite' }}
        />
        {/* Hotspot markers */}
        <circle cx="45" cy="20" r="3" fill="#ef4444" opacity="0.6" style={{ animation: 'breathe 1.5s ease-in-out infinite' }} />
        <circle cx="70" cy="30" r="2.5" fill="#f59e0b" opacity="0.5" style={{ animation: 'breathe 1.8s ease-in-out 0.3s infinite' }} />
      </svg>
    </div>
  )
}

/* ─── Tree Visual: decision tree with branches ─── */
function TreeVisual() {
  const branches = [
    { x1: 60, y1: 10, x2: 20, y2: 35, delay: 0 },
    { x1: 60, y1: 10, x2: 60, y2: 40, delay: 0.4 },
    { x1: 60, y1: 10, x2: 100, y2: 35, delay: 0.8 },
    { x1: 20, y1: 35, x2: 10, y2: 48, delay: 1.2 },
    { x1: 20, y1: 35, x2: 30, y2: 48, delay: 1.4 },
    { x1: 100, y1: 35, x2: 90, y2: 48, delay: 1.0 },
    { x1: 100, y1: 35, x2: 110, y2: 48, delay: 1.3 },
  ]

  return (
    <div className="relative w-full h-full p-2">
      <svg className="w-full h-full" viewBox="0 0 120 55">
        {/* Node: root */}
        <circle cx="60" cy="10" r="4" fill="#a78bfa" opacity="0.8" />
        {/* Node: left */}
        <circle cx="20" cy="35" r="3" fill="#a78bfa" opacity="0.6" />
        {/* Node: center */}
        <circle cx="60" cy="40" r="3" fill="#a78bfa" opacity="0.6" />
        {/* Node: right */}
        <circle cx="100" cy="35" r="3" fill="#a78bfa" opacity="0.6" />
        {/* Leaf nodes */}
        <circle cx="10" cy="48" r="2" fill="#c4b5fd" opacity="0.5" />
        <circle cx="30" cy="48" r="2" fill="#c4b5fd" opacity="0.5" />
        <circle cx="90" cy="48" r="2" fill="#c4b5fd" opacity="0.5" />
        <circle cx="110" cy="48" r="2" fill="#c4b5fd" opacity="0.5" />
        {/* Branches */}
        {branches.map((b, i) => (
          <line
            key={i}
            x1={b.x1}
            y1={b.y1}
            x2={b.x2}
            y2={b.y2}
            stroke="#a78bfa"
            style={{ animation: `branch-light 2s ease-in-out ${b.delay}s infinite` }}
          />
        ))}
      </svg>
    </div>
  )
}

/* ─── Balance Visual: balance scale ─── */
function BalanceVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-2">
      <svg
        className="w-full h-full"
        viewBox="0 0 120 55"
        style={{ animation: 'scale-balance 4s ease-in-out infinite' }}
      >
        {/* Fulcrum triangle */}
        <polygon points="55,50 65,50 60,42" fill="rgba(139,92,246,0.3)" />
        <line x1="60" y1="42" x2="60" y2="18" stroke="rgba(196,181,253,0.5)" strokeWidth="2" />
        {/* Beam */}
        <line x1="15" y1="18" x2="105" y2="18" stroke="rgba(196,181,253,0.5)" strokeWidth="1.5" />
        {/* Left pan */}
        <path d="M10,18 Q15,28 20,18" fill="none" stroke="rgba(139,92,246,0.5)" strokeWidth="1" />
        <line x1="10" y1="18" x2="20" y2="18" stroke="rgba(196,181,253,0.4)" strokeWidth="1" />
        {/* Right pan */}
        <path d="M100,18 Q105,28 110,18" fill="none" stroke="rgba(139,92,246,0.5)" strokeWidth="1" />
        <line x1="100" y1="18" x2="110" y2="18" stroke="rgba(196,181,253,0.4)" strokeWidth="1" />
        {/* Weight blocks left */}
        <rect x="11" y="12" width="4" height="4" fill="rgba(139,92,246,0.4)" rx="0.5" />
        <rect x="16" y="12" width="4" height="4" fill="rgba(139,92,246,0.4)" rx="0.5" />
        {/* Weight blocks right */}
        <rect x="101" y="12" width="4" height="4" fill="rgba(139,92,246,0.4)" rx="0.5" />
        <rect x="106" y="12" width="4" height="4" fill="rgba(139,92,246,0.4)" rx="0.5" />
        {/* Equal sign */}
        <text x="55" y="55" fill="rgba(196,181,253,0.5)" fontSize="7" fontFamily="monospace">BALANCED</text>
      </svg>
    </div>
  )
}

/* ─── AI Core Visualization ─── */
function AICore() {
  return (
    <div className="relative w-56 h-56 md:w-72 md:h-72 mx-auto flex items-center justify-center">
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Neural lines */}
      <NeuralLines />

      {/* Ring 3 (outermost) */}
      <div
        className="absolute w-full h-full rounded-full border border-purple-500/10"
        style={{ animation: 'ring-orbit-3 25s linear infinite' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-500/40" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-400/30" />
      </div>

      {/* Ring 2 */}
      <div
        className="absolute w-4/5 h-4/5 rounded-full border border-purple-400/15"
        style={{ animation: 'ring-orbit-2 18s linear infinite' }}
      >
        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-purple-500/50" />
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-400/30" />
      </div>

      {/* Ring 1 (innermost) */}
      <div
        className="absolute w-3/5 h-3/5 rounded-full border border-purple-300/20"
        style={{ animation: 'ring-orbit-1 12s linear infinite' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-purple-500/60" style={{ boxShadow: '0 0 8px rgba(139,92,246,0.4)' }} />
      </div>

      {/* Core center */}
      <div
        className="relative w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center z-10"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, rgba(139,92,246,0.05) 60%, transparent 100%)',
          border: '1.5px solid rgba(139,92,246,0.3)',
          animation: 'glow-pulse-purple 3s ease-in-out infinite',
        }}
      >
        <Brain className="w-8 h-8 md:w-10 md:h-10 text-purple-400" />
      </div>

      {/* Data nodes around the core */}
      {[
        { angle: 45, icon: Activity },
        { angle: 135, icon: BarChart3 },
        { angle: 225, icon: TrendingUp },
        { angle: 315, icon: Wifi },
      ].map(({ angle, icon: NodeIcon }, i) => {
        const radius = 42
        const rad = (angle * Math.PI) / 180
        const x = Math.round((50 + radius * Math.cos(rad)) * 10) / 10
        const y = Math.round((50 + radius * Math.sin(rad)) * 10) / 10
        return (
          <div
            key={i}
            className="absolute w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
              background: 'rgba(139,92,246,0.1)',
              border: '1px solid rgba(139,92,246,0.2)',
              animation: `breathe ${2 + i * 0.3}s ease-in-out ${i * 0.5}s infinite`,
            }}
          >
            <NodeIcon className="w-3.5 h-3.5 text-purple-400/70" />
          </div>
        )
      })}
    </div>
  )
}

/* ─── Input / Output Diagram ─── */
function IODiagram() {
  const inputs = [
    'Energy Level',
    'Job Rate',
    'Pollution Level',
    'Factory Output',
    'Carbon Level',
  ]

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
      }}
      className="glass-card rounded-xl p-5"
    >
      <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-4 flex items-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
        System I/O Architecture
      </h4>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* Inputs */}
        <div className="flex-1 w-full">
          <div className="text-[10px] text-purple-400 uppercase tracking-wider font-mono mb-2">Inputs</div>
          <div className="space-y-1.5">
            {inputs.map((input, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-xs text-zinc-400 px-2 py-1 rounded bg-purple-500/5 border border-purple-500/10"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" />
                {input}
              </div>
            ))}
          </div>
        </div>

        {/* Arrow / Core */}
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <ArrowRight className="w-5 h-5 text-purple-500/40 hidden md:block" />
          <ArrowDown className="w-5 h-5 text-purple-500/40 md:hidden" />
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center border border-purple-500/30"
            style={{
              background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 100%)',
              animation: 'glow-pulse-purple 3s ease-in-out infinite',
            }}
          >
            <Cpu className="w-5 h-5 text-purple-400" />
          </div>
          <ArrowRight className="w-5 h-5 text-purple-500/40 hidden md:block" />
          <ArrowDown className="w-5 h-5 text-purple-500/40 md:hidden" />
        </div>

        {/* Output */}
        <div className="flex-1 w-full">
          <div className="text-[10px] text-purple-400 uppercase tracking-wider font-mono mb-2">Output</div>
          <div className="space-y-1.5">
            <div className="text-xs text-zinc-300 px-2 py-1.5 rounded bg-green-500/5 border border-green-500/15 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
              Stable Ecosystem
            </div>
            <div className="text-xs text-zinc-300 px-2 py-1.5 rounded bg-green-500/5 border border-green-500/15 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
              Optimized Three Zero Balance
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Main Component ─── */
export default function AIControlEngine() {
  const sectionRef = useRef<HTMLElement>(null)

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  }

  return (
    <section
      id="ai-core"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#050510' }}
    >
      {/* Purple tint background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(139,92,246,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none" />

      {/* Holographic scan lines overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,92,246,0.3) 2px, rgba(139,92,246,0.3) 4px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5">
            <div className="w-2 h-2 rounded-full bg-purple-500" style={{ animation: 'breathe 2s ease-in-out infinite' }} />
            <span className="text-xs text-purple-400 uppercase tracking-widest font-mono">Neural Core Online</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            <span className="gradient-text-purple">AI CONTROL ENGINE</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            OPTIC OHM Core Intelligence
          </p>
        </motion.div>

        {/* ── Central AI Core ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-16"
        >
          <AICore />
        </motion.div>

        {/* ── Gauges ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-16 glass-card rounded-2xl p-6 md:p-8"
        >
          <h4 className="text-center text-xs uppercase tracking-widest text-zinc-500 font-mono mb-6">
            Real-Time System Metrics
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <Gauge label="System Balance" value={94} color="#8b5cf6" delay={0} />
            <Gauge label="Energy Efficiency" value={87} color="#a78bfa" delay={1} />
            <Gauge label="Carbon Neutral" value={92} color="#06b6d4" delay={2} />
            <Gauge label="Employment Optimal" value={89} color="#10b981" delay={3} />
          </div>
        </motion.div>

        {/* ── AI 3 Actions ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16"
        >
          <AIActionCard
            step={1}
            title="ANALYZE"
            icon={Search}
            description="Detects imbalances in real-time. Identifies pollution hotspots and unemployment zones."
            color="#8b5cf6"
            visualType="scan"
          />
          <AIActionCard
            step={2}
            title="DECIDE"
            icon={Brain}
            description="AI determines optimal responses: increase energy, reduce factory load, boost carbon absorption."
            color="#a78bfa"
            visualType="tree"
          />
          <AIActionCard
            step={3}
            title="BALANCE"
            icon={Scale}
            description="Automatically adjusts all system parameters to maintain ecosystem equilibrium."
            color="#c4b5fd"
            visualType="balance"
          />
        </motion.div>

        {/* ── Data Streams + IO Diagram ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Data feed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass-card rounded-xl p-5"
          >
            <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-4 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-purple-400" />
              Neural Data Feed
            </h4>
            <div className="flex gap-2 justify-center">
              <DataColumn delay={0} />
              <DataColumn delay={0.8} />
              <DataColumn delay={1.6} />
              <DataColumn delay={0.4} />
              <DataColumn delay={1.2} />
              <DataColumn delay={2.0} />
              <DataColumn delay={0.6} />
              <DataColumn delay={1.4} />
            </div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" style={{ animation: 'breathe 1.5s ease-in-out infinite' }} />
                Feed Active
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" style={{ animation: 'breathe 2s ease-in-out 0.3s infinite' }} />
                Neural Net Synced
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" style={{ animation: 'breathe 1.8s ease-in-out 0.6s infinite' }} />
                Latency: 2ms
              </div>
            </div>
          </motion.div>

          {/* IO Diagram */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <IODiagram />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
