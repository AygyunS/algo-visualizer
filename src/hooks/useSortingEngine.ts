import { useState, useRef, useCallback, useEffect } from 'react';
import type { SortFrame } from '../algorithms/types';
import type { AlgorithmMeta } from '../algorithms';
import { ALGORITHMS } from '../algorithms';

function generateArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
}

function speedToDelay(speed: number): number {
  // speed 1 → 1000ms, speed 20 → 5ms
  return Math.round(1000 / Math.pow(speed, 1.5));
}

export interface SortingEngineState {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  comparisons: number;
  swaps: number;
  isPlaying: boolean;
  isDone: boolean;
  elapsedMs: number;
  selectedAlgoId: string;
  arraySize: number;
  speed: number;
}

export interface SortingEngineActions {
  selectAlgorithm: (id: string) => void;
  setArraySize: (size: number) => void;
  setSpeed: (speed: number) => void;
  generate: () => void;
  play: () => void;
  pause: () => void;
  stepForward: () => void;
  reset: () => void;
  selectedAlgo: AlgorithmMeta;
}

export function useSortingEngine(): SortingEngineState & SortingEngineActions {
  const [selectedAlgoId, setSelectedAlgoId] = useState('bubble');
  const [arraySize, setArraySizeState] = useState(50);
  const [speed, setSpeedState] = useState(5);

  const initialArray = useRef<number[]>(generateArray(50));
  const [frame, setFrame] = useState<SortFrame>({
    array: initialArray.current,
    comparing: [],
    swapping: [],
    sorted: [],
    comparisons: 0,
    swaps: 0,
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);

  const generatorRef = useRef<Generator<SortFrame, SortFrame, unknown> | null>(null);
  const playTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const elapsedBaseRef = useRef<number>(0);
  const elapsedTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const selectedAlgo = ALGORITHMS.find(a => a.id === selectedAlgoId)!;

  const stopTimers = useCallback(() => {
    if (playTimerRef.current) {
      clearTimeout(playTimerRef.current);
      playTimerRef.current = null;
    }
    if (elapsedTimerRef.current) {
      clearInterval(elapsedTimerRef.current);
      elapsedTimerRef.current = null;
    }
  }, []);

  const buildGenerator = useCallback((arr: number[], algoId: string) => {
    const algo = ALGORITHMS.find(a => a.id === algoId)!;
    return algo.fn([...arr]);
  }, []);

  // Advance one step; returns true if more steps remain
  const stepOnce = useCallback((): boolean => {
    if (!generatorRef.current) return false;

    const result = generatorRef.current.next();
    if (result.done) {
      // The return value of the generator has the final state
      setFrame(result.value as SortFrame);
      setIsDone(true);
      return false;
    }
    setFrame(result.value);
    return true;
  }, []);

  const scheduleNext = useCallback((speedVal: number) => {
    const delay = speedToDelay(speedVal);
    playTimerRef.current = setTimeout(() => {
      const hasMore = stepOnce();
      if (hasMore) {
        scheduleNext(speedVal);
      } else {
        setIsPlaying(false);
        if (elapsedTimerRef.current) {
          clearInterval(elapsedTimerRef.current);
          elapsedTimerRef.current = null;
        }
        if (startTimeRef.current !== null) {
          elapsedBaseRef.current += Date.now() - startTimeRef.current;
          startTimeRef.current = null;
          setElapsedMs(elapsedBaseRef.current);
        }
      }
    }, delay);
  }, [stepOnce]);

  const play = useCallback(() => {
    if (isDone || isPlaying) return;
    setIsPlaying(true);
    startTimeRef.current = Date.now();
    elapsedTimerRef.current = setInterval(() => {
      if (startTimeRef.current !== null) {
        setElapsedMs(elapsedBaseRef.current + (Date.now() - startTimeRef.current));
      }
    }, 100);
    scheduleNext(speed);
  }, [isDone, isPlaying, speed, scheduleNext]);

  const pause = useCallback(() => {
    stopTimers();
    setIsPlaying(false);
    if (startTimeRef.current !== null) {
      elapsedBaseRef.current += Date.now() - startTimeRef.current;
      startTimeRef.current = null;
      setElapsedMs(elapsedBaseRef.current);
    }
  }, [stopTimers]);

  const stepForward = useCallback(() => {
    if (isPlaying || isDone) return;
    stepOnce();
  }, [isPlaying, isDone, stepOnce]);

  const reset = useCallback(() => {
    stopTimers();
    setIsPlaying(false);
    setIsDone(false);
    elapsedBaseRef.current = 0;
    startTimeRef.current = null;
    setElapsedMs(0);
    generatorRef.current = buildGenerator(initialArray.current, selectedAlgoId);
    setFrame({
      array: [...initialArray.current],
      comparing: [],
      swapping: [],
      sorted: [],
      comparisons: 0,
      swaps: 0,
    });
  }, [stopTimers, buildGenerator, selectedAlgoId]);

  const generate = useCallback(() => {
    stopTimers();
    setIsPlaying(false);
    setIsDone(false);
    elapsedBaseRef.current = 0;
    startTimeRef.current = null;
    setElapsedMs(0);
    const newArr = generateArray(arraySize);
    initialArray.current = newArr;
    generatorRef.current = buildGenerator(newArr, selectedAlgoId);
    setFrame({
      array: [...newArr],
      comparing: [],
      swapping: [],
      sorted: [],
      comparisons: 0,
      swaps: 0,
    });
  }, [stopTimers, arraySize, selectedAlgoId, buildGenerator]);

  const selectAlgorithm = useCallback((id: string) => {
    stopTimers();
    setIsPlaying(false);
    setIsDone(false);
    setSelectedAlgoId(id);
    elapsedBaseRef.current = 0;
    startTimeRef.current = null;
    setElapsedMs(0);
    generatorRef.current = buildGenerator(initialArray.current, id);
    setFrame({
      array: [...initialArray.current],
      comparing: [],
      swapping: [],
      sorted: [],
      comparisons: 0,
      swaps: 0,
    });
  }, [stopTimers, buildGenerator]);

  const setArraySize = useCallback((size: number) => {
    setArraySizeState(size);
    stopTimers();
    setIsPlaying(false);
    setIsDone(false);
    elapsedBaseRef.current = 0;
    startTimeRef.current = null;
    setElapsedMs(0);
    const newArr = generateArray(size);
    initialArray.current = newArr;
    generatorRef.current = buildGenerator(newArr, selectedAlgoId);
    setFrame({
      array: [...newArr],
      comparing: [],
      swapping: [],
      sorted: [],
      comparisons: 0,
      swaps: 0,
    });
  }, [stopTimers, selectedAlgoId, buildGenerator]);

  const setSpeed = useCallback((s: number) => {
    setSpeedState(s);
    // If playing, restart with new speed
    if (isPlaying) {
      if (playTimerRef.current) {
        clearTimeout(playTimerRef.current);
        playTimerRef.current = null;
      }
      scheduleNext(s);
    }
  }, [isPlaying, scheduleNext]);

  // Initialize generator on mount
  useEffect(() => {
    generatorRef.current = buildGenerator(initialArray.current, selectedAlgoId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => stopTimers();
  }, [stopTimers]);

  return {
    array: frame.array,
    comparing: frame.comparing,
    swapping: frame.swapping,
    sorted: frame.sorted,
    comparisons: frame.comparisons,
    swaps: frame.swaps,
    isPlaying,
    isDone,
    elapsedMs,
    selectedAlgoId,
    arraySize,
    speed,
    selectedAlgo,
    selectAlgorithm,
    setArraySize,
    setSpeed,
    generate,
    play,
    pause,
    stepForward,
    reset,
  };
}
