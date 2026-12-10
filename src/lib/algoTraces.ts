export type AlgorithmId = "quick-sort" | "merge-sort" | "binary-search";

export interface AlgoFrame {
  arr: number[];
  activeLine: number;
  caption: string;
  comparing: number[];
  swapped: number[];
  sorted: number[];
  pivotIdx?: number;
  range?: [number, number];
  midIdx?: number;
  foundIdx?: number;
  comparisons: number;
  swaps: number;
}

export interface AlgoMetadata {
  id: AlgorithmId;
  name: string;
  time: string;
  space: string;
  codeLines: string[];
}

export const ALGO_METADATA: Record<AlgorithmId, AlgoMetadata> = {
  "quick-sort": {
    id: "quick-sort",
    name: "Quick Sort",
    time: "O(n log n)",
    space: "O(log n)",
    codeLines: [
      "def quick_sort(arr, lo, hi):",
      "    if lo >= hi: return",
      "    pivot = arr[hi]",
      "    i = lo",
      "    for j in range(lo, hi):",
      "        if arr[j] <= pivot:",
      "            arr[i], arr[j] = arr[j], arr[i]",
      "            i += 1",
      "    arr[i], arr[hi] = arr[hi], arr[i]",
      "    quick_sort(arr, lo, i - 1)",
      "    quick_sort(arr, i + 1, hi)",
    ],
  },
  "merge-sort": {
    id: "merge-sort",
    name: "Merge Sort",
    time: "O(n log n)",
    space: "O(n)",
    codeLines: [
      "def merge_sort(arr, l, r):",
      "    if l >= r: return",
      "    mid = (l + r) // 2",
      "    merge_sort(arr, l, mid)",
      "    merge_sort(arr, mid + 1, r)",
      "    # Merge sorted halves [l..mid] & [mid+1..r]",
      "    while i < len(L) and j < len(R):",
      "        if L[i] <= R[j]:",
      "            arr[k] = L[i]; i += 1",
      "        else:",
      "            arr[k] = R[j]; j += 1",
    ],
  },
  "binary-search": {
    id: "binary-search",
    name: "Binary Search",
    time: "O(log n)",
    space: "O(1)",
    codeLines: [
      "def binary_search(arr, target):",
      "    lo, hi = 0, len(arr) - 1",
      "    while lo <= hi:",
      "        mid = (lo + hi) // 2",
      "        if arr[mid] == target:",
      "            return mid",
      "        elif arr[mid] < target:",
      "            lo = mid + 1",
      "        else:",
      "            hi = mid - 1",
      "    return -1",
    ],
  },
};

export function generateRandomArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 10);
}

export function buildQuickSortTrace(initial: number[]): AlgoFrame[] {
  const arr = [...initial];
  const sorted = new Set<number>();
  const frames: AlgoFrame[] = [
    {
      arr: [...arr],
      activeLine: 0,
      caption: `Ready to Quick Sort ${arr.length} elements. Press Play or Step to start.`,
      comparing: [],
      swapped: [],
      sorted: [],
      comparisons: 0,
      swaps: 0,
    },
  ];

  let comparisons = 0;
  let swaps = 0;

  function sort(lo: number, hi: number) {
    if (lo > hi) return;
    if (lo === hi) {
      sorted.add(lo);
      frames.push({
        arr: [...arr],
        activeLine: 1,
        caption: `Single element at index ${lo} (${arr[lo]}) is in its final position.`,
        comparing: [],
        swapped: [],
        sorted: Array.from(sorted),
        range: [lo, hi],
        comparisons,
        swaps,
      });
      return;
    }

    const pivot = arr[hi];
    frames.push({
      arr: [...arr],
      activeLine: 2,
      caption: `Subarray [${lo}..${hi}]: Choosing pivot at index ${hi} (value ${pivot}).`,
      comparing: [],
      swapped: [],
      sorted: Array.from(sorted),
      pivotIdx: hi,
      range: [lo, hi],
      comparisons,
      swaps,
    });

    let i = lo;
    for (let j = lo; j < hi; j++) {
      comparisons++;
      frames.push({
        arr: [...arr],
        activeLine: 5,
        caption: `Comparing index ${j} (${arr[j]}) with pivot (${pivot}).`,
        comparing: [j, hi],
        swapped: [],
        sorted: Array.from(sorted),
        pivotIdx: hi,
        range: [lo, hi],
        comparisons,
        swaps,
      });

      if (arr[j] <= pivot) {
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
          frames.push({
            arr: [...arr],
            activeLine: 6,
            caption: `${arr[i]} ≤ ${pivot}: Swapped index ${i} and index ${j}.`,
            comparing: [],
            swapped: [i, j],
            sorted: Array.from(sorted),
            pivotIdx: hi,
            range: [lo, hi],
            comparisons,
            swaps,
          });
        }
        i++;
      }
    }

    if (i !== hi) {
      [arr[i], arr[hi]] = [arr[hi], arr[i]];
      swaps++;
    }
    sorted.add(i);
    frames.push({
      arr: [...arr],
      activeLine: 8,
      caption: `Placed pivot (${arr[i]}) at its final sorted index ${i}.`,
      comparing: [],
      swapped: [i, hi],
      sorted: Array.from(sorted),
      range: [lo, hi],
      comparisons,
      swaps,
    });

    sort(lo, i - 1);
    sort(i + 1, hi);
  }

  sort(0, arr.length - 1);

  frames.push({
    arr: [...arr],
    activeLine: 0,
    caption: `Quick Sort complete! All ${arr.length} elements are sorted.`,
    comparing: [],
    swapped: [],
    sorted: arr.map((_, idx) => idx),
    comparisons,
    swaps,
  });

  return frames;
}

