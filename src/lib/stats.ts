/**
 * Shared, tested numerical routines for the widgets.
 * Every function here has regression tests in src/lib/stats.test.ts,
 * with reference values computed with SciPy (see the test file header).
 */

// ── Special functions ──────────────────────────────────────────────────

const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6,
  1.5056327351493116e-7,
]

/** log Γ(z) for z > 0 (Lanczos, g = 7; ~1e-13 relative accuracy). */
export function logGamma(z: number): number {
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z)
  z -= 1
  let x = LANCZOS[0]
  for (let i = 1; i < 9; i++) x += LANCZOS[i] / (z + i)
  const t = z + 7.5
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x)
}

/** Continued fraction for the incomplete beta function (Numerical Recipes, Lentz). */
function betaCF(a: number, b: number, x: number): number {
  const TINY = 1e-300
  let c = 1
  let d = 1 - ((a + b) * x) / (a + 1)
  if (Math.abs(d) < TINY) d = TINY
  d = 1 / d
  let h = d
  for (let m = 1; m <= 500; m++) {
    const m2 = 2 * m
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2))
    d = 1 + aa * d; if (Math.abs(d) < TINY) d = TINY
    c = 1 + aa / c; if (Math.abs(c) < TINY) c = TINY
    d = 1 / d; h *= d * c
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1))
    d = 1 + aa * d; if (Math.abs(d) < TINY) d = TINY
    c = 1 + aa / c; if (Math.abs(c) < TINY) c = TINY
    d = 1 / d
    const del = d * c
    h *= del
    if (Math.abs(del - 1) < 1e-15) break
  }
  return h
}

/** Regularized incomplete beta I_x(a, b) = P(Beta(a, b) ≤ x). */
export function betaCdf(x: number, a: number, b: number): number {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const lbt = logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x)
  const bt = Math.exp(lbt)
  return x < (a + 1) / (a + b + 2) ? (bt * betaCF(a, b, x)) / a : 1 - (bt * betaCF(b, a, 1 - x)) / b
}

/** Quantile of Beta(a, b) by bisection on betaCdf (monotone, robust; 1e-12 absolute). */
export function betaQuantile(q: number, a: number, b: number): number {
  if (q <= 0) return 0
  if (q >= 1) return 1
  let lo = 0, hi = 1
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2
    if (betaCdf(mid, a, b) < q) lo = mid; else hi = mid
    if (hi - lo < 1e-13) break
  }
  return (lo + hi) / 2
}

// ── Normal distribution ────────────────────────────────────────────────

/** Standard normal CDF Φ(z), via the complementary error function (erfc, ~1e-14). */
export function normCdf(z: number): number {
  return 0.5 * erfc(-z / Math.SQRT2)
}

/** erfc with Chebyshev fit (Numerical Recipes erfccheb), relative error < 1.2e-16 · |range|. */
function erfc(x: number): number {
  const z = Math.abs(x)
  const t = 2 / (2 + z)
  const ty = 4 * t - 2
  const cof = [
    -1.3026537197817094, 6.419697923564902e-1, 1.9476473204185836e-2, -9.561514786808631e-3,
    -9.46595344482036e-4, 3.66839497852761e-4, 4.2523324806907e-5, -2.0278578112534e-5,
    -1.624290004647e-6, 1.30365583558e-6, 1.5626441722e-8, -8.5238095915e-8, 6.529054439e-9,
    5.059343495e-9, -9.91364156e-10, -2.27365122e-10, 9.6467911e-11, 2.394038e-12,
    -6.886027e-12, 8.94487e-13, 3.13092e-13, -1.12708e-13, 3.81e-16, 7.106e-15, -1.523e-15,
    -9.4e-17, 1.21e-16, -2.8e-17,
  ]
  let d = 0, dd = 0
  for (let j = cof.length - 1; j > 0; j--) {
    const tmp = d
    d = ty * d - dd + cof[j]
    dd = tmp
  }
  const res = t * Math.exp(-z * z + 0.5 * (cof[0] + ty * d) - dd)
  return x >= 0 ? res : 2 - res
}

/** Standard normal density. */
export function normPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)
}

/** Standard normal quantile Φ⁻¹(p): Acklam's rational approximation + one Halley refinement (~1e-15). */
export function normQuantile(p: number): number {
  if (p <= 0) return -Infinity
  if (p >= 1) return Infinity
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239]
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1]
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783]
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416]
  const pl = 0.02425
  let x: number
  if (p < pl) {
    const q = Math.sqrt(-2 * Math.log(p))
    x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  } else if (p <= 1 - pl) {
    const q = p - 0.5, r = q * q
    x = ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
  } else {
    const q = Math.sqrt(-2 * Math.log(1 - p))
    x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  }
  const e = normCdf(x) - p
  const u = e * Math.sqrt(2 * Math.PI) * Math.exp((x * x) / 2)
  return x - u / (1 + (x * u) / 2)
}

