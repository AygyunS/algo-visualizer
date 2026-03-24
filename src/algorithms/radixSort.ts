import type { SortGenerator } from './types';

export function* radixSort(input: number[]): SortGenerator {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  const max = Math.max(...arr);
  let exp = 1;

  while (Math.floor(max / exp) > 0) {
    const output = new Array(n).fill(0);
    const count = new Array(10).fill(0);

    // Count occurrences
    for (let i = 0; i < n; i++) {
      const digit = Math.floor(arr[i] / exp) % 10;
      count[digit]++;
      comparisons++;
      yield { array: [...arr], comparing: [i], swapping: [], sorted: [], comparisons, swaps };
    }

    // Cumulative count
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];

    // Build output (right to left for stability)
    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % 10;
      output[count[digit] - 1] = arr[i];
      count[digit]--;
    }

    // Copy back
    for (let i = 0; i < n; i++) {
      if (arr[i] !== output[i]) swaps++;
      arr[i] = output[i];
      yield { array: [...arr], comparing: [], swapping: [i], sorted: [], comparisons, swaps };
    }

    exp *= 10;
  }

  const sorted = Array.from({ length: n }, (_, i) => i);
  return { array: [...arr], comparing: [], swapping: [], sorted, comparisons, swaps };
}
