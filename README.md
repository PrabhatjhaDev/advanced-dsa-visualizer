# Advanced DSA Visualizer

Interactive web app for visualizing core data structures and algorithms with step-by-step animations and complexity notes.

## Features
- Sorting: Bubble, Selection, Insertion, Merge, Quick
- Searching: Linear, Binary
- Data structures: Stack, Queue, Binary Search Tree, Graph (BFS/DFS)
- Step-by-step animation playback (play/pause/step/speed)
- Time/space complexity panel per algorithm
- Built with React + TypeScript + Vite

## Architecture
`mermaid
flowchart LR
  UI[React UI] --> CTRL[Visualizer Controller]
  CTRL --> ALG[Algorithm Generators]
  ALG --> STEPS[Step Frames]
  STEPS --> CANVAS[Array/Tree/Graph Renderers]
  UI --> INFO[Complexity & Explanation Panel]
`

## Setup
`ash
npm install
npm run dev
`

## Tests
`ash
npm test
npm run build
`

## Project Structure
- src/algorithms/ - algorithm step generators (pure, testable)
- src/components/ - UI/renderers
- src/data/ - complexity metadata
- 	ests/ - unit tests for algorithms

## Notes
- No external APIs required.
- Designed for learning/demo use; not a benchmarking tool.

## License
MIT