export function buildMergeSortTrace(initial: number[]): AlgoFrame[] {
  const arr = [...initial];
  const frames: AlgoFrame[] = [
    {
      arr: [...arr],
      activeLine: 0,
      caption: `Ready to Merge Sort ${arr.length} elements using divide & conquer.`,
      comparing: [],
      swapped: [],
      sorted: [],
      comparisons: 0,
      swaps: 0,
    },
  ];

  let comparisons = 0;
  let writes = 0;

  function mergeSort(l: number, r: number) {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);

    frames.push({
      arr: [...arr],
      activeLine: 2,
      caption: `Splitting range [${l}..${r}] at mid index ${mid}.`,
      comparing: [],
      swapped: [],
      sorted: [],
      range: [l, r],
      midIdx: mid,
      comparisons,
      swaps: writes,
    });

    mergeSort(l, mid);
    mergeSort(mid + 1, r);

    const left = arr.slice(l, mid + 1);
    const right = arr.slice(mid + 1, r + 1);
    let i = 0;
    let j = 0;
    let k = l;
    const isFinalMerge = l === 0 && r === arr.length - 1;
    const sortedSoFar = (): number[] =>
      isFinalMerge ? Array.from({ length: k - l }, (_, idx) => l + idx) : [];

    while (i < left.length && j < right.length) {
      comparisons++;
      const leftIdx = l + i;
      const rightIdx = mid + 1 + j;
      frames.push({
        arr: [...arr],
        activeLine: 7,
        caption: `Comparing left (${left[i]}) and right (${right[j]}) while merging [${l}..${r}].`,
        comparing: [leftIdx, rightIdx],
        swapped: [],
        sorted: sortedSoFar(),
        range: [l, r],
        comparisons,
        swaps: writes,
      });

      if (left[i] <= right[j]) {
        arr[k] = left[i];
        i++;
      } else {
        arr[k] = right[j];
        j++;
      }
      writes++;
      frames.push({
        arr: [...arr],
        activeLine: left[i - 1] === arr[k] ? 8 : 10,
        caption: `Wrote ${arr[k]} into index ${k}.`,
        comparing: [],
        swapped: [k],
        sorted: sortedSoFar(),
        range: [l, r],
        comparisons,
        swaps: writes,
      });
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i];
      i++;
      writes++;
      frames.push({
        arr: [...arr],
        activeLine: 8,
        caption: `Copied remaining left value ${arr[k]} into index ${k}.`,
        comparing: [],
        swapped: [k],
        sorted: sortedSoFar(),
        range: [l, r],
        comparisons,
        swaps: writes,
      });
      k++;
    }

    while (j < right.length) {
      arr[k] = right[j];
      j++;
      writes++;
      frames.push({
        arr: [...arr],
        activeLine: 10,
        caption: `Copied remaining right value ${arr[k]} into index ${k}.`,
        comparing: [],
        swapped: [k],
        sorted: sortedSoFar(),
        range: [l, r],
        comparisons,
        swaps: writes,
      });
      k++;
    }
  }

  mergeSort(0, arr.length - 1);

  frames.push({
    arr: [...arr],
    activeLine: 0,
    caption: `Merge Sort complete! All ${arr.length} elements are sorted.`,
    comparing: [],
    swapped: [],
    sorted: arr.map((_, idx) => idx),
    comparisons,
    swaps: writes,
  });

  return frames;
}

export function buildBinarySearchTrace(
  initial: number[],
  target: number
): AlgoFrame[] {
  const arr = [...initial].sort((a, b) => a - b);
  let lo = 0;
  let hi = arr.length - 1;
  let comparisons = 0;

  const frames: AlgoFrame[] = [
    {
      arr,
      activeLine: 1,
      caption: `Sorted array ready. Searching for target ${target} within [${lo}..${hi}].`,
      comparing: [],
      swapped: [],
      sorted: [],
      range: [lo, hi],
      comparisons: 0,
      swaps: 0,
    },
  ];

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    comparisons++;
    frames.push({
      arr,
      activeLine: 4,
      caption: `Checking middle index ${mid} (${arr[mid]}) against target (${target}).`,
      comparing: [mid],
      swapped: [],
      sorted: [],
      range: [lo, hi],
      midIdx: mid,
      comparisons,
      swaps: 0,
    });

    if (arr[mid] === target) {
      frames.push({
        arr,
        activeLine: 5,
        caption: `Found target ${target} at index ${mid} in ${comparisons} comparisons!`,
        comparing: [],
        swapped: [],
        sorted: [mid],
        range: [lo, hi],
        midIdx: mid,
        foundIdx: mid,
        comparisons,
        swaps: 0,
      });
      return frames;
    }

    if (arr[mid] < target) {
      lo = mid + 1;
      frames.push({
        arr,
        activeLine: 7,
        caption: `${arr[mid]} < ${target}: Eliminated left half. New search range [${lo}..${hi}].`,
        comparing: [],
        swapped: [],
        sorted: [],
        range: [lo, hi],
        comparisons,
        swaps: 0,
      });
    } else {
      hi = mid - 1;
      frames.push({
        arr,
        activeLine: 9,
        caption: `${arr[mid]} > ${target}: Eliminated right half. New search range [${lo}..${hi}].`,
        comparing: [],
        swapped: [],
        sorted: [],
        range: [lo, hi],
        comparisons,
        swaps: 0,
      });
    }
  }

  frames.push({
    arr,
    activeLine: 10,
    caption: `Target ${target} not found in array (search range exhausted).`,
    comparing: [],
    swapped: [],
    sorted: [],
    comparisons,
    swaps: 0,
  });

  return frames;
}
