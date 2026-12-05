import { useMemo, useState } from 'react'
import { ComposedChart, Area, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid, ReferenceLine, Tooltip, Legend } from 'recharts'

// ── Numerical helpers (Lanczos log-gamma, regularized incomplete beta, quantile by bisection) ──
const LANCZOS = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
  12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]

function logGamma(z: number): number {
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z)
  const x = z - 1
  let s = 0.99999999999980993
  LANCZOS.forEach((c, i) => { s += c / (x + i + 1) })
  const t = x + LANCZOS.length - 0.5
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(s)
}

function betaPdf(x: number, a: number, b: number): number {
  if (x <= 0 || x >= 1) return 0
  const logB = logGamma(a) + logGamma(b) - logGamma(a + b)
  return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - logB)
}

// Continued fraction for the incomplete beta function (Numerical Recipes, betacf)
function betacf(x: number, a: number, b: number): number {
  const tiny = 1e-30
  let c = 1
  let d = 1 - ((a + b) * x) / (a + 1)
  if (Math.abs(d) < tiny) d = tiny
  d = 1 / d
  let h = d
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2))
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny
    d = 1 / d; h *= d * c
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1))
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny
    d = 1 / d
    const del = d * c
    h *= del
    if (Math.abs(del - 1) < 1e-12) break
  }
  return h
}

function betaCdf(x: number, a: number, b: number): number {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const front = Math.exp(a * Math.log(x) + b * Math.log(1 - x) - (logGamma(a) + logGamma(b) - logGamma(a + b)))
  return x < (a + 1) / (a + b + 2) ? (front * betacf(x, a, b)) / a : 1 - (front * betacf(1 - x, b, a)) / b
}

