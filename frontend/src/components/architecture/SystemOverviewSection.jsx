import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  User,
  MessageSquare,
  Search,
  Brain,
  GitBranch,
  Cpu,
  TrendingUp,
  Globe,
  FileText,
  Stethoscope,
  Database,
  BookOpen,
  FileBarChart,
  BarChart3,
  Sparkles,
  Zap,
  MessageCircle,
  FileDown,
  Table2,
  HardDrive,
  Archive,
  History,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';
import { EY_AGENT_GROUPS } from '../../utils/constants';

// ─── Data constants ──────────────────────────────────────────────

const ENTRY_NODES = [
  { id: 'chat', name: 'Chat Interface', icon: MessageSquare, color: '#00B4D8', desc: '/chat — Conversational AI' },
  { id: 'search', name: 'Drug Search', icon: Search, color: '#FFE600', desc: '/search — Pipeline search' },
];

const ORCHESTRATOR_NODES = [
  { id: 'master', name: 'Master Agent', icon: Brain, color: '#A78BFA', desc: 'Intent classification & routing' },
  { id: 'langgraph', name: 'LangGraph', icon: GitBranch, color: '#00D4AA', desc: '8-node workflow DAG' },
];

const WORKER_GROUPS = [
  { id: 'iqvia_insights', name: 'IQVIA', icon: TrendingUp, color: '#00D4AA' },
  { id: 'exim_trade', name: 'EXIM', icon: Globe, color: '#00B4D8' },
  { id: 'patent_landscape', name: 'Patents', icon: FileText, color: '#FFE600' },
  { id: 'clinical_trials', name: 'Clinical', icon: Stethoscope, color: '#A78BFA' },
  { id: 'internal_knowledge', name: 'Internal', icon: Database, color: '#F472B6' },
  { id: 'web_intelligence', name: 'Web Intel', icon: BookOpen, color: '#60A5FA' },
  { id: 'report_generator', name: 'Reports', icon: FileBarChart, color: '#FBBF24' },
];

const SCORING_NODES = [
  { id: 'score_4d', name: '4D Scoring', icon: BarChart3, color: '#00B4D8', desc: 'Sci 40% | Mkt 25% | Comp 20% | Feas 15%' },
  { id: 'refine', name: 'Refinement', icon: Sparkles, color: '#FBBF24', desc: 'Adjust +/- 20 per dimension' },
  { id: 'synthesize', name: 'LLM Synthesis', icon: Zap, color: '#60A5FA', desc: 'Gemini / Ollama fallback' },
];

const OUTPUT_NODES = [
  { id: 'chat_response', name: 'Chat Response', icon: MessageCircle, color: '#00D4AA', desc: 'Tables, charts, suggestions' },
  { id: 'pdf_report', name: 'PDF Report', icon: FileDown, color: '#F472B6', desc: 'Playwright dark theme' },
  { id: 'excel_export', name: 'Excel Export', icon: Table2, color: '#A78BFA', desc: '4-sheet workbook' },
];

const PERSISTENCE_NODES = [
  { id: 'cache', name: 'Cache', icon: HardDrive, color: '#64748B', desc: '7-day TTL' },
  { id: 'archive', name: 'Archive', icon: Archive, color: '#64748B', desc: 'Report storage' },
  { id: 'conversations', name: 'Conversations', icon: History, color: '#64748B', desc: 'Session history' },
];

const MOBILE_LAYERS = [
  { title: 'User Interface', desc: 'Two entry points: Chat (conversational AI) and Search (drug pipeline)', icon: User, color: '#94A3B8' },
  { title: 'Orchestrators', desc: 'Master Agent classifies intent; LangGraph runs 8-node directed acyclic graph', icon: Brain, color: '#A78BFA' },
  { title: 'Unified Brain', desc: '18 agents query 21 data sources in parallel across 7 Worker Groups via asyncio.gather()', icon: Cpu, color: '#FFE600', highlight: true },
  { title: '4D Scoring Engine', desc: 'Base composite scoring, refinement (+/-20), and LLM synthesis via Gemini', icon: BarChart3, color: '#FBBF24' },
  { title: 'Output & Persistence', desc: 'Rich chat responses, PDF/Excel reports — auto-archived to filesystem', icon: FileDown, color: '#00D4AA' },
];

// ─── Subcomponents ───────────────────────────────────────────────

