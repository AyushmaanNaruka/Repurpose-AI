import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, GitBranch, BarChart3, Layers, Zap } from 'lucide-react';

const FLOATING_PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 4 + 4,
  color: ['#FFE600', '#00D4AA', '#00B4D8', '#A78BFA'][Math.floor(Math.random() * 4)],
}));

const STATS = [
  { value: '18', label: 'AI Agents', icon: Cpu, color: '#00B4D8' },
  { value: '8', label: 'Workflow Nodes', icon: GitBranch, color: '#00D4AA' },
  { value: '4D', label: 'Scoring Dimensions', icon: BarChart3, color: '#FFE600' },
  { value: '7', label: 'Worker Groups', icon: Layers, color: '#A78BFA' },
];

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-brand-border bg-brand-darker min-h-[340px] flex flex-col items-center justify-center px-6 py-16">
      {/* Animated particle background */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {FLOATING_PARTICLES.map((p) => (
          <motion.circle
            key={p.id}
            cx={`${p.x}%`}
            cy={`${p.y}%`}
            r={p.size}
            fill={p.color}
            opacity={0.15}
            animate={{
              cy: [`${p.y}%`, `${p.y - 8}%`, `${p.y}%`],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
        {/* Connection lines */}
        {FLOATING_PARTICLES.slice(0, 10).map((p, i) => {
          const next = FLOATING_PARTICLES[(i + 3) % FLOATING_PARTICLES.length];
          return (
            <motion.line
              key={`line-${i}`}
              x1={`${p.x}%`}
              y1={`${p.y}%`}
              x2={`${next.x}%`}
              y2={`${next.y}%`}
              stroke={p.color}
              strokeWidth={0.5}
              opacity={0.06}
              animate={{ opacity: [0.03, 0.1, 0.03] }}
              transition={{ duration: p.duration + 2, delay: p.delay, repeat: Infinity }}
            />
          );
        })}
      </svg>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-darker/50 via-transparent to-brand-darker/80" />

      {/* Content */}
      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-yellow/30 bg-brand-yellow/5 mb-6"
        >
          <Zap className="w-4 h-4 text-brand-yellow" />
          <span className="text-sm font-medium text-brand-yellow">Powered by LangGraph</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          <span className="bg-gradient-to-r from-brand-yellow via-brand-teal to-brand-cyan bg-clip-text text-transparent">
            System Architecture
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-text-secondary text-lg max-w-2xl mx-auto mb-10"
        >
          Multi-agent AI pipeline that searches biomedical databases in parallel,
          scores opportunities across 4 dimensions, and synthesizes actionable insights.
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <span className="text-2xl font-bold text-text-primary font-mono">{stat.value}</span>
                <span className="text-xs text-text-muted">{stat.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
