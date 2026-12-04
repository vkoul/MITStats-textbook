import { useMemo, useState } from 'react'
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ReferenceLine, ResponsiveContainer,
  BarChart, Bar, Cell, Tooltip, LabelList,
} from 'recharts'

// Seeded PRNG so the cloud does not reshuffle on every re-render
function mulberry32(seed: number): () => number {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface Pt { x: number; y: number }
const N = 150

export function PCAProjectionWidget() {
  const [rho, setRho] = useState(0.7)
  const [s1, setS1] = useState(2)
  const [s2, setS2] = useState(1)
  const [angle, setAngle] = useState(0)
  const [seed, setSeed] = useState(12)

  // Independent standard normals (Box–Muller); sliders only transform them
  const z = useMemo(() => {
    const r = mulberry32(seed)
    const out: [number, number][] = []
    for (let i = 0; i < N; i++) {
      const u1 = Math.max(r(), 1e-12)
      const u2 = r()
      const rad = Math.sqrt(-2 * Math.log(u1))
      out.push([rad * Math.cos(2 * Math.PI * u2), rad * Math.sin(2 * Math.PI * u2)])
    }
    return out
  }, [seed])

  const stats = useMemo(() => {
    const pts: Pt[] = z.map(([a, b]) => ({ x: s1 * a, y: s2 * (rho * a + Math.sqrt(1 - rho * rho) * b) }))
    const mx = pts.reduce((acc, p) => acc + p.x, 0) / N
    const my = pts.reduce((acc, p) => acc + p.y, 0) / N
    let a = 0, b = 0, c = 0
    for (const p of pts) { a += (p.x - mx) ** 2; b += (p.x - mx) * (p.y - my); c += (p.y - my) ** 2 }
    a /= N; b /= N; c /= N
    const half = Math.sqrt(((a - c) / 2) ** 2 + b * b)
    const lam1 = (a + c) / 2 + half
    const lam2 = (a + c) / 2 - half
    let phi = (0.5 * Math.atan2(2 * b, a - c) * 180) / Math.PI
    if (phi < 0) phi += 180
    return { pts, mx, my, a, b, c, lam1, lam2, phi }
  }, [z, rho, s1, s2])

  const th = (angle * Math.PI) / 180
  const ux = Math.cos(th), uy = Math.sin(th)
  const { pts, mx, my, a, b, c, lam1, lam2, phi } = stats
  const uSu = a * ux * ux + 2 * b * ux * uy + c * uy * uy
  const proj: Pt[] = pts.map(p => {
    const t = (p.x - mx) * ux + (p.y - my) * uy
    return { x: mx + t * ux, y: my + t * uy }
  })
  const total = lam1 + lam2
  const L = 3.3 * Math.max(s1, s2)
  const seg = (dx: number, dy: number) => [
    { x: mx - 2 * L * dx, y: my - 2 * L * dy },
    { x: mx + 2 * L * dx, y: my + 2 * L * dy },
  ]
  const p1 = (phi * Math.PI) / 180
  const bars = [
    { name: 'PC1 (λ₁)', pct: (100 * lam1) / total, fill: '#10b981' },
    { name: 'PC2 (λ₂)', pct: (100 * lam2) / total, fill: '#6366f1' },
    { name: 'your u', pct: (100 * uSu) / total, fill: '#f97316' },
  ]

  const slider = (label: string, value: number, set: (v: number) => void, min: number, max: number, step: number, fmt: (v: number) => string) => (
    <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
      <span className="w-28">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => set(Number(e.target.value))} className="w-36 accent-blue-500" />
      <span className="font-mono text-blue-600 dark:text-blue-400 w-14">{fmt(value)}</span>
    </label>
  )

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Projecting a Cloud onto a Direction</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Shape the Gaussian cloud with the first three sliders, then rotate the unit direction u. Orange dots are the
        projections of the points onto the orange line; their empirical variance is uᵀSu. Notice that uᵀSu peaks
        exactly when u lines up with the green first principal component, where it equals λ₁.
      </p>

      <div className="grid sm:grid-cols-2 gap-2 mb-3">
        {slider('Correlation ρ', rho, setRho, -0.95, 0.95, 0.05, v => v.toFixed(2))}
        {slider('SD of X⁽¹⁾', s1, setS1, 0.5, 3, 0.1, v => v.toFixed(1))}
        {slider('SD of X⁽²⁾', s2, setS2, 0.5, 3, 0.1, v => v.toFixed(1))}
        {slider('Direction angle', angle, setAngle, 0, 179, 1, v => `${v}°`)}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => setAngle(Math.round(phi) % 180)}
          className="px-3 py-1 text-sm rounded bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200">Snap u to PC1</button>
        <button onClick={() => setSeed(s => s + 1)}
          className="px-3 py-1 text-sm rounded bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">Resample cloud</button>
      </div>

      <div className="grid md:grid-cols-2 gap-4 items-start">
        <ResponsiveContainer width="100%" aspect={1}>
          <ScatterChart margin={{ top: 5, right: 10, bottom: 5, left: -15 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
            <XAxis type="number" dataKey="x" domain={[-L, L]} allowDataOverflow tick={{ fontSize: 10 }} tickFormatter={v => Number(v).toFixed(1)} />
            <YAxis type="number" dataKey="y" domain={[-L, L]} allowDataOverflow tick={{ fontSize: 10 }} tickFormatter={v => Number(v).toFixed(1)} />
            <ReferenceLine segment={seg(Math.cos(p1), Math.sin(p1))} stroke="#10b981" strokeWidth={2} strokeDasharray="6 3" ifOverflow="hidden" />
            <ReferenceLine segment={seg(ux, uy)} stroke="#f97316" strokeWidth={2} ifOverflow="hidden" />
            <Scatter data={pts} fill="#3b82f6" fillOpacity={0.45} isAnimationActive={false} />
            <Scatter data={proj} fill="#f97316" isAnimationActive={false} shape="circle" />
          </ScatterChart>
        </ResponsiveContainer>

        <div>
          <div className="grid grid-cols-2 gap-2 text-sm mb-3">
            <div className="rounded-md bg-gray-50 dark:bg-gray-900/40 px-3 py-2 col-span-2 font-mono text-gray-700 dark:text-gray-300">
              S = [[{a.toFixed(2)}, {b.toFixed(2)}], [{b.toFixed(2)}, {c.toFixed(2)}]]
            </div>
            <div className="rounded-md bg-emerald-50 dark:bg-emerald-900/30 px-3 py-2 text-emerald-800 dark:text-emerald-200">
              λ₁ = <span className="font-mono">{lam1.toFixed(2)}</span> at {phi.toFixed(0)}°
            </div>
            <div className="rounded-md bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-indigo-800 dark:text-indigo-200">
              λ₂ = <span className="font-mono">{lam2.toFixed(2)}</span>
            </div>
            <div className="rounded-md bg-orange-50 dark:bg-orange-900/30 px-3 py-2 col-span-2 text-orange-800 dark:text-orange-200">
              uᵀSu = <span className="font-mono">{uSu.toFixed(2)}</span> — {(100 * uSu / lam1).toFixed(0)}% of the maximum λ₁
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Share of total variance tr(S) = {total.toFixed(2)}</p>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={bars} margin={{ top: 15, right: 10, bottom: 5, left: -20 }}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} unit="%" />
              <Tooltip formatter={(v: number) => `${v.toFixed(1)}%`}
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }}
                labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }} />
              <Bar dataKey="pct" isAnimationActive={false}>
                {bars.map(d => <Cell key={d.name} fill={d.fill} />)}
                <LabelList dataKey="pct" position="top" fontSize={11} fill="#9ca3af" formatter={(v: number) => `${v.toFixed(0)}%`} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Try ρ = 0 with equal SDs: λ₁ ≈ λ₂ and every direction captures about the same variance. Push |ρ| toward 1: λ₂ shrinks toward 0 and one direction explains almost everything.
      </p>
    </div>
  )
}
