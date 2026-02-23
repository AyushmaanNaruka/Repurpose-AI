import React from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Cpu,
  Layers,
  BarChart3,
  GitCompareArrows,
  Sparkles,
  Brain,
  CheckCircle,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';

const WORKFLOW_NODES = [
  { id: 'initialize', name: 'Initialize', icon: Play, description: 'Set up state, track 18 agents', color: '#FFE600' },
  { id: 'run_agents', name: 'Run Agents', icon: Cpu, description: 'Execute 18 agents in parallel', color: '#00B4D8' },
  { id: 'aggregate', name: 'Aggregate', icon: Layers, description: 'Combine & deduplicate evidence', color: '#00D4AA' },
  { id: 'score', name: 'Score', icon: BarChart3, description: 'Base 4D composite scoring', color: '#A78BFA' },
  { id: 'comparatives', name: 'Analyze', icon: GitCompareArrows, description: 'Compare vs standard of care', color: '#F472B6' },
  { id: 'refine', name: 'Refine', icon: Sparkles, description: 'Adjust scores +/- 20 pts', color: '#FBBF24' },
  { id: 'synthesize', name: 'Synthesize', icon: Brain, description: 'AI summary via Gemini LLM', color: '#60A5FA' },
  { id: 'finalize', name: 'Finalize', icon: CheckCircle, description: 'Add metadata, log timing', color: '#00D4AA' },
];

const WorkflowSection = () => {
  return (
    <div className="px-1">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-text-primary mb-2">LangGraph Workflow Pipeline</h2>
        <p className="text-text-secondary">
          8-node directed acyclic graph orchestrating the complete drug analysis pipeline
        </p>
      </motion.div>

      {/* Desktop: horizontal pipeline */}
      <div className="hidden lg:block">
        <div className="relative">
          {/* Connection line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute top-[52px] left-[60px] right-[60px] h-[2px] bg-gradient-to-r from-brand-yellow via-brand-teal to-brand-cyan origin-left z-0"
          />

          {/* Animated pulse dot */}
          <motion.div
            className="absolute top-[47px] w-3 h-3 rounded-full bg-brand-yellow z-10 shadow-glow-sm"
            animate={{ left: ['60px', 'calc(100% - 60px)'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
          />

          {/* Nodes */}
          <div className="relative z-10 grid grid-cols-8 gap-3">
            {WORKFLOW_NODES.map((node, i) => {
              const Icon = node.icon;
              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex flex-col items-center"
                >
                  {/* Node circle */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-[104px] h-[104px] rounded-2xl border-2 flex items-center justify-center mb-3 bg-brand-darker relative group cursor-default"
                    style={{ borderColor: `${node.color}40` }}
                  >
                    {/* Glow on hover */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ boxShadow: `0 0 20px ${node.color}20` }}
                    />
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${node.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: node.color }} />
                    </div>
                  </motion.div>

                  {/* Label */}
                  <p className="text-sm font-semibold text-text-primary text-center">{node.name}</p>
                  <p className="text-xs text-text-muted text-center mt-1 leading-tight px-1">{node.description}</p>

                  {/* Step number */}
                  <div
                    className="mt-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: `${node.color}20`, color: node.color }}
                  >
                    {i + 1}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile/Tablet: vertical pipeline */}
      <div className="lg:hidden space-y-3">
        {WORKFLOW_NODES.map((node, i) => {
          const Icon = node.icon;
          return (
            <React.Fragment key={node.id}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-brand-darker border border-brand-border"
              >
                {/* Step number */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: `${node.color}20`, color: node.color }}
                >
                  {i + 1}
                </div>
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${node.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: node.color }} />
                </div>
                {/* Text */}
                <div className="min-w-0">
                  <p className="font-semibold text-text-primary">{node.name}</p>
                  <p className="text-sm text-text-muted truncate">{node.description}</p>
                </div>
              </motion.div>

              {/* Arrow between nodes */}
              {i < WORKFLOW_NODES.length - 1 && (
                <div className="flex justify-center">
                  <ArrowDown className="w-4 h-4 text-text-muted/40" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default WorkflowSection;
