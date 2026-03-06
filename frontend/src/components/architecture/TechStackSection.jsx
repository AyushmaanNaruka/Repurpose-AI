import React from 'react';
import { motion } from 'framer-motion';

const TECH_LAYERS = [
  {
    title: 'Frontend',
    color: '#00B4D8',
    items: [
      { name: 'React 19', note: 'UI framework' },
      { name: 'Vite 7', note: 'Build tool' },
      { name: 'Tailwind CSS', note: 'Utility-first styling' },
      { name: 'Zustand', note: 'State management' },
      { name: 'Framer Motion', note: 'Animations' },
      { name: 'Recharts', note: 'Data visualization' },
    ],
  },
  {
    title: 'Backend',
    color: '#00D4AA',
    items: [
      { name: 'FastAPI', note: 'Async web framework' },
      { name: 'LangGraph', note: 'Agent orchestration' },
      { name: 'Python 3.10+', note: 'Runtime' },
      { name: 'Pydantic', note: 'Data validation' },
      { name: 'WebSocket', note: 'Real-time updates' },
      { name: 'Jinja2', note: 'PDF templates' },
    ],
  },
  {
    title: 'AI / ML',
    color: '#A78BFA',
    items: [
      { name: 'Google Gemini', note: 'Primary LLM' },
      { name: 'Ollama', note: 'Local LLM fallback' },
      { name: 'ChromaDB', note: 'Vector store (RAG)' },
      { name: 'Sentence Transformers', note: 'Embeddings' },
    ],
  },
  {
    title: 'Data Sources (21)',
    color: '#FFE600',
    items: [
      { name: 'PubMed', note: 'Literature' },
      { name: 'Semantic Scholar', note: 'Citation analysis' },
      { name: 'Europe PMC', note: 'Epidemiology' },
      { name: 'ClinicalTrials.gov', note: 'Trial registry' },
      { name: 'OpenFDA', note: 'Drug safety' },
      { name: 'DailyMed', note: 'Drug labels' },
      { name: 'FDA Orange Book', note: 'Patents & exclusivity' },
      { name: 'RxNorm', note: 'Drug normalization' },
      { name: 'OpenTargets', note: 'Target-disease' },
      { name: 'ChEMBL', note: 'Bioactivity' },
      { name: 'KEGG', note: 'Pathways' },
      { name: 'UniProt', note: 'Proteins' },
      { name: 'DrugBank', note: 'Drug database' },
      { name: 'IQVIA Market Data', note: 'Market sizing' },
      { name: 'WHO GHO', note: 'Disease burden' },
      { name: 'Wikidata SPARQL', note: 'Prevalence data' },
      { name: 'WHO Essential Meds', note: 'Global priorities' },
      { name: 'EXIM Trade', note: 'Import/export' },
      { name: 'USPTO PatentsView', note: 'Patent landscape' },
      { name: 'Web Intelligence', note: 'Web search' },
      { name: 'Internal R&D', note: 'ChromaDB RAG' },
    ],
  },
  {
    title: 'Infrastructure',
    color: '#F472B6',
    items: [
      { name: 'Playwright', note: 'PDF generation' },
      { name: 'Axios', note: 'HTTP client' },
      { name: 'JSON Filesystem', note: 'Data persistence' },
      { name: 'OpenPyXL', note: 'Excel export' },
    ],
  },
];

const TechStackSection = () => {
  return (
    <div className="px-1">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-text-primary mb-2">Technology Stack</h2>
        <p className="text-text-secondary">
          Built with modern, production-grade tools across every layer
        </p>
      </motion.div>

      {/* Tech layers */}
      <div className="space-y-6">
        {TECH_LAYERS.map((layer, i) => (
          <motion.div
            key={layer.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            {/* Layer label */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: layer.color }} />
              <h3 className="font-semibold text-text-primary text-sm">{layer.title}</h3>
              <div className="flex-1 h-px bg-brand-border" />
            </div>

            {/* Tech items */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {layer.items.map((item, j) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + j * 0.03 }}
                  whileHover={{ scale: 1.03, borderColor: `${layer.color}40` }}
                  className="p-3 rounded-lg bg-brand-darker border border-brand-border cursor-default transition-colors"
                >
                  <p className="text-sm font-medium text-text-primary">{item.name}</p>
                  <p className="text-xs text-text-muted mt-0.5">{item.note}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer badge */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 text-center"
      >
        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/[0.02] border border-white/[0.06]">
          <span className="text-sm text-text-secondary">Built for</span>
          <span className="text-sm font-bold text-brand-yellow">EY Techathon 6.0</span>
          <span className="text-text-muted">|</span>
          <span className="text-sm text-text-secondary">Repurpose.AI v3.3</span>
        </div>
      </motion.div>
    </div>
  );
};

export default TechStackSection;
