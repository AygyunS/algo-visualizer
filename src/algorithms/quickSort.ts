import type { SortFrame, SortGenerator } from './types';

export function* quickSort(input: number[]): SortGenerator {
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  function* partition(low: number, high: number): Generator<SortFrame, number> {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      comparisons++;
      yield { array: [...arr], comparing: [j, high], swapping: [], sorted: [], comparisons, swaps };

      if (arr[j] <= pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        swaps++;
        yield { array: [...arr], comparing: [], swapping: [i, j], sorted: [], comparisons, swaps };
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    swaps++;
    yield { array: [...arr], comparing: [], swapping: [i + 1, high], sorted: [], comparisons, swaps };

    return i + 1;
  }

  function* quickSortHelper(low: number, high: number): Generator<SortFrame> {
    if (low >= high) return;

    const pivotGen = partition(low, high);
    let result = pivotGen.next();
    while (!result.done) {
      yield result.value;
      result = pivotGen.next();
    }
    const pivotIdx = result.value as number;

    yield* quickSortHelper(low, pivotIdx - 1);
    yield* quickSortHelper(pivotIdx + 1, high);
  }

  yield* quickSortHelper(0, n - 1);

  const sorted = Array.from({ length: n }, (_, i) => i);
  return { array: [...arr], comparing: [], swapping: [], sorted, comparisons, swaps };
}
