import { useState, useMemo } from 'react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip, Legend, ReferenceLine,
} from 'recharts'

// Seeded PRNG so re-renders do not reshuffle the simulation
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type EstKey = 'mean' | 'first' | 'indicator' | 'shrunk'

interface EstimatorSpec {
  key: EstKey
  label: string
  color: string
  bias: (p: number, n: number) => number
  variance: (p: number, n: number) => number
  compute: (xs: number[]) => number
}

const ESTIMATORS: EstimatorSpec[] = [
  {
    key: 'mean', label: 'X̄n', color: '#3b82f6',
    bias: () => 0,
    variance: (p, n) => (p * (1 - p)) / n,
    compute: xs => xs.reduce((s, x) => s + x, 0) / xs.length,
  },
  {
    key: 'first', label: 'X₁', color: '#f97316',
    bias: () => 0,
    variance: p => p * (1 - p),
    compute: xs => xs[0],
  },
  {
    key: 'indicator', label: '𝟙(X₁=1, X₂=1)', color: '#a855f7',
    bias: p => p * p - p,
    variance: p => p * p * (1 - p * p),
    compute: xs => (xs[0] === 1 && xs[1] === 1 ? 1 : 0),
  },
  {
    key: 'shrunk', label: '(nX̄n+1)/(n+2)', color: '#10b981',
    bias: (p, n) => (1 - 2 * p) / (n + 2),
    variance: (p, n) => (n * p * (1 - p)) / ((n + 2) * (n + 2)),
    compute: xs => (xs.reduce((s, x) => s + x, 0) + 1) / (xs.length + 2),
  },
]

const REPS = 3000

export function EstimatorRiskWidget() {
  const [p, setP] = useState(0.3)
  const [n, setN] = useState(10)
  const [seed, setSeed] = useState(2026)

  // Theoretical quadratic risk as a function of n (for fixed p)
  const riskCurve = useMemo(() => {
    const rows: Record<string, number>[] = []
    for (let m = 2; m <= 60; m++) {
      const row: Record<string, number> = { n: m }
      for (const e of ESTIMATORS) row[e.key] = e.variance(p, m) + e.bias(p, m) ** 2
      rows.push(row)
    }
    return rows
  }, [p])

  // Monte Carlo at the chosen n: bias², variance and risk, simulated vs. theory
  const breakdown = useMemo(() => {
    const rand = mulberry32(seed)
    const draws: Record<EstKey, number[]> = { mean: [], first: [], indicator: [], shrunk: [] }
    for (let r = 0; r < REPS; r++) {
      const xs: number[] = []
      for (let i = 0; i < n; i++) xs.push(rand() < p ? 1 : 0)
      for (const e of ESTIMATORS) draws[e.key].push(e.compute(xs))
    }
    return ESTIMATORS.map(e => {
      const vals = draws[e.key]
      const avg = vals.reduce((s, v) => s + v, 0) / REPS
      const simVar = vals.reduce((s, v) => s + (v - avg) ** 2, 0) / REPS
      const simRisk = vals.reduce((s, v) => s + (v - p) ** 2, 0) / REPS
      const b = e.bias(p, n)
      return {
        name: e.label,
        bias: b,
        bias2: b * b,
        variance: e.variance(p, n),
        simRisk,
        simBias: avg - p,
        simVar,
        color: e.color,
      }
    })
  }, [p, n, seed])

  const best = breakdown.reduce((a, b) => (a.bias2 + a.variance <= b.bias2 + b.variance ? a : b))
  const tooltipStyle = { backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }
  const fmt = (v: number) => v.toFixed(4)

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Bias, Variance and Quadratic Risk</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Data are X₁, …, Xₙ iid Ber(p). Move p and n and compare four estimators of p. The top chart shows the
        exact quadratic risk as n grows; the bottom chart splits the risk at your n into bias² + variance, with
        the risk estimated from {REPS} simulated samples drawn next to it. Notice which risks shrink with n,
        and that the biased shrunk estimator can beat X̄n for p near 1/2 but not near 0 or 1.
      </p>

      <div className="flex flex-wrap items-center gap-5 mb-4 text-sm text-gray-700 dark:text-gray-300">
        <label>
          True p:
          <input type="range" min={0.02} max={0.98} step={0.02} value={p}
            onChange={e => setP(Number(e.target.value))} className="ml-2 w-36 align-middle accent-blue-500" />
          <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{p.toFixed(2)}</span>
        </label>
        <label>
          Sample size n:
          <input type="range" min={2} max={60} step={1} value={n}
            onChange={e => setN(Number(e.target.value))} className="ml-2 w-36 align-middle accent-blue-500" />
          <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{n}</span>
        </label>
        <button type="button" onClick={() => setSeed(s => s + 1)}
          className="px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
          Resample
        </button>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={riskCurve} margin={{ top: 5, right: 20, bottom: 15, left: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis dataKey="n" tick={{ fontSize: 11, fill: '#9ca3af' }}
            label={{ value: 'n', position: 'insideBottom', offset: -8, fontSize: 12, fill: '#9ca3af' }} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} domain={[0, 'auto']} tickFormatter={(v: number) => v.toFixed(2)}
            label={{ value: 'Quadratic risk', angle: -90, position: 'insideLeft', fontSize: 12, fill: '#9ca3af' }} />
          <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }}
            formatter={(v: number) => fmt(v)} labelFormatter={(l: number) => `n = ${l}`} />
          <Legend verticalAlign="top" height={28} />
          {ESTIMATORS.map(e => (
            <Line key={e.key} type="monotone" dataKey={e.key} name={e.label} stroke={e.color} strokeWidth={2} dot={false} />
          ))}
          <ReferenceLine x={n} stroke="#ef4444" strokeDasharray="4 2" />
        </LineChart>
      </ResponsiveContainer>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={breakdown} margin={{ top: 15, right: 20, bottom: 5, left: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickFormatter={(v: number) => v.toFixed(2)} />
          <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }}
            formatter={(v: number) => fmt(v)} />
          <Legend verticalAlign="top" height={28} />
          <Bar dataKey="bias2" stackId="theory" name="bias² (exact)" fill="#f59e0b" />
          <Bar dataKey="variance" stackId="theory" name="variance (exact)" fill="#3b82f6" />
          <Bar dataKey="simRisk" name="risk (simulated)" fill="#9ca3af" />
        </BarChart>
      </ResponsiveContainer>

      <div className="overflow-x-auto mt-3">
        <table className="text-xs w-full text-gray-700 dark:text-gray-300">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-1">Estimator</th><th>bias (exact / sim)</th>
              <th>variance (exact / sim)</th><th>risk (exact / sim)</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {breakdown.map(r => (
              <tr key={r.name} className="border-b border-gray-100 dark:border-gray-700/50">
                <td className="py-1 font-sans" style={{ color: r.color }}>{r.name}</td>
                <td className="text-center">{r.bias.toFixed(4)} /{r.simBias.toFixed(4)}</td>
                <td className="text-center">{fmt(r.variance)} / {fmt(r.simVar)}</td>
                <td className="text-center">{fmt(r.bias2 + r.variance)} / {fmt(r.simRisk)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Lowest exact risk at p = {p.toFixed(2)}, n = {n}: <strong>{best.name}</strong> ({fmt(best.bias2 + best.variance)}).
      </p>
    </div>
  )
}
