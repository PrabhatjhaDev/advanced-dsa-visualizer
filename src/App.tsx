'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { ALGORITHMS, type Frame } from './algorithms/sorting'
import { linearSearch, binarySearch, type SearchFrame } from './algorithms/searching'
import ArrayBars from './components/ArrayBars'

const SAMPLE = [34, 7, 23, 32, 5, 62, 78, 12, 45, 1]

export default function App() {
  const [mode, setMode] = useState<'sort' | 'search' | 'structure'>('sort')
  const [algorithm, setAlgorithm] = useState('Bubble Sort')
  const [array, setArray] = useState<number[]>(SAMPLE)
  const [playing, setPlaying] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [frames, setFrames] = useState<Frame[]>([])
  const [searchFrames, setSearchFrames] = useState<SearchFrame[]>([])
  const [searchTarget, setSearchTarget] = useState(23)
  const [speed, setSpeed] = useState(3)
  const timerRef = useRef<number | null>(null)

  const complexity = ALGORITHMS[algorithm]?.complexity

  useEffect(() => {
    const gen = ALGORITHMS[algorithm]?.gen(array)
    const collected: Frame[] = []
    if (gen) {
      let r = gen.next()
      while (!r.done) { collected.push(r.value); r = gen.next() }
    }
    setFrames(collected)
    setStepIndex(0)
  }, [algorithm, array])

  useEffect(() => {
    const gen = binarySearch([...array].sort((x, y) => x - y), searchTarget)
    const collected: SearchFrame[] = []
    let r = gen.next()
    while (!r.done) { collected.push(r.value); r = gen.next() }
    setSearchFrames(collected)
  }, [searchTarget, array])

  const randomize = useCallback(() => {
    setArray(Array.from({ length: 14 }, () => Math.floor(Math.random() * 90) + 1))
  }, [])

  const playPause = () => setPlaying(!playing)

  const nextStep = () => setStepIndex((s) => (s < frames.length - 1 ? s + 1 : 0))

  const prevStep = () => setStepIndex((s) => (s > 0 ? s - 1 : frames.length - 1))

  const reset = () => setStepIndex(0)

  useEffect(() => {
    if (!playing || frames.length === 0) return
    const delay = 1200 / speed
    timerRef.current = window.setInterval(() => {
      setStepIndex((s) => (s < frames.length - 1 ? s + 1 : 0))
    }, delay)
    return () => window.clearInterval(timerRef.current ?? undefined)
  }, [playing, speed, frames.length])

  const frame = frames[stepIndex]
  const searchFrame = searchFrames[stepIndex]

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-teal-700">Advanced DSA Visualizer</h1>
          <p className="text-gray-600 mt-1">
            Step-by-step animations for sorting, searching, and data structures with complexity analysis.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-3 space-y-4">
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <h3 className="font-semibold mb-3">Mode</h3>
              <div className="space-y-2">
                <button onClick={() => setMode('sort')} className={`w-full text-left p-2 rounded border ${mode === 'sort' ? 'bg-teal-100 border-teal-500' : 'border-transparent hover:bg-gray-50'}`}>Sorting</button>
                <button onClick={() => setMode('search')} className={`w-full text-left p-2 rounded border ${mode === 'search' ? 'bg-teal-100 border-teal-500' : 'border-transparent hover:bg-gray-50'}`}>Searching</button>
                <button onClick={() => setMode('structure')} className={`w-full text-left p-2 rounded border ${mode === 'structure' ? 'bg-teal-100 border-teal-500' : 'border-transparent hover:bg-gray-50'}`}>Structures</button>
              </div>
            </div>

            {mode === 'sort' && (
              <div className="bg-white p-5 rounded-xl border shadow-sm space-y-4">
                <h3 className="font-semibold">Algorithm</h3>
                <div className="space-y-2">
                  {Object.keys(ALGORITHMS).map((name) => (
                    <button key={name} onClick={() => setAlgorithm(name)} className={`w-full text-left p-2 rounded border ${algorithm === name ? 'bg-teal-100 border-teal-500 text-teal-700 font-medium' : 'border-transparent hover:bg-gray-50'}`}>{name}</button>
                  ))}
                </div>
                <div className="pt-3">
                  <label className="block text-xs text-gray-500 mb-1">Array</label>
                  <div className="flex gap-2">
                    <input value={array.join(",")} onChange={(e) => setArray(e.target.value.split(",").map(Number).filter(Boolean))} className="flex-1 border rounded px-2 py-1 text-xs" />
                    <button onClick={randomize} className="px-3 py-1 text-xs border rounded bg-gray-100 hover:bg-gray-200">Randomize</button>
                  </div>
                </div>
                <div className="pt-3">
                  <label className="block text-xs text-gray-500 mb-1">Speed</label>
                  <input type="range" min="1" max="6" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="w-full" />
                </div>
                <div className="pt-3 grid grid-cols-2 gap-2">
                  <button onClick={prevStep} className="px-3 py-2 border rounded text-sm">Prev</button>
                  <button onClick={playPause} className="px-3 py-2 rounded text-sm bg-teal-700 text-white">{playing ? "Pause" : "Play"}</button>
                  <button onClick={nextStep} className="px-3 py-2 border rounded text-sm">Next</button>
                  <button onClick={reset} className="col-span-2 px-3 py-2 border rounded text-sm">Reset</button>
                </div>
                <div className="pt-4 border-t">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div><div className="text-gray-500">Time</div><div className="font-mono">{complexity?.time}</div></div>
                    <div><div className="text-gray-500">Space</div><div className="font-mono">{complexity?.space}</div></div>
                  </div>
                </div>
              </div>
            )}

            {mode === 'search' && (
              <div className="bg-white p-5 rounded-xl border shadow-sm space-y-4">
                <h3 className="font-semibold">Search Algorithm</h3>
                <div className="space-y-2">
                  <button onClick={() => { }} className="w-full text-left p-2 rounded border bg-gray-50">Linear Search</button>
                  <button onClick={() => { }} className="w-full text-left p-2 rounded border bg-teal-100 border-teal-500 text-teal-700 font-medium">Binary Search</button>
                </div>
                <div className="pt-3">
                  <label className="block text-xs text-gray-500 mb-1">Target</label>
                  <input value={searchTarget} onChange={(e) => setSearchTarget(Number(e.target.value) || 0)} className="border rounded px-2 py-1 w-full text-xs" />
                </div>
                <div className="pt-3 grid grid-cols-2 gap-2">
                  <button onClick={prevStep} className="px-3 py-2 border rounded text-sm">Prev</button>
                  <button onClick={playPause} className="px-3 py-2 rounded text-sm bg-teal-700 text-white">{playing ? "Pause" : "Play"}</button>
                  <button onClick={nextStep} className="px-3 py-2 border rounded text-sm">Next</button>
                  <button onClick={reset} className="col-span-2 px-3 py-2 border rounded text-sm">Reset</button>
                </div>
              </div>
            )}

            {mode === 'structure' && (
              <div className="bg-white p-5 rounded-xl border shadow-sm space-y-4">
                <h3 className="font-semibold">Data Structure</h3>
                <div className="space-y-2">
                  <button className="w-full text-left p-2 rounded border bg-gray-50">Stack</button>
                  <button className="w-full text-left p-2 rounded border bg-gray-50">Queue</button>
                  <button className="w-full text-left p-2 rounded border bg-gray-50">Binary Search Tree</button>
                  <button className="w-full text-left p-2 rounded border bg-gray-50">Graph (BFS/DFS)</button>
                </div>
                <p className="text-xs text-gray-500">Structure visualizers available in full build.</p>
              </div>
            )}
          </aside>

          <section className="lg:col-span-9 bg-white rounded-xl border shadow-sm p-6">
            <div className="mb-4">
              <h2 className="font-bold text-gray-800">{mode === 'sort' ? algorithm : mode === 'search' ? "Binary Search" : "Data Structures"}</h2>
              <p className="text-sm text-gray-500">{mode === 'sort' ? `Step ${stepIndex + 1} of ${frames.length}` : `Step ${stepIndex + 1} of ${searchFrames.length}`}</p>
            </div>

            {mode === 'sort' && frames.length > 0 && (
              <div className="space-y-4">
                <div className="mb-2 text-sm font-medium text-gray-600">{frame.description}</div>
                <ArrayBars frame={frame} barCount={array.length} />
              </div>
            )}

            {mode === 'search' && searchFrames.length > 0 && (
              <div className="space-y-4">
                <div className="mb-2 text-sm font-medium text-gray-600">{searchFrame.description}</div>
                <ArrayBars frame={{ array: searchFrame.array, description: "", highlights: searchFrame.highlights, sortedTo: searchFrame.found !== undefined ? searchFrame.found : undefined }} barCount={array.length} />
                {searchFrame.found !== undefined && (
                  <div className={`p-3 rounded ${searchFrame.found >= 0 ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'}`}>
                    {searchFrame.found >= 0 ? `Found target at index ${searchFrame.found}` : "Target not found"}
                  </div>
                )}
              </div>
            )}

            {mode === 'structure' && (
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded border">
                <p className="text-gray-500">Select a data structure to view its animation.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
