import type { SortFrame, SortGenerator } from './types';

export function* mergeSort(input: number[]): SortGenerator {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  function* mergeSortHelper(left: number, right: number): Generator<SortFrame> {
    if (right - left <= 1) return;

    const mid = Math.floor((left + right) / 2);
    yield* mergeSortHelper(left, mid);
    yield* mergeSortHelper(mid, right);

    const temp: number[] = [];
    let i = left;
    let j = mid;

    while (i < mid && j < right) {
      comparisons++;
      yield { array: [...arr], comparing: [i, j], swapping: [], sorted: [], comparisons, swaps };

      if (arr[i] <= arr[j]) {
        temp.push(arr[i++]);
      } else {
        temp.push(arr[j++]);
      }
    }
    while (i < mid) temp.push(arr[i++]);
    while (j < right) temp.push(arr[j++]);

    for (let k = 0; k < temp.length; k++) {
      if (arr[left + k] !== temp[k]) swaps++;
      arr[left + k] = temp[k];
      yield { array: [...arr], comparing: [], swapping: [left + k], sorted: [], comparisons, swaps };
    }
  }

  yield* mergeSortHelper(0, n);

  const sorted = Array.from({ length: n }, (_, i) => i);
  return { array: [...arr], comparing: [], swapping: [], sorted, comparisons, swaps };
}
