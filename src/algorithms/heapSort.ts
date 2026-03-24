import type { SortFrame, SortGenerator } from './types';

export function* heapSort(input: number[]): SortGenerator {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  function* heapify(size: number, root: number): Generator<SortFrame> {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < size) {
      comparisons++;
      yield { array: [...arr], comparing: [largest, left], swapping: [], sorted: [], comparisons, swaps };
      if (arr[left] > arr[largest]) largest = left;
    }

    if (right < size) {
      comparisons++;
      yield { array: [...arr], comparing: [largest, right], swapping: [], sorted: [], comparisons, swaps };
      if (arr[right] > arr[largest]) largest = right;
    }

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      swaps++;
      yield { array: [...arr], comparing: [], swapping: [root, largest], sorted: [], comparisons, swaps };
      yield* heapify(size, largest);
    }
  }

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(n, i);
  }

  const sorted: number[] = [];
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    swaps++;
    sorted.push(i);
    yield { array: [...arr], comparing: [], swapping: [0, i], sorted: [...sorted], comparisons, swaps };
    yield* heapify(i, 0);
  }
  sorted.push(0);

  return { array: [...arr], comparing: [], swapping: [], sorted, comparisons, swaps };
}
