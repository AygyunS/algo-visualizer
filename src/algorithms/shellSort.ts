import type { SortGenerator } from './types';

export function* shellSort(input: number[]): SortGenerator {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  let gap = Math.floor(n / 2);

  while (gap > 0) {
    for (let i = gap; i < n; i++) {
      let j = i;

      while (j >= gap) {
        comparisons++;
        yield { array: [...arr], comparing: [j - gap, j], swapping: [], sorted: [], comparisons, swaps };

        if (arr[j] < arr[j - gap]) {
          [arr[j], arr[j - gap]] = [arr[j - gap], arr[j]];
          swaps++;
          yield { array: [...arr], comparing: [], swapping: [j - gap, j], sorted: [], comparisons, swaps };
          j -= gap;
        } else {
          break;
        }
      }
    }
    gap = Math.floor(gap / 2);
  }

  const sorted = Array.from({ length: n }, (_, i) => i);
  return { array: [...arr], comparing: [], swapping: [], sorted, comparisons, swaps };
}