const DiagramNode = ({ icon: Icon, name, color, desc, size = 'md', delay = 0 }) => {
  const sizes = {
    sm: { outer: 'w-16 h-16', inner: 'w-8 h-8', icon: 'w-4 h-4', text: 'text-xs' },
    md: { outer: 'w-20 h-20', inner: 'w-10 h-10', icon: 'w-5 h-5', text: 'text-sm' },
    lg: { outer: 'w-28 h-28', inner: 'w-14 h-14', icon: 'w-7 h-7', text: 'text-base' },
  };
  const s = sizes[size];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="flex flex-col items-center gap-1.5"
    >
      <motion.div
        whileHover={{ scale: 1.08 }}
        className={`${s.outer} rounded-2xl border-2 flex items-center justify-center bg-brand-darker relative group cursor-default`}
        style={{ borderColor: `${color}40` }}
      >
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ boxShadow: `0 0 24px ${color}25` }}
        />
        <div
          className={`${s.inner} rounded-xl flex items-center justify-center`}
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className={s.icon} style={{ color }} />
        </div>
      </motion.div>
      <p className={`${s.text} font-semibold text-text-primary text-center leading-tight`}>{name}</p>
      {desc && <p className="text-[11px] text-text-muted text-center max-w-[140px] leading-tight">{desc}</p>}
    </motion.div>
  );
};

const LayerDivider = ({ delay = 0, color = '#FFE600' }) => (
  <motion.div
    initial={{ opacity: 0, scaleY: 0 }}
    whileInView={{ opacity: 1, scaleY: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay }}
    className="flex justify-center py-1 origin-top"
  >
    <div className="flex flex-col items-center gap-0.5">
      <div className="w-[2px] h-6" style={{ background: `linear-gradient(to bottom, ${color}50, ${color}15)` }} />
      <ArrowDown className="w-3.5 h-3.5" style={{ color: `${color}50` }} />
    </div>
  </motion.div>
);

// ─── Main Component ──────────────────────────────────────────────

