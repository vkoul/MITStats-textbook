import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch7Data: ChapterData = {
  quiz: [
    {
      id: 'ch7-q1',
      question: 'Let V ∼ χ²ₖ (chi-squared with k degrees of freedom). What are E[V] and Var[V]?',
      options: [
        { id: 'a', text: 'E[V] = k and Var[V] = k' },
        { id: 'b', text: 'E[V] = k and Var[V] = 2k' },
        { id: 'c', text: 'E[V] = 1 and Var[V] = 2' },
        { id: 'd', text: 'E[V] = k² and Var[V] = 2k' },
      ],
      correctId: 'b',
      explanation:
        'V = Z₁² + … + Zₖ² with Zᵢ iid N(0,1). Each E[Zᵢ²] = 1, so E[V] = k. Each Var(Zᵢ²) = E[Zᵢ⁴] − 1 = 3 − 1 = 2, and independence lets variances add, so Var[V] = 2k. Option (a) forgets that the fourth moment of a standard Gaussian is 3; option (c) gives the values for a single term.',
    },
    {
      id: 'ch7-q2',
      question:
        'A one-sample, two-sided t-test at level 5% with n = 5 Gaussian observations uses the 97.5% quantile of t₄ (≈ 2.78) rather than 1.96. Why is the threshold larger?',
      options: [
        { id: 'a', text: 'Because small samples always have a larger mean' },
        { id: 'b', text: 'Because the t-test is one-sided while the Gaussian test is two-sided' },
        { id: 'c', text: 'Because σ² is replaced by the estimate S̃ₙ, whose randomness gives the statistic heavier tails than N(0,1)' },
        { id: 'd', text: 'Because the t-test controls the Type 2 error instead of the Type 1 error' },
      ],
      correctId: 'c',
      explanation:
        'With σ known, √n(X̄ₙ − μ)/σ is exactly N(0,1). With σ unknown we divide by √S̃ₙ, which is itself random (S̃ₙ/σ² ∼ χ²ₙ₋₁/(n−1)). Occasionally S̃ₙ is small and the ratio blows up, so tₙ₋₁ has heavier tails and a larger quantile. Both tests here are two-sided, and both control the Type 1 error at level α.',
    },
    {
      id: 'ch7-q3',
      question:
        'X₁, …, Xₙ iid N(μ, σ²). Which statement about the sample variance Sₙ = (1/n) Σ (Xᵢ − X̄ₙ)² is correct (Cochran’s theorem)?',
      options: [
        { id: 'a', text: 'nSₙ/σ² ∼ χ²ₙ and Sₙ is independent of X̄ₙ only for large n' },
        { id: 'b', text: 'nSₙ/σ² ∼ χ²ₙ₋₁ and Sₙ is independent of X̄ₙ for every n' },
        { id: 'c', text: 'nSₙ/σ² ∼ χ²ₙ₋₁ but Sₙ and X̄ₙ are correlated' },
        { id: 'd', text: 'Sₙ is an unbiased estimator of σ²' },
      ],
      correctId: 'b',
      explanation:
        'Cochran’s theorem gives both facts exactly, for every n: X̄ₙ ⊥ Sₙ and nSₙ/σ² ∼ χ²ₙ₋₁. One degree of freedom is "used up" by centring at X̄ₙ instead of μ, which is also why E[Sₙ] = (n−1)σ²/n — Sₙ is biased, and S̃ₙ = nSₙ/(n−1) is the unbiased version. Option (a) is tempting but has the wrong degrees of freedom.',
    },
    {
      id: 'ch7-q4',
      question:
        'A model has parameter θ ∈ ℝ⁵. You test H₀: (θ₄, θ₅) = (0, 0) with the likelihood ratio statistic Tₙ = 2(ℓₙ(θ̂ₙ) − ℓₙ(θ̂ₙᶜ)). Under H₀, what is the limiting distribution of Tₙ?',
      options: [
        { id: 'a', text: 'χ²₅' },
        { id: 'b', text: 'χ²₃' },
        { id: 'c', text: 'N(0, 1)' },
        { id: 'd', text: 'χ²₂' },
      ],
      correctId: 'd',
      explanation:
        'By Wilks’ theorem Tₙ → χ²_{d−r}, where d = 5 is the total dimension and r = 3 is the number of parameters left free under H₀. So the degrees of freedom equal the number of constraints, d − r = 2. Option (b) uses r instead of d − r; option (a) would be the answer only if H₀ pinned down all five coordinates.',
    },
    {
      id: 'ch7-q5',
      question:
        'θ ∈ ℝ³ is estimated by an asymptotically normal θ̂ₙ with invertible asymptotic covariance Σ(θ). To test H₀: θ₁ = θ₂ you use g(θ) = θ₁ − θ₂ and the Wald statistic Tₙ = n g(θ̂ₙ)ᵀ Γ(θ̂ₙ)⁻¹ g(θ̂ₙ). Which statement is correct?',
      options: [
        { id: 'a', text: 'Tₙ → χ²₃ because θ has three coordinates' },
        { id: 'b', text: 'Tₙ → χ²₁, where Γ(θ) = ∇g(θ)ᵀ Σ(θ) ∇g(θ) = Σ₁₁ − 2Σ₁₂ + Σ₂₂' },
        { id: 'c', text: 'Tₙ → χ²₂ because two coordinates appear in H₀' },
        { id: 'd', text: 'Tₙ is exactly t-distributed for every n' },
      ],
      correctId: 'b',
      explanation:
        'The degrees of freedom are k, the dimension of g(θ) — here g maps ℝ³ to ℝ, so k = 1. With ∇g = (1, −1, 0)ᵀ the delta method gives Γ = Σ₁₁ − 2Σ₁₂ + Σ₂₂, the asymptotic variance of θ̂₁ − θ̂₂. Option (c) is the common mistake of counting coordinates mentioned rather than constraints imposed; one equation is one constraint.',
    },
  ],

  flashcards: [
    { front: 'How is the χ² distribution with d degrees of freedom built from Gaussians?', back: 'It is the law of Z₁² + … + Z_d² with Z₁, …, Z_d iid N(0,1); equivalently ‖Z‖² for Z ∼ N_d(0, I_d).', chapter: 'ch7' },
    { front: 'Mean and variance of V ∼ χ²_d, and why?', back: 'E[V] = d and Var[V] = 2d, because E[Z²] = 1 and Var(Z²) = E[Z⁴] − 1 = 3 − 1 = 2 for Z ∼ N(0,1).', chapter: 'ch7' },
    { front: 'Which standard distribution is χ²₂ equal to?', back: 'The exponential distribution Exp(1/2) (rate 1/2, mean 2). More generally χ²_k = Gamma(k/2, 1/2).', chapter: 'ch7' },
    { front: 'State the two conclusions of Cochran’s theorem for an iid N(μ, σ²) sample.', back: 'X̄ₙ is independent of the sample variance Sₙ (for every n), and nSₙ/σ² ∼ χ²ₙ₋₁.', chapter: 'ch7' },
    { front: 'Why divide by n − 1 in S̃ₙ = (1/(n−1)) Σ (Xᵢ − X̄ₙ)²?', back: 'E[Sₙ] = (n−1)σ²/n, so Sₙ is biased low; rescaling by n/(n−1) gives E[S̃ₙ] = σ². The lost degree of freedom comes from centring at X̄ₙ.', chapter: 'ch7' },
    { front: 'Define Student’s t_d distribution.', back: 'The law of Z/√(V/d) where Z ∼ N(0,1), V ∼ χ²_d and Z is independent of V. It is symmetric with heavier tails than N(0,1) and tends to N(0,1) as d → ∞.', chapter: 'ch7' },
    { front: 'One-sample t-test of H₀: μ = μ₀ vs H₁: μ ≠ μ₀: statistic and rejection rule?', back: 'Tₙ = √n (X̄ₙ − μ₀)/√S̃ₙ ∼ tₙ₋₁ under H₀; reject when |Tₙ| > q_{α/2}, the (1 − α/2)-quantile of tₙ₋₁. Its level is exactly α for every n.', chapter: 'ch7' },
    { front: 'What does the Welch–Satterthwaite formula give, and what is the shorthand?', back: 'Approximate degrees of freedom N = (σ̂²_d/n + σ̂²_c/m)² / [σ̂⁴_d/(n²(n−1)) + σ̂⁴_c/(m²(m−1))] for the two-sample t statistic; the slides’ shorthand is N = min(n, m); min(n, m) − 1 is guaranteed conservative.', chapter: 'ch7' },
    { front: 'Wald’s test statistic for H₀: θ = θ₀ with θ ∈ ℝ^d, and its limit?', back: 'Tₙ = n (θ̂ₙ − θ₀)ᵀ I(θ̂ₙ) (θ̂ₙ − θ₀), where I is the Fisher information; under H₀, Tₙ → χ²_d. Reject when Tₙ exceeds the (1−α)-quantile of χ²_d.', chapter: 'ch7' },
    { front: 'Likelihood ratio statistic and Wilks’ theorem when H₀ fixes θ_{r+1}, …, θ_d?', back: 'Tₙ = 2(ℓₙ(θ̂ₙ) − ℓₙ(θ̂ₙᶜ)) with θ̂ₙᶜ the MLE constrained to H₀; under H₀, Tₙ → χ²_{d−r} (degrees of freedom = number of constraints).', chapter: 'ch7' },
  ],

  formulas: [
    { name: 'χ² distribution', tex: String.raw`V = Z_1^2 + \dots + Z_d^2 \sim \chi^2_d,\quad Z_i \overset{iid}{\sim} \mathcal N(0,1),\quad \mathbb E[V]=d,\ \operatorname{var}(V)=2d`, chapter: 'ch7' },
    { name: 'Cochran’s theorem', tex: String.raw`\bar X_n \perp\!\!\!\perp S_n,\qquad \frac{nS_n}{\sigma^2} \sim \chi^2_{n-1},\qquad \tilde S_n = \frac{n}{n-1}S_n`, chapter: 'ch7', note: 'For X₁, …, Xₙ iid N(μ, σ²), for every n.' },
    { name: 'Student’s t distribution', tex: String.raw`t_d \sim \frac{Z}{\sqrt{V/d}},\quad Z\sim\mathcal N(0,1),\ V\sim\chi^2_d,\ Z\perp\!\!\!\perp V`, chapter: 'ch7' },
    { name: 'One-sample t statistic', tex: String.raw`T_n = \frac{\sqrt n\,(\bar X_n - \mu_0)}{\sqrt{\tilde S_n}} \sim t_{n-1}\ \text{under } H_0`, chapter: 'ch7', note: 'Two-sided: reject if |Tₙ| > q_{α/2}; one-sided (H₁: μ > μ₀): reject if Tₙ > q_α.' },
    { name: 'Two-sample (Welch) t statistic', tex: String.raw`\frac{\bar X_n - \bar Y_m - (\Delta_d - \Delta_c)}{\sqrt{\hat\sigma_d^2/n + \hat\sigma_c^2/m}} \approx t_N`, chapter: 'ch7' },
    { name: 'Welch–Satterthwaite degrees of freedom', tex: String.raw`N = \frac{\left(\hat\sigma_d^2/n + \hat\sigma_c^2/m\right)^2}{\dfrac{\hat\sigma_d^4}{n^2(n-1)} + \dfrac{\hat\sigma_c^4}{m^2(m-1)}}`, chapter: 'ch7', note: 'Shorthand: N = min(n, m); min(n, m) − 1 is guaranteed conservative.' },
    { name: 'Wald’s test', tex: String.raw`T_n = n\,(\hat\theta_n^{MLE}-\theta_0)^\top I(\hat\theta_n^{MLE})\,(\hat\theta_n^{MLE}-\theta_0) \xrightarrow[n\to\infty]{(d)} \chi^2_d`, chapter: 'ch7' },
    { name: 'Likelihood ratio test (Wilks)', tex: String.raw`T_n = 2\left(\ell_n(\hat\theta_n) - \ell_n(\hat\theta_n^c)\right) \xrightarrow[n\to\infty]{(d)} \chi^2_{d-r}`, chapter: 'ch7' },
    { name: 'Wald’s test for implicit hypotheses', tex: String.raw`T_n = n\,g(\hat\theta_n)^\top \Gamma(\hat\theta_n)^{-1} g(\hat\theta_n) \xrightarrow[n\to\infty]{(d)} \chi^2_k,\quad \Gamma = \nabla g^\top \Sigma\, \nabla g`, chapter: 'ch7', note: 'Under H₀: g(θ) = 0 with g: ℝ^d → ℝ^k.' },
  ],

  concepts: [
    {
      id: 'chi-squared-distribution',
      displayName: 'χ² Distribution',
      shortDefinition: 'The law of a sum of d squared independent standard Gaussians; it has mean d, variance 2d and is the reference law for many test statistics.',
      content: (
        <div className="space-y-2">
          <p>
            For a positive integer <MathBlock math="d" inline />, the χ² ("kai-squared") distribution with <MathBlock math="d" inline /> degrees of freedom is the law of{' '}
            <MathBlock math={String.raw`Z_1^2 + \dots + Z_d^2`} inline /> with <MathBlock math={String.raw`Z_1,\dots,Z_d`} inline />{' '}
            <ConceptLink conceptId="iid">iid</ConceptLink> standard Gaussians — equivalently <MathBlock math={String.raw`\|Z\|_2^2`} inline /> for{' '}
            <MathBlock math={String.raw`Z \sim \mathcal N_d(0, I_d)`} inline />.
          </p>
          <p>
            Its mean is <MathBlock math="d" inline /> and its variance <MathBlock math="2d" inline />. Special case: <MathBlock math={String.raw`\chi^2_2 = \mathrm{Exp}(1/2)`} inline />;
            in general <MathBlock math={String.raw`\chi^2_k = \Gamma(k/2, 1/2)`} inline />. Squared norms of (asymptotically) Gaussian vectors are χ², which is why Wald and
            likelihood-ratio statistics are compared to χ² quantiles.
          </p>
        </div>
      ),
      prerequisites: ['iid'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'sample-variance',
      displayName: 'Sample Variance',
      shortDefinition: 'The average squared deviation of the observations from their sample mean; dividing by n − 1 instead of n makes it unbiased.',
      content: (
        <div className="space-y-2">
          <p>
            The sample variance is <MathBlock math={String.raw`S_n = \frac1n\sum_{i=1}^n (X_i - \bar X_n)^2 = \frac1n\sum_{i=1}^n X_i^2 - \bar X_n^2`} inline />,
            built around the <ConceptLink conceptId="sample-mean">sample mean</ConceptLink>.
          </p>
          <p>
            Because we centre at <MathBlock math={String.raw`\bar X_n`} inline /> rather than the true mean, <MathBlock math={String.raw`\mathbb E[S_n] = \frac{n-1}{n}\sigma^2`} inline />:
            it has negative <ConceptLink conceptId="bias">bias</ConceptLink>. The unbiased version is{' '}
            <MathBlock math={String.raw`\tilde S_n = \frac{1}{n-1}\sum_{i=1}^n (X_i-\bar X_n)^2 = \frac{n}{n-1}S_n`} inline />, used in the t-test.
          </p>
        </div>
      ),
      prerequisites: ['sample-mean', 'bias'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'cochran-theorem',
      displayName: 'Cochran’s Theorem',
      shortDefinition: 'For an iid Gaussian sample, the sample mean and sample variance are independent and n times the sample variance over σ² is χ² with n − 1 degrees of freedom.',
      content: (
        <div className="space-y-2">
          <p>
            If <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim}\mathcal N(\mu,\sigma^2)`} inline /> and <MathBlock math="S_n" inline /> is the{' '}
            <ConceptLink conceptId="sample-variance">sample variance</ConceptLink>, then for <em>every</em> n:
          </p>
          <MathBlock math={String.raw`\bar X_n \perp\!\!\!\perp S_n, \qquad \frac{nS_n}{\sigma^2}\sim \chi^2_{n-1}.`} />
          <p>
            These two exact facts are what make the t-statistic exactly <ConceptLink conceptId="student-t-distribution">Student-t</ConceptLink> distributed. They rely on
            Gaussianity; for other distributions the mean and variance are generally dependent.
          </p>
        </div>
      ),
      prerequisites: ['sample-variance', 'chi-squared-distribution'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'student-t-distribution',
      displayName: 'Student’s t Distribution',
      shortDefinition: 'The law of a standard Gaussian divided by the square root of an independent χ² variable over its degrees of freedom; heavier-tailed than N(0,1).',
      content: (
        <div className="space-y-2">
          <p>
            For a positive integer <MathBlock math="d" inline />, <MathBlock math="t_d" inline /> is the law of <MathBlock math={String.raw`Z/\sqrt{V/d}`} inline />, where{' '}
            <MathBlock math={String.raw`Z\sim\mathcal N(0,1)`} inline />, <MathBlock math={String.raw`V\sim\chi^2_d`} inline /> and <MathBlock math={String.raw`Z\perp\!\!\!\perp V`} inline />.
          </p>
          <p>
            It is symmetric and bell-shaped but has heavier tails than N(0,1), so its quantiles are larger (e.g. 2.78 vs 1.96 at 97.5% for d = 4). As{' '}
            <MathBlock math={String.raw`d\to\infty`} inline />, <MathBlock math={String.raw`V/d\to1`} inline /> and <MathBlock math="t_d" inline /> approaches N(0,1).
            It was introduced in 1908 by W. S. Gosset, writing as "Student" while working for the Guinness brewery.
          </p>
        </div>
      ),
      prerequisites: ['chi-squared-distribution'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 't-test',
      displayName: 'Student’s t-Test',
      shortDefinition: 'A test about the mean of a Gaussian sample with unknown variance, using the studentised mean, which has an exact t distribution with n − 1 degrees of freedom.',
      content: (
        <div className="space-y-2">
          <p>
            For <MathBlock math={String.raw`X_i\overset{iid}{\sim}\mathcal N(\mu,\sigma^2)`} inline /> with both parameters unknown, the statistic{' '}
            <MathBlock math={String.raw`T_n = \sqrt n(\bar X_n-\mu_0)/\sqrt{\tilde S_n}`} inline /> is exactly <MathBlock math="t_{n-1}" inline /> under{' '}
            <MathBlock math={String.raw`H_0:\mu=\mu_0`} inline /> (by <ConceptLink conceptId="cochran-theorem">Cochran’s theorem</ConceptLink>).
          </p>
          <p>
            Two-sided: reject when <MathBlock math={String.raw`|T_n|>q_{\alpha/2}(t_{n-1})`} inline />; one-sided (<MathBlock math={String.raw`H_1:\mu>\mu_0`} inline />): reject when{' '}
            <MathBlock math={String.raw`T_n>q_\alpha(t_{n-1})`} inline />. The <ConceptLink conceptId="level-of-test">level</ConceptLink> is exactly α for every n — non-asymptotic — but it
            relies on the Gaussian assumption.
          </p>
        </div>
      ),
      prerequisites: ['student-t-distribution', 'cochran-theorem', 'hypothesis-test', 'test-statistic', 'level-of-test'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'two-sample-t-test',
      displayName: 'Two-Sample t-Test',
      shortDefinition: 'A test comparing the means of two independent Gaussian samples, using the difference of means over its estimated standard error, approximately t-distributed.',
      content: (
        <div className="space-y-2">
          <p>
            With <MathBlock math={String.raw`X_i\sim\mathcal N(\Delta_d,\sigma_d^2)`} inline /> (n of them) and <MathBlock math={String.raw`Y_j\sim\mathcal N(\Delta_c,\sigma_c^2)`} inline /> (m of them),
            independent, the statistic
          </p>
          <MathBlock math={String.raw`\frac{\bar X_n-\bar Y_m-(\Delta_d-\Delta_c)}{\sqrt{\hat\sigma_d^2/n+\hat\sigma_c^2/m}}`} />
          <p>
            is approximately <MathBlock math="t_N" inline />, with N given by the <ConceptLink conceptId="welch-satterthwaite">Welch–Satterthwaite formula</ConceptLink> (or the shorthand min(n, m)).
            For large samples the same statistic is asymptotically N(0,1) by <ConceptLink conceptId="slutsky-theorem">Slutsky</ConceptLink>.
          </p>
        </div>
      ),
      prerequisites: ['t-test', 'slutsky-theorem'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'welch-satterthwaite',
      displayName: 'Welch–Satterthwaite Formula',
      shortDefinition: 'A formula for the approximate degrees of freedom of the two-sample t statistic when the two groups have unequal, unknown variances.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`N=\frac{\left(\hat\sigma_d^2/n+\hat\sigma_c^2/m\right)^2}{\frac{\hat\sigma_d^4}{n^2(n-1)}+\frac{\hat\sigma_c^4}{m^2(m-1)}}`} />
          <p>
            It matches the first two moments of the estimated variance <MathBlock math={String.raw`\hat\sigma_d^2/n+\hat\sigma_c^2/m`} inline /> to a scaled χ²<sub>N</sub>. N is
            usually not an integer; we round it (down, to be safe). The slides use <MathBlock math={String.raw`N=\min(n,m)`} inline /> as a quick
            shorthand: fewer degrees of freedom means a larger quantile and a larger p-value. Since N ≥ min(n, m) − 1 always, that value is
            the one guaranteed to be conservative.
          </p>
        </div>
      ),
      prerequisites: ['two-sample-t-test', 'chi-squared-distribution'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'wald-test',
      displayName: 'Wald’s Test',
      shortDefinition: 'An asymptotic test that rejects when the MLE is far from the hypothesised value, measured by the Fisher-information-weighted squared distance, compared to a χ² quantile.',
      content: (
        <div className="space-y-2">
          <p>
            By <ConceptLink conceptId="mle-asymptotic-normality">asymptotic normality of the MLE</ConceptLink>, under <MathBlock math={String.raw`H_0:\theta^*=\theta_0`} inline />,{' '}
            <MathBlock math={String.raw`\sqrt n\, I(\theta_0)^{1/2}(\hat\theta_n-\theta_0)\to\mathcal N_d(0,I_d)`} inline />. Taking the squared norm gives
          </p>
          <MathBlock math={String.raw`T_n=n(\hat\theta_n-\theta_0)^\top I(\hat\theta_n)(\hat\theta_n-\theta_0)\xrightarrow{(d)}\chi^2_d.`} />
          <p>
            Reject when <MathBlock math={String.raw`T_n>q_\alpha(\chi^2_d)`} inline />. Here <ConceptLink conceptId="fisher-information">I</ConceptLink> is the Fisher information, which may be
            evaluated at <MathBlock math={String.raw`\hat\theta_n`} inline /> or <MathBlock math={String.raw`\theta_0`} inline />. The test stays valid for one-sided or simple alternatives, but
            is then less powerful than a test tailored to them.
          </p>
        </div>
      ),
      prerequisites: ['mle-asymptotic-normality', 'fisher-information', 'chi-squared-distribution', 'hypothesis-test'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'wilks-theorem',
      displayName: 'Wilks’ Theorem',
      shortDefinition: 'Under the null and MLE regularity conditions, twice the gap between the unconstrained and constrained maximised log-likelihoods converges to χ² with d − r degrees of freedom.',
      content: (
        <div className="space-y-2">
          <p>
            If <MathBlock math={String.raw`H_0:(\theta_{r+1},\dots,\theta_d)=(\theta^{(0)}_{r+1},\dots,\theta^{(0)}_d)`} inline /> is true and the MLE technical conditions hold, then
          </p>
          <MathBlock math={String.raw`2\left(\ell_n(\hat\theta_n)-\ell_n(\hat\theta_n^c)\right)\xrightarrow{(d)}\chi^2_{d-r}.`} />
          <p>
            The degrees of freedom equal the number of coordinates fixed by H₀. Intuition: a second-order expansion of the{' '}
            <ConceptLink conceptId="log-likelihood">log-likelihood</ConceptLink> around its maximum turns the gap into a squared Gaussian norm in the d − r constrained directions.
          </p>
        </div>
      ),
      prerequisites: ['log-likelihood', 'maximum-likelihood-estimator', 'chi-squared-distribution'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'likelihood-ratio-test',
      displayName: 'Likelihood Ratio Test',
      shortDefinition: 'An asymptotic test comparing the maximised log-likelihood with and without the null constraints; a large gap is evidence against the null.',
      content: (
        <div className="space-y-2">
          <p>
            Let <MathBlock math={String.raw`\hat\theta_n=\arg\max_{\theta\in\Theta}\ell_n(\theta)`} inline /> be the MLE and{' '}
            <MathBlock math={String.raw`\hat\theta_n^c=\arg\max_{\theta\in\Theta_0}\ell_n(\theta)`} inline /> the constrained MLE over the null set{' '}
            <MathBlock math={String.raw`\Theta_0`} inline />. The statistic is <MathBlock math={String.raw`T_n=2(\ell_n(\hat\theta_n)-\ell_n(\hat\theta_n^c))\ge0`} inline />.
          </p>
          <p>
            By <ConceptLink conceptId="wilks-theorem">Wilks’ theorem</ConceptLink>, reject at asymptotic level α when <MathBlock math="T_n" inline /> exceeds the (1 − α)-quantile of{' '}
            <MathBlock math={String.raw`\chi^2_{d-r}`} inline />. Unlike Wald, it needs no Fisher information — only two maximisations of the likelihood.
          </p>
        </div>
      ),
      prerequisites: ['wilks-theorem', 'log-likelihood', 'hypothesis-test'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
    {
      id: 'implicit-hypothesis',
      displayName: 'Implicit Hypothesis',
      shortDefinition: 'A null hypothesis written as a set of equations g(θ) = 0 on the parameter, such as θ₁ = θ₂, rather than fixing θ to a value.',
      content: (
        <div className="space-y-2">
          <p>
            For a continuously differentiable <MathBlock math={String.raw`g:\mathbb R^d\to\mathbb R^k`} inline /> (k ≤ d, with ∇g of full rank k) we test{' '}
            <MathBlock math={String.raw`H_0:g(\theta)=0`} inline /> vs <MathBlock math={String.raw`H_1:g(\theta)\ne0`} inline />, e.g. <MathBlock math={String.raw`g(\theta)=\theta_1-\theta_2`} inline /> (k = 1).
          </p>
          <p>
            The <ConceptLink conceptId="multivariate-delta-method">multivariate delta method</ConceptLink> gives{' '}
            <MathBlock math={String.raw`\sqrt n(g(\hat\theta_n)-g(\theta))\to\mathcal N_k(0,\Gamma(\theta))`} inline /> with{' '}
            <MathBlock math={String.raw`\Gamma=\nabla g^\top\Sigma\nabla g`} inline />, and the Wald-type statistic{' '}
            <MathBlock math={String.raw`n\,g(\hat\theta_n)^\top\Gamma(\hat\theta_n)^{-1}g(\hat\theta_n)`} inline /> converges to χ²ₖ under H₀.
          </p>
        </div>
      ),
      prerequisites: ['multivariate-delta-method', 'wald-test', 'null-hypothesis'],
      chapterOrigin: 'ch7',
      category: 'testing',
    },
  ],

  searchKeywords: [
    'chi-squared', 'chi square', 'student t', 't-test', 'two-sample t-test', 'welch', 'satterthwaite', 'cochran',
    'sample variance', 'unbiased variance', 'degrees of freedom', 'wald test', 'likelihood ratio test', 'wilks',
    'implicit hypothesis', 'clinical trial', 'gosset', 'guinness', 'delta method test',
  ],
}
