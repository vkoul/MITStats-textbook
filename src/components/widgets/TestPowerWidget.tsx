import { useState, useMemo } from 'react'
import { ComposedChart, Area, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid, ReferenceLine, Legend } from 'recharts'

// ── small numeric helpers ──────────────────────────────────────────────
function erf(x: number): number {
  // Abramowitz & Stegun 7.1.26 (|error| < 1.5e-7)
  const s = Math.sign(x)
  const a = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * a)
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a)
  return s * y
}
const Phi = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2))
const phi = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)
/** upper quantile q with P(Z > q) = a, by bisection */
function upperQuantile(a: number): number {
  let lo = -10, hi = 10
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (1 - Phi(mid) > a) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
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

interface Row { x: number; h0: number; h1: number; alpha: number | null; beta: number | null; pval: number | null }

export function TestPowerWidget() {
  const [effect, setEffect] = useState(0.3) // Δ = (μ − μ0)/σ under the alternative
  const [n, setN] = useState(25)
  const [c, setC] = useState(1.645) // threshold
  const [twoSided, setTwoSided] = useState(false)
  const [showP, setShowP] = useState(false)
  const [seed, setSeed] = useState(7)

  const shift = effect * Math.sqrt(n) // mean of T_n under the alternative
  const alpha = twoSided ? 2 * (1 - Phi(c)) : 1 - Phi(c)
  const beta = twoSided ? Phi(c - shift) - Phi(-c - shift) : Phi(c - shift)
  const power = 1 - beta

  // one simulated experiment: T_obs ~ N(shift, 1) (Box–Muller, seeded)
  const tObs = useMemo(() => {
    const r = mulberry32(seed)
    const u1 = Math.max(r(), 1e-12), u2 = r()
    return shift + Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  }, [seed, shift])
  const pValue = twoSided ? 2 * (1 - Phi(Math.abs(tObs))) : 1 - Phi(tObs)

  const xMax = Math.max(4.5, shift + 4)
  const data = useMemo<Row[]>(() => {
    const xs: number[] = []
    for (let x = -4.5; x <= xMax + 1e-9; x += 0.05) xs.push(Math.round(x * 100) / 100)
    xs.push(c, -c, tObs, -tObs)
    const sorted = [...new Set(xs)].filter(x => x >= -4.5 && x <= xMax).sort((a, b) => a - b)
    return sorted.map(x => {
      const reject = twoSided ? Math.abs(x) >= c : x >= c
      const accept = twoSided ? Math.abs(x) <= c : x <= c
      const inP = twoSided ? Math.abs(x) >= Math.abs(tObs) : x >= tObs
      return {
        x,
        h0: phi(x),
        h1: phi(x - shift),
        alpha: reject ? phi(x) : null,
        beta: accept ? phi(x - shift) : null,
        pval: showP && inP ? phi(x) : null,
      }
    })
  }, [c, shift, twoSided, tObs, showP, xMax])

  const btn = (active: boolean) =>
    `px-2 py-1 rounded text-xs border ${active ? 'bg-blue-600 text-white border-blue-600' : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600'}`

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Type I error, Type II error and power</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        The grey curve is the distribution of the test statistic T<sub>n</sub> = √n(X̄<sub>n</sub> − μ₀)/σ under H₀; the blue curve is its
        distribution when the true effect is Δ = (μ − μ₀)/σ. Move the threshold c and watch α (red) and β (blue) trade off;
        then increase n or Δ and notice that power grows while α stays put.
      </p>

      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-3 text-sm text-gray-700 dark:text-gray-300">
        <label>True effect Δ: <span className="font-mono">{effect.toFixed(2)}</span>
          <input type="range" min={0} max={1} step={0.05} value={effect} onChange={e => setEffect(Number(e.target.value))} className="w-full accent-blue-500" />
        </label>
        <label>Sample size n: <span className="font-mono">{n}</span>
          <input type="range" min={1} max={100} step={1} value={n} onChange={e => setN(Number(e.target.value))} className="w-full accent-blue-500" />
        </label>
        <label>Threshold c: <span className="font-mono">{c.toFixed(3)}</span>
          <input type="range" min={0} max={3.5} step={0.005} value={c} onChange={e => setC(Number(e.target.value))} className="w-full accent-red-500" />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <span>Set level:</span>
          {[0.1, 0.05, 0.01].map(a => (
            <button key={a} className={btn(Math.abs(alpha - a) < 5e-4)} onClick={() => setC(upperQuantile(twoSided ? a / 2 : a))}>{a * 100}%</button>
          ))}
          <button className={btn(!twoSided)} onClick={() => setTwoSided(false)}>one-sided</button>
          <button className={btn(twoSided)} onClick={() => setTwoSided(true)}>two-sided</button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-3 text-sm">
        <div className="rounded-md bg-red-50 dark:bg-red-900/30 px-3 py-2 text-red-800 dark:text-red-200">Level α: <span className="font-mono font-semibold">{alpha.toFixed(3)}</span></div>
        <div className="rounded-md bg-blue-50 dark:bg-blue-900/30 px-3 py-2 text-blue-800 dark:text-blue-200">Type II β: <span className="font-mono font-semibold">{beta.toFixed(3)}</span></div>
        <div className="rounded-md bg-green-50 dark:bg-green-900/30 px-3 py-2 text-green-800 dark:text-green-200">Power 1−β: <span className="font-mono font-semibold">{power.toFixed(3)}</span></div>
      </div>

      <ResponsiveContainer width="100%" height={270}>
        <ComposedChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" opacity={0.25} />
          <XAxis dataKey="x" type="number" domain={[-4.5, xMax]} tick={{ fontSize: 11 }} tickCount={9} allowDecimals={false} />
          <YAxis tick={{ fontSize: 11 }} domain={[0, 0.42]} />
          <Legend verticalAlign="top" height={30} />
          <Area dataKey="alpha" name="α (reject, H₀ true)" stroke="none" fill="#ef4444" fillOpacity={0.45} isAnimationActive={false} />
          <Area dataKey="beta" name="β (keep H₀, H₁ true)" stroke="none" fill="#3b82f6" fillOpacity={0.3} isAnimationActive={false} />
          {showP && <Area dataKey="pval" name="p-value area" stroke="none" fill="#f59e0b" fillOpacity={0.6} isAnimationActive={false} />}
          <Line dataKey="h0" name="T under H₀" stroke="#6b7280" strokeWidth={2} dot={false} isAnimationActive={false} />
          <Line dataKey="h1" name="T under H₁" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
          <ReferenceLine x={c} stroke="#ef4444" strokeDasharray="4 2" />
          {twoSided && <ReferenceLine x={-c} stroke="#ef4444" strokeDasharray="4 2" />}
          {showP && <ReferenceLine x={tObs} stroke="#f59e0b" strokeWidth={2} />}
        </ComposedChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-700 dark:text-gray-300">
        <label className="flex items-center gap-1">
          <input type="checkbox" checked={showP} onChange={e => setShowP(e.target.checked)} /> Show one simulated experiment and its p-value
        </label>
        {showP && (
          <>
            <button className={btn(false)} onClick={() => setSeed(s => s + 1)}>Run another experiment</button>
            <span className="font-mono">T_obs = {tObs.toFixed(2)}, p-value = {pValue.toFixed(4)} → {pValue <= alpha ? 'reject H₀' : 'do not reject H₀'}</span>
          </>
        )}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        With Δ = 0 the two curves coincide and "power" equals α: the test cannot tell H₁ from H₀. Notice that p-value ≤ α exactly when T_obs falls in the red region.
      </p>
    </div>
  )
}
