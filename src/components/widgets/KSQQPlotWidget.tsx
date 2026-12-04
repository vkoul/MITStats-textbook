import { useMemo, useState } from 'react'
import { ComposedChart, Line, Scatter, XAxis, YAxis, CartesianGrid, ReferenceLine, ResponsiveContainer, Legend } from 'recharts'

type DistKey = 'normal' | 't3' | 'exp' | 'unif'

const DISTS: { key: DistKey; label: string; note: string }[] = [
  { key: 'normal', label: 'Normal N(0,1)', note: 'H₀ is true: the ECDF hugs Φ and the QQ points hug y = x.' },
  { key: 't3', label: 'Heavy-tailed t(3)', note: 'Rescaled to variance 1. Look at the QQ ends: an S-shape steeper than y = x (heavy tails).' },
  { key: 'exp', label: 'Skewed Exp(1) − 1', note: 'Mean 0, variance 1, but skewed: the QQ plot bends upward (convex) and the left tail is cut off.' },
  { key: 'unif', label: 'Uniform(−√3, √3)', note: 'Mean 0, variance 1, light tails: the QQ plot flattens at both ends.' },
]

// Seeded PRNG so re-renders never reshuffle the sample
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function gauss(rand: () => number): number {
  const u = Math.max(rand(), 1e-12)
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand())
}

function draw(key: DistKey, rand: () => number): number {
  switch (key) {
    case 'normal': return gauss(rand)
    case 't3': {
      const z = gauss(rand)
      const chi = gauss(rand) ** 2 + gauss(rand) ** 2 + gauss(rand) ** 2
      return z / Math.sqrt(chi / 3) / Math.sqrt(3) // t(3) has variance 3
    }
    case 'exp': return -Math.log(Math.max(rand(), 1e-12)) - 1
    case 'unif': return (2 * rand() - 1) * Math.sqrt(3)
  }
}

// Standard normal CDF via the Abramowitz–Stegun erf approximation (error < 1.5e-7)
function phi(x: number): number {
  const z = Math.abs(x) / Math.SQRT2
  const t = 1 / (1 + 0.3275911 * z)
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z)
  return x >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf)
}

// Standard normal quantile (Acklam's rational approximation)
function phiInv(p: number): number {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239]
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572]
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783]
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416]
  const tail = (q: number) => (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  if (p < 0.02425) return tail(Math.sqrt(-2 * Math.log(p)))
  if (p > 1 - 0.02425) return -tail(Math.sqrt(-2 * Math.log(1 - p)))
  const q = p - 0.5
  const r = q * q
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
}

// Asymptotic KS p-value: P(sup|B(t)| > t) = 2 Σ (-1)^(k-1) exp(-2k²t²)
function ksPValue(t: number): number {
  if (t < 0.3) return 1
  let s = 0
  for (let k = 1; k <= 100; k++) s += 2 * (k % 2 === 1 ? 1 : -1) * Math.exp(-2 * k * k * t * t)
  return Math.min(1, Math.max(0, s))
}

