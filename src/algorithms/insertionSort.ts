import type { SortGenerator } from './types';

export function* insertionSort(input: number[]): SortGenerator {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 1; i < n; i++) {
    let j = i;

    while (j > 0) {
      comparisons++;
      yield { array: [...arr], comparing: [j - 1, j], swapping: [], sorted: [], comparisons, swaps };

      if (arr[j] < arr[j - 1]) {
        [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
        swaps++;
        yield { array: [...arr], comparing: [], swapping: [j - 1, j], sorted: [], comparisons, swaps };
        j--;
      } else {
        break;
      }
    }
  }

  const sorted = Array.from({ length: n }, (_, i) => i);
  return { array: [...arr], comparing: [], swapping: [], sorted, comparisons, swaps };
}