function betaQuantile(q: number, a: number, b: number): number {
  let lo = 0
  let hi = 1
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (betaCdf(mid, a, b) < q) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

const PRESETS: { label: string; a: number; b: number }[] = [
  { label: 'Uniform Beta(1, 1)', a: 1, b: 1 },
  { label: 'Jeffreys Beta(½, ½)', a: 0.5, b: 0.5 },
  { label: 'Strong prior Beta(20, 20)', a: 20, b: 20 },
]

interface Point { x: number; prior: number; posterior: number; band: number | null }

export function BetaBinomialWidget() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)
  const [n, setN] = useState(10)
  const [k, setK] = useState(7)

  const succ = Math.min(k, n)
  const pa = a + succ
  const pb = b + n - succ

  const stats = useMemo(() => {
    const mean = pa / (pa + pb)
    // Mode of Beta(pa, pb): interior only if both > 1; otherwise at a boundary, or not unique
    const map = pa > 1 && pb > 1 ? (pa - 1) / (pa + pb - 2) : null
    const mapNote = map !== null ? null
      : (pa === 1 && pb === 1) || (pa < 1 && pb < 1) ? 'not unique'
      : pa <= 1 && pb >= 1 ? 'at 0 (boundary)'
      : 'at 1 (boundary)'
    const mle = n > 0 ? succ / n : null
    const lo = betaQuantile(0.025, pa, pb)
    const hi = betaQuantile(0.975, pa, pb)
    return { mean, map, mapNote, mle, lo, hi }
  }, [pa, pb, n, succ])

  const { data, yMax } = useMemo(() => {
    const pts: Point[] = []
    let peak = 0
    for (let i = 1; i < 400; i++) {
      const x = i / 400
      const post = betaPdf(x, pa, pb)
      peak = Math.max(peak, post, Math.min(betaPdf(x, a, b), 12))
      pts.push({ x, prior: betaPdf(x, a, b), posterior: post, band: x >= stats.lo && x <= stats.hi ? post : null })
    }
    const top = Math.ceil(peak * 1.1 * 2) / 2
    // clip the prior so a U-shaped Jeffreys prior does not flatten the chart
    return { data: pts.map(p => ({ ...p, prior: Math.min(p.prior, top) })), yMax: top }
  }, [a, b, pa, pb, stats.lo, stats.hi])

  const slider = (label: string, value: number, set: (v: number) => void, min: number, max: number, step: number) => (
    <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
      <span className="w-28">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => set(Number(e.target.value))} className="w-36 accent-indigo-500" />
      <span className="font-mono text-indigo-600 dark:text-indigo-400 w-10">{value}</span>
    </label>
  )

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Beta–Binomial Updater</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Pick a prior Beta(a, b) and some data (k successes in n trials). The posterior is Beta(a + k, b + n − k).
        Notice how a weak prior is quickly overwhelmed by data, while Beta(20, 20) drags the posterior mean towards ½ —
        and how the posterior mean, MAP and MLE all converge as n grows.
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {PRESETS.map(p => (
          <button key={p.label} onClick={() => { setA(p.a); setB(p.b) }}
            className={`px-3 py-1 rounded-md text-xs border ${a === p.a && b === p.b
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
            {p.label}
          </button>
        ))}
        <button onClick={() => { setN(124); setK(80) }}
          className="px-3 py-1 rounded-md text-xs border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
          Kiss data (80 / 124)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
        {slider('Prior a', a, setA, 0.5, 30, 0.5)}
        {slider('Prior b', b, setB, 0.5, 30, 0.5)}
        {slider('Trials n', n, v => { setN(v); if (k > v) setK(v) }, 0, 150, 1)}
        {slider('Successes k', succ, setK, 0, n, 1)}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 text-sm">
        <div className="rounded-md bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-indigo-800 dark:text-indigo-200">
          Posterior: <span className="font-mono">Beta({pa}, {pb})</span>
        </div>
        <div className="rounded-md bg-green-50 dark:bg-green-900/30 px-3 py-2 text-green-800 dark:text-green-200">
          Mean: <span className="font-mono">{stats.mean.toFixed(3)}</span>
        </div>
        <div className="rounded-md bg-rose-50 dark:bg-rose-900/30 px-3 py-2 text-rose-800 dark:text-rose-200">
          MAP: <span className="font-mono">{stats.map === null ? stats.mapNote : stats.map.toFixed(3)}</span>
        </div>
        <div className="rounded-md bg-amber-50 dark:bg-amber-900/30 px-3 py-2 text-amber-800 dark:text-amber-200">
          MLE k/n: <span className="font-mono">{stats.mle === null ? '—' : stats.mle.toFixed(3)}</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis dataKey="x" type="number" domain={[0, 1]} ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]} tick={{ fontSize: 11 }} />
          <YAxis domain={[0, yMax]} allowDataOverflow tick={{ fontSize: 11 }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }}
            labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }}
            labelFormatter={(v) => `p = ${Number(v).toFixed(3)}`}
            formatter={(v) => (typeof v === 'number' ? v.toFixed(3) : String(v))}
          />
          <Legend verticalAlign="top" height={30} />
          <Area dataKey="band" name="95% credible interval" stroke="none" fill="#6366f1" fillOpacity={0.25} connectNulls={false} isAnimationActive={false} />
          <Line dataKey="prior" name="Prior" stroke="#9ca3af" strokeWidth={2} strokeDasharray="6 3" dot={false} isAnimationActive={false} />
          <Line dataKey="posterior" name="Posterior" stroke="#6366f1" strokeWidth={2.5} dot={false} isAnimationActive={false} />
          <ReferenceLine x={stats.mean} stroke="#22c55e" strokeWidth={2} />
          {stats.map !== null && <ReferenceLine x={stats.map} stroke="#f43f5e" strokeDasharray="4 2" strokeWidth={2} />}
          {stats.mle !== null && <ReferenceLine x={stats.mle} stroke="#f59e0b" strokeDasharray="2 2" strokeWidth={2} />}
        </ComposedChart>
      </ResponsiveContainer>

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Shaded: equal-tailed 95% credible interval [{stats.lo.toFixed(3)}, {stats.hi.toFixed(3)}] ·
        green = posterior mean · red dashed = MAP · amber dotted = MLE. The prior curve is clipped at the top of the chart.
      </p>
    </div>
  )
}
