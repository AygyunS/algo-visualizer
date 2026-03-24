import React from 'react';

interface StatsPanelProps {
  comparisons: number;
  swaps: number;
  elapsedMs: number;
  isDone: boolean;
}

function formatTime(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ comparisons, swaps, elapsedMs, isDone }) => {
  return (
    <div className="flex items-center gap-6 flex-wrap">
      <Stat label="Comparisons" value={comparisons.toLocaleString()} color="text-yellow-400" />
      <Stat label="Swaps" value={swaps.toLocaleString()} color="text-red-400" />
      <Stat label="Time" value={formatTime(elapsedMs)} color="text-slate-300" />
      {isDone && (
        <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/30 px-2 py-1 rounded-full">
          Sorted!
        </span>
      )}
    </div>
  );
};

const Stat: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <div className="flex flex-col items-center">
    <span className={`text-lg font-bold font-mono ${color}`}>{value}</span>
    <span className="text-xs text-slate-500">{label}</span>
  </div>
);

export default StatsPanel;
