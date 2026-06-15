import { useEffect, useRef } from 'react'

interface NodeDef {
  id: number
  label?: string
  x: number
  y: number
  r: number
}

// Fixed layout: a central analysis node linked to surrounding disciplines.
const NODES: NodeDef[] = [
  { id: 0, x: 50, y: 50, r: 4.2 }, // center (analysis)
  { id: 1, x: 18, y: 22, r: 2.6 },
  { id: 2, x: 82, y: 26, r: 2.6 },
  { id: 3, x: 88, y: 64, r: 2.6 },
  { id: 4, x: 62, y: 86, r: 2.6 },
  { id: 5, x: 24, y: 80, r: 2.6 },
  { id: 6, x: 10, y: 54, r: 2.6 },
  { id: 7, x: 44, y: 14, r: 1.8 },
  { id: 8, x: 70, y: 48, r: 1.8 },
]

// Edges: every disciplina connects to the center, plus a few cross-links.
const EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 7], [7, 2], [2, 8], [8, 3], [3, 4], [5, 6], [6, 1],
]

interface Props {
  labels: string[]
}

/**
 * Animated network of connected disciplines — the site's visual identity
 * (PRD §11). Nodes drift gently around their anchor; honors reduced-motion.
 */
export function DisciplineNetwork({ labels }: Props) {
  const groupRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const circles = Array.from(groupRef.current?.querySelectorAll<SVGGElement>('[data-node]') ?? [])
    let raf = 0
    let start = 0

    const tick = (ts: number) => {
      if (!start) start = ts
      const t = (ts - start) / 1000
      circles.forEach((g, i) => {
        const phase = i * 1.7
        const dx = Math.sin(t * 0.5 + phase) * 0.9
        const dy = Math.cos(t * 0.4 + phase) * 0.9
        g.setAttribute('transform', `translate(${dx} ${dy})`)
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Map the first 6 disciplines onto the outer nodes (ids 1..6).
  const labelFor = (id: number) => (id >= 1 && id <= 6 ? labels[id - 1] : undefined)

  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full"
      role="img"
      aria-label="Network of connected disciplines: engineering, data, business, cloud, strategy and automation converging on analysis."
    >
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7cc4d9" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#5eb0c9" stopOpacity="0.1" />
        </radialGradient>
      </defs>

      <g ref={groupRef}>
        {/* Edges first, so nodes render on top */}
        <g stroke="#5eb0c9" strokeWidth="0.25" opacity="0.45">
          {EDGES.map(([a, b], i) => (
            <line
              key={i}
              x1={NODES[a].x}
              y1={NODES[a].y}
              x2={NODES[b].x}
              y2={NODES[b].y}
              className="animate-pulse-node"
              style={{ animationDelay: `${(i % 5) * 0.6}s` }}
            />
          ))}
        </g>

        {NODES.map((n) => {
          const label = labelFor(n.id)
          const isCore = n.id === 0
          return (
            <g key={n.id} data-node>
              {isCore && <circle cx={n.x} cy={n.y} r={11} fill="url(#coreGlow)" />}
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r}
                fill={isCore ? '#7cc4d9' : '#cdd4e3'}
                opacity={isCore ? 1 : 0.85}
              />
              {label && (
                <text
                  x={n.x}
                  y={n.y - n.r - 2.2}
                  textAnchor="middle"
                  fill="#aab4cb"
                  fontSize="3"
                  fontFamily="'JetBrains Mono', monospace"
                  letterSpacing="0.1"
                >
                  {label}
                </text>
              )}
            </g>
          )
        })}
      </g>
    </svg>
  )
}
