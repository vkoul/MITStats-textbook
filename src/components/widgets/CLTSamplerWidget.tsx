import { useMemo, useState } from 'react'
import {
  ComposedChart, Bar, Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend,
} from 'recharts'

type Dist = 'bernoulli' | 'exponential' | 'uniform'

// Small seeded PRNG so re-renders do not reshuffle the draws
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

const normalPdf = (x: number) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI)

function params(dist: Dist, p: number): { mu: number; sigma: number; label: string } {
  if (dist === 'bernoulli') return { mu: p, sigma: Math.sqrt(p * (1 - p)), label: `Ber(${p.toFixed(2)})` }
  if (dist === 'exponential') return { mu: 1, sigma: 1, label: 'Exp(1)' }
  return { mu: 0.5, sigma: Math.sqrt(1 / 12), label: 'Unif[0, 1]' }
}

function draw(dist: Dist, p: number, rand: () => number): number {
  const u = rand()
  if (dist === 'bernoulli') return u < p ? 1 : 0
  if (dist === 'exponential') return -Math.log(1 - u)
  return u
}

const REPS = 2000
const BIN = 0.25
const LO = -4
const NBINS = 32
const PATH_LEN = 500

const fmt = (v: unknown) => (typeof v === 'number' ? v.toFixed(3) : String(v))

export function CLTSamplerWidget() {
  const [dist, setDist] = useState<Dist>('exponential')
  const [n, setN] = useState(10)
  const [p, setP] = useState(0.3)
  const [seed, setSeed] = useState(1)
  const [showPath, setShowPath] = useState(false)

  const { mu, sigma, label } = params(dist, p)

  const { hist, tailFrac } = useMemo(() => {
    const rand = mulberry32(seed * 7919 + n)
    const counts = new Array<number>(NBINS).fill(0)
    let tail = 0
    for (let r = 0; r < REPS; r++) {
      let s = 0
      for (let i = 0; i < n; i++) s += draw(dist, p, rand)
      const z = (Math.sqrt(n) * (s / n - mu)) / sigma
      if (Math.abs(z) > 1.96) tail++
      const k = Math.floor((z - LO) / BIN)
      if (k >= 0 && k < NBINS) counts[k]++
    }
    const rows = counts.map((c, k) => {
      const mid = LO + (k + 0.5) * BIN
      return { x: mid.toFixed(2), empirical: c / (REPS * BIN), normal: normalPdf(mid) }
    })
    return { hist: rows, tailFrac: tail / REPS }
  }, [dist, n, p, seed, mu, sigma])

  const path = useMemo(() => {
    const rand = mulberry32(seed * 104729 + 17)
    const rows: { i: number; avg: number }[] = []
    let s = 0
    for (let i = 1; i <= PATH_LEN; i++) {
      s += draw(dist, p, rand)
      if (i <= 20 || i % 5 === 0) rows.push({ i, avg: s / i })
    }
    return rows
  }, [dist, p, seed])

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: The CLT Sampler</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Pick a distribution and a sample size n. We draw {REPS.toLocaleString()} independent samples of size n,
        compute the standardized mean √n(X̄ₙ − μ)/σ for each one and histogram them against the N(0, 1) density.
        Notice how skewed (Exponential) or discrete (Bernoulli) shapes need a larger n before the bars hug the curve.
      </p>

      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-700 dark:text-gray-300">
        <label>
          Distribution:
          <select
            value={dist}
            onChange={e => setDist(e.target.value as Dist)}
            className="ml-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1"
          >
            <option value="bernoulli">Bernoulli(p)</option>
            <option value="exponential">Exponential(1)</option>
            <option value="uniform">Uniform[0, 1]</option>
          </select>
        </label>
        <label>
          n:
          <input type="range" min={1} max={200} step={1} value={n}
            onChange={e => setN(Number(e.target.value))} className="ml-2 w-36 align-middle accent-blue-500" />
          <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{n}</span>
        </label>
        {dist === 'bernoulli' && (
          <label>
            p:
            <input type="range" min={0.05} max={0.95} step={0.05} value={p}
              onChange={e => setP(Number(e.target.value))} className="ml-2 w-28 align-middle accent-blue-500" />
            <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">{p.toFixed(2)}</span>
          </label>
        )}
        <button onClick={() => setSeed(s => s + 1)}
          className="px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
          Resample
        </button>
        <label className="flex items-center gap-1">
          <input type="checkbox" checked={showPath} onChange={e => setShowPath(e.target.checked)} />
          Show LLN running average
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-sm">
        <div className="rounded-md bg-blue-50 dark:bg-blue-900/30 px-3 py-2 text-blue-800 dark:text-blue-200">
          X ∼ {label}: μ = <span className="font-mono">{mu.toFixed(3)}</span>, σ = <span className="font-mono">{sigma.toFixed(3)}</span>
        </div>
        <div className="rounded-md bg-orange-50 dark:bg-orange-900/30 px-3 py-2 text-orange-800 dark:text-orange-200">
          Empirical P(|Z| &gt; 1.96): <span className="font-mono font-semibold">{(100 * tailFrac).toFixed(1)}%</span>
        </div>
        <div className="rounded-md bg-green-50 dark:bg-green-900/30 px-3 py-2 text-green-800 dark:text-green-200">
          Gaussian prediction: <span className="font-mono font-semibold">5.0%</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={hist} margin={{ top: 5, right: 20, bottom: 5, left: 0 }} barCategoryGap={1}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis dataKey="x" tick={{ fontSize: 10 }} interval={3}
            label={{ value: 'standardized mean z', position: 'insideBottom', offset: -2, fontSize: 12 }} />
          <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }}
            labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }} formatter={fmt} />
          <Legend verticalAlign="top" height={28} />
          <Bar dataKey="empirical" name="Simulated density" fill="#60a5fa" fillOpacity={0.75} />
          <Line type="monotone" dataKey="normal" name="N(0,1) density" stroke="#f97316" strokeWidth={2.5} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>

      {showPath && (
        <div className="mt-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            One sequence X₁, X₂, …, X₅₀₀: the running average X̄ₖ wanders early on, then settles on μ (dashed line) — the law of large numbers.
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={path} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
              <XAxis dataKey="i" type="number" domain={[1, PATH_LEN]} tick={{ fontSize: 11 }}
                label={{ value: 'k (number of observations)', position: 'insideBottom', offset: -2, fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} domain={['auto', 'auto']} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '6px' }}
                labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }} formatter={fmt} />
              <ReferenceLine y={mu} stroke="#f97316" strokeDasharray="5 3" />
              <Line type="monotone" dataKey="avg" name="running average" stroke="#3b82f6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Try n = 1 vs n = 30 vs n = 200 for Exponential(1); then Bernoulli with p = 0.05 at n = 30, where the "n ≥ 30" rule of thumb still looks rough.
      </p>
    </div>
  )
}
