const fills = { open: '#f8dcd0', water: '#a9d3ee' }

export default function FloorPlan({ rooms, title }) {
  return (
    <div className="scroll" tabIndex={0} role="region" aria-label={`Floor plan of ${title}`}>
      <svg className="plan" viewBox="-8 -8 1216 616" role="img" aria-label={`Floor plan showing ${rooms.map((r) => r.n).join(', ')}`}>
        {/* Outdoor areas get thin lines; indoor rooms get thick walls drawn on top */}
        {[...rooms].sort((a, b) => Boolean(b.k) - Boolean(a.k)).map((r) => (
          <g key={r.n}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={fills[r.k] ?? '#fff'} stroke="#2b1626" strokeWidth={r.k ? 2 : 12} />
            <text x={r.x + r.w / 2} y={r.y + r.h / 2} textAnchor="middle" dominantBaseline="middle">{r.n}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
