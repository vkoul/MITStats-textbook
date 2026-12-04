import { useMemo, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip, Legend, ReferenceLine } from 'recharts'

// Seeded PRNG so re-renders never reshuffle the simulation.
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

function gaussian(rng: () => number): number {
  const u = Math.max(rng(), 1e-12)
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng())
}

type Base = 'gaussian' | 'cauchy'
type Key = 'mean' | 'median' | 'huber'

const HUBER_K = 1.345

function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b)
  const m = s.length >> 1
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

// Huber M-estimator of location (scale fixed at 1): solve sum psi(X_i - mu) = 0 by iterative reweighting.
function huber(xs: number[], start: number): number {
  let mu = start
  for (let it = 0; it < 30; it++) {
    let num = 0
    let den = 0
    for (const x of xs) {
      const r = Math.abs(x - mu)
      const w = r <= HUBER_K ? 1 : HUBER_K / r
      num += w * x
      den += w
    }
    const next = num / den
    if (Math.abs(next - mu) < 1e-8) return next
    mu = next
  }
  return mu
}

const REPS = 600
const RANGE = 1.5
const BINS = 30

export function RobustMEstimatorWidget() {
  const [n, setN] = useState(50)
  const [eps, setEps] = useState(0.1)
  const [outlier, setOutlier] = useState(10)
  const [base, setBase] = useState<Base>('gaussian')
  const [seed, setSeed] = useState(7)

  const { hist, stats } = useMemo(() => {
    const rng = mulberry32(seed)
    const est: Record<Key, number[]> = { mean: [], median: [], huber: [] }
    for (let r = 0; r < REPS; r++) {
      const xs: number[] = []
      for (let i = 0; i < n; i++) {
        if (rng() < eps) xs.push(outlier + gaussian(rng))
        else xs.push(base === 'gaussian' ? gaussian(rng) : Math.tan(Math.PI * (rng() - 0.5)))
      }
      const med = median(xs)
      est.mean.push(xs.reduce((a, b) => a + b, 0) / n)
      est.median.push(med)
      est.huber.push(huber(xs, med))
    }
    const width = (2 * RANGE) / BINS
    const hist = Array.from({ length: BINS }, (_, b) => ({ x: Number((-RANGE + (b + 0.5) * width).toFixed(2)), mean: 0, median: 0, huber: 0 }))
    const keys: Key[] = ['mean', 'median', 'huber']
    const stats = keys.map(k => {
      const v = est[k]
      for (const e of v) {
        const b = Math.floor((e + RANGE) / width)
        if (b >= 0 && b < BINS) hist[b][k] += 1 / (REPS * width)
      }
      const bias = v.reduce((a, b) => a + b, 0) / REPS
      const mse = v.reduce((a, b) => a + b * b, 0) / REPS
      const outside = v.filter(e => Math.abs(e) > RANGE).length
      return { k, bias, rmse: Math.sqrt(mse), outside }
    })
    return { hist, stats }
  }, [n, eps, outlier, base, seed])

  const label: Record<Key, string> = { mean: 'Sample mean', median: 'Sample median', huber: 'Huber (k = 1.345)' }
  const color: Record<Key, string> = { mean: '#ef4444', median: '#3b82f6', huber: '#10b981' }

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Three M-estimators of a Location Under Contamination</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        The true location is m = 0. Each of {REPS} simulated samples has n points; a fraction ε of them are replaced by
        outliers drawn around the chosen location. The curves show the sampling distribution of each estimator. Start with
        ε = 0 (the mean wins, the median pays ≈ π/2 in variance), then add outliers or switch to Cauchy noise and watch the mean fall apart.
      </p>

      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-4 text-sm text-gray-700 dark:text-gray-300">
        <label>Sample size n: <span className="font-mono text-blue-600 dark:text-blue-400">{n}</span>
          <input type="range" min={10} max={200} step={10} value={n} onChange={e => setN(Number(e.target.value))} className="w-full accent-blue-500" />
        </label>
        <label>Contamination ε: <span className="font-mono text-blue-600 dark:text-blue-400">{eps.toFixed(2)}</span>
          <input type="range" min={0} max={0.3} step={0.02} value={eps} onChange={e => setEps(Number(e.target.value))} className="w-full accent-blue-500" />
        </label>
        <label>Outlier location: <span className="font-mono text-blue-600 dark:text-blue-400">{outlier}</span>
          <input type="range" min={0} max={30} step={1} value={outlier} onChange={e => setOutlier(Number(e.target.value))} className="w-full accent-blue-500" />
        </label>
        <div className="flex items-center gap-2 flex-wrap">
          {(['gaussian', 'cauchy'] as Base[]).map(b => (
            <button key={b} onClick={() => setBase(b)}
              className={`px-3 py-1 rounded border text-xs ${base === b ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'}`}>
              {b === 'gaussian' ? 'Clean noise: N(0,1)' : 'Clean noise: Cauchy'}
            </button>
          ))}
          <button onClick={() => setSeed(s => s + 1)} className="px-3 py-1 rounded border text-xs border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">Resample</button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={hist} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis dataKey="x" type="number" domain={[-RANGE, RANGE]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }}
            labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }} formatter={(v: number) => v.toFixed(2)} />
          <Legend verticalAlign="top" height={30} />
          <ReferenceLine x={0} stroke="#9ca3af" strokeDasharray="4 2" />
          {(['mean', 'median', 'huber'] as Key[]).map(k => (
            <Line key={k} type="monotone" dataKey={k} name={label[k]} stroke={color[k]} strokeWidth={2.2} dot={false} isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>

      <table className="w-full text-sm mt-3 text-gray-700 dark:text-gray-300">
        <thead><tr className="text-left border-b border-gray-200 dark:border-gray-700">
          <th className="py-1">Estimator</th><th>Average estimate (bias)</th><th>RMSE</th><th>Off-chart (|est| &gt; {RANGE})</th>
        </tr></thead>
        <tbody>
          {stats.map(s => (
            <tr key={s.k} className="border-b border-gray-100 dark:border-gray-700/50">
              <td className="py-1" style={{ color: color[s.k] }}>{label[s.k]}</td>
              <td className="font-mono">{Math.abs(s.bias) > 1e3 ? s.bias.toExponential(1) : s.bias.toFixed(3)}</td>
              <td className="font-mono">{s.rmse > 1e3 ? s.rmse.toExponential(1) : s.rmse.toFixed(3)}</td>
              <td className="font-mono">{s.outside} / {REPS}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Notice: with outliers far away, the mean is dragged by roughly ε × (outlier location), while the median and Huber barely move.
        Huber keeps most of the mean&apos;s efficiency on clean Gaussian data and most of the median&apos;s robustness.
      </p>
    </div>
  )
}
