import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch3Data: ChapterData = {
  quiz: [
    {
      id: 'ch3-q1',
      question: 'Which of the following is required for a random interval I to be a confidence interval of level 1 − α for θ?',
      options: [
        { id: 'a', text: 'Its endpoints may use θ, as long as P(I ∋ θ) = 1 − α exactly.' },
        { id: 'b', text: 'Its endpoints depend only on the data X₁, …, Xₙ (not on θ), and P_θ(I ∋ θ) ≥ 1 − α for every θ.' },
        { id: 'c', text: 'It must be centred at the true value θ.' },
        { id: 'd', text: 'Once computed from data, it contains θ with probability 1 − α.' },
      ],
      correctId: 'b',
      explanation: 'A CI is a statistic: something you can compute from the data alone, with coverage at least 1 − α whatever θ is. Option (a) is exactly the trap of the first kiss interval, whose width involves √(p(1 − p)). Option (d) confuses the random interval with one realisation: after the data are in, θ is either inside or not.',
    },
    {
      id: 'ch3-q2',
      question: 'In the kiss example (n = 124, R̄ₙ = 0.645, α = 5%), why is the conservative interval R̄ₙ ± q_{α/2}/(2√n) valid without knowing p?',
      options: [
        { id: 'a', text: 'Because p(1 − p) ≤ 1/4 for every p, so replacing √(p(1 − p)) by 1/2 can only widen the interval.' },
        { id: 'b', text: 'Because R̄ₙ is exactly equal to p when n is large.' },
        { id: 'c', text: 'Because p(1 − p) is always equal to 1/4 in a Bernoulli model.' },
        { id: 'd', text: 'Because the quantile q_{α/2} already accounts for the unknown variance.' },
      ],
      correctId: 'a',
      explanation: 'The function p ↦ p(1 − p) peaks at p = 1/2 with value 1/4, so √(p(1 − p)) ≤ 1/2 always. Using the worst case makes the interval at least as wide as the ideal one, so asymptotic coverage is ≥ 1 − α (at a fixed n the normal approximation can still undercover: 93.75% at n = 5, p = 1/2). It is not equal to 1/4 in general (c); it only is when p = 1/2.',
    },
    {
      id: 'ch3-q3',
      question: 'For Bernoulli data, compare the conservative interval and the plug-in interval built from the same sample (same n, same α). Which statement is always true?',
      options: [
        { id: 'a', text: 'The plug-in interval is always wider.' },
        { id: 'b', text: 'They always have the same width.' },
        { id: 'c', text: 'The plug-in interval is never wider, and the two coincide only when p̂ = 1/2.' },
        { id: 'd', text: 'Which one is wider depends on α.' },
      ],
      correctId: 'c',
      explanation: 'The half-widths are q√(p̂(1 − p̂))/√n and q/(2√n). Since √(p̂(1 − p̂)) ≤ 1/2 with equality only at p̂ = 1/2, the plug-in interval is never wider. α scales both widths by the same q, so it cannot change the ordering (d). In the kiss example p̂ = 0.645 is close to 1/2, which is why both round to [0.56, 0.73].',
    },
    {
      id: 'ch3-q4',
      question: 'Subway inter-arrival times are modelled as i.i.d. Exp(λ), and λ̂ = 1/T̄ₙ. By the Delta method, what is the asymptotic variance of √n(λ̂ − λ)?',
      options: [
        { id: 'a', text: '1/λ²' },
        { id: 'b', text: 'λ²' },
        { id: 'c', text: 'λ⁴' },
        { id: 'd', text: '1' },
      ],
      correctId: 'b',
      explanation: 'The CLT gives √n(T̄ₙ − 1/λ) → N(0, 1/λ²). With g(x) = 1/x we have g′(x) = −1/x², so g′(1/λ)² = λ⁴. The Delta method multiplies: λ⁴ · (1/λ²) = λ². The tempting 1/λ² (a) is the variance of T̄ₙ itself, before applying g; λ⁴ (c) forgets the original variance factor.',
    },
    {
      id: 'ch3-q5',
      question: 'A 95% asymptotic CI for the subway rate λ comes out as [0.12, 0.20]. Which interpretation is correct?',
      options: [
        { id: 'a', text: 'There is a 95% probability that λ lies in [0.12, 0.20].' },
        { id: 'b', text: '95% of the observed inter-arrival rates lie in [0.12, 0.20].' },
        { id: 'c', text: 'If we repeated the experiment (64 new observations) many times and rebuilt the interval each time, about 95% of those intervals would contain λ.' },
        { id: 'd', text: 'λ̂ lies in [0.12, 0.20] with probability 95%.' },
      ],
      correctId: 'c',
      explanation: 'The 95% describes the procedure, not this particular interval. λ is a fixed (unknown) number, so P(λ ∈ [0.12, 0.20]) is either 0 or 1; that rules out (a), the most common misreading. (d) is wrong too: λ̂ is the centre of the plug-in interval and always lies in it.',
    },
  ],

  flashcards: [
    { front: 'Why is [R̄ₙ − q√(p(1 − p))/√n, R̄ₙ + q√(p(1 − p))/√n] not a confidence interval for p?', back: 'Its endpoints depend on the unknown p, so it cannot be computed from the data. A CI must be a function of X₁, …, Xₙ only.', chapter: 'ch3' },
    { front: 'What does the notation I ∋ θ emphasise compared with θ ∈ I?', back: 'That the interval I is the random object and θ is fixed. The two statements are mathematically equivalent.', chapter: 'ch3' },
    { front: 'What is q_{α/2}, and what is its value for α = 5%?', back: 'The (1 − α/2)-quantile of N(0, 1), so that P(|Z| > q_{α/2}) = α. For α = 5%, q_{2.5%} ≈ 1.96.', chapter: 'ch3' },
    { front: 'Conservative 95% CI for the kiss example (n = 124, R̄ₙ = 0.645): compute it.', back: 'Half-width = 1.96/(2√124) ≈ 1.96/22.27 ≈ 0.088, giving about [0.56, 0.73].', chapter: 'ch3' },
    { front: 'What quadratic do you solve to get I_solve for a Bernoulli proportion?', back: '(1 + q²/n) p² − (2R̄ₙ + q²/n) p + R̄ₙ² = 0. Its two roots p₁ < p₂ are the endpoints of I_solve.', chapter: 'ch3' },
    { front: 'Which two theorems justify the plug-in interval R̄ₙ ± q√(p̂(1 − p̂))/√n?', back: 'The LLN gives p̂ → p, so √(p̂(1 − p̂)) → √(p(1 − p)); Slutsky then lets us swap the true SD for the estimated one without changing the N(0, 1) limit.', chapter: 'ch3' },
    { front: 'State the Delta method in one line.', back: 'If √n(Zₙ − θ) → N(0, σ²) and g is continuously differentiable at θ, then √n(g(Zₙ) − g(θ)) → N(0, g′(θ)² σ²).', chapter: 'ch3' },
    { front: 'Why is there no conservative interval for the subway rate λ?', back: 'The asymptotic SD is λ itself, and λ can be any positive number, so there is no a-priori upper bound to plug in (unlike p(1 − p) ≤ 1/4).', chapter: 'ch3' },
    { front: 'Plug-in vs solve 95% CI for λ with n = 64, T̄ₙ = 6.23.', back: 'λ̂ ≈ 0.1605 and q/√n = 0.245. Plug-in: [λ̂·0.755, λ̂·1.245] ≈ [0.12, 0.20]. Solve: [λ̂/1.245, λ̂/0.755] ≈ [0.13, 0.21].', chapter: 'ch3' },
    { front: 'If [0.34, 0.57] is a 95% CI, is it also a 90% CI? A 98% CI?', back: '90%: yes, because the definition only requires coverage at least the level, and 95% ≥ 90%. 98%: not in general, because coverage 95% need not reach 98%.', chapter: 'ch3' },
  ],

  formulas: [
    { name: 'Confidence interval of level 1 − α', tex: String.raw`\mathbb P_\theta\left[\mathcal I \ni \theta\right] \ge 1-\alpha,\quad \forall \theta\in\Theta`, chapter: 'ch3', note: 'Endpoints of 𝓘 must not depend on θ.' },
    { name: 'Asymptotic confidence interval', tex: String.raw`\lim_{n\to\infty}\mathbb P_\theta\left[\mathcal I \ni \theta\right] \ge 1-\alpha,\quad \forall \theta\in\Theta`, chapter: 'ch3' },
    { name: 'Conservative CI for a proportion', tex: String.raw`\mathcal I_{\text{conserv}} = \left[\bar R_n - \frac{q_{\alpha/2}}{2\sqrt n},\ \bar R_n + \frac{q_{\alpha/2}}{2\sqrt n}\right]`, chapter: 'ch3', note: 'Uses p(1 − p) ≤ 1/4.' },
    { name: 'Quadratic for the solve CI', tex: String.raw`\Big(1+\frac{q_{\alpha/2}^2}{n}\Big)p^2 - \Big(2\bar R_n + \frac{q_{\alpha/2}^2}{n}\Big)p + \bar R_n^2 = 0`, chapter: 'ch3', note: 'Roots p₁ < p₂ give 𝓘_solve = [p₁, p₂].' },
    { name: 'Plug-in CI for a proportion', tex: String.raw`\mathcal I_{\text{plug-in}} = \left[\bar R_n - \frac{q_{\alpha/2}\sqrt{\hat p(1-\hat p)}}{\sqrt n},\ \bar R_n + \frac{q_{\alpha/2}\sqrt{\hat p(1-\hat p)}}{\sqrt n}\right]`, chapter: 'ch3' },
    { name: 'Delta method', tex: String.raw`\sqrt n\,\big(g(Z_n) - g(\theta)\big) \xrightarrow[n\to\infty]{(d)} \mathcal N\big(0,\ g'(\theta)^2\sigma^2\big)`, chapter: 'ch3', note: 'Requires √n(Zₙ − θ) → N(0, σ²) and g continuously differentiable at θ.' },
    { name: 'Exponential rate estimator (asymptotics)', tex: String.raw`\sqrt n\,\big(\hat\lambda - \lambda\big) \xrightarrow[n\to\infty]{(d)} \mathcal N(0, \lambda^2),\qquad \hat\lambda = 1/\bar T_n`, chapter: 'ch3' },
    { name: 'Solve CI for λ', tex: String.raw`\mathcal I_{\text{solve}} = \left[\hat\lambda\Big(1+\frac{q_{\alpha/2}}{\sqrt n}\Big)^{-1},\ \hat\lambda\Big(1-\frac{q_{\alpha/2}}{\sqrt n}\Big)^{-1}\right]`, chapter: 'ch3' },
    { name: 'Plug-in CI for λ', tex: String.raw`\mathcal I_{\text{plug-in}} = \left[\hat\lambda\Big(1-\frac{q_{\alpha/2}}{\sqrt n}\Big),\ \hat\lambda\Big(1+\frac{q_{\alpha/2}}{\sqrt n}\Big)\right]`, chapter: 'ch3' },
  ],

  concepts: [
    {
      id: 'confidence-interval',
      displayName: 'Confidence Interval',
      shortDefinition: 'A random interval computed from the data alone that contains the true parameter with probability at least 1 − α, whatever the parameter is.',
      content: (
        <div className="space-y-2">
          <p>
            Given a statistical model <MathBlock math={String.raw`(E, (\mathbb P_\theta)_{\theta\in\Theta})`} inline /> with{' '}
            <MathBlock math={String.raw`\Theta\subseteq\mathbb R`} inline />, a confidence interval of level{' '}
            <MathBlock math={String.raw`1-\alpha`} inline /> is a random interval <MathBlock math={String.raw`\mathcal I`} inline /> whose
            endpoints depend on <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> but <em>not</em> on θ, such that{' '}
            <MathBlock math={String.raw`\mathbb P_\theta[\mathcal I\ni\theta]\ge 1-\alpha`} inline /> for every θ.
          </p>
          <p>
            Where an <ConceptLink conceptId="estimator">estimator</ConceptLink> gives a single best guess, a confidence interval
            quantifies how far off that guess might be. The probability refers to the random interval: once you plug in data you
            get a fixed interval that either contains θ or does not.
          </p>
        </div>
      ),
      prerequisites: ['estimator', 'statistical-model'],
      chapterOrigin: 'ch3',
      category: 'estimation',
    },
    {
      id: 'asymptotic-confidence-interval',
      displayName: 'Asymptotic Confidence Interval',
      shortDefinition: 'A data-only random interval whose coverage probability tends to at least 1 − α as the sample size n grows, for every value of the parameter.',
      content: (
        <div className="space-y-2">
          <p>
            Same as a <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink>, except the coverage
            requirement only holds in the limit:{' '}
            <MathBlock math={String.raw`\lim_{n\to\infty}\mathbb P_\theta[\mathcal I\ni\theta]\ge 1-\alpha`} inline />.
          </p>
          <p>
            These intervals usually come from the <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink>: an estimator
            that is approximately Gaussian gives intervals of the form estimate ± <MathBlock math={String.raw`q_{\alpha/2}`} inline /> ×
            (standard deviation)/√n, where <MathBlock math={String.raw`q_{\alpha/2}`} inline /> is a{' '}
            <ConceptLink conceptId="gaussian-quantile">Gaussian quantile</ConceptLink>. The catch is that the standard deviation
            usually depends on the unknown parameter, which must be handled by a conservative bound, by solving, or by plug-in.
          </p>
        </div>
      ),
      prerequisites: ['confidence-interval', 'central-limit-theorem', 'gaussian-quantile'],
      chapterOrigin: 'ch3',
      category: 'estimation',
    },
    {
      id: 'conservative-confidence-interval',
      displayName: 'Conservative Confidence Interval',
      shortDefinition: 'An interval that replaces the unknown variance with its worst-case upper bound, so its asymptotic coverage is at least the nominal level (not guaranteed at a fixed n).',
      content: (
        <div className="space-y-2">
          <p>
            For Bernoulli data the CLT interval has half-width{' '}
            <MathBlock math={String.raw`q_{\alpha/2}\sqrt{p(1-p)}/\sqrt n`} inline />, which depends on p. Since{' '}
            <MathBlock math={String.raw`p(1-p)\le 1/4`} inline /> always, we can use{' '}
            <MathBlock math={String.raw`\bar R_n \pm q_{\alpha/2}/(2\sqrt n)`} inline /> instead.
          </p>
          <p>
            Widening never hurts coverage, so this is a valid{' '}
            <ConceptLink conceptId="asymptotic-confidence-interval">asymptotic CI</ConceptLink> with limiting coverage ≥ 1 − α. That
            is a statement about the limit only: the normal approximation to the discrete binomial can still undercover at a fixed n
            (exactly 93.75% at n = 5, p = 1/2). The price is extra width when p is far from 1/2, and it only works when the variance has
            a known upper bound (it fails for the exponential rate λ).
          </p>
        </div>
      ),
      prerequisites: ['asymptotic-confidence-interval'],
      chapterOrigin: 'ch3',
      category: 'estimation',
    },
    {
      id: 'plug-in-method',
      displayName: 'Plug-in Method',
      shortDefinition: 'Replacing the unknown parameter inside an asymptotic variance by a consistent estimate of it, justified by the law of large numbers and Slutsky’s theorem.',
      content: (
        <div className="space-y-2">
          <p>
            If <MathBlock math={String.raw`\hat p\to p`} inline /> (by the{' '}
            <ConceptLink conceptId="law-of-large-numbers">LLN</ConceptLink>), then{' '}
            <MathBlock math={String.raw`\sqrt{\hat p(1-\hat p)}\to\sqrt{p(1-p)}`} inline />, and{' '}
            <ConceptLink conceptId="slutsky-theorem">Slutsky’s theorem</ConceptLink> lets us divide by the estimated standard
            deviation without changing the N(0, 1) limit.
          </p>
          <p>
            The result is an interval with limiting coverage exactly 1 − α, usually the simplest to compute. Its weakness is small
            samples: when p̂ is near 0 or 1 the estimated variance is tiny and the interval can be far too short.
          </p>
        </div>
      ),
      prerequisites: ['asymptotic-confidence-interval', 'slutsky-theorem', 'law-of-large-numbers'],
      chapterOrigin: 'ch3',
      category: 'estimation',
    },
    {
      id: 'asymptotic-variance',
      displayName: 'Asymptotic Variance',
      shortDefinition: 'The variance σ² of the Gaussian limit of √n(θ̂ₙ − θ); it controls the width of asymptotic confidence intervals.',
      content: (
        <div className="space-y-2">
          <p>
            If an estimator is <ConceptLink conceptId="asymptotic-normality">asymptotically normal</ConceptLink>,{' '}
            <MathBlock math={String.raw`\sqrt n(\hat\theta_n-\theta)\xrightarrow{(d)}\mathcal N(0,\sigma^2)`} inline />, then σ² is
            its asymptotic variance. It often depends on θ: it is p(1 − p) for a Bernoulli mean and λ² for the exponential rate
            estimator 1/T̄ₙ.
          </p>
          <p>
            The asymptotic CI half-width is <MathBlock math={String.raw`q_{\alpha/2}\,\sigma/\sqrt n`} inline />, so a smaller
            asymptotic variance means a tighter interval for the same n.
          </p>
        </div>
      ),
      prerequisites: ['asymptotic-normality'],
      chapterOrigin: 'ch3',
      category: 'estimation',
    },
    {
      id: 'delta-method',
      displayName: 'Delta Method',
      shortDefinition: 'If Zₙ is asymptotically normal around θ, then a smooth function g(Zₙ) is asymptotically normal around g(θ) with variance multiplied by g′(θ)².',
      content: (
        <div className="space-y-2">
          <p>
            Suppose <MathBlock math={String.raw`\sqrt n(Z_n-\theta)\xrightarrow{(d)}\mathcal N(0,\sigma^2)`} inline /> and g is
            continuously differentiable at θ. Then{' '}
            <MathBlock math={String.raw`\sqrt n(g(Z_n)-g(\theta))\xrightarrow{(d)}\mathcal N(0,g'(\theta)^2\sigma^2)`} inline />.
          </p>
          <p>
            It is how the <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink> for a sample mean transfers to a
            function of that mean. The intuition is a first-order linearisation, g(Zₙ) ≈ g(θ) + g′(θ)(Zₙ − θ): near θ, g just
            rescales the fluctuations by g′(θ), so the{' '}
            <ConceptLink conceptId="asymptotic-variance">asymptotic variance</ConceptLink> is scaled by g′(θ)².
          </p>
        </div>
      ),
      prerequisites: ['asymptotic-variance', 'central-limit-theorem', 'asymptotic-normality'],
      chapterOrigin: 'ch3',
      category: 'estimation',
    },
  ],

  searchKeywords: [
    'confidence interval', 'asymptotic confidence interval', 'coverage', 'conservative bound', 'plug-in',
    'solve quadratic', 'wilson interval', 'gaussian quantile', 'kiss example', 'subway', 'exponential rate',
    'delta method', 'asymptotic variance', 'slutsky', 'frequentist interpretation', 'margin of error',
  ],
}
