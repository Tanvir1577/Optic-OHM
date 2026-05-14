'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Factory, Users, Trees, Brain, ArrowRight } from 'lucide-react'

/* ═══════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════ */

interface SvgNode {
  id: string
  x: number
  y: number
  label: string
  sublabel?: string
  color: string
  colorLight: string
  breatheClass: string
  pctX: number
  pctY: number
}

const svgNodes: Record<string, SvgNode> = {
  energy: {
    id: 'energy',
    x: 400, y: 120,
    label: 'ENERGY',
    sublabel: 'ENGINE',
    color: '#f59e0b', colorLight: '#fbbf24',
    breatheClass: 'node-breathe-amber',
    pctX: 50, pctY: 15,
  },
  industry: {
    id: 'industry',
    x: 670, y: 320,
    label: 'INDUSTRY',
    sublabel: 'ENGINE',
    color: '#fb923c', colorLight: '#fdba74',
    breatheClass: 'node-breathe-orange',
    pctX: 83.75, pctY: 40,
  },
  employment: {
    id: 'employment',
    x: 580, y: 620,
    label: 'EMPLOYMENT',
    sublabel: 'ENGINE',
    color: '#06b6d4', colorLight: '#22d3ee',
    breatheClass: 'node-breathe-cyan',
    pctX: 72.5, pctY: 77.5,
  },
  environment: {
    id: 'environment',
    x: 220, y: 620,
    label: 'ENVIRONMENT',
    sublabel: 'ENGINE',
    color: '#22c55e', colorLight: '#4ade80',
    breatheClass: 'node-breathe-green',
    pctX: 27.5, pctY: 77.5,
  },
  poverty: {
    id: 'poverty',
    x: 400, y: 730,
    label: 'ZERO',
    sublabel: 'POVERTY',
    color: '#06b6d4', colorLight: '#67e8f9',
    breatheClass: 'node-breathe-cyan',
    pctX: 50, pctY: 91.25,
  },
}

interface ConnectionDef {
  id: string
  path: string
  label: string
  labelX: number
  labelY: number
  color: string
  marker: string
  dashAnim: string
  strokeWidth?: number
  opacity?: number
}

const connections: ConnectionDef[] = [
  {
    id: 'energy-industry',
    path: 'M 432 145 C 560 145 670 230 670 295',
    label: 'Electricity runs factories',
    labelX: 570, labelY: 185,
    color: '#f59e0b', marker: 'markerAmber',
    dashAnim: 'system-dash',
  },
  {
    id: 'industry-employment',
    path: 'M 648 350 C 640 490 600 600 555 600',
    label: 'Factories create jobs',
    labelX: 650, labelY: 475,
    color: '#fb923c', marker: 'markerOrange',
    dashAnim: 'system-dash',
  },
  {
    id: 'employment-poverty',
    path: 'M 548 640 C 510 685 430 740 418 750',
    label: 'Jobs increase income',
    labelX: 490, labelY: 700,
    color: '#06b6d4', marker: 'markerCyan',
    dashAnim: 'system-dash',
    strokeWidth: 1.5,
  },
  {
    id: 'industry-environment',
    path: 'M 648 350 C 630 520 270 520 244 600',
    label: 'Factory CO\u2082',
    labelX: 445, labelY: 510,
    color: '#78716c', marker: 'markerGray',
    dashAnim: 'system-dash',
    strokeWidth: 1.2,
    opacity: 0.6,
  },
  {
    id: 'environment-energy',
    path: 'M 244 595 C 220 400 310 160 372 135',
    label: 'Clean air \u2192 Renewable',
    labelX: 230, labelY: 350,
    color: '#22c55e', marker: 'markerGreen',
    dashAnim: 'system-dash-reverse',
  },
]

const radialLines = [
  { toX: 400, toY: 160, color: '#8b5cf6' },
  { toX: 645, toY: 335, color: '#8b5cf6' },
  { toX: 560, toY: 600, color: '#8b5cf6' },
  { toX: 240, toY: 600, color: '#8b5cf6' },
]

