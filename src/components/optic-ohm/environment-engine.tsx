'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useSpring, useMotionValue, useTransform } from 'framer-motion'
import {
  Filter,
  Zap,
  Droplets,
  FlaskConical,
  Wind,
  Shield,
  CloudSun,
  ArrowDown,
  Factory,
  Leaf,
} from 'lucide-react'

/* ─── Stage data ─── */
const stages = [
  {
    id: 1,
    title: 'Pre-Filter',
    icon: Filter,
    color: '#22c55e',
    description: 'Removes dust & large particles from industrial gas',
  },
  {
    id: 2,
    title: 'ESP',
    subtitle: 'Electrostatic Precipitator',
    icon: Zap,
    color: '#4ade80',
    description: 'Electrostatic capture of fine particles',
  },
  {
    id: 3,
    title: 'Wet Scrubber',
    icon: Droplets,
    color: '#06b6d4',
    description: 'Removes toxic gases using water chemical reaction',
  },
  {
    id: 4,
    title: 'Carbon Absorption',
    icon: FlaskConical,
    color: '#10b981',
    description: 'Activated carbon traps CO\u2082 and CO molecules',
  },
  {
    id: 5,
    title: 'Gas Filter',
    icon: Wind,
    color: '#34d399',
    description: 'Removes NOx, ammonia, and residual gases',
  },
  {
    id: 6,
    title: 'HEPA Filter',
    icon: Shield,
    color: '#6ee7b7',
    description: 'Removes microscopic particles and pathogens',
  },
  {
    id: 7,
    title: 'Clean Air Release',
    icon: CloudSun,
    color: '#86efac',
    description: 'Fresh oxygen released into atmosphere',
  },
]

/* ─── Animated carbon counter ─── */
function CarbonCounter() {
  const ref = useRef<HTMLSpanElement>(null)
  const motionVal = useMotionValue(0)
  const springControls = useSpring(motionVal, {
    duration: 2500,
    bounce: 0.15,
  })
  const rounded = useTransform(motionVal, (v) => Math.round(v))
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    return rounded.on('change', (v) => setDisplay(v))
  }, [rounded])

  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      springControls.set(847)
    }
  }, [isInView, springControls])

  return <span ref={ref}>{display.toLocaleString()}</span>
}

