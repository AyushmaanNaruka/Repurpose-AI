import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const DEFAULT_COLORS = ['#00D4AA', '#FFE600', '#00B4D8', '#A78BFA', '#F472B6', '#34D399'];

// Heatmap color interpolation (low=dark teal, high=bright yellow)
const getHeatColor = (value, max) => {
  if (!max || value === 0) return '#0d1829';
  const ratio = Math.min(value / max, 1);
  if (ratio < 0.25) return '#0d2818';
  if (ratio < 0.5) return '#1a5c3a';
  if (ratio < 0.75) return '#b8a000';
  return '#FFE600';
};

const HeatmapChart = ({ chart }) => {
  const { heatmap_data, row_labels, col_labels, title } = chart;
  if (!heatmap_data || !row_labels || !col_labels) return null;

  const maxVal = Math.max(...heatmap_data.flat(), 1);

  return (
    <div style={{ overflowX: 'auto' }}>
      {title && <div style={{ color: '#e2e8f0', fontSize: '13px', fontWeight: 600, marginBottom: 8 }}>{title}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: `120px repeat(${col_labels.length}, 1fr)`, gap: 2, fontSize: 11 }}>
        {/* Header row */}
        <div style={{ color: '#64748b' }}></div>
        {col_labels.map((col, i) => (
          <div key={i} style={{ color: '#94a3b8', textAlign: 'center', padding: '4px 2px', fontWeight: 500 }}>{col}</div>
        ))}
        {/* Data rows */}
        {row_labels.map((row, ri) => (
          <React.Fragment key={ri}>
            <div style={{ color: '#cbd5e1', padding: '6px 4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row}</div>
            {(heatmap_data[ri] || []).map((val, ci) => (
              <div
                key={ci}
                title={`${row} × ${col_labels[ci]}: ${val}`}
                style={{
                  backgroundColor: getHeatColor(val, maxVal),
                  color: val > maxVal * 0.5 ? '#0a0f1a' : '#94a3b8',
                  textAlign: 'center',
                  padding: '6px 2px',
                  borderRadius: 3,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontWeight: val > 0 ? 600 : 400,
                  cursor: 'default',
                }}
              >
                {val || '—'}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const ChartRenderer = ({ chart }) => {
  if (!chart) return null;

  const chartType = chart.chart_type || chart.type || 'bar';

  // Heatmap rendering
  if (chartType === 'heatmap') {
    return <HeatmapChart chart={chart} />;
  }

  if (!chart.datasets || !chart.labels) return null;

  // Transform data for Recharts
  const data = chart.labels.map((label, idx) => {
    const point = { name: label };
    chart.datasets.forEach((ds) => {
      point[ds.label] = ds.data[idx];
    });
    return point;
  });

  if (chartType === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2332" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={{ stroke: '#1a2332' }}
          />
          <YAxis
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={{ stroke: '#1a2332' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0d1829',
              border: '1px solid #1a2332',
              borderRadius: '8px',
              fontSize: '12px',
            }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          {chart.datasets.map((ds, idx) => (
            <Bar
              key={ds.label}
              dataKey={ds.label}
              fill={ds.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length]}
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  // Fallback: simple bar chart for any type
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1a2332" />
        <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
        <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
        <Tooltip
          contentStyle={{ backgroundColor: '#0d1829', border: '1px solid #1a2332', borderRadius: '8px' }}
        />
        {chart.datasets.map((ds, idx) => (
          <Bar
            key={ds.label}
            dataKey={ds.label}
            fill={ds.color || DEFAULT_COLORS[idx]}
            radius={[4, 4, 0, 0]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ChartRenderer;
