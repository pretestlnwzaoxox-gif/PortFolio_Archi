const W = 220
const H = 84
const colors = { device: '#8a5a00', network: '#17466b', server: '#28508f', app: '#176a63' }

// Draws a project's system diagram from its nodes and links
export default function Diagram({ nodes, links, title }) {
  const at = Object.fromEntries(nodes.map(([id, , col, row]) => [id, [120 + col * 330, 52 + row * 128]]))
  const width = 240 + Math.max(...nodes.map((n) => n[2])) * 330
  const height = 104 + Math.max(...nodes.map((n) => n[3])) * 128
  const names = Object.fromEntries(nodes.map(([id, label]) => [id, label]))

  return (
    <div className="scroll" tabIndex={0} role="region" aria-label={`System diagram of ${title}`}>
      <svg
        className="diagram"
        viewBox={`0 0 ${width} ${height}`}
        style={{ maxWidth: width }}
        role="img"
        aria-label={links.map(([a, b, l]) => `${names[a]} to ${names[b]} by ${l}`).join(', ')}
      >
        {links.map(([a, b]) => (
          <line key={a + b} x1={at[a][0]} y1={at[a][1]} x2={at[b][0]} y2={at[b][1]} stroke="#7fd6ff" strokeWidth="3" />
        ))}
        {nodes.map(([id, label, , , kind]) => (
          <g key={id}>
            <rect x={at[id][0] - W / 2} y={at[id][1] - H / 2} width={W} height={H} rx="6" fill={colors[kind]} stroke="#bfe9ff" strokeWidth="2" />
            <text x={at[id][0]} y={at[id][1]} textAnchor="middle" dominantBaseline="central">{label}</text>
          </g>
        ))}
        {links.map(([a, b, label]) => (
          <text key={a + b} className="link" x={(at[a][0] + at[b][0]) / 2} y={(at[a][1] + at[b][1]) / 2} textAnchor="middle" dominantBaseline="central">{label}</text>
        ))}
      </svg>
    </div>
  )
}
