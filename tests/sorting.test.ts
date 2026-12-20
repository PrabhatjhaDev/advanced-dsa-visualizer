import { describe, it, expect } from 'vitest'
import { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort } from '../src/algorithms/sorting'

function collect(gen: Generator<any>): number[][] {
  const out: number[][] = []
  let r = gen.next()
  while (!r.done) { out.push([...r.value.array]); r = gen.next() }
  return out
}

describe("sorting algorithms", () => {
  const cases = [
    [34, 7, 23, 32, 5, 62],
    [5, 4, 3, 2, 1],
    [1, 2, 3, 4, 5],
    [1],
    [],
  ]
  const algos = { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort }
  it.each(Object.entries(algos) as [string, any][])("%s sorts correctly", (name, fn) => {
    for (const c of cases) {
      const frames = collect(fn(c))
      const last = frames[frames.length - 1]
      expect([...last].sort((a, b) => a - b)).toEqual([...c].sort((a, b) => a - b))
    }
  })
})