// ── Binomial distribution ──────────────────────────────────────────────

/** P(Bin(n, p) = k), computed on the log scale for stability. Exact at p ∈ {0, 1}. */
export function binomPmf(k: number, n: number, p: number): number {
  if (k < 0 || k > n || !Number.isInteger(k)) return 0
  if (p === 0) return k === 0 ? 1 : 0
  if (p === 1) return k === n ? 1 : 0
  const logC = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1)
  return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p))
}

// ── Confidence intervals for a Bernoulli proportion ────────────────────

export type ProportionMethod = 'wald' | 'conservative' | 'wilson' | 'clopper-pearson'

export interface Interval { lo: number; hi: number }

export const PROPORTION_METHOD_LABEL: Record<ProportionMethod, string> = {
  wald: 'Wald (plug-in)',
  conservative: 'Conservative (σ ≤ ½)',
  wilson: 'Wilson (solve)',
  'clopper-pearson': 'Exact (Clopper–Pearson)',
}

/**
 * Two-sided level-(1 − α) interval for p from k successes in n Bernoulli trials.
 * - wald:            p̂ ± z·√(p̂(1−p̂)/n)               (plug-in; asymptotic)
 * - conservative:    p̂ ± z/(2√n)                       (variance bounded by ¼; asymptotic, not a finite-n guarantee)
 * - wilson:          roots of (p̂ − p)² = z²p(1−p)/n    (the course's "solve" method; asymptotic)
 * - clopper-pearson: inverts two one-sided exact binomial tests (coverage ≥ 1 − α for every n and p)
 * Wald and conservative intervals are reported unclipped so coverage counts are honest;
 * clip only for display.
 */
export function proportionInterval(k: number, n: number, alpha: number, method: ProportionMethod): Interval {
  const ph = k / n
  const z = normQuantile(1 - alpha / 2)
  switch (method) {
    case 'wald': {
      const h = z * Math.sqrt((ph * (1 - ph)) / n)
      return { lo: ph - h, hi: ph + h }
    }
    case 'conservative': {
      const h = z / (2 * Math.sqrt(n))
      return { lo: ph - h, hi: ph + h }
    }
    case 'wilson': {
      const z2 = z * z
      const denom = 1 + z2 / n
      const centre = (ph + z2 / (2 * n)) / denom
      const h = (z / denom) * Math.sqrt((ph * (1 - ph)) / n + z2 / (4 * n * n))
      return { lo: centre - h, hi: centre + h }
    }
    case 'clopper-pearson':
      return {
        lo: k === 0 ? 0 : betaQuantile(alpha / 2, k, n - k + 1),
        hi: k === n ? 1 : betaQuantile(1 - alpha / 2, k + 1, n - k),
      }
  }
}

/**
 * Exact coverage C_n(p) = Σ_k 1{L(k) ≤ p ≤ U(k)} · P(Bin(n, p) = k) — no simulation.
 */
export function exactCoverage(n: number, p: number, alpha: number, method: ProportionMethod): number {
  let c = 0
  for (let k = 0; k <= n; k++) {
    const { lo, hi } = proportionInterval(k, n, alpha, method)
    if (lo <= p && p <= hi) c += binomPmf(k, n, p)
  }
  return c
}

/** All n + 1 intervals (k = 0..n) for one method — they do not depend on p, so compute once and reuse. */
export function proportionIntervals(n: number, alpha: number, method: ProportionMethod): Interval[] {
  return Array.from({ length: n + 1 }, (_, k) => proportionInterval(k, n, alpha, method))
}

/** Exact coverage at p from precomputed intervals (same result as exactCoverage, much faster on a grid of p). */
export function coverageFromIntervals(intervals: Interval[], p: number): number {
  const n = intervals.length - 1
  let c = 0
  for (let k = 0; k <= n; k++) if (intervals[k].lo <= p && p <= intervals[k].hi) c += binomPmf(k, n, p)
  return c
}

/** Expected width E[U − L] under Bin(n, p), with intervals clipped to [0, 1]. */
export function expectedWidth(n: number, p: number, alpha: number, method: ProportionMethod): number {
  let w = 0
  for (let k = 0; k <= n; k++) {
    const { lo, hi } = proportionInterval(k, n, alpha, method)
    w += (Math.min(1, hi) - Math.max(0, lo)) * binomPmf(k, n, p)
  }
  return w
}

/** Monte Carlo standard error of an estimated proportion from R replications. */
export function monteCarloSE(phat: number, R: number): number {
  return Math.sqrt((phat * (1 - phat)) / R)
}

// ── Random numbers ─────────────────────────────────────────────────────

/** mulberry32 seeded PRNG — returns a function giving U(0, 1) draws. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
