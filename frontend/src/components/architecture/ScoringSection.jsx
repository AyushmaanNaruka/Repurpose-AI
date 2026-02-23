import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FlaskConical,
  TrendingUp,
  Users,
  Settings,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { DIMENSION_CONFIG } from '../../utils/constants';

const DIMENSION_ICONS = {
  scientific_evidence: FlaskConical,
  market_opportunity: TrendingUp,
  competitive_landscape: Users,
  development_feasibility: Settings,
};

const DIMENSION_FACTORS = {
  scientific_evidence: [
    'Evidence quantity & source diversity',
    'Clinical phase advancement',
    'Mechanistic support & pathways',
    'Binding affinity & selectivity',
    'Publication quality score',
  ],
  market_opportunity: [
    'Market size & CAGR projections',
    'Unmet medical need score',
    'Pricing potential analysis',
    'Segment competition density',
    'Geographic arbitrage signals',
  ],
  competitive_landscape: [
    'Approved competitors count',
    'Big pharma pipeline activity',
    'Differentiation advantages',
    'Safety profile comparisons',
    'Standard of care gaps',
  ],
  development_feasibility: [
    'Existing safety data availability',
    'Regulatory pathway clarity',
    'Patent & exclusivity window',
    'Biomarker availability',
    'Preclinical model evidence',
  ],
};

const CircularProgress = ({ percentage, color, size = 100, strokeWidth = 6, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <svg ref={ref} width={size} height={size} className="transform -rotate-90">
      {/* Background ring */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        className="text-white/[0.06]"
        strokeWidth={strokeWidth}
      />
      {/* Progress ring */}
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={isInView ? { strokeDashoffset: offset } : { strokeDashoffset: circumference }}
        transition={{ duration: 1.2, delay, ease: 'easeOut' }}
      />
    </svg>
  );
};

const ScoringSection = () => {
  const dimensions = Object.entries(DIMENSION_CONFIG);

  return (
    <div className="px-1">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-text-primary mb-2">4D Composite Scoring</h2>
        <p className="text-text-secondary">
          Two-phase scoring: base evidence scoring + enhanced refinement with +/- 20 point cap per dimension
        </p>
      </motion.div>

      {/* Dimension cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {dimensions.map(([key, dim], i) => {
          const Icon = DIMENSION_ICONS[key] || FlaskConical;
          const weightPercent = dim.weight * 100;
          const factors = DIMENSION_FACTORS[key] || [];

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-5 rounded-xl border border-brand-border bg-brand-darker"
            >
              <div className="flex items-start gap-4">
                {/* Circular progress */}
                <div className="relative flex-shrink-0">
                  <CircularProgress
                    percentage={weightPercent}
                    color={dim.color}
                    size={80}
                    strokeWidth={5}
                    delay={i * 0.15}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold font-mono" style={{ color: dim.color }}>
                      {weightPercent}%
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4" style={{ color: dim.color }} />
                    <h3 className="font-semibold text-text-primary text-sm">{dim.label}</h3>
                  </div>
                  <p className="text-xs text-text-muted mb-3">{dim.description}</p>

                  {/* Factors */}
                  <div className="space-y-1.5">
                    {factors.map((factor, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + j * 0.05 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: dim.color }} />
                        <span className="text-xs text-text-secondary">{factor}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Refinement visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-6 rounded-xl border border-brand-border bg-brand-darker"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-brand-yellow" />
          <h3 className="font-semibold text-text-primary">Score Refinement Layer</h3>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Base score */}
          <div className="flex-1 text-center p-4 rounded-lg bg-white/[0.02] border border-white/[0.06]">
            <p className="text-xs text-text-muted mb-1">BASE SCORE</p>
            <p className="text-3xl font-bold font-mono text-text-primary">65</p>
            <p className="text-xs text-text-muted mt-1">From evidence & market data</p>
          </div>

          {/* Arrow with adjustment */}
          <div className="flex flex-col items-center gap-1">
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-6 h-6 text-brand-yellow hidden md:block" />
            </motion.div>
            <div className="px-3 py-1 rounded-full bg-brand-yellow/10 border border-brand-yellow/20">
              <span className="text-sm font-mono font-bold text-brand-yellow">+/- 20 cap</span>
            </div>
            <p className="text-xs text-text-muted text-center">per dimension</p>
          </div>

          {/* Refined score */}
          <div className="flex-1 text-center p-4 rounded-lg bg-brand-yellow/5 border border-brand-yellow/20">
            <p className="text-xs text-brand-yellow mb-1">REFINED SCORE</p>
            <motion.p
              className="text-3xl font-bold font-mono text-brand-yellow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              78
            </motion.p>
            <p className="text-xs text-text-muted mt-1">Enhanced with comparative analysis</p>
          </div>
        </div>

        {/* Refinement factors */}
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {['Binding Affinity', 'Pathway Relevance', 'Publication Quality', 'Biomarkers', 'Safety Advantages', 'Segment Competition'].map((factor, i) => (
            <motion.span
              key={factor}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.05 }}
              className="px-2.5 py-1 rounded-md text-xs bg-white/[0.03] border border-white/[0.06] text-text-secondary"
            >
              {factor}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ScoringSection;
