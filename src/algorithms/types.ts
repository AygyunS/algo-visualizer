export interface SortFrame {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  comparisons: number;
  swaps: number;
}

export type SortGenerator = Generator<SortFrame, SortFrame, unknown>;
