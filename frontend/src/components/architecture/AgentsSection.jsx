import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  TrendingUp,
  Globe,
  FileText,
  Stethoscope,
  Database,
  BookOpen,
  FileBarChart,
  Cpu,
} from 'lucide-react';
import { AGENTS, EY_AGENT_GROUPS } from '../../utils/constants';

const GROUP_ICONS = {
  iqvia_insights: TrendingUp,
  exim_trade: Globe,
  patent_landscape: FileText,
  clinical_trials: Stethoscope,
  internal_knowledge: Database,
  web_intelligence: BookOpen,
  report_generator: FileBarChart,
};

const GROUP_COLORS = {
  iqvia_insights: '#00D4AA',
  exim_trade: '#00B4D8',
  patent_landscape: '#FFE600',
  clinical_trials: '#A78BFA',
  internal_knowledge: '#F472B6',
  web_intelligence: '#60A5FA',
  report_generator: '#FBBF24',
};

const AgentsSection = () => {
  const [expandedGroup, setExpandedGroup] = useState(null);

  const toggleGroup = (groupId) => {
    setExpandedGroup(expandedGroup === groupId ? null : groupId);
  };

  return (
    <div className="px-1">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          18 AI Agents <span className="text-text-muted font-normal text-lg">across</span> 7 Worker Groups
        </h2>
        <p className="text-text-secondary">
          Parallel execution across biomedical databases, market intelligence, and patent landscapes
        </p>
      </motion.div>

      {/* Agent groups grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Object.entries(EY_AGENT_GROUPS).map(([groupId, group], i) => {
          const Icon = GROUP_ICONS[groupId] || Cpu;
          const color = GROUP_COLORS[groupId] || '#FFE600';
          const isExpanded = expandedGroup === groupId;
          const agentList = AGENTS.filter((a) => group.agents.includes(a.id));

          return (
            <motion.div
              key={groupId}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              layout
              className="rounded-xl border border-brand-border bg-brand-darker overflow-hidden"
              style={{ borderLeftWidth: '3px', borderLeftColor: color }}
            >
              {/* Group header (clickable) */}
              <button
                onClick={() => toggleGroup(groupId)}
                className="w-full flex items-center gap-3 p-4 hover:bg-white/[0.02] transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-text-primary text-sm truncate">{group.name}</p>
                    <span
                      className="text-xs font-mono px-1.5 py-0.5 rounded-md flex-shrink-0"
                      style={{ backgroundColor: `${color}15`, color }}
                    >
                      {agentList.length}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted truncate mt-0.5">{group.description}</p>
                </div>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-4 h-4 text-text-muted flex-shrink-0" />
                </motion.div>
              </button>

              {/* Expanded agent list */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-2 border-t border-brand-border pt-3">
                      {agentList.map((agent, j) => (
                        <motion.div
                          key={agent.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: j * 0.05 }}
                          className="flex items-center gap-3 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                        >
                          <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: j * 0.3 }}
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: color }}
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-text-primary">{agent.name}</p>
                            <p className="text-xs text-text-muted truncate">{agent.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Total agents badge */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-6 flex justify-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] text-sm text-text-secondary">
          <Cpu className="w-4 h-4 text-brand-teal" />
          All 18 agents execute concurrently via <code className="text-brand-yellow font-mono text-xs">asyncio.gather()</code>
        </div>
      </motion.div>
    </div>
  );
};

export default AgentsSection;
