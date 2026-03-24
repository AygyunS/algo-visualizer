import { bubbleSort } from './bubbleSort';
import { selectionSort } from './selectionSort';
import { insertionSort } from './insertionSort';
import { mergeSort } from './mergeSort';
import { quickSort } from './quickSort';
import { heapSort } from './heapSort';
import { radixSort } from './radixSort';
import { shellSort } from './shellSort';
import type { SortGenerator } from './types';

export interface AlgorithmMeta {
  id: string;
  name: string;
  fn: (arr: number[]) => SortGenerator;
  description: string;
  best: string;
  average: string;
  worst: string;
  space: string;
}

export const ALGORITHMS: AlgorithmMeta[] = [
  {
    id: 'bubble',
    name: 'Bubble Sort',
    fn: bubbleSort,
    description:
      'Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The largest unsorted element "bubbles up" to its correct position on each pass. Simple to understand but inefficient for large datasets.',
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  {
    id: 'selection',
    name: 'Selection Sort',
    fn: selectionSort,
    description:
      'Selection Sort divides the array into a sorted and unsorted region. It repeatedly finds the minimum element in the unsorted region and places it at the end of the sorted region. Performs a minimal number of swaps but still O(n²) comparisons.',
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  {
    id: 'insertion',
    name: 'Insertion Sort',
    fn: insertionSort,
    description:
      'Insertion Sort builds the sorted array one element at a time by inserting each new element into its correct position. Efficient for small datasets and nearly-sorted arrays. It is adaptive — faster on partially sorted input.',
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  {
    id: 'merge',
    name: 'Merge Sort',
    fn: mergeSort,
    description:
      'Merge Sort is a divide-and-conquer algorithm that recursively splits the array in half, sorts each half, and merges them back together. Guarantees O(n log n) in all cases and is stable, but requires O(n) extra space.',
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)',
  },
  {
    id: 'quick',
    name: 'Quick Sort',
    fn: quickSort,
    description:
      'Quick Sort selects a pivot element and partitions the array around it so all smaller elements come before and larger after. Then it recursively sorts both partitions. Extremely fast in practice with O(n log n) average, though O(n²) worst case.',
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
    space: 'O(log n)',
  },
  {
    id: 'heap',
    name: 'Heap Sort',
    fn: heapSort,
    description:
      'Heap Sort builds a max-heap from the array, then repeatedly extracts the maximum element and places it at the end. Guarantees O(n log n) time and O(1) extra space, combining the best of Selection Sort and Merge Sort.',
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(1)',
  },
  {
    id: 'radix',
    name: 'Radix Sort',
    fn: radixSort,
    description:
      'Radix Sort sorts integers by processing individual digits from least significant to most significant. It uses a stable counting sort as a subroutine for each digit position. Achieves linear time O(nk) where k is the number of digits.',
    best: 'O(nk)',
    average: 'O(nk)',
    worst: 'O(nk)',
    space: 'O(n+k)',
  },
  {
    id: 'shell',
    name: 'Shell Sort',
    fn: shellSort,
    description:
      'Shell Sort is an extension of Insertion Sort that allows swapping elements far apart. It starts with a large gap and progressively reduces it, so the array becomes nearly sorted before doing a final insertion sort pass.',
    best: 'O(n log n)',
    average: 'O(n log² n)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
];

export type { SortGenerator };
export { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort, radixSort, shellSort };
