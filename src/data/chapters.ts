export interface ChapterMeta {
  id: string
  path: string
  num: number
  title: string
  short: string
  desc: string
  unit: number
}

export const chapters: ChapterMeta[] = [
  { id: 'ch1', path: '/ch1', num: 1, unit: 1, short: 'Intro & Probability Redux', title: 'What Is Statistics? & Probability Redux', desc: 'LLN, CLT, Hoeffding, modes of convergence, Slutsky and the continuous mapping theorem' },
  { id: 'ch2', path: '/ch2', num: 2, unit: 2, short: 'Statistical Models & Estimators', title: 'Parametric Statistical Models & Estimators', desc: 'Statistical models, identifiability, bias, variance and quadratic risk' },
  { id: 'ch3', path: '/ch3', num: 3, unit: 2, short: 'Confidence Intervals & Delta Method', title: 'Confidence Intervals & the Delta Method', desc: 'Asymptotic CIs, conservative / solve / plug-in, the Delta method' },
  { id: 'ch4', path: '/ch4', num: 4, unit: 2, short: 'Intro to Hypothesis Testing', title: 'Introduction to Hypothesis Testing', desc: 'H₀ vs H₁, Type I/II errors, level, power, rejection regions, p-values' },
  { id: 'ch5', path: '/ch5', num: 5, unit: 3, short: 'TV, KL & Maximum Likelihood', title: 'Distances Between Distributions & Maximum Likelihood', desc: 'Total variation, KL divergence, likelihood, concavity, the MLE' },
  { id: 'ch6', path: '/ch6', num: 6, unit: 3, short: 'Fisher Info, MoM & M-Estimation', title: 'Fisher Information, Method of Moments & M-Estimation', desc: 'Covariance matrices, multivariate CLT, Fisher information, MLE asymptotics, MoM, M-estimators' },
  { id: 'ch7', path: '/ch7', num: 7, unit: 4, short: 'Parametric Tests (χ², t, Wald, LRT)', title: 'Parametric Tests — χ², Student’s t, Wald & Likelihood Ratio', desc: 'χ² and t distributions, t-tests, Wald test, likelihood ratio test, implicit hypotheses' },
  { id: 'ch8', path: '/ch8', num: 8, unit: 4, short: 'Goodness of Fit (χ², KS, QQ)', title: 'Goodness of Fit — χ², Kolmogorov–Smirnov & QQ-plots', desc: 'Multinomial χ² test, empirical CDF, KS and Lilliefors tests, QQ-plots' },
  { id: 'ch9', path: '/ch9', num: 9, unit: 5, short: 'Bayesian Statistics', title: 'Bayesian Statistics', desc: 'Priors and posteriors, conjugacy, Jeffreys prior, credible intervals, MAP' },
  { id: 'ch10', path: '/ch10', num: 10, unit: 6, short: 'Linear Regression', title: 'Linear Regression', desc: 'Least squares, Gaussian noise model, inference on coefficients, ridge' },
  { id: 'ch11', path: '/ch11', num: 11, unit: 7, short: 'Generalized Linear Models', title: 'Generalized Linear Models', desc: 'Exponential families, link functions, canonical link, logistic regression' },
  { id: 'ch12', path: '/ch12', num: 12, unit: 8, short: 'Principal Component Analysis', title: 'Principal Component Analysis', desc: 'Empirical covariance, spectral decomposition, principal components, explained variance' },
]

export const chapterRoutes = chapters.map(c => c.path)

export function chapterLabel(id: string): string {
  const c = chapters.find(ch => ch.id === id)
  return c ? `Ch ${c.num}` : id
}
