import React from 'react';
import { ALGORITHMS } from '../algorithms';
import AlgorithmInfo from './AlgorithmInfo';

interface SidebarProps {
  selectedAlgoId: string;
  arraySize: number;
  speed: number;
  onSelectAlgo: (id: string) => void;
  onArraySizeChange: (size: number) => void;
  onSpeedChange: (speed: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  selectedAlgoId,
  arraySize,
  speed,
  onSelectAlgo,
  onArraySizeChange,
  onSpeedChange,
}) => {
  const selectedAlgo = ALGORITHMS.find(a => a.id === selectedAlgoId)!;

  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto">
      {/* Algorithm selector */}
      <div>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Algorithm</h2>
        <div className="flex flex-col gap-1">
          {ALGORITHMS.map(algo => (
            <button
              key={algo.id}
              onClick={() => onSelectAlgo(algo.id)}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedAlgoId === algo.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-700/60 hover:text-white'
              }`}
            >
              {algo.name}
            </button>
          ))}
        </div>
      </div>

      {/* Array size */}
      <div>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Array Size: <span className="text-white">{arraySize}</span>
        </h2>
        <input
          type="range"
          min={10}
          max={200}
          value={arraySize}
          onChange={e => onArraySizeChange(Number(e.target.value))}
          className="w-full accent-blue-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>10</span>
          <span>200</span>
        </div>
      </div>

      {/* Speed */}
      <div>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Speed: <span className="text-white">{speed}x</span>
        </h2>
        <input
          type="range"
          min={1}
          max={20}
          value={speed}
          onChange={e => onSpeedChange(Number(e.target.value))}
          className="w-full accent-blue-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>Slow</span>
          <span>Fast</span>
        </div>
      </div>

      {/* Legend */}
      <div>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Legend</h2>
        <div className="flex flex-col gap-1.5">
          {[
            { color: '#3b82f6', label: 'Default' },
            { color: '#eab308', label: 'Comparing' },
            { color: '#ef4444', label: 'Swapping' },
            { color: '#22c55e', label: 'Sorted' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2 text-xs text-slate-300">
              <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: color }} />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Algorithm info */}
      <AlgorithmInfo algo={selectedAlgo} />
    </div>
  );
};

export default Sidebar;