export function KSQQPlotWidget() {
  const [dist, setDist] = useState<DistKey>('normal')
  const [n, setN] = useState(50)
  const [seed, setSeed] = useState(8)

  const result = useMemo(() => {
    const rand = mulberry32(seed * 7919 + n)
    const xs = Array.from({ length: n }, () => draw(dist, rand)).sort((p, q) => p - q)
    // KS statistic via the practical formula: max over order statistics of both one-sided gaps
    let D = 0, argX = xs[0], lo = 0, hi = 0
    xs.forEach((x, idx) => {
      const i = idx + 1
      const F0 = phi(x)
      const gBefore = Math.abs((i - 1) / n - F0)
      const gAfter = Math.abs(i / n - F0)
      if (gBefore > D) { D = gBefore; argX = x; lo = Math.min((i - 1) / n, F0); hi = Math.max((i - 1) / n, F0) }
      if (gAfter > D) { D = gAfter; argX = x; lo = Math.min(i / n, F0); hi = Math.max(i / n, F0) }
    })
    const left = Math.min(-3.5, xs[0] - 0.2)
    const right = Math.max(3.5, xs[n - 1] + 0.2)
    const ecdf = [{ x: left, y: 0 }, ...xs.map((x, idx) => ({ x, y: (idx + 1) / n })), { x: right, y: 1 }]
    const cdf = Array.from({ length: 141 }, (_, k) => {
      const x = left + ((right - left) * k) / 140
      return { x, y: phi(x) }
    })
    // QQ points (Φ⁻¹(i/n), X_(i)), i = 1..n−1, as on the slides
    const qq = xs.slice(0, n - 1).map((x, idx) => ({ x: phiInv((idx + 1) / n), y: x }))
    const Tn = Math.sqrt(n) * D
    return { ecdf, cdf, qq, D, Tn, argX, lo, hi, left, right, p: ksPValue(Tn) }
  }, [dist, n, seed])

  const note = DISTS.find(d => d.key === dist)?.note
  const reject = result.Tn > 1.358
  const tick = { fontSize: 11 }

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Kolmogorov–Smirnov & QQ-plot Visualizer</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Pick the "true" distribution, then test H₀: X ∼ N(0,1). All four choices have mean 0 and variance 1, so only the
        <em> shape</em> differs. Watch the red bar (the largest vertical gap D<sub>n</sub>) and the bend of the QQ-plot. Increase n to see
        Glivenko–Cantelli at work under H₀ — and growing power under the alternatives.
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {DISTS.map(d => (
          <button key={d.key} onClick={() => setDist(d.key)}
            className={`px-3 py-1 rounded-md text-sm border ${dist === d.key
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600'}`}>
            {d.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-700 dark:text-gray-300">
        <label>Sample size n:
          <input type="range" min={10} max={500} step={10} value={n} onChange={e => setN(Number(e.target.value))} className="ml-2 w-40 align-middle accent-blue-500" />
          <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{n}</span>
        </label>
        <button onClick={() => setSeed(s => s + 1)} className="px-3 py-1 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700">Resample</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3 text-sm">
        <div className="rounded-md bg-red-50 dark:bg-red-900/30 px-3 py-2 text-red-800 dark:text-red-200">D<sub>n</sub> = sup|F<sub>n</sub> − Φ|: <span className="font-mono font-semibold">{result.D.toFixed(3)}</span></div>
        <div className="rounded-md bg-blue-50 dark:bg-blue-900/30 px-3 py-2 text-blue-800 dark:text-blue-200">T<sub>n</sub> = √n·D<sub>n</sub>: <span className="font-mono font-semibold">{result.Tn.toFixed(3)}</span></div>
        <div className="rounded-md bg-gray-50 dark:bg-gray-700 px-3 py-2 text-gray-800 dark:text-gray-200">asympt. p-value: <span className="font-mono font-semibold">{result.p < 0.0001 ? '< 0.0001' : result.p.toFixed(4)}</span></div>
        <div className={`rounded-md px-3 py-2 ${reject ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200' : 'bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-200'}`}>
          α = 5% (q ≈ 1.358): <strong>{reject ? 'reject H₀' : 'fail to reject'}</strong>
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{note}</p>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Empirical CDF F<sub>n</sub> vs N(0,1) CDF Φ</p>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
              <XAxis type="number" dataKey="x" domain={[result.left, result.right]} tick={tick} tickFormatter={(v: number) => v.toFixed(0)} allowDuplicatedCategory={false} />
              <YAxis type="number" domain={[0, 1]} tick={tick} />
              <Legend verticalAlign="top" height={24} />
              <Line data={result.cdf} dataKey="y" name="Φ(t)" type="monotone" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line data={result.ecdf} dataKey="y" name="Fₙ(t)" type="stepAfter" stroke="#f59e0b" strokeWidth={2} dot={false} isAnimationActive={false} />
              <ReferenceLine segment={[{ x: result.argX, y: result.lo }, { x: result.argX, y: result.hi }]} stroke="#ef4444" strokeWidth={4} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Normal QQ-plot: (Φ⁻¹(i/n), X<sub>(i)</sub>)</p>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
              <XAxis type="number" dataKey="x" domain={[-3, 3]} tick={tick} name="theoretical" />
              <YAxis type="number" dataKey="y" domain={['auto', 'auto']} tick={tick} tickFormatter={(v: number) => v.toFixed(1)} name="sample" />
              <Legend verticalAlign="top" height={24} />
              <ReferenceLine segment={[{ x: -3, y: -3 }, { x: 3, y: 3 }]} stroke="#9ca3af" strokeDasharray="5 3" ifOverflow="extendDomain" />
              <Scatter data={result.qq} name="sample vs theoretical quantiles" fill="#10b981" isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Dashed grey line: y = x. The 5% cutoff 1.358 is the asymptotic (Donsker) quantile of sup|𝔹(t)|; for small n use the exact K-S table instead.
      </p>
    </div>
  )
}
