import { useMemo, useState } from 'react'
import { ComposedChart, Scatter, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine, Legend } from 'recharts'

// Seeded PRNG so the cloud of points only changes when the user asks for it.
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

// (1 - α/2)-quantile of t_ν for α = 0.05, via the Cornish–Fisher expansion around z = 1.96.
function tQuantile975(nu: number): number {
  const z = 1.959964
  const z3 = z ** 3, z5 = z ** 5, z7 = z ** 7, z9 = z ** 9
  return z + (z3 + z) / (4 * nu) + (5 * z5 + 16 * z3 + 3 * z) / (96 * nu ** 2)
    + (3 * z7 + 19 * z5 + 17 * z3 - 15 * z) / (384 * nu ** 3)
    + (79 * z9 + 776 * z7 + 1482 * z5 - 1920 * z3 - 945 * z) / (92160 * nu ** 4)
}

interface Pt { x: number; y: number; outlier: boolean }

const A_TRUE = 0.3

export function RegressionPlaygroundWidget() {
  const [slope, setSlope] = useState(0.6)
  const [sigma, setSigma] = useState(0.35)
  const [n, setN] = useState(30)
  const [outlier, setOutlier] = useState(false)
  const [lambda, setLambda] = useState(0)
  const [seed, setSeed] = useState(7)

  const pts = useMemo<Pt[]>(() => {
    const rand = mulberry32(seed)
    const out: Pt[] = []
    for (let i = 0; i < n; i++) {
      const x = 2 * rand()
      const u1 = Math.max(rand(), 1e-12), u2 = rand()
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) // Box–Muller
      out.push({ x, y: A_TRUE + slope * x + sigma * z, outlier: false })
    }
    if (outlier) out.push({ x: 1.95, y: A_TRUE + slope * 1.95 - 2.5, outlier: true })
    return out
  }, [seed, n, slope, sigma, outlier])

  const fit = useMemo(() => {
    const m = pts.length
    const xbar = pts.reduce((s, p) => s + p.x, 0) / m
    const ybar = pts.reduce((s, p) => s + p.y, 0) / m
    let sxx = 0, sxy = 0, tss = 0
    for (const p of pts) { sxx += (p.x - xbar) ** 2; sxy += (p.x - xbar) * (p.y - ybar); tss += (p.y - ybar) ** 2 }
    const b = sxy / sxx
    const a = ybar - b * xbar
    const rss = pts.reduce((s, p) => s + (p.y - a - b * p.x) ** 2, 0)
    const sigma2 = rss / (m - 2)                 // σ̂² = ‖Y − Xβ̂‖² / (n − p), p = 2
    const se = Math.sqrt(sigma2 / sxx)           // γ_slope = 1/Sxx
    const q = tQuantile975(m - 2)
    const bR = sxy / (sxx + lambda)              // ridge slope, intercept left unpenalized
    const aR = ybar - bR * xbar
    return { a, b, se, t: b / se, q, lo: b - q * se, hi: b + q * se, r2: 1 - rss / tss, sigmaHat: Math.sqrt(sigma2), aR, bR }
  }, [pts, lambda])

  const lineAt = (a: number, b: number) => [{ x: 0, y: a }, { x: 2, y: a + 2 * b }]
  const ys = pts.map(p => p.y)
  const yMin = Math.floor(Math.min(...ys, A_TRUE, 0) * 2) / 2
  const yMax = Math.ceil(Math.max(...ys, A_TRUE + 2 * slope, 1) * 2) / 2
  const reject = Math.abs(fit.t) > fit.q
  const normal = pts.filter(p => !p.outlier)
  const odd = pts.filter(p => p.outlier)

  const slider = (label: string, value: number, set: (v: number) => void, min: number, max: number, step: number, fmt: (v: number) => string) => (
    <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
      <span className="w-28">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => set(Number(e.target.value))} className="w-36 accent-blue-500" />
      <span className="font-mono text-blue-600 dark:text-blue-400 w-12">{fmt(value)}</span>
    </label>
  )

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Regression Playground</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Data follow Yᵢ = 0.3 + b·Xᵢ + σ·Zᵢ. Move the sliders and watch the least-squares line (red), its residuals and the t statistic.
        Notice how the t statistic grows with n and shrinks with σ, how a single outlier at the right edge drags the line,
        and how the ridge penalty λ pulls the slope toward zero.
      </p>

      <div className="grid sm:grid-cols-2 gap-2 mb-3">
        {slider('True slope b', slope, setSlope, -1, 2, 0.05, v => v.toFixed(2))}
        {slider('Noise σ', sigma, setSigma, 0.05, 1.5, 0.05, v => v.toFixed(2))}
        {slider('Sample size n', n, setN, 5, 120, 1, v => String(v))}
        {slider('Ridge λ', lambda, setLambda, 0, 40, 0.5, v => v.toFixed(1))}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => setOutlier(o => !o)}
          className={`px-3 py-1 rounded text-sm border ${outlier ? 'bg-orange-500 text-white border-orange-600' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600'}`}>
          {outlier ? 'Remove outlier' : 'Add outlier'}
        </button>
        <button onClick={() => setSeed(s => s + 1)}
          className="px-3 py-1 rounded text-sm border bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600">
          Resample noise
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4 text-sm">
        <div className="rounded-md bg-red-50 dark:bg-red-900/30 px-3 py-2 text-red-800 dark:text-red-200">
          OLS: â = <span className="font-mono">{fit.a.toFixed(3)}</span>, b̂ = <span className="font-mono">{fit.b.toFixed(3)}</span>
        </div>
        <div className="rounded-md bg-blue-50 dark:bg-blue-900/30 px-3 py-2 text-blue-800 dark:text-blue-200">
          T = b̂ / ŝe = <span className="font-mono">{fit.t.toFixed(2)}</span> {reject ? '→ reject H₀: b = 0' : '→ keep H₀: b = 0'}
          <span className="block text-xs">5% threshold q = {fit.q.toFixed(3)} (t with {pts.length - 2} df)</span>
        </div>
        <div className="rounded-md bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-indigo-800 dark:text-indigo-200">
          95% CI for b: <span className="font-mono">[{fit.lo.toFixed(3)}, {fit.hi.toFixed(3)}]</span>
          <span className="block text-xs">σ̂ = {fit.sigmaHat.toFixed(3)}, R² = {fit.r2.toFixed(3)}</span>
        </div>
        <div className="rounded-md bg-green-50 dark:bg-green-900/30 px-3 py-2 text-green-800 dark:text-green-200">
          Ridge slope b̂_λ = <span className="font-mono">{fit.bR.toFixed(3)}</span>
          <span className="block text-xs">shrinkage factor Sxx/(Sxx+λ)</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart margin={{ top: 5, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.25} />
          <XAxis type="number" dataKey="x" domain={[0, 2]} tick={{ fontSize: 11 }} stroke="#9ca3af"
            label={{ value: 'X', position: 'insideBottom', offset: -10, fontSize: 12 }} />
          <YAxis type="number" dataKey="y" domain={[yMin, yMax]} tick={{ fontSize: 11 }} stroke="#9ca3af" allowDataOverflow />
          <Legend verticalAlign="top" height={28} />
          {pts.map((p, i) => (
            <ReferenceLine key={i} segment={[{ x: p.x, y: p.y }, { x: p.x, y: fit.a + fit.b * p.x }]}
              stroke="#f87171" strokeOpacity={0.6} ifOverflow="hidden" />
          ))}
          <Scatter name="data" data={normal} fill="#60a5fa" />
          {odd.length > 0 && <Scatter name="outlier" data={odd} fill="#f97316" />}
          <Line name="true line" data={lineAt(A_TRUE, slope)} dataKey="y" stroke="#9ca3af" strokeDasharray="6 4" dot={false} strokeWidth={2} isAnimationActive={false} />
          <Line name="OLS fit" data={lineAt(fit.a, fit.b)} dataKey="y" stroke="#ef4444" dot={false} strokeWidth={2.5} isAnimationActive={false} />
          {lambda > 0 && <Line name="ridge fit" data={lineAt(fit.aR, fit.bR)} dataKey="y" stroke="#22c55e" dot={false} strokeWidth={2} isAnimationActive={false} />}
        </ComposedChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Thin red segments are the residuals ε̂ᵢ = Yᵢ − â − b̂Xᵢ; OLS makes the sum of their squares as small as possible.
        Ridge here penalizes only the slope (the intercept is refit as Ȳ − b̂_λ X̄).
      </p>
    </div>
  )
}
