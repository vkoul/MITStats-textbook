import { useMemo, useState } from 'react'
import {
  ComposedChart, LineChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ReferenceLine, ResponsiveContainer,
} from 'recharts'

// ── helpers ──────────────────────────────────────────────────────────────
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
const normalPdf = (x: number, mu: number, s: number) =>
  Math.exp(-((x - mu) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI))
// KL(N(m1,s1²) || N(m2,s2²)) in closed form
const klGauss = (m1: number, s1: number, m2: number, s2: number) =>
  Math.log(s2 / s1) + (s1 * s1 + (m1 - m2) ** 2) / (2 * s2 * s2) - 0.5
// x·log(y) with the convention 0·log 0 = 0
const xlogy = (x: number, y: number) => (x === 0 ? 0 : x * Math.log(y))

const MAX_N = 1000
const N_OPTIONS = [10, 50, 200, 1000]

interface SliderProps { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }
function Slider({ label, value, min, max, step, onChange }: SliderProps) {
  return (
    <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
      <span className="w-10">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))} className="w-32 accent-indigo-500" />
      <span className="font-mono w-10 text-indigo-600 dark:text-indigo-400">{value.toFixed(2)}</span>
    </label>
  )
}

export function DistanceLikelihoodWidget() {
  // Panel 1: two Gaussians
  const [mu1, setMu1] = useState(0)
  const [s1, setS1] = useState(1)
  const [mu2, setMu2] = useState(1.5)
  const [s2, setS2] = useState(1)

  const { curve, tv } = useMemo(() => {
    const lo = Math.min(mu1 - 4 * s1, mu2 - 4 * s2)
    const hi = Math.max(mu1 + 4 * s1, mu2 + 4 * s2)
    const steps = 300
    const dx = (hi - lo) / steps
    const pts: { x: number; f: number; g: number; tvBand: [number, number] }[] = []
    let acc = 0
    for (let i = 0; i <= steps; i++) {
      const x = lo + i * dx
      const f = normalPdf(x, mu1, s1)
      const g = normalPdf(x, mu2, s2)
      acc += Math.abs(f - g) * dx
      pts.push({ x: Math.round(x * 100) / 100, f, g, tvBand: f > g ? [g, f] : [f, f] })
    }
    return { curve: pts, tv: Math.min(1, acc / 2) }
  }, [mu1, s1, mu2, s2])
  const klPQ = klGauss(mu1, s1, mu2, s2)
  const klQP = klGauss(mu2, s2, mu1, s1)

  // Panel 2: Bernoulli log-likelihood
  const [pStar, setPStar] = useState(0.3)
  const [n, setN] = useState(50)
  const [seed, setSeed] = useState(7)

  const { llCurve, pHat } = useMemo(() => {
    const rng = mulberry32(seed)
    const u = Array.from({ length: MAX_N }, () => rng()) // same uniforms → extending n extends the sample
    let s = 0
    for (let i = 0; i < n; i++) if (u[i] < pStar) s++
    const ph = s / n
    const ll = (p: number) => xlogy(s, p) + xlogy(n - s, 1 - p)
    const llMax = ll(ph)
    const pts: { p: number; rel: number }[] = []
    for (let k = 1; k < 100; k++) {
      const p = k / 100
      pts.push({ p, rel: Math.max(-12, ll(p) - llMax) })
    }
    return { llCurve: pts, pHat: ph }
  }, [pStar, n, seed])

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6 space-y-8">
      {/* ── Panel 1 ── */}
      <div>
        <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Interactive: TV and KL Between Two Gaussians</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          Move the sliders for ℙ = N(μ₁, σ₁²) and ℙ′ = N(μ₂, σ₂²). The shaded area (where f exceeds f′) equals TV(ℙ, ℙ′) exactly.
          Make the variances unequal and watch the two KL directions split apart: KL is not symmetric.
        </p>
        <div className="grid sm:grid-cols-2 gap-2 mb-3">
          <Slider label="μ₁" value={mu1} min={-3} max={3} step={0.1} onChange={setMu1} />
          <Slider label="μ₂" value={mu2} min={-3} max={3} step={0.1} onChange={setMu2} />
          <Slider label="σ₁" value={s1} min={0.3} max={3} step={0.05} onChange={setS1} />
          <Slider label="σ₂" value={s2} min={0.3} max={3} step={0.05} onChange={setS2} />
        </div>
        <div className="grid grid-cols-3 gap-3 mb-3 text-sm">
          <div className="rounded-md bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2">
            <span className="text-indigo-800 dark:text-indigo-200">TV(ℙ, ℙ′) = </span>
            <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">{tv.toFixed(3)}</span>
          </div>
          <div className="rounded-md bg-blue-50 dark:bg-blue-900/30 px-3 py-2">
            <span className="text-blue-800 dark:text-blue-200">KL(ℙ, ℙ′) = </span>
            <span className="font-mono font-semibold text-blue-700 dark:text-blue-300">{klPQ.toFixed(3)}</span>
          </div>
          <div className="rounded-md bg-orange-50 dark:bg-orange-900/30 px-3 py-2">
            <span className="text-orange-800 dark:text-orange-200">KL(ℙ′, ℙ) = </span>
            <span className="font-mono font-semibold text-orange-700 dark:text-orange-300">{klQP.toFixed(3)}</span>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={curve} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" strokeOpacity={0.3} />
              <XAxis dataKey="x" type="number" domain={['dataMin', 'dataMax']} tick={{ fontSize: 11, fill: '#9ca3af' }} tickFormatter={v => Number(v).toFixed(1)} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickFormatter={v => Number(v).toFixed(2)} />
              <Tooltip formatter={(v: number | number[]) => (Array.isArray(v) ? (v[1] - v[0]).toFixed(3) : v.toFixed(3))} labelFormatter={l => `x = ${l}`} />
              <Legend />
              <Area dataKey="tvBand" name="TV area (f > f′)" stroke="none" fill="#8b5cf6" fillOpacity={0.35} isAnimationActive={false} />
              <Line dataKey="f" name="f (ℙ)" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line dataKey="g" name="f′ (ℙ′)" stroke="#f97316" strokeWidth={2} dot={false} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Panel 2 ── */}
      <div>
        <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Interactive: The Bernoulli Log-Likelihood Sharpens as n Grows</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          A seeded sample X₁, …, Xₙ ∼ Ber(p*) is drawn. The curve is ℓₙ(p) − ℓₙ(p̂), so its peak sits at height 0 exactly at the MLE p̂ = X̄ₙ.
          Increase n: the curve becomes narrower and p̂ settles near p*.
        </p>
        <div className="flex flex-wrap items-center gap-4 mb-3">
          <Slider label="p*" value={pStar} min={0.05} max={0.95} step={0.01} onChange={setPStar} />
          <div className="flex gap-1 text-sm">
            {N_OPTIONS.map(k => (
              <button key={k} onClick={() => setN(k)}
                className={`px-2 py-1 rounded border ${n === k ? 'bg-indigo-500 text-white border-indigo-500' : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'}`}>
                n = {k}
              </button>
            ))}
          </div>
          <button onClick={() => setSeed(s => s + 1)}
            className="px-3 py-1 rounded text-sm bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600">
            Resample
          </button>
          <span className="text-sm text-gray-700 dark:text-gray-300">
            p̂ = X̄ₙ = <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{pHat.toFixed(3)}</span>
          </span>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={llCurve} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" strokeOpacity={0.3} />
              <XAxis dataKey="p" type="number" domain={[0, 1]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis domain={[-12, 0]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip formatter={(v: number) => v.toFixed(2)} labelFormatter={l => `p = ${l}`} />
              <Legend />
              <ReferenceLine x={pStar} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'p*', fill: '#10b981', fontSize: 11, position: 'top' }} />
              <ReferenceLine x={pHat} stroke="#ef4444" label={{ value: 'p̂', fill: '#ef4444', fontSize: 11, position: 'insideTopRight' }} />
              <Line dataKey="rel" name="ℓₙ(p) − ℓₙ(p̂)" stroke="#6366f1" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