/* ─── Particle animations per stage ─── */
function StageParticles({ stageId }: { stageId: number }) {
  if (stageId === 1) {
    // Pre-filter: particles flowing, some blocked
    return (
      <div className="relative w-full h-10 overflow-hidden">
        {/* Particles passing through */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`pass-${i}`}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              left: `${10 + i * 14}%`,
              top: '40%',
              backgroundColor: 'rgba(161,161,170,0.7)',
              animation: `particle-filter-pass 1.5s ease-in-out ${i * 0.25}s infinite`,
            }}
          />
        ))}
        {/* Large particles blocked */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`block-${i}`}
            className="absolute w-3 h-3 rounded-full"
            style={{
              left: `${15 + i * 28}%`,
              top: `${30 + i * 15}%`,
              backgroundColor: 'rgba(113,113,122,0.6)',
              animation: `particle-filter-block 1.8s ease-in-out ${i * 0.4}s infinite`,
            }}
          />
        ))}
        {/* Filter mesh line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-green-500/40 to-transparent" />
      </div>
    )
  }

  if (stageId === 2) {
    // ESP: electric sparks between plates
    return (
      <div className="relative w-full h-10 overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <div
            key={`plate-${i}`}
            className="absolute top-1 bottom-1 w-0.5 bg-zinc-600 rounded"
            style={{ left: `${20 + i * 30}%` }}
          />
        ))}
        {[...Array(4)].map((_, i) => (
          <div
            key={`spark-${i}`}
            className="absolute h-px"
            style={{
              left: '20%',
              right: '50%',
              top: `${20 + i * 18}%`,
              background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)',
              animation: `spark-flash 0.8s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    )
  }

  if (stageId === 3) {
    // Wet scrubber: water droplets falling
    return (
      <div className="relative w-full h-10 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={`drop-${i}`}
            className="absolute w-1 h-2 rounded-full bg-cyan-400/70"
            style={{
              left: `${15 + i * 18}%`,
              animation: `water-fall 1.2s ease-in ${i * 0.2}s infinite`,
            }}
          />
        ))}
        {/* Mist */}
        <div
          className="absolute bottom-0 left-1/4 right-1/4 h-3 bg-gradient-to-t from-cyan-400/20 to-transparent"
          style={{ animation: 'breathe 2s ease-in-out infinite' }}
        />
      </div>
    )
  }

  if (stageId === 4) {
    // Carbon absorption: CO2 molecules being absorbed
    return (
      <div className="relative w-full h-10 overflow-hidden flex items-center justify-center gap-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={`mol-${i}`}
            className="flex items-center"
            style={{ animation: `mol-absorb 2s ease-in-out ${i * 0.5}s infinite` }}
          >
            <div className="w-2 h-2 rounded-full bg-red-400/60" />
            <div className="w-2 h-2 rounded-full bg-gray-400/60 -ml-1" />
            <span className="text-[8px] text-gray-500 ml-0.5">CO\u2082</span>
          </div>
        ))}
        <div className="absolute left-1/2 top-0 bottom-0 w-6 rounded bg-emerald-900/40 border border-emerald-500/20" />
      </div>
    )
  }

  if (stageId === 5) {
    // Gas filter: molecules being separated
    return (
      <div className="relative w-full h-10 overflow-hidden flex items-center justify-center">
        {[...Array(4)].map((_, i) => (
          <div
            key={`gas-${i}`}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              left: `${20 + i * 20}%`,
              top: '45%',
              backgroundColor: i % 2 === 0 ? 'rgba(251,146,60,0.6)' : 'rgba(168,85,247,0.6)',
              animation: `gas-separate 1.6s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-orange-400/30 to-transparent" />
      </div>
    )
  }

  if (stageId === 6) {
    // HEPA: fine mesh filtering
    return (
      <div className="relative w-full h-10 overflow-hidden">
        {/* Mesh grid */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(5)].map((_, i) => (
            <div
              key={`h-${i}`}
              className="absolute left-0 right-0 h-px bg-emerald-400/50"
              style={{ top: `${15 + i * 18}%` }}
            />
          ))}
          {[...Array(8)].map((_, i) => (
            <div
              key={`v-${i}`}
              className="absolute top-0 bottom-0 w-px bg-emerald-400/50"
              style={{ left: `${10 + i * 11}%` }}
            />
          ))}
        </div>
        {/* Tiny particles being caught */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`catch-${i}`}
            className="absolute w-1 h-1 rounded-full bg-yellow-400/50"
            style={{
              left: `${25 + i * 22}%`,
              top: `${30 + (i % 2) * 35}%`,
              animation: `particle-stuck 2s ease-in-out ${i * 0.6}s infinite`,
            }}
          />
        ))}
      </div>
    )
  }

  // Stage 7: Clean air - rising particles
  return (
    <div className="relative w-full h-10 overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <div
          key={`clean-${i}`}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${10 + i * 15}%`,
            bottom: 0,
            backgroundColor: i % 2 === 0 ? 'rgba(34,197,94,0.6)' : 'rgba(59,130,246,0.5)',
            animation: `clean-rise 2s ease-out ${i * 0.3}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

/* ─── Smoke input ─── */
function SmokeInput() {
  return (
    <div className="relative flex flex-col items-center gap-1">
      <div className="relative w-14 h-14">
        <Factory className="w-10 h-10 text-zinc-500 mx-auto" />
        {/* Smoke puffs */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-zinc-500/30"
            style={{
              width: 8 + i * 4,
              height: 8 + i * 4,
              top: -8 - i * 8,
              left: 4 - i * 2,
              animation: `smoke-rise 2s ease-out ${i * 0.4}s infinite`,
            }}
          />
        ))}
      </div>
      <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Smoke Input</span>
    </div>
  )
}

/* ─── Clean air output ─── */
function CleanAirOutput() {
  return (
    <div className="relative flex flex-col items-center gap-1">
      <div className="relative w-14 h-14">
        <Leaf className="w-10 h-10 text-green-400 mx-auto" />
        {/* Rising clean particles */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 3 + i,
              height: 3 + i,
              bottom: 10,
              left: 4 + i * 3,
              backgroundColor: i % 2 === 0 ? 'rgba(34,197,94,0.7)' : 'rgba(96,165,250,0.6)',
              animation: `clean-rise 2.5s ease-out ${i * 0.35}s infinite`,
            }}
          />
        ))}
      </div>
      <span className="text-[10px] text-green-400 uppercase tracking-wider font-mono">Clean Output</span>
    </div>
  )
}

/* ─── Main component ─── */
export default function EnvironmentEngine() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  }

  return (
    <section
      id="environment"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#050510' }}
    >
      {/* Background: gradient from polluted gray → clean green/blue */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(63,63,70,0.08) 0%, rgba(34,197,94,0.04) 50%, rgba(59,130,246,0.04) 100%)',
        }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-green-500/20 bg-green-500/5">
            <div className="w-2 h-2 rounded-full bg-green-500" style={{ animation: 'breathe 2s ease-in-out infinite' }} />
            <span className="text-xs text-green-400 uppercase tracking-widest font-mono">Active System</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            <span className="gradient-text-green">ENVIRONMENT ENGINE</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            7-Stage Carbon Capture System
          </p>
        </motion.div>

        {/* ── Pipeline: Smoke → Stages → Clean Air ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col lg:flex-row items-center gap-4 lg:gap-2"
        >
          {/* Smoke Input (left side) */}
          <motion.div variants={itemVariants} className="flex-shrink-0 hidden lg:flex">
            <SmokeInput />
          </motion.div>

          {/* Pipeline stages */}
          <div className="flex flex-col lg:flex-row items-stretch gap-3 lg:gap-0 w-full lg:flex-1">
            {stages.map((stage, idx) => (
              <motion.div
                key={stage.id}
                variants={itemVariants}
                className="flex-1 min-w-0"
              >
                <div className="glass-card rounded-xl p-4 h-full relative group hover:border-green-500/20 transition-colors duration-300">
                  {/* Stage number badge */}
                  <div
                    className="absolute -top-3 -left-2 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                    style={{
                      background: `${stage.color}20`,
                      border: `1px solid ${stage.color}40`,
                      color: stage.color,
                    }}
                  >
                    {stage.id}
                  </div>

                  <div className="flex flex-col items-center text-center pt-2">
                    {/* Icon with glow */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-2"
                      style={{
                        backgroundColor: `${stage.color}10`,
                        boxShadow: `0 0 20px ${stage.color}15`,
                      }}
                    >
                      <stage.icon className="w-6 h-6" style={{ color: stage.color }} />
                    </div>

                    {/* Title */}
                    <h3 className="text-sm font-semibold text-white mb-0.5">{stage.title}</h3>
                    {stage.subtitle && (
                      <p className="text-[10px] text-zinc-500 mb-1">{stage.subtitle}</p>
                    )}

                    {/* Description */}
                    <p className="text-[11px] text-zinc-400 leading-relaxed mb-3">{stage.description}</p>

                    {/* Animated particles visual */}
                    <StageParticles stageId={stage.id} />
                  </div>
                </div>

                {/* Flow connector (between stages, not after last) */}
                {idx < stages.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center py-1">
                    <svg width="24" height="20" viewBox="0 0 24 20" className="text-green-500/40">
                      <line
                        x1="0"
                        y1="10"
                        x2="24"
                        y2="10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="energy-line"
                      />
                      <polygon points="18,6 24,10 18,14" fill="currentColor" opacity="0.6" />
                    </svg>
                  </div>
                )}

                {/* Mobile: vertical connector */}
                {idx < stages.length - 1 && (
                  <div className="flex lg:hidden justify-center py-0.5">
                    <div className="w-px h-4 bg-gradient-to-b from-green-500/30 to-green-500/10 relative">
                      <div
                        className="absolute w-1.5 h-1.5 rounded-full bg-green-500/50 -top-0.5 -left-0.5"
                        style={{ animation: 'clean-rise 1.5s ease-out infinite' }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Clean Air Output (right side) */}
          <motion.div variants={itemVariants} className="flex-shrink-0 hidden lg:flex">
            <CleanAirOutput />
          </motion.div>
        </motion.div>

        {/* Mobile smoke/clean indicators */}
        <div className="flex lg:hidden justify-between items-center mt-6 px-4">
          <SmokeInput />
          <CleanAirOutput />
        </div>

        {/* ── Carbon Counter ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
        >
          <div className="glass-card rounded-2xl px-4 sm:px-8 py-4 sm:py-5 flex flex-col items-center">
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono mb-1">
              Carbon Captured
            </p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text-green">
              <CarbonCounter /> <span className="text-lg text-green-400/70">tons/day</span>
            </p>
          </div>

          <div className="glass-card rounded-2xl px-4 sm:px-8 py-4 sm:py-5 flex flex-col items-center">
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono mb-1">
              Air Quality Index
            </p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: '#22c55e' }}>
              AQI <span className="text-base sm:text-lg text-green-400/70">42</span>
              <span className="text-xs sm:text-sm text-green-400 ml-1 sm:ml-2">Good</span>
            </p>
          </div>

          <div className="glass-card rounded-2xl px-4 sm:px-8 py-4 sm:py-5 flex flex-col items-center">
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono mb-1">
              Filter Efficiency
            </p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: '#06b6d4' }}>
              99.7<span className="text-base sm:text-lg text-cyan-400/70">%</span>
            </p>
          </div>
        </motion.div>

        {/* ── System Flow Diagram ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 glass-card rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-center text-sm uppercase tracking-widest text-zinc-500 font-mono mb-6">
            System Flow Overview
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
            {/* Industrial source */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className="w-16 h-16 rounded-xl bg-zinc-800/60 flex items-center justify-center border border-zinc-700/40">
                <Factory className="w-8 h-8 text-zinc-400" />
              </div>
              <span className="text-xs text-zinc-500 font-mono">Industrial Source</span>
            </div>

            {/* Arrow */}
            <div className="hidden md:block flex-1 h-px relative max-w-32">
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-600/30 to-amber-500/30" />
              <svg width="40" height="12" viewBox="0 0 40 12" className="absolute right-0 top-0">
                <polygon points="30,0 40,6 30,12" fill="rgba(245,158,11,0.4)" />
              </svg>
            </div>
            <ArrowDown className="w-5 h-5 text-zinc-600 md:hidden" />

            {/* Pipeline */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div className="w-16 h-16 rounded-xl bg-green-950/30 flex items-center justify-center border border-green-500/20">
                <Filter className="w-8 h-8 text-green-500" />
              </div>
              <span className="text-xs text-zinc-500 font-mono">7-Stage Pipeline</span>
            </div>

            {/* Arrow */}
            <div className="hidden md:block flex-1 h-px relative max-w-32">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/30 to-blue-500/30" />
              <svg width="40" height="12" viewBox="0 0 40 12" className="absolute right-0 top-0">
                <polygon points="30,0 40,6 30,12" fill="rgba(59,130,246,0.4)" />
              </svg>
            </div>
            <ArrowDown className="w-5 h-5 text-zinc-600 md:hidden" />

            {/* Clean atmosphere */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center border border-green-400/20"
                style={{
                  background: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(59,130,246,0.15))',
                }}
              >
                <CloudSun className="w-8 h-8 text-green-400" />
              </div>
              <span className="text-xs text-zinc-500 font-mono">Clean Atmosphere</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