const loop1Nodes = [
  'ENERGY', 'INDUSTRY', 'JOBS', 'INCOME', 'DEVELOPMENT',
  'POLLUTION', 'CARBON CAPTURE', 'CLEAN AIR', 'RENEWABLE', 'ENERGY',
]

const loop2Nodes = [
  'EDUCATION', 'SKILLS', 'EMPLOYMENT', 'SOCIAL BUSINESS',
  'ECONOMY GROWTH', 'POVERTY REDUCTION',
]

/* ═══════════════════════════════════════════════════════
   SVG DEFS (markers, filters)
   ═══════════════════════════════════════════════════════ */

function SvgDefs() {
  return (
    <defs>
      {/* Arrow markers for each color */}
      {[
        { id: 'markerAmber', fill: '#f59e0b' },
        { id: 'markerOrange', fill: '#fb923c' },
        { id: 'markerCyan', fill: '#06b6d4' },
        { id: 'markerGreen', fill: '#22c55e' },
        { id: 'markerGray', fill: '#78716c' },
        { id: 'markerPurple', fill: '#8b5cf6' },
      ].map((m) => (
        <marker
          key={m.id}
          id={m.id}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={m.fill} opacity="0.8" />
        </marker>
      ))}

      {/* Glow filters */}
      <filter id="glow-amber" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feFlood floodColor="#f59e0b" floodOpacity="0.4" />
        <feComposite in2="blur" operator="in" />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="glow-orange" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feFlood floodColor="#fb923c" floodOpacity="0.4" />
        <feComposite in2="blur" operator="in" />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feFlood floodColor="#06b6d4" floodOpacity="0.4" />
        <feComposite in2="blur" operator="in" />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feFlood floodColor="#22c55e" floodOpacity="0.4" />
        <feComposite in2="blur" operator="in" />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="glow-purple" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" result="blur" />
        <feFlood floodColor="#8b5cf6" floodOpacity="0.5" />
        <feComposite in2="blur" operator="in" />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Radial gradient for center glow */}
      <radialGradient id="center-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.12" />
        <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.03" />
        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
      </radialGradient>

      {/* Background circle gradient */}
      <radialGradient id="bg-circle-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.04" />
        <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.02" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}

/* ═══════════════════════════════════════════════════════
   FLOW CHAIN (horizontal loop visualization)
   ═══════════════════════════════════════════════════════ */

function FlowChain({
  nodes,
  color,
  duration = 10,
  label,
  delayOffset = 0,
}: {
  nodes: string[]
  color: string
  duration?: number
  label: string
  delayOffset?: number
}) {
  const totalNodes = nodes.length
  const nodeDuration = duration

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: delayOffset }}
      className="w-full"
    >
      {/* Loop label */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: color, animation: `breathe 2s ease-in-out infinite` }}
        />
        <span className="text-[11px] uppercase tracking-[0.2em] font-mono" style={{ color: `${color}99` }}>
          {label}
        </span>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${color}20, transparent)` }} />
      </div>

      {/* Chain */}
      <div className="flex items-center gap-0 overflow-x-auto pb-3 no-scrollbar">
        {nodes.map((node, i) => {
          const nodeDelay = i * (nodeDuration / totalNodes)
          const arrowDelay = (i + 0.5) * (nodeDuration / totalNodes)

          return (
            <div key={`${node}-${i}`} className="flex items-center shrink-0">
              {/* Node pill */}
              <div
                className="px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border whitespace-nowrap transition-all"
                style={{
                  color: color,
                  borderColor: `${color}30`,
                  backgroundColor: `${color}08`,
                  animation: `chain-glow ${nodeDuration}s ease-in-out ${nodeDelay}s infinite`,
                }}
              >
                {node}
              </div>
              {/* Arrow (not after last node) */}
              {i < nodes.length - 1 && (
                <div
                  className="mx-1"
                  style={{
                    animation: `chain-arrow-glow ${nodeDuration}s ease-in-out ${arrowDelay}s infinite`,
                  }}
                >
                  <ArrowRight
                    className="w-3.5 h-3.5"
                    style={{ color: `${color}80` }}
                  />
                </div>
              )}
            </div>
          )
        })}

        {/* Loop-back indicator */}
        <div className="shrink-0 ml-1 flex items-center gap-1 px-2">
          <span className="text-[9px] font-mono" style={{ color: `${color}40` }}>&#x21BB;</span>
        </div>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */

export default function SystemFlow() {
  const sectionRef = useRef<HTMLElement>(null)
  const svgInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
    visible: {
      opacity: 1, y: 0, filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  }

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.4 },
    visible: {
      opacity: 1, scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  }

  const nodeKeys = ['energy', 'industry', 'employment', 'environment', 'poverty']

  return (
    <section
      id="system-flow"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#050510' }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(139,92,246,0.04) 0%, rgba(16,185,129,0.02) 40%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
            <div
              className="w-2 h-2 rounded-full bg-emerald-500"
              style={{ animation: 'breathe 2s ease-in-out infinite' }}
            />
            <span className="text-xs text-zinc-400 uppercase tracking-widest font-mono">
              System Architecture
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            <span className="gradient-text-rainbow">SYSTEM INTERCONNECTION</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            How Everything Connects
          </p>
        </motion.div>

        {/* ── Main SVG Flow Diagram ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative mx-auto"
          style={{ maxWidth: '700px' }}
        >
          <div className="relative w-full" style={{ aspectRatio: '1 / 1', maxWidth: '700px', minHeight: '300px' }}>

            {/* ─ SVG Connection Layer ─ */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 800 800"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <SvgDefs />

              {/* Background center glow */}
              <circle cx="400" cy="400" r="320" fill="url(#bg-circle-glow)" />

              {/* Subtle circular track */}
              <circle
                cx="400" cy="400" r="250"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />

              {/* ── Radial lines from AI center to all outer nodes ── */}
              {radialLines.map((line, i) => (
                <line
                  key={`radial-${i}`}
                  x1="400" y1="400"
                  x2={line.toX} y2={line.toY}
                  stroke={line.color}
                  strokeWidth="1"
                  strokeDasharray="6 4"
                  opacity={svgInView ? 0.2 : 0}
                  style={{
                    animation: svgInView ? `system-dash 2s linear ${i * 0.3}s infinite` : 'none',
                    transition: 'opacity 1s ease',
                  }}
                  markerEnd="url(#markerPurple)"
                />
              ))}

              {/* ── Connection paths (pure CSS animation, no Framer Motion conflict) ── */}
              {connections.map((conn) => (
                <g key={conn.id}>
                  {/* Glow background path */}
                  <path
                    d={conn.path}
                    stroke={conn.color}
                    strokeWidth={(conn.strokeWidth || 2) + 4}
                    opacity={0.08}
                    strokeLinecap="round"
                  />
                  {/* Main path with flowing dash — CSS only, no Framer Motion */}
                  <path
                    d={conn.path}
                    stroke={conn.color}
                    strokeWidth={conn.strokeWidth || 2}
                    opacity={conn.opacity || 0.7}
                    strokeLinecap="round"
                    strokeDasharray="12 6"
                    markerEnd={`url(#${conn.marker})`}
                    style={{
                      animation: svgInView ? `${conn.dashAnim} 1.5s linear infinite` : 'none',
                      transition: 'opacity 1s ease',
                    }}
                  />
                </g>
              ))}

              {/* ── Connection labels ── */}
              {connections.map((conn) => (
                <g key={`label-${conn.id}`}>
                  {/* Label background */}
                  <rect
                    x={conn.labelX - 65}
                    y={conn.labelY - 9}
                    width="130"
                    height="18"
                    rx="4"
                    fill="#050510"
                    opacity="0.85"
                  />
                  <text
                    x={conn.labelX}
                    y={conn.labelY + 4}
                    textAnchor="middle"
                    fill={conn.color}
                    fontSize="9"
                    fontFamily="monospace"
                    opacity="0.6"
                  >
                    {conn.label}
                  </text>
                </g>
              ))}

              {/* ── AI Center concentric rings ── */}
              {[0, 1, 2].map((i) => (
                <circle
                  key={`ring-${i}`}
                  cx="400" cy="400"
                  r={55 + i * 22}
                  stroke="#8b5cf6"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.15"
                  style={{
                    animation: `concentric-ring ${3 + i * 0.6}s ease-in-out ${i * 0.4}s infinite`,
                  }}
                />
              ))}

              {/* Expanding ripple rings */}
              {[0, 1].map((i) => (
                <circle
                  key={`ripple-${i}`}
                  cx="400" cy="400"
                  r={60}
                  stroke="#8b5cf6"
                  strokeWidth="0.8"
                  fill="none"
                  opacity="0"
                  style={{
                    animation: `ring-expand-out 4s ease-out ${i * 2}s infinite`,
                    transformOrigin: '400px 400px',
                  }}
                />
              ))}

              {/* AI center glow circle */}
              <circle
                cx="400" cy="400"
                r="80"
                fill="url(#center-glow)"
              />
            </svg>

            {/* ─ HTML Node Overlay Layer ─ */}

            {/* AI CONTROL CORE (center) */}
            <motion.div
              variants={scaleIn}
              className="absolute flex flex-col items-center justify-center"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 20,
              }}
            >
              <div
                className="relative w-[100px] h-[100px] sm:w-[110px] sm:h-[110px] md:w-[120px] md:h-[120px] rounded-full flex flex-col items-center justify-center"
                style={{
                  background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, rgba(139,92,246,0.05) 60%, transparent 100%)',
                  border: '1.5px solid rgba(139,92,246,0.35)',
                  animation: 'node-breathe-purple 3s ease-in-out infinite',
                }}
              >
                <Brain className="w-7 h-7 sm:w-8 sm:h-8 text-purple-400 mb-1" />
                <span className="text-[7px] sm:text-[8px] font-mono uppercase tracking-[0.15em] text-purple-300/80 text-center leading-tight">
                  AI CONTROL
                </span>
                <span className="text-[7px] sm:text-[8px] font-mono uppercase tracking-[0.15em] text-purple-300/80">
                  CORE
                </span>
              </div>
              <span
                className="text-[10px] sm:text-[11px] font-bold tracking-[0.3em] text-purple-400/70 mt-2"
                style={{ animation: 'text-glow-purple 3s ease-in-out infinite' }}
              >
                OPTIC OHM
              </span>
            </motion.div>

            {/* OUTER ENGINE NODES */}
            {nodeKeys.map((key, idx) => {
              const node = svgNodes[key]
              const isPoverty = key === 'poverty'
              const iconMap: Record<string, React.ElementType> = {
                energy: Zap,
                industry: Factory,
                employment: Users,
                environment: Trees,
                poverty: Users,
              }
              const IconComponent = iconMap[key]

              const iconSize = isPoverty ? 'w-4 h-4' : 'w-6 h-6 sm:w-7 sm:h-7'
              const circleSize = isPoverty
                ? 'w-[52px] h-[52px] sm:w-[58px] sm:h-[58px]'
                : 'w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] md:w-[84px] md:h-[84px]'

              return (
                <motion.div
                  key={key}
                  variants={scaleIn}
                  className="absolute flex flex-col items-center"
                  style={{
                    left: `${node.pctX}%`,
                    top: `${node.pctY}%`,
                    transform: 'translate(-50%, -50%)',
                    zIndex: 10,
                  }}
                >
                  {/* Node circle */}
                  <div
                    className={`relative ${circleSize} rounded-full flex items-center justify-center`}
                    style={{
                      background: `radial-gradient(circle, ${node.color}15 0%, ${node.color}05 60%, transparent 100%)`,
                      border: `1.5px solid ${node.color}40`,
                      animation: `${node.breatheClass} ${2.5 + idx * 0.3}s ease-in-out ${idx * 0.4}s infinite`,
                    }}
                  >
                    {IconComponent && (
                      <IconComponent
                        className={iconSize}
                        style={{ color: node.color }}
                      />
                    )}
                  </div>
                  {/* Label */}
                  <div className="mt-1.5 text-center">
                    <p
                      className="text-[9px] sm:text-[10px] font-bold tracking-[0.15em] uppercase"
                      style={{ color: `${node.color}cc` }}
                    >
                      {node.label}
                    </p>
                    {node.sublabel && (
                      <p
                        className="text-[8px] sm:text-[9px] font-mono tracking-wider uppercase"
                        style={{ color: `${node.color}66` }}
                      >
                        {node.sublabel}
                      </p>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* ── Divider ── */}
        <div className="section-divider my-16 md:my-20" />

        {/* ── Master Loop Diagrams ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-2xl p-6 md:p-8 mb-8"
        >
          <h3 className="text-sm uppercase tracking-[0.2em] font-mono text-zinc-500 text-center mb-8">
            Master System Loops
          </h3>

          <div className="space-y-10">
            {/* Loop 1: Energy-Economy Cycle */}
            <FlowChain
              nodes={loop1Nodes}
              color="#f59e0b"
              duration={10}
              label="Loop 1 \u2014 Energy-Economy Cycle"
              delayOffset={0.1}
            />

            {/* Loop 2: Education-Poverty Reduction */}
            <FlowChain
              nodes={loop2Nodes}
              color="#06b6d4"
              duration={8}
              label="Loop 2 \u2014 Education-Poverty Reduction"
              delayOffset={0.3}
            />
          </div>
        </motion.div>

        {/* ── Loop Description Cards ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
        >
          {/* Loop 1 Card */}
          <motion.div
            variants={fadeUp}
            className="glass-card rounded-xl p-5 group hover:border-amber-500/15 transition-colors duration-300"
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: 'rgba(245,158,11,0.08)',
                  border: '1px solid rgba(245,158,11,0.15)',
                }}
              >
                <Zap className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">Energy-Economy Loop</h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Solar energy powers factories, creating jobs and income. Economic development drives
                  energy demand, which in turn creates emissions. Carbon capture cleans the air,
                  enabling better renewable energy production — completing the cycle.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Loop 2 Card */}
          <motion.div
            variants={fadeUp}
            className="glass-card rounded-xl p-5 group hover:border-cyan-500/15 transition-colors duration-300"
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: 'rgba(6,182,212,0.08)',
                  border: '1px solid rgba(6,182,212,0.15)',
                }}
              >
                <Users className="w-5 h-5 text-cyan-500" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">Education-Poverty Loop</h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Education builds skills, skills create employment. Social business models drive
                  inclusive economy growth, which directly reduces poverty — fulfilling Muhammad
                  Yunus&apos;s vision of Zero Poverty through self-sustaining systems.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── System Status Bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 glass-card rounded-xl p-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
        >
          {[
            { label: 'Energy Output', value: '94%', color: '#f59e0b' },
            { label: 'Factory Efficiency', value: '87%', color: '#fb923c' },
            { label: 'Employment Rate', value: '91%', color: '#06b6d4' },
            { label: 'Air Quality', value: 'AQI 38', color: '#22c55e' },
            { label: 'AI Balance', value: 'Optimal', color: '#8b5cf6' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor: stat.color,
                  animation: 'breathe 2s ease-in-out infinite',
                }}
              />
              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
                {stat.label}
              </span>
              <span className="text-[10px] font-bold" style={{ color: stat.color }}>
                {stat.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
