import React from 'react';
import type { AlgorithmMeta } from '../algorithms';

interface AlgorithmInfoProps {
  algo: AlgorithmMeta;
}

const AlgorithmInfo: React.FC<AlgorithmInfoProps> = ({ algo }) => {
  return (
    <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/50">
      <h3 className="text-sm font-semibold text-white mb-2">{algo.name}</h3>
      <p className="text-xs text-slate-400 leading-relaxed mb-3">{algo.description}</p>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-slate-900/60 rounded-lg p-2">
          <span className="text-slate-500 block mb-0.5">Best</span>
          <span className="text-emerald-400 font-mono font-medium">{algo.best}</span>
        </div>
        <div className="bg-slate-900/60 rounded-lg p-2">
          <span className="text-slate-500 block mb-0.5">Average</span>
          <span className="text-yellow-400 font-mono font-medium">{algo.average}</span>
        </div>
        <div className="bg-slate-900/60 rounded-lg p-2">
          <span className="text-slate-500 block mb-0.5">Worst</span>
          <span className="text-red-400 font-mono font-medium">{algo.worst}</span>
        </div>
        <div className="bg-slate-900/60 rounded-lg p-2">
          <span className="text-slate-500 block mb-0.5">Space</span>
          <span className="text-blue-400 font-mono font-medium">{algo.space}</span>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmInfo;
