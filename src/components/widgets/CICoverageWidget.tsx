import { useMemo, useState } from 'react'
import {
  BarChart, Bar, Cell, XAxis, YAxis, ResponsiveContainer, CartesianGrid, ReferenceLine, Tooltip,
  LineChart, Line, Legend,
} from 'recharts'
import {
  PROPORTION_METHOD_LABEL, coverageFromIntervals, expectedWidth, monteCarloSE, mulberry32,
  proportionInterval, proportionIntervals, type ProportionMethod,
} from '../../lib/stats'

const METHODS: ProportionMethod[] = ['wald', 'conservative', 'wilson', 'clopper-pearson']
const COLORS: Record<ProportionMethod, string> = {
  wald: '#ef4444', conservative: '#a855f7', wilson: '#3b82f6', 'clopper-pearson': '#10b981',
}
const LEVELS = [0.9, 0.95, 0.99]
const REPS = 100
const P_GRID = Array.from({ length: 99 }, (_, i) => (i + 1) / 100)

interface Row { idx: number; k: number; lo: number; hi: number; range: [number, number]; covers: boolean }

export function CICoverageWidget() {
  const [p, setP] = useState(0.3)
  const [n, setN] = useState(50)
  const [level, setLevel] = useState(0.95)
  const [method, setMethod] = useState<ProportionMethod>('wald')
  const [seed, setSeed] = useState(2024)
  const alpha = 1 - level

  // Success counts depend only on (seed, p, n): switching method reuses the same simulated data.
  const counts = useMemo(() => {
    const rand = mulberry32(seed)
    return Array.from({ length: REPS }, () => { let s = 0; for (let i = 0; i < n; i++) if (rand() < p) s++; return s })
  }, [seed, p, n])

  // The n + 1 possible intervals per method do not depend on p: compute once per (n, level).
  const intervals = useMemo(
    () => Object.fromEntries(METHODS.map(m => [m, proportionIntervals(n, alpha, m)])) as Record<ProportionMethod, ReturnType<typeof proportionIntervals>>,
    [n, alpha],
  )

  const summary = useMemo(() => METHODS.map(m => {
    const hits = counts.filter(k => intervals[m][k].lo <= p && p <= intervals[m][k].hi).length / REPS
    return { m, exact: coverageFromIntervals(intervals[m], p), sim: hits, width: expectedWidth(n, p, alpha, m) }
  }), [counts, intervals, p, n, alpha])

  const curve = useMemo(() => P_GRID.map(pp => {
    const row: Record<string, number> = { p: pp }
    for (const m of METHODS) row[m] = 100 * coverageFromIntervals(intervals[m], pp)
    return row
  }), [intervals])

  const rows: Row[] = useMemo(() => counts.map((k, i) => {
    const { lo, hi } = proportionInterval(k, n, alpha, method)
    const clip = (x: number) => Math.min(1, Math.max(0, x))
    return { idx: i + 1, k, lo, hi, range: [clip(lo), clip(hi)], covers: lo <= p && p <= hi }
  }), [counts, method, n, alpha, p])

  const cur = summary.find(s => s.m === method)!
  const se = monteCarloSE(cur.exact, REPS)
  const axis = { fontSize: 11, fill: '#9ca3af' }

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: How Often Does a Confidence Interval Catch p?</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
        <strong>Predict first:</strong> with n = 20 and p = 0.05, which of the four intervals do you expect to cover p least often?
        Then set the sliders and check. Each bar below is the interval from one simulated sample of n Bernoulli(p) draws (red =
        misses p). The cards show the <em>exact</em> coverage, computed by summing binomial probabilities over all n + 1
        possible outcomes, next to the simulated rate from these {REPS} samples.
      </p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 my-4 text-sm text-gray-700 dark:text-gray-300">
        <label>
          true p:
          <input type="range" min={0.01} max={0.99} step={0.01} value={p} onChange={e => setP(Number(e.target.value))}
            aria-label="true p" className="ml-2 w-32 align-middle accent-blue-500" />
          <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{p.toFixed(2)}</span>
        </label>
        <label>
          n:
          <input type="range" min={5} max={300} step={1} value={n} onChange={e => setN(Number(e.target.value))}
            aria-label="sample size n" className="ml-2 w-32 align-middle accent-blue-500" />
          <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{n}</span>
        </label>
        <label>
          level:
          <select value={level} onChange={e => setLevel(Number(e.target.value))}
            className="ml-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-1 py-0.5">
            {LEVELS.map(l => <option key={l} value={l}>{Math.round(l * 100)}%</option>)}
          </select>
        </label>
        <button onClick={() => setSeed(s => s + 1)}
          className="px-3 py-1 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">Resample</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-4 text-sm">
        {summary.map(s => (
          <button key={s.m} onClick={() => setMethod(s.m)} aria-pressed={s.m === method}
            className={`text-left rounded-md px-3 py-2 border ${s.m === method
              ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-400'
              : 'bg-gray-50 dark:bg-gray-900/40 border-transparent hover:border-gray-300 dark:hover:border-gray-600'}`}>
            <div className="font-medium" style={{ color: COLORS[s.m] }}>{PROPORTION_METHOD_LABEL[s.m]}</div>
            <div className="font-mono text-gray-700 dark:text-gray-300">exact {(100 * s.exact).toFixed(1)}%</div>
            <div className="font-mono text-xs text-gray-500 dark:text-gray-400">simulated {(100 * s.sim).toFixed(0)}% · E[width] {s.width.toFixed(3)}</div>
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={rows} layout="vertical" margin={{ top: 5, right: 20, bottom: 20, left: 0 }} barCategoryGap={1}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} horizontal={false} />
          <XAxis type="number" domain={[0, 1]} tick={axis} allowDataOverflow
            label={{ value: `${PROPORTION_METHOD_LABEL[method]} interval for p`, position: 'insideBottom', offset: -10, fontSize: 12, fill: '#9ca3af' }} />
          <YAxis type="category" dataKey="idx" hide />
          <Tooltip cursor={{ fill: '#6b7280', opacity: 0.1 }}
            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }}
            labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }}
            labelFormatter={(l) => `sample #${l}`}
            formatter={(_v, _name, item) => {
              const r = (item as { payload: Row }).payload
              return [`[${r.lo.toFixed(3)}, ${r.hi.toFixed(3)}]  (k = ${r.k} of ${n})`, 'interval']
            }} />
          <Bar dataKey="range" isAnimationActive={false}>
            {rows.map(r => <Cell key={r.idx} fill={r.covers ? '#3b82f6' : '#ef4444'} />)}
          </Bar>
          <ReferenceLine x={p} stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 3" />
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 mb-4">
        {rows.filter(r => r.covers).length} of {REPS} simulated intervals contain p. With only {REPS} samples this rate has a
        Monte Carlo standard error of about ±{(100 * se).toFixed(1)} percentage points, so trust the exact figure above.
        Bars are clipped to [0, 1] for display; coverage uses the unclipped intervals.
      </p>

      <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm mb-1">Exact coverage as a function of the true p (n = {n})</h4>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={curve} margin={{ top: 5, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis dataKey="p" type="number" domain={[0, 1]} tick={axis}
            label={{ value: 'true p', position: 'insideBottom', offset: -10, fontSize: 12, fill: '#9ca3af' }} />
          <YAxis domain={[Math.min(80, Math.floor(Math.min(...curve.map(r => r.wald)) / 5) * 5), 100]} tick={axis} allowDataOverflow
            label={{ value: 'coverage %', angle: -90, position: 'insideLeft', fontSize: 12, fill: '#9ca3af' }} />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }}
            labelStyle={{ color: '#d1d5db' }} labelFormatter={(l) => `p = ${Number(l).toFixed(2)}`}
            formatter={(v, name) => [`${Number(v).toFixed(1)}%`, PROPORTION_METHOD_LABEL[name as ProportionMethod] ?? String(name)]} />
          <Legend formatter={(name) => PROPORTION_METHOD_LABEL[name as ProportionMethod] ?? String(name)} wrapperStyle={{ fontSize: 12 }} />
          <ReferenceLine y={100 * level} stroke="#f59e0b" strokeDasharray="5 3" />
          <ReferenceLine x={p} stroke="#9ca3af" strokeDasharray="2 4" />
          {METHODS.map(m => (
            <Line key={m} type="linear" dataKey={m} stroke={COLORS[m]} dot={false} strokeWidth={m === method ? 2.5 : 1.25} isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
        The orange line is the nominal {Math.round(level * 100)}%. The curves are jagged because the binomial is discrete: as p
        moves, whole outcomes k enter or leave the interval. Only Clopper–Pearson stays at or above the line for every p; the
        others are guaranteed only as n → ∞. Try n = 5 (conservative: 93.75% at p = 0.5) and small p with n = 20.
      </p>
    </div>
  )
}
