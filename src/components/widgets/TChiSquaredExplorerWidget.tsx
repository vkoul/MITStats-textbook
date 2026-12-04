import { useMemo, useState } from 'react'
import { ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, Legend } from 'recharts'

// ---------- numerical helpers (all client-side, deterministic) ----------
const LANCZOS = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
  12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]

function lgamma(z: number): number {
  if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - lgamma(1 - z)
  const zz = z - 1
  let a = 0.99999999999980993
  const t = zz + 7.5
  LANCZOS.forEach((c, i) => { a += c / (zz + i + 1) })
  return 0.5 * Math.log(2 * Math.PI) + (zz + 0.5) * Math.log(t) - t + Math.log(a)
}

const normalPdf = (x: number) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI)

function tPdf(x: number, d: number): number {
  const logC = lgamma((d + 1) / 2) - lgamma(d / 2) - 0.5 * Math.log(d * Math.PI)
  return Math.exp(logC - ((d + 1) / 2) * Math.log(1 + (x * x) / d))
}

function chi2Pdf(x: number, k: number): number {
  if (x <= 0) return 0
  return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - lgamma(k / 2))
}

// Simpson's rule for P(0 < X < x) of a symmetric density
function simpson(f: (u: number) => number, a: number, b: number, steps = 800): number {
  const h = (b - a) / steps
  let s = f(a) + f(b)
  for (let i = 1; i < steps; i++) s += (i % 2 ? 4 : 2) * f(a + i * h)
  return (s * h) / 3
}

// Regularized lower incomplete gamma P(s, x) by series expansion
function lowerGammaP(s: number, x: number): number {
  if (x <= 0) return 0
  let term = 1 / s
  let sum = term
  for (let n = 1; n < 2000; n++) {
    term *= x / (s + n)
    sum += term
    if (term < sum * 1e-12) break
  }
  return Math.exp(Math.log(sum) - x + s * Math.log(x) - lgamma(s))
}

