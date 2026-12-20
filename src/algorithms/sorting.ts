// Pure step generators for sorting algorithms. Each yields a frame of the array
// plus a description, enabling deterministic step-by-step playback.

export type Frame = { array: number[]; description: string; highlights?: number[]; sortedTo?: number }

export function* bubbleSort(nums: number[]): Generator<Frame> {
  const a = [...nums]
  let n = a.length
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield { array: [...a], description: `Compare ${a[j]} and ${a[j + 1]}`, highlights: [j, j + 1] }
      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        yield { array: [...a], description: `Swap ${a[j + 1]} and ${a[j]}`, highlights: [j, j + 1] }
      }
    }
    yield { array: [...a], description: `Position ${n - i - 1} is sorted`, sortedTo: n - i - 1 }
  }
  yield { array: [...a], description: "Sorted", sortedTo: n }
}

export function* selectionSort(nums: number[]): Generator<Frame> {
  const a = [...nums]
  let n = a.length
  for (let i = 0; i < n; i++) {
    let min = i
    for (let j = i + 1; j < n; j++) {
      yield { array: [...a], description: `Compare ${a[j]} with current min ${a[min]}`, highlights: [min, j] }
      if (a[j] < a[min]) min = j
    }
    if (min !== i) {
      ;[a[i], a[min]] = [a[min], a[i]]
      yield { array: [...a], description: `Swap ${a[min]} and ${a[i]}`, highlights: [i, min] }
    }
    yield { array: [...a], description: `Position ${i} is sorted`, sortedTo: i }
  }
  yield { array: [...a], description: "Sorted", sortedTo: n }
}

export function* insertionSort(nums: number[]): Generator<Frame> {
  const a = [...nums]
  let n = a.length
  for (let i = 1; i < n; i++) {
    let key = a[i]
    let j = i - 1
    yield { array: [...a], description: `Insert ${key} into sorted portion`, highlights: [i] }
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j]
      yield { array: [...a], description: `Shift ${a[j]} right`, highlights: [j, j + 1] }
      j--
    }
    a[j + 1] = key
    yield { array: [...a], description: `Place ${key} at index ${j + 1}`, highlights: [j + 1] }
    yield { array: [...a], description: `Position ${i} is sorted`, sortedTo: i }
  }
  yield { array: [...a], description: "Sorted", sortedTo: n }
}

export function* mergeSort(nums: number[]): Generator<Frame> {
  const a = [...nums]
  const yieldMerge = (arr: number[], left: number, mid: number, right: number) => ({
    array: [...arr],
    description: `Merging [${left}..${right}]`,
    highlights: [left, mid, right],
  })
  function* sort(arr: number[], l: number, r: number): Generator<Frame> {
    if (l >= r) return
    const m = Math.floor((l + r) / 2)
    yield* sort(arr, l, m)
    yield* sort(arr, m + 1, r)
    yield* merge(arr, l, m, r)
  }
  function* merge(arr: number[], l: number, m: number, r: number): Generator<Frame> {
    const left = arr.slice(l, m + 1)
    const right = arr.slice(m + 1, r + 1)
    let i = 0, j = 0, k = l
    while (i < left.length && j < right.length) {
      yield yieldMerge(arr, l, m, r)
      if (left[i] <= right[j]) arr[k++] = left[i++]
      else arr[k++] = right[j++]
    }
    while (i < left.length) arr[k++] = left[i++]
    while (j < right.length) arr[k++] = right[j++]
    yield { array: [...arr], description: `Merge complete [${l}..${r}]`, sortedTo: r }
  }
  yield* sort(a, 0, a.length - 1)
  yield { array: [...a], description: "Sorted", sortedTo: a.length }
}

export function* quickSort(nums: number[]): Generator<Frame> {
  const a = [...nums]
  function* sort(arr: number[], low: number, high: number): Generator<Frame> {
    if (low < high) {
      yield* partition(arr, low, high)
    }
  }
  function* partition(arr: number[], low: number, high: number): Generator<Frame> {
    const pivot = arr[high]
    let i = low - 1
    yield { array: [...arr], description: `Pivot = ${pivot}`, highlights: [high] }
    for (let j = low; j < high; j++) {
      yield { array: [...arr], description: `Compare ${arr[j]} with pivot`, highlights: [j, high] }
      if (arr[j] < pivot) {
        i++
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
        yield { array: [...arr], description: `Swap ${arr[j]} and ${arr[i]}`, highlights: [i, j] }
      }
    }
    ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    yield { array: [...arr], description: `Place pivot at ${i + 1}`, highlights: [i + 1, high] }
    yield* sort(arr, low, i)
    yield* sort(arr, i + 2, high)
  }
  yield* sort(a, 0, a.length - 1)
  yield { array: [...a], description: "Sorted", sortedTo: a.length }
}

export const ALGORITHMS: Record<string, { gen: (nums: number[]) => Generator<Frame>; complexity: { time: string; space: string } }> = {
  "Bubble Sort": { gen: bubbleSort, complexity: { time: "O(n²)", space: "O(1)" } },
  "Selection Sort": { gen: selectionSort, complexity: { time: "O(n²)", space: "O(1)" } },
  "Insertion Sort": { gen: insertionSort, complexity: { time: "O(n²)", space: "O(1)" } },
  "Merge Sort": { gen: mergeSort, complexity: { time: "O(n log n)", space: "O(n)" } },
  "Quick Sort": { gen: quickSort, complexity: { time: "O(n log n) avg", space: "O(log n)" } },
}
