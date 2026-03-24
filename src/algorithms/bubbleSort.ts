import type { SortGenerator } from './types';

export function* bubbleSort(input: number[]): SortGenerator {
  const arr = [...input];
  const n = arr.length;
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      yield { array: [...arr], comparing: [j, j + 1], swapping: [], sorted: [...sorted], comparisons, swaps };

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        yield { array: [...arr], comparing: [], swapping: [j, j + 1], sorted: [...sorted], comparisons, swaps };
      }
    }
    sorted.push(n - 1 - i);
  }
  sorted.push(0);

  return { array: [...arr], comparing: [], swapping: [], sorted: [...sorted], comparisons, swaps };
}
