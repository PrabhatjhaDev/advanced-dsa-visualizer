export type SearchFrame = { array: number[]; description: string; highlights?: number[]; found?: number }

export function* linearSearch(nums: number[], target: number): Generator<SearchFrame> {
  for (let i = 0; i < nums.length; i++) {
    yield { array: [...nums], description: `Check index ${i}: ${nums[i]} === ${target}?`, highlights: [i] }
    if (nums[i] === target) {
      yield { array: [...nums], description: `Found ${target} at index ${i}`, highlights: [i], found: i }
      return
    }
  }
  yield { array: [...nums], description: `${target} not found`, found: -1 }
}

export function* binarySearch(nums: number[], target: number): Generator<SearchFrame> {
  const a = [...nums].sort((x, y) => x - y)
  let low = 0, high = a.length - 1
  yield { array: [...a], description: `Searching sorted array for ${target}`, highlights: [] }
  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    yield { array: [...a], description: `Check mid index ${mid}: ${a[mid]} === ${target}?`, highlights: [mid] }
    if (a[mid] === target) {
      yield { array: [...a], description: `Found ${target} at index ${mid}`, highlights: [mid], found: mid }
      return
    }
    if (a[mid] < target) { low = mid + 1 }
    else { high = mid - 1 }
  }
  yield { array: [...a], description: `${target} not found`, found: -1 }
}
