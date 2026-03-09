import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  GitCompare, X, Plus, Search, ArrowRight, Crown,
  TrendingUp, Target, Shield, Beaker, Sparkles, AlertTriangle,
  Minus, Loader2, AlertCircle, ChevronDown, ChevronUp,
  BarChart3, Layers, Zap, FlaskConical,
} from 'lucide-react';
import {
  RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import useAppStore from '../store';
import { formatDrugName, getConfidenceLevel } from '../utils/formatters';
import { ROUTES, DIMENSION_CONFIG } from '../utils/constants';
import { cn } from '../utils/helpers';
import Card from '../components/common/Card';
import { compareDrugs } from '../services/api';

const DRUG_COLORS = ['#FFE600', '#00D4AA', '#00B4D8'];

const DIMENSION_ICONS = {
  scientific_evidence: Beaker,
  market_opportunity: TrendingUp,
  competitive_landscape: Shield,
  development_feasibility: Target,
};

const DIMENSION_COLORS = {
  scientific_evidence: '#00D4E8',
  market_opportunity: '#10B981',
  competitive_landscape: '#FBBF24',
  development_feasibility: '#8B5CF6',
};

const Compare = () => {
  const navigate = useNavigate();
  const { searchHistory } = useAppStore();
  const [selectedDrugs, setSelectedDrugs] = useState([]);
  const [showSelector, setShowSelector] = useState(false);
  const [selectorSearch, setSelectorSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [comparisonResult, setComparisonResult] = useState(null);
  const [expandedIndication, setExpandedIndication] = useState(null);

  const availableDrugs = useMemo(() => {
    const selected = new Set(selectedDrugs.map(d => d.drugName.toLowerCase()));
    let drugs = (searchHistory || []).filter(s => !selected.has(s.drugName.toLowerCase()));
    if (selectorSearch) {
      const q = selectorSearch.toLowerCase();
      drugs = drugs.filter(d => d.drugName.toLowerCase().includes(q));
    }
    return drugs;
  }, [searchHistory, selectedDrugs, selectorSearch]);

  const addDrug = (drug) => {
    if (selectedDrugs.length < 3) {
      setSelectedDrugs(prev => [...prev, drug]);
      setShowSelector(false);
      setSelectorSearch('');
    }
  };

  const removeDrug = (index) => {
    setSelectedDrugs(prev => prev.filter((_, i) => i !== index));
  };

  const canCompare = selectedDrugs.length >= 2;

  useEffect(() => {
    if (!canCompare) {
      setComparisonResult(null);
      setError(null);
      return;
    }

    let cancelled = false;

    const fetchComparison = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const drugNames = selectedDrugs.map(d => d.drugName);
        const data = await compareDrugs(drugNames);

        if (cancelled) return;

        const drugs = data.drugs.map(drug => ({
          name: formatDrugName(drug.drug_name),
          drugName: drug.drug_name,
          opportunities: drug.indication_count,
          evidenceCount: drug.evidence_count,
          cached: drug.cached,
          hasScores: drug.scores.overall > 0,
          scores: drug.scores,
          evidence_by_source: drug.evidence_by_source || {},
          top_indications: drug.top_indications || [],
        }));

        setComparisonResult({
          drugs,
          overlapping_indications: data.overlapping_indications || [],
          unique_indications: data.unique_indications || {},
          indication_scores: data.indication_scores || {},
          dimension_leaders: data.dimension_leaders || {},
          comparison_summary: data.comparison_summary || '',
        });
      } catch (err) {
        if (cancelled) return;
        console.error('Comparison error:', err);
        setError(err.message || 'Failed to fetch comparison data');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchComparison();

    return () => { cancelled = true; };
  }, [selectedDrugs, canCompare]);

  const hasMissingData = comparisonResult?.drugs?.some(d => !d.cached);

  // Build radar data for multi-drug overlay
  const radarData = useMemo(() => {
    if (!comparisonResult) return [];
    const dims = [
      { key: 'scientific_evidence', label: 'Scientific' },
      { key: 'market_opportunity', label: 'Market' },
      { key: 'competitive_landscape', label: 'Competition' },
      { key: 'development_feasibility', label: 'Feasibility' },
    ];
    return dims.map(d => {
      const point = { dimension: d.label, fullMark: 100 };
      comparisonResult.drugs.forEach(drug => {
        point[drug.name] = drug.scores[d.key] || 0;
      });
      return point;
    });
  }, [comparisonResult]);

  // Build evidence source chart data
  const evidenceChartData = useMemo(() => {
    if (!comparisonResult) return [];
    const allSources = new Set();
    comparisonResult.drugs.forEach(d => {
      Object.keys(d.evidence_by_source).forEach(s => allSources.add(s));
    });
    return Array.from(allSources)
      .map(source => {
        const point = { source: source.replace(/_/g, ' ') };
        let total = 0;
        comparisonResult.drugs.forEach(drug => {
          const val = drug.evidence_by_source[source] || 0;
          point[drug.name] = val;
          total += val;
        });
        point._total = total;
        return point;
      })
      .sort((a, b) => b._total - a._total)
      .slice(0, 10);
  }, [comparisonResult]);

  const CustomRadarTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-brand-slate border border-brand-border rounded-lg px-3 py-2 shadow-lg">
          <p className="text-xs font-semibold text-text-primary mb-1">{payload[0]?.payload?.dimension}</p>
          {payload.map((p, i) => (
            <p key={i} className="text-xs" style={{ color: p.color }}>
              {p.name}: {p.value?.toFixed(1)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const ChartTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-brand-slate border border-brand-border rounded-lg px-3 py-2 shadow-lg">
          <p className="text-xs font-semibold text-text-primary mb-1 capitalize">{label}</p>
          {payload.map((p, i) => (
            <p key={i} className="text-xs" style={{ color: p.fill }}>
              {p.name}: {p.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-brand-yellow/10 rounded-xl flex items-center justify-center">
            <GitCompare className="w-5 h-5 text-brand-yellow" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Drug Comparison</h1>
            <p className="text-sm text-text-secondary">Compare up to 3 drugs side-by-side across all dimensions</p>
          </div>
        </div>
      </motion.div>

      {/* Drug Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[0, 1, 2].map((slot) => {
          const drug = selectedDrugs[slot];
          return (
            <motion.div
              key={slot}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: slot * 0.05 }}
            >
              {drug ? (
                <Card className="p-4 border-brand-yellow/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm',
                        slot === 0 ? 'bg-brand-yellow/20 text-brand-yellow' :
                        slot === 1 ? 'bg-brand-teal/20 text-brand-teal' :
                        'bg-info/20 text-info'
                      )}>
                        {String.fromCharCode(65 + slot)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text-primary">{formatDrugName(drug.drugName)}</p>
                        <p className="text-xs text-text-muted">{drug.opportunityCount || 0} opportunities</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeDrug(slot)}
                      className="p-1.5 text-text-muted hover:text-error hover:bg-error/10 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              ) : (
                <button
                  onClick={() => setShowSelector(true)}
                  disabled={selectedDrugs.length >= 3}
                  className={cn(
                    'w-full p-4 rounded-xl border-2 border-dashed transition-colors flex items-center justify-center gap-2',
                    selectedDrugs.length < 3
                      ? 'border-brand-border hover:border-brand-yellow/50 hover:bg-brand-yellow/5 text-text-muted hover:text-text-primary cursor-pointer'
                      : 'border-brand-border/30 text-text-muted/30 cursor-not-allowed'
                  )}
                >
                  <Plus className="w-4 h-4" />
                  <span className="text-sm font-medium">Add Drug {String.fromCharCode(65 + slot)}</span>
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Drug selector dropdown */}
      <AnimatePresence>
        {showSelector && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
          >
            <Card className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Search className="w-4 h-4 text-text-muted" />
                <input
                  value={selectorSearch}
                  onChange={(e) => setSelectorSearch(e.target.value)}
                  placeholder="Search from your history..."
                  className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
                  autoFocus
                />
                <button onClick={() => { setShowSelector(false); setSelectorSearch(''); }} className="text-text-muted hover:text-text-primary">
                  <X className="w-4 h-4" />
                </button>
              </div>
              {availableDrugs.length === 0 ? (
                <p className="text-sm text-text-muted text-center py-4">
                  {searchHistory?.length ? 'No matching drugs found' : 'No search history yet — analyze a drug first'}
                </p>
              ) : (
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {availableDrugs.slice(0, 10).map((drug, i) => (
                    <button
                      key={i}
                      onClick={() => addDrug(drug)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-brand-yellow/5 text-left transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-brand-yellow" />
                      <div>
                        <p className="text-sm font-medium text-text-primary">{formatDrugName(drug.drugName)}</p>
                        <p className="text-xs text-text-muted">{drug.opportunityCount || 0} opportunities</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading State */}
      {isLoading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card className="p-12 text-center">
            <Loader2 className="w-12 h-12 text-brand-yellow animate-spin mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">Comparing Drugs...</h3>
            <p className="text-sm text-text-muted">
              Analyzing scores, evidence, and indications across all dimensions
            </p>
          </Card>
        </motion.div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Card className="p-6 border-error/30">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-error flex-shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-error mb-1">Comparison Failed</h3>
                <p className="text-xs text-text-muted">{error}</p>
                <p className="text-xs text-text-muted mt-2">
                  Make sure all selected drugs have been analyzed from the Search page first.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* ============ COMPARISON RESULTS ============ */}
      {!isLoading && !error && canCompare && comparisonResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {hasMissingData && (
            <div className="flex items-center gap-3 p-3 bg-warning/10 border border-warning/20 rounded-xl">
              <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />
              <p className="text-xs text-warning">
                Some drugs don't have cached results. Analyze them from the Search page first for complete comparison data.
              </p>
            </div>
          )}

          {/* === Section 1: Score Overview + Radar === */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Overall Score Bars */}
            <Card className="p-6">
              <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase mb-4">
                Overall Composite Scores
              </h3>
              <div className="space-y-4">
                {comparisonResult.drugs
                  .slice()
                  .sort((a, b) => (b.scores.overall || 0) - (a.scores.overall || 0))
                  .map((drug, sortedIdx) => {
                    const origIdx = comparisonResult.drugs.indexOf(drug);
                    const score = drug.scores.overall || 0;
                    const color = DRUG_COLORS[origIdx] || DRUG_COLORS[0];
                    const isWinner = sortedIdx === 0 && score > 0;
                    return (
                      <div key={origIdx}>
                        <div className="flex items-center gap-2 mb-1.5">
                          {isWinner && <Crown className="w-4 h-4 text-brand-yellow" />}
                          <span className="text-sm font-medium text-text-primary truncate">{drug.name}</span>
                          <span className="ml-auto text-sm font-bold font-mono" style={{ color }}>
                            {score.toFixed(1)}
                          </span>
                        </div>
                        <div className="h-3 bg-brand-darker rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${score}%` }}
                            transition={{ duration: 0.8, delay: sortedIdx * 0.1 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: color }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Quick stats below bars */}
              <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-brand-border/30">
                {comparisonResult.drugs.map((drug, i) => {
                  const confLevel = getConfidenceLevel(drug.scores.overall || 0);
                  return (
                    <div key={i} className="text-center">
                      <p className="text-lg font-bold font-mono" style={{ color: DRUG_COLORS[i] }}>{drug.opportunities}</p>
                      <p className="text-[10px] text-text-muted">Opportunities</p>
                      <span className="inline-block mt-1 text-[10px] font-medium px-2 py-0.5 rounded-full" style={{
                        backgroundColor: `${confLevel.color}15`,
                        color: confLevel.color,
                      }}>
                        {confLevel.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Multi-Drug Radar Overlay */}
            <Card className="p-6">
              <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase mb-4">
                Dimension Radar Overlay
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsRadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#243044" />
                    <PolarAngleAxis dataKey="dimension" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 10 }} />
                    {comparisonResult.drugs.map((drug, i) => (
                      <Radar
                        key={drug.name}
                        name={drug.name}
                        dataKey={drug.name}
                        stroke={DRUG_COLORS[i]}
                        fill={DRUG_COLORS[i]}
                        fillOpacity={0.12}
                        strokeWidth={2}
                      />
                    ))}
                    <Tooltip content={<CustomRadarTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '12px' }}
                      formatter={(value) => <span style={{ color: '#cbd5e1' }}>{value}</span>}
                    />
                  </RechartsRadarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* === Section 2: Dimension Leaders === */}
          <Card className="p-6">
            <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase mb-4">
              Dimension Leaders — Who Wins Where?
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(DIMENSION_CONFIG).map(([key, config]) => {
                const Icon = DIMENSION_ICONS[key] || Target;
                const dimColor = DIMENSION_COLORS[key];
                const leaderName = comparisonResult.dimension_leaders[key];
                const leaderDrug = comparisonResult.drugs.find(d => d.drugName === leaderName);
                const leaderIdx = comparisonResult.drugs.indexOf(leaderDrug);
                const leaderScore = leaderDrug ? leaderDrug.scores[key] || 0 : 0;

                return (
                  <div key={key} className="p-4 rounded-xl bg-brand-darker border border-brand-border/30 relative overflow-hidden">
                    {/* Subtle glow */}
                    <div className="absolute top-0 right-0 w-16 h-16 rounded-full opacity-10 blur-xl" style={{ backgroundColor: dimColor }} />

                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-4 h-4" style={{ color: dimColor }} />
                      <span className="text-xs font-semibold text-text-primary">{config.shortLabel}</span>
                      <span className="text-[10px] text-text-muted ml-auto">{Math.round(config.weight * 100)}%</span>
                    </div>

                    {leaderDrug ? (
                      <>
                        <div className="flex items-center gap-1.5 mb-2">
                          <Crown className="w-3.5 h-3.5" style={{ color: DRUG_COLORS[leaderIdx] || '#FFE600' }} />
                          <span className="text-sm font-bold" style={{ color: DRUG_COLORS[leaderIdx] || '#FFE600' }}>
                            {leaderDrug.name}
                          </span>
                        </div>
                        <p className="text-2xl font-bold font-mono mb-3" style={{ color: dimColor }}>{Math.round(leaderScore)}</p>
                      </>
                    ) : (
                      <p className="text-xs text-text-muted mb-3">No data</p>
                    )}

                    {/* Mini bars for all drugs */}
                    <div className="space-y-1.5">
                      {comparisonResult.drugs.map((drug, i) => {
                        const dimScore = drug.scores[key] || 0;
                        return (
                          <div key={i}>
                            <div className="flex items-center justify-between text-[10px] mb-0.5">
                              <span className="text-text-muted truncate max-w-[70px]">{drug.name}</span>
                              <span className="font-mono" style={{ color: DRUG_COLORS[i] }}>{Math.round(dimScore)}</span>
                            </div>
                            <div className="h-1 bg-brand-dark rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${dimScore}%` }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="h-full rounded-full"
                                style={{ backgroundColor: DRUG_COLORS[i] }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* === Section 3: Head-to-Head Indication Matrix === */}
          {comparisonResult.overlapping_indications.length > 0 && Object.keys(comparisonResult.indication_scores).length > 0 && (
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-4 h-4 text-brand-yellow" />
                <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase">
                  Head-to-Head: Overlapping Indications ({comparisonResult.overlapping_indications.length})
                </h3>
              </div>
              <p className="text-sm text-text-secondary mb-4">
                Score comparison for therapeutic areas where multiple drugs show potential
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-brand-border/30">
                      <th className="text-left py-3 px-3 text-xs font-semibold text-text-muted">Indication</th>
                      {comparisonResult.drugs.map((drug, i) => (
                        <th key={i} className="text-center py-3 px-3 text-xs font-semibold" style={{ color: DRUG_COLORS[i] }}>
                          {drug.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonResult.overlapping_indications.map((ind, idx) => {
                      const scores = comparisonResult.indication_scores[ind] || {};
                      const scoreValues = comparisonResult.drugs.map(d => scores[d.drugName] || 0);
                      const maxScore = Math.max(...scoreValues);

                      return (
                        <tr key={idx} className="border-b border-brand-border/10 hover:bg-brand-darker/50 transition-colors">
                          <td className="py-3 px-3 text-text-primary capitalize font-medium">{ind}</td>
                          {comparisonResult.drugs.map((drug, i) => {
                            const score = scores[drug.drugName] || 0;
                            const isMax = score === maxScore && score > 0;
                            return (
                              <td key={i} className="text-center py-3 px-3">
                                <div className="inline-flex items-center gap-1.5">
                                  <span
                                    className={cn(
                                      'font-mono font-bold text-sm px-2 py-1 rounded-lg',
                                      isMax ? 'bg-brand-yellow/15' : 'bg-brand-darker'
                                    )}
                                    style={{ color: isMax ? '#FFE600' : DRUG_COLORS[i] }}
                                  >
                                    {score.toFixed(1)}
                                  </span>
                                  {isMax && <Crown className="w-3 h-3 text-brand-yellow" />}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* === Section 4: Top Indications Per Drug === */}
          {comparisonResult.drugs.some(d => d.top_indications.length > 0) && (
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-4 h-4 text-brand-yellow" />
                <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase">
                  Top Repurposing Opportunities Per Drug
                </h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {comparisonResult.drugs.map((drug, i) => (
                  <div key={i}>
                    <p className="text-sm font-semibold mb-3" style={{ color: DRUG_COLORS[i] }}>{drug.name}</p>
                    <div className="space-y-3">
                      {drug.top_indications.length === 0 ? (
                        <p className="text-xs text-text-muted py-4 text-center">No scored indications</p>
                      ) : (
                        drug.top_indications.map((ind, j) => {
                          const isExpanded = expandedIndication === `${drug.drugName}-${j}`;
                          return (
                            <div key={j} className="p-3 rounded-lg bg-brand-darker border border-brand-border/20">
                              <button
                                onClick={() => setExpandedIndication(isExpanded ? null : `${drug.drugName}-${j}`)}
                                className="w-full text-left"
                              >
                                <div className="flex items-center justify-between mb-1.5">
                                  <span className="text-xs font-medium text-text-primary truncate max-w-[180px]">{ind.indication}</span>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-sm font-bold font-mono" style={{ color: DRUG_COLORS[i] }}>
                                      {ind.overall_score.toFixed(1)}
                                    </span>
                                    {isExpanded ? <ChevronUp className="w-3 h-3 text-text-muted" /> : <ChevronDown className="w-3 h-3 text-text-muted" />}
                                  </div>
                                </div>
                                <div className="h-1.5 bg-brand-dark rounded-full overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${ind.overall_score}%` }}
                                    transition={{ duration: 0.5 }}
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: DRUG_COLORS[i] }}
                                  />
                                </div>
                              </button>

                              <AnimatePresence>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-3 pt-3 border-t border-brand-border/20"
                                  >
                                    <div className="grid grid-cols-2 gap-2">
                                      {[
                                        { label: 'Scientific', val: ind.scientific, color: DIMENSION_COLORS.scientific_evidence },
                                        { label: 'Market', val: ind.market, color: DIMENSION_COLORS.market_opportunity },
                                        { label: 'Competition', val: ind.competitive, color: DIMENSION_COLORS.competitive_landscape },
                                        { label: 'Feasibility', val: ind.feasibility, color: DIMENSION_COLORS.development_feasibility },
                                      ].map(dim => (
                                        <div key={dim.label}>
                                          <div className="flex items-center justify-between text-[10px] mb-0.5">
                                            <span className="text-text-muted">{dim.label}</span>
                                            <span className="font-mono font-medium" style={{ color: dim.color }}>{Math.round(dim.val)}</span>
                                          </div>
                                          <div className="h-1 bg-brand-dark rounded-full overflow-hidden">
                                            <div className="h-full rounded-full" style={{ width: `${dim.val}%`, backgroundColor: dim.color }} />
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                    <p className="text-[10px] text-text-muted mt-2">
                                      {ind.evidence_count} evidence items
                                    </p>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* === Section 5: Evidence Source Breakdown === */}
          {evidenceChartData.length > 0 && (
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-brand-yellow" />
                <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase">
                  Evidence Source Breakdown
                </h3>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={evidenceChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a2332" />
                    <XAxis
                      dataKey="source"
                      tick={{ fill: '#94a3b8', fontSize: 10 }}
                      axisLine={{ stroke: '#1a2332' }}
                      interval={0}
                      angle={-30}
                      textAnchor="end"
                      height={60}
                    />
                    <YAxis
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      axisLine={{ stroke: '#1a2332' }}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    {comparisonResult.drugs.map((drug, i) => (
                      <Bar
                        key={drug.name}
                        dataKey={drug.name}
                        fill={DRUG_COLORS[i]}
                        radius={[3, 3, 0, 0]}
                        maxBarSize={28}
                      />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          )}

          {/* === Section 6: Unique Indications === */}
          {Object.keys(comparisonResult.unique_indications).length > 0 && (
            <Card className="p-6">
              <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase mb-4">
                Unique Indications
              </h3>
              <p className="text-sm text-text-secondary mb-4">
                Therapeutic areas exclusive to each drug
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {comparisonResult.drugs.map((drug, i) => {
                  const unique = comparisonResult.unique_indications[drug.drugName] || [];
                  return (
                    <div key={i} className="p-4 rounded-xl bg-brand-darker border border-brand-border/30">
                      <p className="text-sm font-semibold mb-3" style={{ color: DRUG_COLORS[i] }}>
                        {drug.name} <span className="text-text-muted font-normal">({unique.length})</span>
                      </p>
                      {unique.length === 0 ? (
                        <p className="text-xs text-text-muted">No unique indications</p>
                      ) : (
                        <div className="space-y-1.5 max-h-40 overflow-y-auto">
                          {unique.slice(0, 10).map((ind, j) => (
                            <div key={j} className="flex items-center gap-2 text-xs text-text-secondary">
                              <Minus className="w-3 h-3 flex-shrink-0" style={{ color: DRUG_COLORS[i] }} />
                              <span className="truncate">{ind}</span>
                            </div>
                          ))}
                          {unique.length > 10 && (
                            <p className="text-xs text-text-muted mt-2">+{unique.length - 10} more</p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {/* === Section 7: Strategic Summary === */}
          {comparisonResult.comparison_summary && (
            <Card className="p-6 bg-gradient-to-br from-brand-yellow/5 to-brand-teal/5 border-brand-yellow/20">
              <div className="flex items-center gap-2 mb-3">
                <FlaskConical className="w-4 h-4 text-brand-yellow" />
                <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase">
                  Strategic Comparison Summary
                </h3>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {comparisonResult.comparison_summary}
              </p>
            </Card>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-center gap-3">
            {comparisonResult.drugs.map((drug, i) => (
              <button
                key={i}
                onClick={() => navigate(`${ROUTES.RESULTS}/${encodeURIComponent(drug.drugName)}`)}
                className="flex items-center gap-2 px-4 py-2 bg-brand-darker border border-brand-border rounded-lg text-sm text-text-secondary hover:text-text-primary hover:border-brand-yellow/50 transition-colors"
              >
                View {drug.name} Results <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Empty state */}
      {!canCompare && !isLoading && (
        <Card className="p-12 text-center">
          <GitCompare className="w-12 h-12 text-text-muted/30 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">Select Drugs to Compare</h3>
          <p className="text-sm text-text-muted max-w-md mx-auto">
            Choose 2 or 3 drugs from your search history to see a side-by-side comparison of their repurposing potential across all 4 scoring dimensions.
          </p>
          {(!searchHistory || searchHistory.length < 2) && (
            <button
              onClick={() => navigate(ROUTES.SEARCH)}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-brand-yellow/10 text-brand-yellow rounded-lg text-sm font-medium hover:bg-brand-yellow/20 transition-colors"
            >
              <Search className="w-4 h-4" /> Analyze drugs first
            </button>
          )}
        </Card>
      )}
    </div>
  );
};

export default Compare;
