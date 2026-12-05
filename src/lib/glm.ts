/**
 * Two-parameter GLM fitting (intercept + one covariate) by IRLS / Fisher scoring with step-halving.
 * Tested in src/lib/glm.test.ts. Used by the Chapter 11 link-function widget.
 */
import { normCdf, normPdf } from './stats'

export type GlmFamily = 'logit' | 'probit' | 'poisson'
export interface Point { x: number; y: number }

/** Inverse link μ = g⁻¹(η) and dμ/dη. */
export function invLink(f: GlmFamily, eta: number): { mu: number; dmu: number } {
  if (f === 'logit') { const m = 1 / (1 + Math.exp(-eta)); return { mu: m, dmu: m * (1 - m) } }
  if (f === 'probit') return { mu: normCdf(eta), dmu: normPdf(eta) }
  const m = Math.exp(eta); return { mu: m, dmu: m }
}

const varianceFn = (f: GlmFamily, mu: number) => (f === 'poisson' ? mu : mu * (1 - mu))

function logFactorial(y: number): number { let s = 0; for (let k = 2; k <= y; k++) s += Math.log(k); return s }

/** Log-likelihood ℓₙ(β₀, β₁) (with the log y! term for Poisson, so values match R / statsmodels). */
export function glmLogLik(f: GlmFamily, b0: number, b1: number, pts: Point[]): number {
  let s = 0
  for (const { x, y } of pts) {
    const eta = b0 + b1 * x
    if (f === 'poisson') { s += y * eta - Math.exp(eta) - logFactorial(y); continue }
    const mu = Math.min(Math.max(invLink(f, eta).mu, 1e-300), 1 - 1e-16)
    s += y * Math.log(mu) + (1 - y) * Math.log(1 - mu)
  }
  return s
}

export interface IrlsResult {
  beta: [number, number]
  logLik: number
  iterations: number
  converged: boolean
  /** why the fit stopped without converging (null if it converged) */
  problem: null | 'diverging' | 'singular' | 'max-iterations'
}

/**
 * Fisher scoring: β ← (XᵀWX)⁻¹ XᵀW z with W = (dμ/dη)²/V(μ), z = η + (y − μ)/(dμ/dη).
 * Each step is halved until ℓₙ does not decrease, so the log-likelihood is monotone.
 * Convergence: relative change in ℓₙ < 1e-10 and coefficient change < 1e-8.
 * If |β| exceeds `betaLimit`, the fit is reported as diverging (typical of separation / a
 * non-existent finite MLE) rather than silently clipped.
 */
export function irlsFit(f: GlmFamily, pts: Point[], maxIter = 50, betaLimit = 25): IrlsResult {
  let b0 = 0, b1 = 0
  let ll = glmLogLik(f, b0, b1, pts)
  for (let it = 1; it <= maxIter; it++) {
    let s00 = 0, s01 = 0, s11 = 0, r0 = 0, r1 = 0
    for (const { x, y } of pts) {
      const eta = b0 + b1 * x
      const { mu, dmu } = invLink(f, eta)
      const w = (dmu * dmu) / Math.max(varianceFn(f, mu), 1e-300)
      const z = eta + (y - mu) / Math.max(dmu, 1e-300)
      s00 += w; s01 += w * x; s11 += w * x * x; r0 += w * z; r1 += w * x * z
    }
    const det = s00 * s11 - s01 * s01
    if (!(Math.abs(det) > 1e-14 * Math.max(1, s00 * s11))) {
      return { beta: [b0, b1], logLik: ll, iterations: it, converged: false, problem: Math.abs(b0) + Math.abs(b1) > 5 ? 'diverging' : 'singular' }
    }
    let n0 = (s11 * r0 - s01 * r1) / det, n1 = (s00 * r1 - s01 * r0) / det
    let llNew = glmLogLik(f, n0, n1, pts)
    for (let h = 0; h < 30 && !(llNew >= ll - 1e-12); h++) {
      n0 = (n0 + b0) / 2; n1 = (n1 + b1) / 2; llNew = glmLogLik(f, n0, n1, pts)
    }
    const step = Math.abs(n0 - b0) + Math.abs(n1 - b1)
    const gain = Math.abs(llNew - ll)
    b0 = n0; b1 = n1; ll = llNew
    if (Math.abs(b0) > betaLimit || Math.abs(b1) > betaLimit) {
      return { beta: [b0, b1], logLik: ll, iterations: it, converged: false, problem: 'diverging' }
    }
    if (step < 1e-8 && gain < 1e-10 * Math.max(1, Math.abs(ll))) {
      return { beta: [b0, b1], logLik: ll, iterations: it, converged: true, problem: null }
    }
  }
  return { beta: [b0, b1], logLik: ll, iterations: maxIter, converged: false, problem: 'max-iterations' }
}