function bisect(cdf: (x: number) => number, target: number, lo: number, hi: number): number {
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (cdf(mid) < target) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

// t CDF via the substitution x = √d·tan θ, under which the t(d) density becomes ∝ cos^(d−1) θ (smooth and bounded)
function tCdf(x: number, d: number): number {
  const g = (th: number) => Math.pow(Math.cos(th), d - 1)
  return 0.5 + (0.5 * simpson(g, 0, Math.atan(x / Math.sqrt(d)))) / simpson(g, 0, Math.PI / 2)
}
const tQuantile = (p: number, d: number) => bisect(x => tCdf(x, d), p, 0, 1000)
const normalQuantile = (p: number) => bisect(x => 0.5 + simpson(normalPdf, 0, x), p, 0, 10)
const chi2Quantile = (p: number, k: number) => bisect(x => lowerGammaP(k / 2, x / 2), p, 0, k + 40 * Math.sqrt(2 * k) + 40)

type Mode = 't' | 'chi2'
const ALPHAS = [0.1, 0.05, 0.01]

export function TChiSquaredExplorerWidget() {
  const [mode, setMode] = useState<Mode>('t')
  const [df, setDf] = useState(4)
  const [alpha, setAlpha] = useState(0.05)

  const tView = useMemo(() => {
    const qt = tQuantile(1 - alpha / 2, df)
    const qz = normalQuantile(1 - alpha / 2)
    const pts: { x: number; t: number; z: number; tail: number | null }[] = []
    for (let i = -120; i <= 120; i++) {
      const x = i / 20
      const t = tPdf(x, df)
      pts.push({ x, t, z: normalPdf(x), tail: Math.abs(x) >= qt ? t : null })
    }
    return { qt, qz, pts }
  }, [df, alpha])

  const chiView = useMemo(() => {
    const q = chi2Quantile(1 - alpha, df)
    const xmax = Math.max(12, df + 6 * Math.sqrt(2 * df))
    const pts: { x: number; chi: number; tail: number | null }[] = []
    for (let i = 1; i <= 240; i++) {
      const x = (i / 240) * xmax
      const chi = Math.min(chi2Pdf(x, df), 1.2)
      pts.push({ x: Math.round(x * 100) / 100, chi, tail: x >= q ? chi : null })
    }
    return { q, pts, xmax }
  }, [df, alpha])

  const maxDf = mode === 't' ? 60 : 30
  const btn = (active: boolean) =>
    `px-3 py-1 rounded-md text-sm border ${active
      ? 'bg-indigo-600 text-white border-indigo-600'
      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600'}`

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm my-6">
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Interactive: Student's t and χ² Distribution Explorer</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        In t-mode, slide the degrees of freedom d and compare t(d) (blue) with N(0,1) (gray dashed): for small d the tails are
        heavier, so the critical value is larger and the test needs stronger evidence. In χ²-mode, see where the upper-α
        quantile used by Wald and likelihood-ratio tests sits.
      </p>

      <div className="flex flex-wrap items-center gap-3 mb-3">
        <button className={btn(mode === 't')} onClick={() => { setMode('t'); setDf(Math.min(df, 60)) }}>t(d) vs N(0,1)</button>
        <button className={btn(mode === 'chi2')} onClick={() => { setMode('chi2'); setDf(Math.min(df, 30)) }}>χ²(d)</button>
        <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">α:</span>
        {ALPHAS.map(a => (
          <button key={a} className={btn(alpha === a)} onClick={() => setAlpha(a)}>{a}</button>
        ))}
      </div>

      <label className="text-sm text-gray-700 dark:text-gray-300 block mb-4">
        Degrees of freedom d:
        <input type="range" min={1} max={maxDf} step={1} value={df} onChange={e => setDf(Number(e.target.value))}
          className="ml-2 w-48 align-middle accent-indigo-500" />
        <span className="ml-2 font-mono text-indigo-600 dark:text-indigo-400">{df}</span>
      </label>

      {mode === 't' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-sm">
          <div className="rounded-md bg-blue-50 dark:bg-blue-900/30 px-3 py-2 text-blue-800 dark:text-blue-200">
            t({df}) quantile q<sub>{1 - alpha / 2}</sub>: <span className="font-mono font-semibold">{tView.qt.toFixed(3)}</span>
          </div>
          <div className="rounded-md bg-gray-100 dark:bg-gray-700 px-3 py-2 text-gray-800 dark:text-gray-200">
            N(0,1) quantile: <span className="font-mono font-semibold">{tView.qz.toFixed(3)}</span>
          </div>
          <div className="rounded-md bg-amber-50 dark:bg-amber-900/30 px-3 py-2 text-amber-800 dark:text-amber-200">
            t-threshold is <span className="font-mono font-semibold">{(100 * (tView.qt / tView.qz - 1)).toFixed(1)}%</span> wider
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm">
          <div className="rounded-md bg-orange-50 dark:bg-orange-900/30 px-3 py-2 text-orange-800 dark:text-orange-200">
            χ²({df}) upper-{alpha} quantile: <span className="font-mono font-semibold">{chiView.q.toFixed(3)}</span>
          </div>
          <div className="rounded-md bg-gray-100 dark:bg-gray-700 px-3 py-2 text-gray-800 dark:text-gray-200">
            Mean d = {df}, variance 2d = {2 * df}
          </div>
        </div>
      )}

      <ResponsiveContainer width="100%" height={270}>
        {mode === 't' ? (
          <ComposedChart data={tView.pts} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.2} />
            <XAxis dataKey="x" type="number" domain={[-6, 6]} tick={{ fontSize: 11 }} ticks={[-6, -4, -2, 0, 2, 4, 6]} />
            <YAxis tick={{ fontSize: 11 }} domain={[0, 0.42]} />
            <Tooltip formatter={(v: number) => v.toFixed(4)} labelFormatter={(l: number) => `x = ${l}`}
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} itemStyle={{ color: '#d1d5db' }} labelStyle={{ color: '#d1d5db' }} />
            <Legend verticalAlign="top" height={28} />
            <Area dataKey="tail" name={`rejection region (α = ${alpha})`} stroke="none" fill="#ef4444" fillOpacity={0.35} connectNulls={false} isAnimationActive={false} />
            <Line dataKey="z" name="N(0,1)" stroke="#9ca3af" strokeWidth={2} strokeDasharray="6 3" dot={false} isAnimationActive={false} />
            <Line dataKey="t" name={`t(${df})`} stroke="#3b82f6" strokeWidth={2.5} dot={false} isAnimationActive={false} />
            <ReferenceLine x={tView.qt} stroke="#ef4444" strokeDasharray="4 2" />
            <ReferenceLine x={-tView.qt} stroke="#ef4444" strokeDasharray="4 2" />
            <ReferenceLine x={tView.qz} stroke="#9ca3af" strokeDasharray="2 2" />
            <ReferenceLine x={-tView.qz} stroke="#9ca3af" strokeDasharray="2 2" />
          </ComposedChart>
        ) : (
          <ComposedChart data={chiView.pts} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#6b7280" opacity={0.2} />
            <XAxis dataKey="x" type="number" domain={[0, Math.ceil(chiView.xmax)]} tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} domain={[0, 'auto']} />
            <Tooltip formatter={(v: number) => v.toFixed(4)} labelFormatter={(l: number) => `x = ${l}`}
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} itemStyle={{ color: '#d1d5db' }} labelStyle={{ color: '#d1d5db' }} />
            <Legend verticalAlign="top" height={28} />
            <Area dataKey="tail" name={`upper tail (α = ${alpha})`} stroke="none" fill="#ef4444" fillOpacity={0.35} connectNulls={false} isAnimationActive={false} />
            <Line dataKey="chi" name={`χ²(${df}) density`} stroke="#f97316" strokeWidth={2.5} dot={false} isAnimationActive={false} />
            <ReferenceLine x={chiView.q} stroke="#ef4444" strokeDasharray="4 2" />
          </ComposedChart>
        )}
      </ResponsiveContainer>

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        {mode === 't'
          ? 'Red dashed: ±q of t(d). Gray dotted: ±q of N(0,1). As d grows, t(d) → N(0,1) and the two thresholds merge.'
          : 'Red dashed: the (1 − α)-quantile of χ²(d). Reject H₀ when the Wald / LR statistic lands in the shaded tail. (Density capped at 1.2 for d = 1.)'}
      </p>
    </div>
  )
}
