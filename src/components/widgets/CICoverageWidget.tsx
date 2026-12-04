import { useMemo, useState } from 'react'
import { BarChart, Bar, Cell, XAxis, YAxis, ResponsiveContainer, CartesianGrid, ReferenceLine, Tooltip } from 'recharts'

type Method = 'conserv' | 'solve' | 'plugin'

const METHODS: { id: Method; label: string }[] = [
  { id: 'conserv', label: 'Conservative' },
  { id: 'solve', label: 'Solve (quadratic)' },
  { id: 'plugin', label: 'Plug-in' },
]

const LEVELS: { level: number; q: number }[] = [
  { level: 90, q: 1.645 },
  { level: 95, q: 1.96 },
  { level: 99, q: 2.576 },
]

const REPS = 100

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

function interval(method: Method, r: number, n: number, q: number): [number, number] {
  if (method === 'conserv') {
    const h = q / (2 * Math.sqrt(n))
    return [r - h, r + h]
  }
  if (method === 'plugin') {
    const h = (q * Math.sqrt(r * (1 - r))) / Math.sqrt(n)
    return [r - h, r + h]
  }
  // roots of (1 + q²/n) p² − (2r + q²/n) p + r² = 0
  const a = 1 + (q * q) / n
  const b = 2 * r + (q * q) / n
  const c = r * r
  const s = Math.sqrt(Math.max(0, b * b - 4 * a * c))
  return [(b - s) / (2 * a), (b + s) / (2 * a)]
}

interface Row {
  idx: number
  rbar: number
  lo: number
  hi: number
  range: [number, number]
  covers: boolean
}

export function CICoverageWidget() {
  const [p, setP] = useState(0.3)
  const [n, setN] = useState(50)
  const [levelIdx, setLevelIdx] = useState(1)
  const [method, setMethod] = useState<Method>('plugin')
  const [seed, setSeed] = useState(2024)
  const q = LEVELS[levelIdx].q

  // Sample means depend only on (seed, p, n): switching method reuses the same data.
  const means = useMemo(() => {
    const rand = mulberry32(seed)
    const out: number[] = []
    for (let k = 0; k < REPS; k++) {
      let s = 0
      for (let i = 0; i < n; i++) if (rand() < p) s++
      out.push(s / n)
    }
    return out
  }, [seed, p, n])

  const summary = useMemo(() => {
    return METHODS.map(m => {
      let hits = 0
      let width = 0
      for (const r of means) {
        const [lo, hi] = interval(m.id, r, n, q)
        if (lo <= p && p <= hi) hits++
        width += hi - lo
      }
      return { ...m, coverage: hits / REPS, width: width / REPS }
    })
  }, [means, n, q, p])

  const rows: Row[] = useMemo(() => means.map((r, idx) => {
    const [lo, hi] = interval(method, r, n, q)
    const clip = (x: number) => Math.min(1, Math.max(0, x))
    return { idx: idx + 1, rbar: r, lo, hi, range: [clip(lo), clip(hi)], covers: lo <= p && p <= hi }
  }), [means, method, n, q, p])

  const current = summary.find(s => s.id === method)!
  const misses = rows.filter(r => !r.covers).length

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: How Often Does a 95% Interval Catch p?</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Each horizontal bar is the interval built from one simulated sample of n Bernoulli(p) draws; the dashed line is the
        true p. Red bars miss it. Change the method and watch the coverage and average width. Try a small n with p near 0 or 1:
        the plug-in interval undercovers, the conservative one overcovers.
      </p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-4 text-sm text-gray-700 dark:text-gray-300">
        <label>
          true p:
          <input type="range" min={0.02} max={0.98} step={0.01} value={p} onChange={e => setP(Number(e.target.value))}
            className="ml-2 w-32 align-middle accent-blue-500" />
          <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{p.toFixed(2)}</span>
        </label>
        <label>
          n:
          <input type="range" min={5} max={500} step={5} value={n} onChange={e => setN(Number(e.target.value))}
            className="ml-2 w-32 align-middle accent-blue-500" />
          <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{n}</span>
        </label>
        <label>
          level:
          <select value={levelIdx} onChange={e => setLevelIdx(Number(e.target.value))}
            className="ml-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-1 py-0.5">
            {LEVELS.map((l, i) => <option key={l.level} value={i}>{l.level}% (q = {l.q})</option>)}
          </select>
        </label>
        <button onClick={() => setSeed(s => s + 1)}
          className="px-3 py-1 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
          Resample
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {METHODS.map(m => (
          <button key={m.id} onClick={() => setMethod(m.id)}
            className={`px-3 py-1 rounded-md text-sm border ${method === m.id
              ? 'bg-blue-600 text-white border-blue-600'
              : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4 text-sm">
        {summary.map(s => (
          <div key={s.id} className={`rounded-md px-3 py-2 ${s.id === method
            ? 'bg-blue-50 dark:bg-blue-900/30 ring-1 ring-blue-400'
            : 'bg-gray-50 dark:bg-gray-900/40'}`}>
            <div className="font-medium text-gray-800 dark:text-gray-200">{s.label}</div>
            <div className="font-mono text-gray-700 dark:text-gray-300">
              coverage {(s.coverage * 100).toFixed(0)}% · width {s.width.toFixed(3)}
            </div>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={420}>
        <BarChart data={rows} layout="vertical" margin={{ top: 5, right: 20, bottom: 20, left: 0 }} barCategoryGap={1}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} horizontal={false} />
          <XAxis type="number" domain={[0, 1]} tick={{ fontSize: 11, fill: '#9ca3af' }} allowDataOverflow
            label={{ value: 'interval for p', position: 'insideBottom', offset: -10, fontSize: 12, fill: '#9ca3af' }} />
          <YAxis type="category" dataKey="idx" hide />
          <Tooltip
            cursor={{ fill: '#6b7280', opacity: 0.1 }}
            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }}
            labelStyle={{ color: '#d1d5db' }}
            itemStyle={{ color: '#d1d5db' }}
            labelFormatter={(l) => `sample #${l}`}
            formatter={(_v, _name, item) => {
              const r = (item as { payload: Row }).payload
              return [`[${r.lo.toFixed(3)}, ${r.hi.toFixed(3)}]  (R̄ = ${r.rbar.toFixed(3)})`, 'interval']
            }}
          />
          <Bar dataKey="range" isAnimationActive={false}>
            {rows.map(r => <Cell key={r.idx} fill={r.covers ? '#3b82f6' : '#ef4444'} />)}
          </Bar>
          <ReferenceLine x={p} stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 3" />
        </BarChart>
      </ResponsiveContainer>

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        {current.label}: {REPS - misses} of {REPS} intervals contain p = {p.toFixed(2)} (target {LEVELS[levelIdx].level}%).
        Bars are clipped to [0, 1] for display; coverage and width use the unclipped intervals.
      </p>
    </div>
  )
}
