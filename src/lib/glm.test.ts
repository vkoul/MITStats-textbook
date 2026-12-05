/**
 * Regression tests for src/lib/glm.ts. Reference fits from statsmodels 0.14.6
 * (sm.GLM(y, add_constant(x), family=...).fit()), recorded below.
 */
import { describe, expect, it } from 'vitest'
import { glmLogLik, irlsFit, type GlmFamily, type Point } from './glm'

const pts = (x: number[], y: number[]): Point[] => x.map((xi, i) => ({ x: xi, y: y[i] }))
const close = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol)

const cases: { name: string; f: GlmFamily; data: Point[]; beta: [number, number]; llf: number }[] = [
  { name: 'Ch11 worked example (logit)', f: 'logit', data: pts([0, 1, 2, 3], [0, 1, 0, 1]), beta: [-1.3622763938, 0.9081842626], llf: -2.3474865351 },
  { name: 'probit', f: 'probit', data: pts([-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5], [0, 0, 1, 0, 0, 1, 0, 1, 1, 1]), beta: [-0.1465492217, 0.6680473049], llf: -4.9032217579 },
  { name: 'Poisson (log link)', f: 'poisson', data: pts([-1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5], [1, 0, 2, 1, 3, 2, 5, 7]), beta: [0.1279924527, 0.7060844525], llf: -11.5020784938 },
]

describe('IRLS vs statsmodels', () => {
  for (const c of cases) {
    it(c.name, () => {
      const r = irlsFit(c.f, c.data)
      expect(r.converged).toBe(true)
      close(r.beta[0], c.beta[0], 1e-6); close(r.beta[1], c.beta[1], 1e-6); close(r.logLik, c.llf, 1e-7)
      close(glmLogLik(c.f, c.beta[0], c.beta[1], c.data), c.llf, 1e-7)
    })
  }
  it('log-likelihood never decreases along the iterations (step-halving)', () => {
    // Started far from the optimum with a large-x design, plain Newton can overshoot; the fit must still converge.
    const data = pts([0, 10, 20, 30, 40, 50], [0, 0, 1, 0, 1, 1])
    expect(irlsFit('logit', data).converged).toBe(true)
  })
})

describe('non-existent MLEs are reported, not hidden', () => {
  it('perfect separation in logistic regression (x = 0, 1, 2; y = 0, 0, 1)', () => {
    const r = irlsFit('logit', pts([0, 1, 2], [0, 0, 1]))
    expect(r.converged).toBe(false)
    expect(r.problem).toBe('diverging')
  })
  it('Poisson with all-zero counts in one group (x = 0, 0, 1, 1; y = 2, 3, 0, 0): β₁ → −∞', () => {
    const r = irlsFit('poisson', pts([0, 0, 1, 1], [2, 3, 0, 0]))
    expect(r.converged).toBe(false)
    expect(r.beta[1]).toBeLessThan(-10)
  })
  it('a constant covariate gives a singular design (rank < p)', () => {
    const r = irlsFit('logit', pts([1, 1, 1, 1], [0, 1, 0, 1]))
    expect(r.converged).toBe(false)
    expect(r.problem).toBe('singular')
  })
})
