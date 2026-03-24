import React, { useMemo } from 'react';

interface BarChartProps {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
}

function getBarColor(
  index: number,
  comparing: number[],
  swapping: number[],
  sorted: number[]
): string {
  if (swapping.includes(index)) return '#ef4444'; // red
  if (comparing.includes(index)) return '#eab308'; // yellow
  if (sorted.includes(index)) return '#22c55e'; // green
  return '#3b82f6'; // blue
}

const BarChart: React.FC<BarChartProps> = ({ array, comparing, swapping, sorted }) => {
  const max = useMemo(() => Math.max(...array, 1), [array]);
  const showLabels = array.length <= 100;

  return (
    <div className="w-full h-full flex items-end gap-px px-2 pb-2">
      {array.map((value, index) => {
        const color = getBarColor(index, comparing, swapping, sorted);
        const heightPct = (value / max) * 100;

        return (
          <div
            key={index}
            className="flex-1 rounded-t-sm min-w-0 relative flex justify-center items-start overflow-hidden"
            style={{
              height: `${heightPct}%`,
              backgroundColor: color,
              transition: 'height 0.08s ease, background-color 0.12s ease',
            }}
            title={`${value}`}
          >
            {showLabels && (
              <span
                style={{
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                  fontSize: 11,
                  fontWeight: 700,
                  lineHeight: 1,
                  marginTop: 4,
                  color: '#fff',
                  textShadow: '0 1px 3px rgba(0,0,0,0.7)',
                  userSelect: 'none',
                  whiteSpace: 'nowrap',
                  letterSpacing: '0.02em',
                }}
              >
                {value}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BarChart;
