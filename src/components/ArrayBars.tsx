import { Frame } from '../algorithms/sorting'

interface ArrayBarsProps { frame: Frame; barCount: number; activeIndex?: number }

export default function ArrayBars({ frame, barCount, activeIndex }: ArrayBarsProps) {
  const { array } = frame
  const max = Math.max(...array, 1)
  return (
    <div className="bars" aria-label="Array visualization">
      {array.map((v, i) => {
        const height = (v / max) * 100
        let className = "bar"
        if (frame.highlights?.includes(i)) className += " active"
        else if (frame.sortedTo !== undefined && i >= frame.sortedTo) className += " done"
        return (
          <div key={i} className={className} style={{ height: `${height}%` }}>
            <span>{v}</span>
          </div>
        )
      })}
    </div>
  )
}
