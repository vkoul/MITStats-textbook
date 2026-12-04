import { useMemo, useState } from 'react'
import { ComposedChart, Scatter, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from 'recharts'

type Family = 'logit' | 'probit' | 'poisson'

const FAMILIES: Record<Family, { label: string; truth: [number, number]; yMax: number }> = {
  logit: { label: 'Bernoulli – logit link', truth: [-0.5, 1.5], yMax: 1.05 },
  probit: { label: 'Bernoulli – probit link', truth: [-0.3, 0.9], yMax: 1.05 },
  poisson: { label: 'Poisson – log link', truth: [0.5, 0.45], yMax: 14 },
}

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

// Abramowitz–Stegun 7.1.26 erf approximation
function normCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2
  const t = 1 / (1 + 0.3275911 * x)
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf)
}
const normPdf = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)

/** inverse link μ = g⁻¹(η) and its derivative dμ/dη */
function invLink(f: Family, eta: number): { mu: number; dmu: number } {
  if (f === 'logit') { const m = 1 / (1 + Math.exp(-eta)); return { mu: m, dmu: m * (1 - m) } }
  if (f === 'probit') return { mu: normCdf(eta), dmu: normPdf(eta) }
  const m = Math.exp(eta); return { mu: m, dmu: m }
}
const variance = (f: Family, mu: number) => (f === 'poisson' ? mu : mu * (1 - mu))

function logLik(f: Family, b0: number, b1: number, pts: { x: number; y: number }[]): number {
  let s = 0
  for (const { x, y } of pts) {
    const mu = Math.min(Math.max(invLink(f, b0 + b1 * x).mu, 1e-12), f === 'poisson' ? Infinity : 1 - 1e-12)
    if (f === 'poisson') { let lf = 0; for (let k = 2; k <= y; k++) lf += Math.log(k); s += y * Math.log(mu) - mu - lf }
    else s += y * Math.log(mu) + (1 - y) * Math.log(1 - mu)
  }
  return s
}

/** IRLS / Fisher scoring: β ← (XᵀWX)⁻¹ XᵀW z with W = (dμ/dη)²/V(μ), z = η + (y − μ)/(dμ/dη) */
function irls(f: Family, pts: { x: number; y: number }[]): [number, number] {
  let b0 = 0, b1 = 0
  for (let it = 0; it < 30; it++) {
    let s00 = 0, s01 = 0, s11 = 0, r0 = 0, r1 = 0
    for (const { x, y } of pts) {
      const eta = b0 + b1 * x
      const { mu, dmu } = invLink(f, eta)
      const w = (dmu * dmu) / Math.max(variance(f, mu), 1e-10)
      const z = eta + (y - mu) / Math.max(dmu, 1e-10)
      s00 += w; s01 += w * x; s11 += w * x * x; r0 += w * z; r1 += w * x * z
    }
    const det = s00 * s11 - s01 * s01
    if (Math.abs(det) < 1e-12) break
    const n0 = (s11 * r0 - s01 * r1) / det, n1 = (s00 * r1 - s01 * r0) / det
    const done = Math.abs(n0 - b0) + Math.abs(n1 - b1) < 1e-8
    b0 = Math.max(-6, Math.min(6, n0)); b1 = Math.max(-6, Math.min(6, n1))
    if (done) break
  }
  return [b0, b1]
}

export function GLMLinkExplorerWidget() {
  const [family, setFamily] = useState<Family>('logit')
  const [b0, setB0] = useState(0)
  const [b1, setB1] = useState(1)
  const [seed, setSeed] = useState(7)

  const points = useMemo(() => {
    const rand = mulberry32(seed + (family === 'poisson' ? 1000 : 0))
    const [t0, t1] = FAMILIES[family].truth
    return Array.from({ length: 40 }, () => {
      const x = Math.round((-3 + 6 * rand()) * 100) / 100
      const { mu } = invLink(family, t0 + t1 * x)
      let y = 0
      if (family === 'poisson') { const L = Math.exp(-mu); let p = rand(); while (p > L) { y++; p *= rand() } }
      else y = rand() < mu ? 1 : 0
      return { x, y }
    })
  }, [family, seed])

  const curve = useMemo(() => Array.from({ length: 61 }, (_, i) => {
    const x = -3 + i * 0.1
    return { x: Math.round(x * 10) / 10, mu: Math.min(invLink(family, b0 + b1 * x).mu, FAMILIES[family].yMax) }
  }), [family, b0, b1])

  const ll = logLik(family, b0, b1, points)
  const mle = useMemo(() => irls(family, points), [family, points])
  const llMax = logLik(family, mle[0], mle[1], points)

  const slider = (label: string, v: number, set: (n: number) => void) => (
    <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
      {label}
      <input type="range" min={-3} max={3} step={0.05} value={v} onChange={e => set(Number(e.target.value))} className="w-36 accent-indigo-500" />
      <span className="font-mono text-indigo-600 dark:text-indigo-400 w-12">{v.toFixed(2)}</span>
    </label>
  )

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Link-Function Explorer</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Pick a family and link, then move β₀ and β₁. The curve is μ(x) = g⁻¹(β₀ + β₁x) over 40 simulated responses.
        Watch the log-likelihood rise as the curve tracks the data, then press "Jump to MLE" to let IRLS find the maximum.
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {(Object.keys(FAMILIES) as Family[]).map(f => (
          <button key={f} onClick={() => setFamily(f)}
            className={`px-3 py-1 rounded text-sm border ${family === f ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'}`}>
            {FAMILIES[f].label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 mb-3">
        {slider('β₀', b0, setB0)}
        {slider('β₁', b1, setB1)}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => { setB0(Math.round(mle[0] * 100) / 100); setB1(Math.round(mle[1] * 100) / 100) }}
          className="px-3 py-1 rounded text-sm bg-green-600 text-white hover:bg-green-700">Jump to MLE (IRLS)</button>
        <button onClick={() => setSeed(s => s + 1)}
          className="px-3 py-1 rounded text-sm border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">Resample data</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm">
        <div className="rounded-md bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-indigo-800 dark:text-indigo-200">
          ℓₙ(β) at current β: <span className="font-mono font-semibold">{ll.toFixed(2)}</span>
        </div>
        <div className="rounded-md bg-green-50 dark:bg-green-900/30 px-3 py-2 text-green-800 dark:text-green-200">
          max ℓₙ = <span className="font-mono font-semibold">{llMax.toFixed(2)}</span> at β̂ = ({mle[0].toFixed(2)}, {mle[1].toFixed(2)})
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart margin={{ top: 5, right: 20, bottom: 15, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis type="number" dataKey="x" domain={[-3, 3]} tick={{ fontSize: 11 }}
            label={{ value: 'x', position: 'insideBottom', offset: -8, fontSize: 12 }} />
          <YAxis type="number" domain={[0, FAMILIES[family].yMax]} tick={{ fontSize: 11 }} allowDataOverflow />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} labelStyle={{ color: '#d1d5db' }} itemStyle={{ color: '#d1d5db' }} />
          <Legend verticalAlign="top" height={28} />
          <Scatter name="observed Y" data={points} dataKey="y" fill="#f97316" fillOpacity={0.7} />
          <Line name="μ(x) = g⁻¹(β₀ + β₁x)" data={curve} dataKey="mu" stroke="#6366f1" strokeWidth={2.5} dot={false} type="monotone" isAnimationActive={false} />
        </ComposedChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Logit and probit curves look alike but probit has thinner tails; the log link can only produce positive means. Any β gives a valid mean — that is the whole point of the link.
      </p>
    </div>
  )
}
