import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { Network } from 'lucide-react';
import Card from '../common/Card';
import GraphCanvas from './graph/GraphCanvas';
import GraphControls from './graph/GraphControls';
import GraphFilters from './graph/GraphFilters';
import GraphStats from './graph/GraphStats';
import GraphNodeDetail from './graph/GraphNodeDetail';
import GraphLegend from './graph/GraphLegend';
import {
  buildGraphData,
  computeGraphStats,
  computeHighlights,
  getConfidenceColor,
} from './graph/graphUtils';

const EvidenceGraph = ({ drugName = 'Drug', opportunities = [], allEvidence = [] }) => {
  // ─── State ───
  const [selectedNode, setSelectedNode] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSourceTypes, setActiveSourceTypes] = useState(new Set(['all']));
  const [scoreRange, setScoreRange] = useState([0, 100]);
  const [colorMode, setColorMode] = useState('byScore');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [detailNode, setDetailNode] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [pinnedNodes, setPinnedNodes] = useState(new Set());
  const [hiddenNodes, setHiddenNodes] = useState(new Set());

  // ─── Refs ───
  const containerRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const fgRef = useRef(null);

  // ─── Filters ───
  const filters = useMemo(() => ({
    searchQuery,
    activeSourceTypes,
    scoreRange,
    minEvidenceCount: 0,
  }), [searchQuery, activeSourceTypes, scoreRange]);

  // ─── Graph Data ───
  const graphData = useMemo(() => {
    const data = buildGraphData(drugName, opportunities, allEvidence, filters);
    // Remove hidden nodes
    if (hiddenNodes.size > 0) {
      data.nodes = data.nodes.filter(n => !hiddenNodes.has(n.id));
      const nodeIds = new Set(data.nodes.map(n => n.id));
      data.links = data.links.filter(l => {
        const sId = l.source?.id || l.source;
        const tId = l.target?.id || l.target;
        return nodeIds.has(sId) && nodeIds.has(tId);
      });
    }
    return data;
  }, [drugName, opportunities, allEvidence, filters, hiddenNodes]);

  // ─── Stats ───
  const stats = useMemo(() => computeGraphStats(graphData), [graphData]);

  // ─── Highlights ───
  const { highlightNodes, highlightLinks } = useMemo(
    () => computeHighlights(selectedNode, graphData),
    [selectedNode, graphData]
  );

  // ─── Node counts for legend ───
  const nodeTypeCounts = useMemo(() => ({
    drug: 1,
    indication: graphData.nodes.filter(n => n.type === 'indication').length,
    evidence: graphData.nodes.filter(n => n.type === 'evidence').length,
  }), [graphData]);

  // ─── Total nodes for filter display ───
  const totalNodeCount = useMemo(() => {
    return 1 + opportunities.length; // rough total
  }, [opportunities]);

  // ─── Handlers ───
  const handleNodeClick = useCallback((node) => {
    if (!node) return;
    setContextMenu(null);

    if (node.type === 'drug') {
      setSelectedNode(null);
      setDetailNode(null);
      return;
    }

    // Toggle selection
    if (selectedNode === node.id) {
      setSelectedNode(null);
      setDetailNode(null);
    } else {
      setSelectedNode(node.id);
      setDetailNode(node);

      // If clicking evidence, also highlight parent indication
      if (node.type === 'evidence' && node.indicationNodeId) {
        setSelectedNode(node.indicationNodeId);
        // Find parent indication node for detail
        const parentNode = graphData.nodes.find(n => n.id === node.indicationNodeId);
        if (parentNode) {
          setDetailNode(node); // show evidence detail
        }
      }
    }
  }, [selectedNode, graphData]);

  const handleNodeHover = useCallback((node) => {
    setHoveredNode(node?.id || null);
    // Change cursor
    if (canvasContainerRef.current) {
      const canvas = canvasContainerRef.current.querySelector('canvas');
      if (canvas) canvas.style.cursor = node ? 'pointer' : 'grab';
    }
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelectedNode(null);
    setDetailNode(null);
    setContextMenu(null);
  }, []);

  const handleNodeRightClick = useCallback((node, event) => {
    if (!node || node.type === 'drug') return;
    event.preventDefault();
    setContextMenu({
      x: event.clientX,
      y: event.clientY,
      node,
    });
  }, []);

  const handleToggleSource = useCallback((sourceKey) => {
    setActiveSourceTypes(prev => {
      const next = new Set(prev);
      if (sourceKey === 'all') {
        return new Set(['all']);
      }
      next.delete('all');
      if (next.has(sourceKey)) {
        next.delete(sourceKey);
      } else {
        next.add(sourceKey);
      }
      if (next.size === 0) return new Set(['all']);
      return next;
    });
  }, []);

  const handleCloseDetail = useCallback(() => {
    setDetailNode(null);
    setSelectedNode(null);
  }, []);

  // ─── Context Menu Actions ───
  const handlePinNode = useCallback((node) => {
    if (!node || !fgRef.current) return;
    setPinnedNodes(prev => {
      const next = new Set(prev);
      if (next.has(node.id)) {
        next.delete(node.id);
        // Unpin
        node.fx = undefined;
        node.fy = undefined;
      } else {
        next.add(node.id);
        node.fx = node.x;
        node.fy = node.y;
      }
      return next;
    });
    setContextMenu(null);
  }, []);

  const handleFocusNeighbors = useCallback((node) => {
    if (!node || !fgRef.current) return;
    // Find neighbor nodes
    const neighborIds = new Set();
    neighborIds.add(node.id);
    graphData.links.forEach(link => {
      const sId = link.source?.id || link.source;
      const tId = link.target?.id || link.target;
      if (sId === node.id) neighborIds.add(tId);
      if (tId === node.id) neighborIds.add(sId);
    });

    // Get bounding box of neighbors
    const neighbors = graphData.nodes.filter(n => neighborIds.has(n.id));
    if (neighbors.length === 0) return;

    const minX = Math.min(...neighbors.map(n => n.x));
    const maxX = Math.max(...neighbors.map(n => n.x));
    const minY = Math.min(...neighbors.map(n => n.y));
    const maxY = Math.max(...neighbors.map(n => n.y));
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;

    fgRef.current.centerAt(cx, cy, 600);
    setTimeout(() => {
      fgRef.current.zoom(3, 600);
    }, 200);

    setSelectedNode(node.id);
    setContextMenu(null);
  }, [graphData]);

  const handleHideNode = useCallback((node) => {
    if (!node) return;
    setHiddenNodes(prev => new Set([...prev, node.id]));
    setContextMenu(null);
    if (selectedNode === node.id) {
      setSelectedNode(null);
      setDetailNode(null);
    }
  }, [selectedNode]);

  const handleCopyDetails = useCallback((node) => {
    if (!node) return;
    const text = node.type === 'indication'
      ? `${node.name} — Score: ${Math.round(node.score || 0)}, Evidence: ${node.evidenceCount || 0}`
      : `${node.name} — ${node.count || 0} items`;
    navigator.clipboard.writeText(text).catch(() => {});
    setContextMenu(null);
  }, []);

  // ─── Fullscreen ───
  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  // ─── Export PNG ───
  const handleExportPNG = useCallback(() => {
    if (!canvasContainerRef.current) return;
    const canvas = canvasContainerRef.current.querySelector('canvas');
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `${drugName}_evidence_graph.png`;
    a.click();
  }, [drugName]);

  // ─── Close context menu on outside click ───
  useEffect(() => {
    if (!contextMenu) return;
    const handler = () => setContextMenu(null);
    window.addEventListener('click', handler);
    return () => window.removeEventListener('click', handler);
  }, [contextMenu]);

  // ─── Search auto-zoom ───
  useEffect(() => {
    if (!searchQuery || !fgRef.current) return;
    const matches = graphData.nodes.filter(n =>
      n.name?.toLowerCase().includes(searchQuery.toLowerCase()) && n.type !== 'drug'
    );
    if (matches.length === 1) {
      const node = matches[0];
      fgRef.current.centerAt(node.x, node.y, 500);
      fgRef.current.zoom(4, 500);
      setSelectedNode(node.id);
      setDetailNode(node);
    }
  }, [searchQuery, graphData]);

  return (
    <Card className="p-0 overflow-hidden">
      {/* Title */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-brand-border/20">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-yellow/10 flex items-center justify-center">
            <Network className="w-4 h-4 text-brand-yellow" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-text-primary tracking-wide">
              Evidence Network Graph
            </h3>
            <p className="text-[10px] text-text-muted mt-0.5">
              {opportunities.length} indications &middot; {allEvidence.length} evidence items &middot; Force-directed layout
            </p>
          </div>
        </div>
        {hiddenNodes.size > 0 && (
          <button
            onClick={() => setHiddenNodes(new Set())}
            className="text-[10px] text-brand-yellow hover:text-brand-yellow/80 transition-colors"
          >
            Show {hiddenNodes.size} hidden
          </button>
        )}
      </div>

      {/* Filters */}
      <GraphFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeSourceTypes={activeSourceTypes}
        onToggleSource={handleToggleSource}
        scoreRange={scoreRange}
        onScoreRangeChange={setScoreRange}
        colorMode={colorMode}
        onColorModeChange={setColorMode}
        visibleNodes={graphData.nodes.length}
        totalNodes={totalNodeCount}
      />

      {/* Stats */}
      <GraphStats stats={stats} />

      {/* Graph Container */}
      <div
        ref={containerRef}
        className={`relative ${isFullscreen ? 'fixed inset-0 z-50 bg-[#060912]' : ''}`}
      >
        <div
          ref={canvasContainerRef}
          className={`relative overflow-hidden ${isFullscreen ? 'w-full h-full' : 'h-[600px]'}`}
        >
          <GraphCanvas
            graphData={graphData}
            selectedNode={selectedNode}
            hoveredNode={hoveredNode}
            colorMode={colorMode}
            highlightNodes={highlightNodes}
            highlightLinks={highlightLinks}
            onNodeClick={handleNodeClick}
            onNodeHover={handleNodeHover}
            onBackgroundClick={handleBackgroundClick}
            onNodeRightClick={handleNodeRightClick}
            containerRef={canvasContainerRef}
            isFullscreen={isFullscreen}
            fgRef={fgRef}
          />

          {/* Floating Controls */}
          <GraphControls
            fgRef={fgRef}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
            onExportPNG={handleExportPNG}
          />

          {/* Legend */}
          <GraphLegend
            colorMode={colorMode}
            activeSourceTypes={activeSourceTypes}
            onToggleSource={handleToggleSource}
            nodeTypeCounts={nodeTypeCounts}
          />

          {/* Detail Panel */}
          <GraphNodeDetail
            isOpen={!!detailNode}
            onClose={handleCloseDetail}
            node={detailNode}
            drugName={drugName}
          />

          {/* Hover Tooltip */}
          {hoveredNode && !detailNode && (() => {
            const node = graphData.nodes.find(n => n.id === hoveredNode);
            if (!node || !fgRef.current) return null;
            const coords = fgRef.current.graph2ScreenCoords(node.x, node.y);
            if (!coords) return null;
            return (
              <div
                className="absolute pointer-events-none z-40"
                style={{
                  left: coords.x,
                  top: coords.y - 12,
                  transform: 'translate(-50%, -100%)',
                }}
              >
                <div className="bg-brand-dark/95 backdrop-blur-md border border-brand-border/40 rounded-lg px-3 py-2 shadow-xl max-w-[220px]">
                  <p className="text-[11px] font-semibold text-text-primary leading-tight">{node.name}</p>
                  {node.type === 'indication' && node.score && (
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1 bg-brand-slate/60 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${node.score}%`,
                            backgroundColor: getConfidenceColor(node.score),
                          }}
                        />
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-text-primary">
                        {Math.round(node.score)}
                      </span>
                    </div>
                  )}
                  {node.evidenceCount > 0 && (
                    <p className="text-[9px] text-text-muted mt-0.5">{node.evidenceCount} evidence items</p>
                  )}
                  {node.type === 'evidence' && node.count && (
                    <p className="text-[9px] text-text-muted mt-0.5">{node.count} items from this source</p>
                  )}
                  <p className="text-[8px] text-text-muted/60 mt-1">Click for details &middot; Right-click for options</p>
                </div>
              </div>
            );
          })()}

          {/* Context Menu */}
          {contextMenu && (
            <div
              className="fixed z-50 bg-brand-dark/95 backdrop-blur-md border border-brand-border/40 rounded-lg shadow-xl overflow-hidden min-w-[160px]"
              style={{ left: contextMenu.x, top: contextMenu.y }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => handlePinNode(contextMenu.node)}
                className="w-full text-left px-3 py-2 text-[11px] text-text-secondary hover:bg-brand-slate/30 hover:text-text-primary transition-colors"
              >
                {pinnedNodes.has(contextMenu.node.id) ? 'Unpin Node' : 'Pin Node'}
              </button>
              <button
                onClick={() => handleFocusNeighbors(contextMenu.node)}
                className="w-full text-left px-3 py-2 text-[11px] text-text-secondary hover:bg-brand-slate/30 hover:text-text-primary transition-colors"
              >
                Focus Neighbors
              </button>
              <button
                onClick={() => handleHideNode(contextMenu.node)}
                className="w-full text-left px-3 py-2 text-[11px] text-text-secondary hover:bg-brand-slate/30 hover:text-text-primary transition-colors"
              >
                Hide Node
              </button>
              <div className="h-px bg-brand-border/20" />
              <button
                onClick={() => handleCopyDetails(contextMenu.node)}
                className="w-full text-left px-3 py-2 text-[11px] text-text-secondary hover:bg-brand-slate/30 hover:text-text-primary transition-colors"
              >
                Copy Details
              </button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default EvidenceGraph;
