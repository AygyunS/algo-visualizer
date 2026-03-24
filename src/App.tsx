import './index.css';
import { useSortingEngine } from './hooks/useSortingEngine';
import BarChart from './components/BarChart';
import Sidebar from './components/Sidebar';
import Controls from './components/Controls';
import StatsPanel from './components/StatsPanel';

function App() {
  const engine = useSortingEngine();

  return (
    <div className="min-h-screen flex flex-col bg-[#0f1117] text-slate-200">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4 flex items-center gap-3 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 grid grid-cols-3 gap-0.5">
            {[3, 1, 2, 2, 3, 1, 1, 2, 3].map((h, i) => (
              <div
                key={i}
                className="bg-blue-500 rounded-sm"
                style={{ height: `${h * 33}%`, alignSelf: 'flex-end' }}
              />
            ))}
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">Sorting Visualizer</h1>
        </div>
        <span className="ml-auto text-xs text-slate-500 hidden sm:block">
          Watch algorithms sort in real time
        </span>
      </header>

      {/* Main layout */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-full md:w-64 lg:w-72 border-b md:border-b-0 md:border-r border-slate-800 p-4 overflow-y-auto flex-shrink-0 max-h-64 md:max-h-none">
          <Sidebar
            selectedAlgoId={engine.selectedAlgoId}
            arraySize={engine.arraySize}
            speed={engine.speed}
            onSelectAlgo={engine.selectAlgorithm}
            onArraySizeChange={engine.setArraySize}
            onSpeedChange={engine.setSpeed}
          />
        </aside>

        {/* Visualization + Controls */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Bar Chart */}
          <div className="flex-1 p-4 min-h-0">
            <div className="w-full h-full min-h-48 md:min-h-0 bg-slate-900/40 rounded-xl border border-slate-800 overflow-hidden">
              <BarChart
                array={engine.array}
                comparing={engine.comparing}
                swapping={engine.swapping}
                sorted={engine.sorted}
              />
            </div>
          </div>

          {/* Controls bar */}
          <div className="border-t border-slate-800 px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between flex-shrink-0">
            <Controls
              isPlaying={engine.isPlaying}
              isDone={engine.isDone}
              onGenerate={engine.generate}
              onPlayPause={engine.isPlaying ? engine.pause : engine.play}
              onStep={engine.stepForward}
              onReset={engine.reset}
            />
            <StatsPanel
              comparisons={engine.comparisons}
              swaps={engine.swaps}
              elapsedMs={engine.elapsedMs}
              isDone={engine.isDone}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