const SystemOverviewSection = () => {
  const svgRef = useRef(null);
  const isInView = useInView(svgRef, { once: true, margin: '-80px' });

  return (
    <div className="px-1">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mb-10"
      >
        <h2 className="text-2xl font-bold text-text-primary mb-2">Complete System Overview</h2>
        <p className="text-text-secondary">
          Two entry points converging on a unified 18-agent brain querying 21 data sources, with 4D scoring and multi-format output
        </p>
      </motion.div>

      {/* ══════ DESKTOP DIAGRAM ══════ */}
      <div className="hidden lg:block" ref={svgRef}>
        <div className="relative" style={{ minHeight: '960px' }}>

          {/* SVG connection layer */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 1000 960"
            preserveAspectRatio="xMidYMid meet"
            fill="none"
          >
            <defs>
              <linearGradient id="sysGradChat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00B4D8" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="sysGradSearch" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFE600" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#00D4AA" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="sysGradConverge" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#FFE600" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="sysGradDown" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFE600" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#00B4D8" stopOpacity="0.15" />
              </linearGradient>
              <linearGradient id="sysGradOutput" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#00D4AA" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            {/* User → Chat (left fork) */}
            <motion.path
              d="M 500 60 Q 380 95 310 140"
              stroke="url(#sysGradChat)" strokeWidth={1.5}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            />
            {/* User → Search (right fork) */}
            <motion.path
              d="M 500 60 Q 620 95 690 140"
              stroke="url(#sysGradSearch)" strokeWidth={1.5}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            />

            {/* Chat → Master Agent */}
            <motion.path
              d="M 310 195 Q 330 240 370 275"
              stroke="#A78BFA40" strokeWidth={1.5}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7, ease: 'easeOut' }}
            />
            {/* Search → LangGraph */}
            <motion.path
              d="M 690 195 Q 670 240 630 275"
              stroke="#00D4AA40" strokeWidth={1.5}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.7, ease: 'easeOut' }}
            />

            {/* Master Agent → Unified Brain (left converge) */}
            <motion.path
              d="M 370 335 Q 420 375 500 400"
              stroke="url(#sysGradConverge)" strokeWidth={2}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.7, delay: 1.0, ease: 'easeOut' }}
            />
            {/* LangGraph → Unified Brain (right converge) */}
            <motion.path
              d="M 630 335 Q 580 375 500 400"
              stroke="url(#sysGradConverge)" strokeWidth={2}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.7, delay: 1.0, ease: 'easeOut' }}
            />

            {/* Unified Brain → 7 Worker Groups (fan-out) */}
            {WORKER_GROUPS.map((group, i) => {
              const x = 140 + i * 120;
              return (
                <motion.path
                  key={group.id}
                  d={`M 500 470 Q ${(500 + x) / 2} 505 ${x} 540`}
                  stroke={`${group.color}30`} strokeWidth={1.2}
                  initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.5 + i * 0.06, ease: 'easeOut' }}
                />
              );
            })}

            {/* Workers → Scoring (converge down) */}
            <motion.path
              d="M 500 610 L 500 650"
              stroke="url(#sysGradDown)" strokeWidth={2}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.4, delay: 2.1, ease: 'easeOut' }}
            />

            {/* Scoring → Refinement connector */}
            <motion.line
              x1="410" y1="695" x2="460" y2="695"
              stroke="#FBBF2440" strokeWidth={1.5}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.3, delay: 2.3 }}
            />
            {/* Refinement → Synthesis connector */}
            <motion.line
              x1="540" y1="695" x2="590" y2="695"
              stroke="#60A5FA40" strokeWidth={1.5}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.3, delay: 2.5 }}
            />

            {/* Scoring → Output */}
            <motion.path
              d="M 500 740 L 500 775"
              stroke="url(#sysGradOutput)" strokeWidth={1.5}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.3, delay: 2.7 }}
            />

            {/* Output → Persistence */}
            <motion.path
              d="M 500 850 L 500 880"
              stroke="#64748B25" strokeWidth={1}
              initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.3, delay: 3.1 }}
            />

            {/* ── Traveling data-flow dots ── */}
            {isInView && (
              <>
                {/* Chat path (cyan dot) */}
                <motion.circle
                  r={3.5} fill="#00B4D8"
                  animate={{
                    cx: [500, 380, 310, 330, 370, 420, 500],
                    cy: [60, 95, 140, 240, 275, 375, 400],
                    opacity: [0, 1, 1, 1, 1, 1, 0],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
                />
                {/* Search path (yellow dot) */}
                <motion.circle
                  r={3.5} fill="#FFE600"
                  animate={{
                    cx: [500, 620, 690, 670, 630, 580, 500],
                    cy: [60, 95, 140, 240, 275, 375, 400],
                    opacity: [0, 1, 1, 1, 1, 1, 0],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 3, delay: 3.5 }}
                />
                {/* Downward flow dot (teal) */}
                <motion.circle
                  r={3} fill="#00D4AA"
                  animate={{
                    cx: [500, 500, 500, 500],
                    cy: [470, 610, 740, 880],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 4, delay: 6 }}
                />
              </>
            )}
          </svg>

          {/* ── Positioned node layers ── */}

          {/* Layer 0: User */}
          <div className="flex justify-center pt-0 relative z-10">
            <DiagramNode icon={User} name="User" color="#94A3B8" size="md" delay={0.1} />
          </div>

          {/* Layer 1: Entry Points */}
          <div className="flex justify-center gap-48 mt-6 relative z-10">
            {ENTRY_NODES.map((node, i) => (
              <DiagramNode key={node.id} icon={node.icon} name={node.name} color={node.color} desc={node.desc} size="md" delay={0.3 + i * 0.1} />
            ))}
          </div>

          {/* Layer 2: Orchestrators */}
          <div className="flex justify-center gap-32 mt-6 relative z-10">
            {ORCHESTRATOR_NODES.map((node, i) => (
              <DiagramNode key={node.id} icon={node.icon} name={node.name} color={node.color} desc={node.desc} size="md" delay={0.6 + i * 0.1} />
            ))}
          </div>

          {/* Converge label */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
            className="flex justify-center mt-2 relative z-10"
          >
            <span className="text-[10px] font-mono text-text-muted bg-brand-darker px-3 py-1 rounded-full border border-white/[0.06]">
              converge into unified pipeline
            </span>
          </motion.div>

          {/* Layer 3: Unified Brain (large, glowing) */}
          <div className="flex justify-center mt-3 relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.0, type: 'spring', stiffness: 200 }}
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 30px rgba(255,230,0,0.06)',
                    '0 0 55px rgba(255,230,0,0.16)',
                    '0 0 30px rgba(255,230,0,0.06)',
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="w-28 h-28 rounded-2xl border-2 flex items-center justify-center bg-brand-darker"
                style={{ borderColor: '#FFE60050' }}
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFE60020' }}>
                  <Cpu className="w-8 h-8 text-brand-yellow" />
                </div>
              </motion.div>
              <p className="text-base font-bold text-brand-yellow mt-2">Unified Brain</p>
              <p className="text-xs text-text-muted">18 Agents &middot; 21 Sources &middot; asyncio.gather()</p>
            </motion.div>
          </div>

          {/* Layer 4: Worker Group Fan */}
          <div className="flex justify-between max-w-4xl mx-auto mt-6 px-2 relative z-10">
            {WORKER_GROUPS.map((group, i) => {
              const Icon = group.icon;
              const agentCount = EY_AGENT_GROUPS[group.id]?.agents?.length || 0;
              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 1.3 + i * 0.06 }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                    className="w-14 h-14 rounded-xl border flex items-center justify-center"
                    style={{ borderColor: `${group.color}40`, backgroundColor: `${group.color}08` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: group.color }} />
                  </motion.div>
                  <p className="text-xs font-semibold text-text-primary text-center">{group.name}</p>
                  <span
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded-md"
                    style={{ backgroundColor: `${group.color}15`, color: group.color }}
                  >
                    {agentCount} {agentCount === 1 ? 'agent' : 'agents'}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* 18 agents badge */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.9 }}
            className="flex justify-center mt-4 relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.05] text-xs text-text-muted">
              <div className="flex gap-0.5">
                {Array.from({ length: 18 }).map((_, j) => (
                  <motion.div
                    key={j}
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 1.5, delay: j * 0.08, repeat: Infinity }}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: ['#FFE600', '#00D4AA', '#00B4D8', '#A78BFA', '#F472B6', '#60A5FA'][j % 6] }}
                  />
                ))}
              </div>
              <span>18 agents querying 21 data sources in parallel</span>
            </div>
          </motion.div>

          {/* Layer 5: Scoring Pipeline (horizontal chain) */}
          <div className="flex justify-center items-center gap-4 mt-8 relative z-10">
            {SCORING_NODES.map((node, i) => (
              <React.Fragment key={node.id}>
                <DiagramNode icon={node.icon} name={node.name} color={node.color} desc={node.desc} size="sm" delay={2.0 + i * 0.15} />
                {i < SCORING_NODES.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 2.2 + i * 0.15 }}
                    className="mt-[-28px]"
                  >
                    <motion.div
                      animate={{ x: [0, 6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5 text-text-muted/40" />
                    </motion.div>
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Layer 6: Output */}
          <div className="flex justify-center gap-14 mt-8 relative z-10">
            {OUTPUT_NODES.map((node, i) => (
              <DiagramNode key={node.id} icon={node.icon} name={node.name} color={node.color} desc={node.desc} size="sm" delay={2.6 + i * 0.08} />
            ))}
          </div>

          {/* Layer 7: Persistence (muted) */}
          <div className="flex justify-center gap-10 mt-6 relative z-10">
            {PERSISTENCE_NODES.map((node, i) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.55 }}
                viewport={{ once: true }}
                transition={{ delay: 3.0 + i * 0.08 }}
                className="flex flex-col items-center gap-1.5"
              >
                <div className="w-12 h-12 rounded-lg border border-white/[0.06] flex items-center justify-center bg-white/[0.02]">
                  <node.icon className="w-5 h-5 text-text-muted" />
                </div>
                <p className="text-xs text-text-muted">{node.name}</p>
                <p className="text-[10px] text-text-muted/60">{node.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════ MOBILE / TABLET LAYOUT ══════ */}
      <div className="lg:hidden space-y-3">
        {MOBILE_LAYERS.map((layer, i) => {
          const Icon = layer.icon;
          return (
            <React.Fragment key={layer.title}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className={`flex items-center gap-4 p-4 rounded-xl bg-brand-darker border ${
                  layer.highlight ? 'border-brand-yellow/30' : 'border-brand-border'
                }`}
              >
                {/* Step number */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: `${layer.color}20`, color: layer.color }}
                >
                  {i + 1}
                </div>
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${layer.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: layer.color }} />
                </div>
                {/* Text */}
                <div className="min-w-0">
                  <p className={`font-semibold ${layer.highlight ? 'text-brand-yellow' : 'text-text-primary'}`}>
                    {layer.title}
                  </p>
                  <p className="text-sm text-text-muted">{layer.desc}</p>
                </div>
              </motion.div>

              {i < MOBILE_LAYERS.length - 1 && (
                <div className="flex justify-center">
                  <ArrowDown className="w-4 h-4 text-text-muted/40" />
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Mobile worker groups summary */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]"
        >
          <p className="text-xs font-semibold text-text-secondary mb-3">7 Worker Agent Groups</p>
          <div className="grid grid-cols-4 gap-3">
            {WORKER_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.id} className="flex flex-col items-center gap-1">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${group.color}12` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: group.color }} />
                  </div>
                  <p className="text-[10px] text-text-muted text-center leading-tight">{group.name}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* ══════ BOTTOM LEGEND ══════ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex flex-wrap justify-center gap-6"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-[2px] rounded-full bg-[#00B4D8]" />
          <span className="text-xs text-text-muted">Chat path</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-[2px] rounded-full bg-[#FFE600]" />
          <span className="text-xs text-text-muted">Search path</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-[2px] rounded-full bg-[#00D4AA]" />
          <span className="text-xs text-text-muted">Unified pipeline</span>
        </div>
      </motion.div>
    </div>
  );
};

export default SystemOverviewSection;
