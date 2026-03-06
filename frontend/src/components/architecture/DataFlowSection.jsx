import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Server,
  GitBranch,
  Cpu,
  Filter,
  BarChart3,
  Brain,
  Monitor,
} from 'lucide-react';

const FLOW_STEPS = [
  {
    icon: Search,
    title: 'User Query',
    description: 'User enters a drug name (e.g., "Metformin") through the chat or search interface',
    color: '#FFE600',
    detail: 'POST /api/search or /api/chat/message',
  },
  {
    icon: Server,
    title: 'API Gateway',
    description: 'FastAPI receives the request, creates a WebSocket session for real-time updates',
    color: '#00B4D8',
    detail: 'WebSocket: ws://localhost:8000/ws/{session_id}',
  },
  {
    icon: GitBranch,
    title: 'LangGraph Init',
    description: 'Workflow graph starts, initializes AgentState and progress tracking for all 18 agents across 21 data sources',
    color: '#00D4AA',
    detail: 'Node: initialize_search',
  },
  {
    icon: Cpu,
    title: 'Parallel Agents',
    description: '18 agents fan out and query 21 biomedical databases, patents, and market data sources concurrently',
    color: '#A78BFA',
    detail: 'asyncio.gather() — 15 core + 3 EY wrappers',
    isParallel: true,
  },
  {
    icon: Filter,
    title: 'Evidence Aggregation',
    description: 'Raw results combined, deduplicated by indication, and normalized into EvidenceItems',
    color: '#F472B6',
    detail: 'Node: aggregate_evidence',
  },
  {
    icon: BarChart3,
    title: '4D Scoring & Refinement',
    description: 'Base composite scoring across 4 dimensions, then refined using comparative analysis',
    color: '#FBBF24',
    detail: 'Scientific 40% | Market 25% | Competition 20% | Feasibility 15%',
  },
  {
    icon: Brain,
    title: 'AI Synthesis',
    description: 'Gemini LLM generates natural language summary with key insights and recommendations',
    color: '#60A5FA',
    detail: 'Fallback: Ollama local LLM',
  },
  {
    icon: Monitor,
    title: 'Results Delivered',
    description: 'Ranked opportunities with scores, evidence, and export options (PDF, Excel) returned',
    color: '#00D4AA',
    detail: 'Auto-archived to data/reports/',
  },
];

const DataFlowSection = () => {
  return (
    <div className="px-1">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mb-10"
      >
        <h2 className="text-2xl font-bold text-text-primary mb-2">Data Flow: Query to Insight</h2>
        <p className="text-text-secondary">
          Complete journey of a drug query through the multi-agent pipeline
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-3xl mx-auto">
        {/* Vertical line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute left-[23px] md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-yellow via-brand-teal to-brand-cyan origin-top"
        />

        {/* Steps */}
        <div className="space-y-8">
          {FLOW_STEPS.map((step, i) => {
            const Icon = step.icon;
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`relative flex items-start gap-4 md:gap-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Mobile: icon on left */}
                <div className="md:hidden flex-shrink-0 z-10">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center border-2"
                    style={{
                      backgroundColor: `${step.color}10`,
                      borderColor: `${step.color}40`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: step.color }} />
                  </div>
                </div>

                {/* Desktop: content card */}
                <div className={`hidden md:block flex-1 ${isLeft ? 'pr-10 text-right' : 'pl-10 text-left'}`}>
                  <div
                    className={`inline-block p-4 rounded-xl border border-brand-border bg-brand-darker ${
                      isLeft ? 'ml-auto' : 'mr-auto'
                    } max-w-sm`}
                  >
                    <div className={`flex items-center gap-2 mb-1.5 ${isLeft ? 'justify-end' : 'justify-start'}`}>
                      <span className="text-xs font-mono px-2 py-0.5 rounded-md" style={{ backgroundColor: `${step.color}15`, color: step.color }}>
                        {i + 1}
                      </span>
                      <h3 className="font-semibold text-text-primary">{step.title}</h3>
                    </div>
                    <p className="text-sm text-text-secondary mb-2">{step.description}</p>
                    <code className="text-xs text-text-muted font-mono">{step.detail}</code>

                    {/* Parallel burst visual */}
                    {step.isParallel && (
                      <div className={`flex gap-1 mt-3 flex-wrap ${isLeft ? 'justify-end' : 'justify-start'}`}>
                        {Array.from({ length: 18 }).map((_, j) => (
                          <motion.div
                            key={j}
                            animate={{
                              scale: [0.8, 1.2, 0.8],
                              opacity: [0.3, 0.8, 0.3],
                            }}
                            transition={{
                              duration: 1.5,
                              delay: j * 0.08,
                              repeat: Infinity,
                            }}
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor: ['#FFE600', '#00D4AA', '#00B4D8', '#A78BFA', '#F472B6', '#60A5FA'][j % 6],
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Desktop: center icon */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center border-2"
                    style={{
                      backgroundColor: `${step.color}10`,
                      borderColor: `${step.color}40`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: step.color }} />
                  </motion.div>
                </div>

                {/* Desktop: empty space for other side */}
                <div className="hidden md:block flex-1" />

                {/* Mobile: content */}
                <div className="md:hidden flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono px-2 py-0.5 rounded-md" style={{ backgroundColor: `${step.color}15`, color: step.color }}>
                      {i + 1}
                    </span>
                    <h3 className="font-semibold text-text-primary text-sm">{step.title}</h3>
                  </div>
                  <p className="text-sm text-text-secondary mb-1">{step.description}</p>
                  <code className="text-xs text-text-muted font-mono">{step.detail}</code>

                  {step.isParallel && (
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {Array.from({ length: 18 }).map((_, j) => (
                        <motion.div
                          key={j}
                          animate={{
                            scale: [0.8, 1.2, 0.8],
                            opacity: [0.3, 0.8, 0.3],
                          }}
                          transition={{
                            duration: 1.5,
                            delay: j * 0.08,
                            repeat: Infinity,
                          }}
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: ['#FFE600', '#00D4AA', '#00B4D8', '#A78BFA', '#F472B6', '#60A5FA'][j % 6],
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DataFlowSection;
