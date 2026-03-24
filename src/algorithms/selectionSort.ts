import type { SortGenerator } from './types';

export function* selectionSort(input: number[]): SortGenerator {
  const arr = [...input];
  const n = arr.length;
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      yield { array: [...arr], comparing: [minIdx, j], swapping: [], sorted: [...sorted], comparisons, swaps };

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      yield { array: [...arr], comparing: [], swapping: [i, minIdx], sorted: [...sorted], comparisons, swaps };
    }

    sorted.push(i);
  }
  sorted.push(n - 1);

  return { array: [...arr], comparing: [], swapping: [], sorted: [...sorted], comparisons, swaps };
}
