'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart, Briefcase, Leaf, Link2 } from 'lucide-react';

/* ───────── animated counter hook ───────── */
function useAnimatedCounter(target: number, duration: number = 2000, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  const start = useCallback(() => {
    if (started) return;
    setStarted(true);
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);

  if (startOnView) {
    return { count, start, started };
  }
  return { count, start, started };
}

/* ───────── zero card data ───────── */
interface ZeroData {
  title: string;
  gradientClass: string;
  color: string;
  colorHex: string;
  icon: React.ReactNode;
  description: string;
  counterLabel: string;
  counterTarget: number;
  counterSuffix: string;
  linkLabel: string;
}

const zeros: ZeroData[] = [
  {
    title: 'ZERO POVERTY',
    gradientClass: 'gradient-text-emerald',
    color: 'emerald',
    colorHex: '#10b981',
    icon: <Heart className="w-8 h-8" />,
    description:
      'Through employment creation and social business models, we eliminate poverty at its root. Every individual gains access to income, education, and opportunity.',
    counterLabel: 'Poverty Reduction',
    counterTarget: 87,
    counterSuffix: '%',
    linkLabel: 'Links to Employment Engine →',
  },
  {
    title: 'ZERO UNEMPLOYMENT',
    gradientClass: 'gradient-text-cyan',
    color: 'cyan',
    colorHex: '#06b6d4',
    icon: <Briefcase className="w-8 h-8" />,
    description:
      'Energy generation, smart factories, green industries, and AI systems create a self-sustaining job creation loop where everyone finds meaningful work.',
    counterLabel: 'Employment Rate',
    counterTarget: 94,
    counterSuffix: '%',
    linkLabel: 'Links to Energy Engine →',
  },
  {
    title: 'ZERO CARBON EMISSION',
    gradientClass: 'gradient-text-green',
    color: 'green',
    colorHex: '#22c55e',
    icon: <Leaf className="w-8 h-8" />,
    description:
      'A 7-stage carbon capture system transforms industrial waste gas into clean air. Factory emissions become fuel for renewable energy generation.',
    counterLabel: 'Carbon Reduction',
    counterTarget: 96,
    counterSuffix: '%',
    linkLabel: 'Links to Carbon Capture →',
  },
];

/* ───────── connection line component ───────── */
function ConnectionLine({ color }: { color: string }) {
  return (
    <div className="hidden lg:flex items-center justify-center absolute top-1/2 -translate-y-1/2 z-10">
      <svg width="80" height="24" viewBox="0 0 80 24" fill="none" className="overflow-visible">
        <line
          x1="0"
          y1="12"
          x2="80"
          y2="12"
          stroke={color}
          strokeWidth="2"
          strokeDasharray="6 4"
          className="energy-line"
          opacity="0.6"
        />
        <circle cx="40" cy="12" r="3" fill={color} opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

/* ───────── single zero card ───────── */
function ZeroCard({ data, index }: { data: ZeroData; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });
  const { count, start, started } = useAnimatedCounter(data.counterTarget, 2200 + index * 400);

  useEffect(() => {
    if (isInView) start();
  }, [isInView, start]);

  return (
    <motion.div
      ref={cardRef}
      className="relative group"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
        style={{ backgroundColor: `${data.colorHex}15` }}
      />
      <div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${data.colorHex}40, transparent 60%)`,
        }}
      />

      <div className="glass-card glass-card-hover relative rounded-2xl p-6 md:p-8 flex flex-col h-full">
        {/* Icon */}
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center mb-5 relative"
          style={{
            backgroundColor: `${data.colorHex}12`,
            border: `1px solid ${data.colorHex}25`,
          }}
        >
          <div style={{ color: data.colorHex }}>{data.icon}</div>
          {/* Pulse ring */}
          <div
            className="absolute inset-0 rounded-xl animate-ping opacity-10"
            style={{ backgroundColor: data.colorHex }}
          />
        </div>

        {/* Title */}
        <h3 className={`text-xl md:text-2xl font-bold ${data.gradientClass} mb-3 tracking-wide`}>
          {data.title}
        </h3>

        {/* Description */}
        <p className="text-sm md:text-base text-zinc-400 leading-relaxed mb-6 flex-1">
          {data.description}
        </p>

        {/* Animated counter */}
        <div className="glass-card rounded-xl p-4 mb-4 text-center" style={{ borderColor: `${data.colorHex}15` }}>
          <div className="text-xs text-zinc-500 uppercase tracking-widest mb-1">{data.counterLabel}</div>
          <div className={`text-3xl md:text-4xl font-bold ${data.gradientClass}`}>
            {started ? count : 0}
            <span className="text-lg">{data.counterSuffix}</span>
          </div>
        </div>

        {/* Connection link */}
        <div className="flex items-center gap-2 text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors">
          <Link2 className="w-3.5 h-3.5" style={{ color: `${data.colorHex}80` }} />
          <span>{data.linkLabel}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ───────── main section ───────── */
export default function ThreeZeroOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="three-zero"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: '#050510' }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(16,185,129,0.12) 0%, rgba(6,182,212,0.08) 40%, transparent 70%)',
          }}
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-40" />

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
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Muhammad Yunus Philosophy
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            <span className="gradient-text-rainbow">THE THREE ZERO</span>
            <br />
            <span className="text-white/90">VISION</span>
          </h2>

          <p className="max-w-2xl mx-auto text-zinc-400 text-sm md:text-base leading-relaxed">
            Nobel Peace Prize laureate Muhammad Yunus envisions a world where social business eliminates poverty,
            creates meaningful employment for all, and restores environmental balance — forming a self-reinforcing
            cycle of human prosperity.
          </p>
        </motion.div>

        {/* Three zero cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Connection lines between cards (desktop) */}
          <div className="absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block">
            <ConnectionLine color={zeros[0].colorHex} />
          </div>
          <div className="absolute left-2/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block">
            <ConnectionLine color={zeros[1].colorHex} />
          </div>

          {zeros.map((zero, i) => (
            <ZeroCard key={zero.title} data={zero} index={i} />
          ))}
        </div>

        {/* Interconnection diagram below cards */}
        <motion.div
          className="mt-16 md:mt-20 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="glass-card rounded-2xl p-6 md:p-8 max-w-2xl w-full text-center">
            <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Interconnected System
            </h4>
            <svg viewBox="0 0 500 120" className="w-full h-auto max-w-md mx-auto" fill="none">
              {/* Central triangle connecting the three zeros */}
              {/* Poverty → Employment */}
              <line x1="100" y1="100" x2="250" y2="20" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5 3" className="energy-line" opacity="0.5" />
              {/* Employment → Carbon */}
              <line x1="250" y1="20" x2="400" y2="100" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="5 3" className="energy-line" opacity="0.5" />
              {/* Carbon → Poverty */}
              <line x1="400" y1="100" x2="100" y2="100" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="5 3" className="energy-line" opacity="0.5" />

              {/* Nodes */}
              <circle cx="100" cy="100" r="18" fill="#10b98115" stroke="#10b981" strokeWidth="1.5">
                <animate attributeName="r" values="18;20;18" dur="3s" repeatCount="indefinite" />
              </circle>
              <text x="100" y="104" textAnchor="middle" className="text-[10px]" fill="#10b981">0 Poverty</text>

              <circle cx="250" cy="20" r="18" fill="#06b6d415" stroke="#06b6d4" strokeWidth="1.5">
                <animate attributeName="r" values="18;20;18" dur="3s" begin="1s" repeatCount="indefinite" />
              </circle>
              <text x="250" y="24" textAnchor="middle" className="text-[10px]" fill="#06b6d4">0 Unemploy</text>

              <circle cx="400" cy="100" r="18" fill="#22c55e15" stroke="#22c55e" strokeWidth="1.5">
                <animate attributeName="r" values="18;20;18" dur="3s" begin="2s" repeatCount="indefinite" />
              </circle>
              <text x="400" y="104" textAnchor="middle" className="text-[10px]" fill="#22c55e">0 Carbon</text>

              {/* Center label */}
              <circle cx="250" cy="65" r="6" fill="white" opacity="0.08">
                <animate attributeName="opacity" values="0.05;0.15;0.05" dur="2s" repeatCount="indefinite" />
              </circle>
              <text x="250" y="55" textAnchor="middle" className="text-[9px]" fill="rgba(255,255,255,0.25)">
                SELF-REINFORCING
              </text>
            </svg>
            <p className="text-xs text-zinc-500 mt-2">
              Each zero reinforces the others — creating a sustainable cycle of prosperity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
