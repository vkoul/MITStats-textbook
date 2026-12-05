import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch6Data: ChapterData = {
  quiz: [
    {
      id: 'ch6-q1',
      question: 'X ∼ N(0,1) and R is an independent Rademacher sign (±1 with probability 1/2 each). Let Y = R·X. Which statement is true?',
      options: [
        { id: 'a', text: 'Cov(X, Y) = 0, so X and Y are independent.' },
        { id: 'b', text: 'Cov(X, Y) = 0, but X and Y are not independent, because |X| = |Y|.' },
        { id: 'c', text: 'Cov(X, Y) = 1, because Y is built from X.' },
        { id: 'd', text: '(X, Y) is a Gaussian vector, since X and Y are each N(0,1).' },
      ],
      correctId: 'b',
      explanation: 'Cov(X,Y) = E[R]E[X²] = 0 · 1 = 0, yet knowing X pins down |Y|, so they are dependent. Zero covariance implies independence only for a Gaussian vector, and (X,Y) is not one: X + Y equals 0 with probability 1/2, which no Gaussian (with positive variance) can do. Each coordinate being Gaussian is not enough.',
    },
    {
      id: 'ch6-q2',
      question: 'For X ∼ Ber(p), the Fisher information is I(p) = 1/(p(1−p)). For which value of p is a single observation most informative about p?',
      options: [
        { id: 'a', text: 'p = 1/2, because the variance p(1−p) is largest there.' },
        { id: 'b', text: 'p close to 0 or 1, because I(p) = 1/(p(1−p)) is largest there.' },
        { id: 'c', text: 'I(p) does not depend on p.' },
        { id: 'd', text: 'p = 1/4, where the log-likelihood is steepest.' },
      ],
      correctId: 'b',
      explanation: 'I(p) = 1/(p(1−p)) is minimised at p = 1/2 (value 4) and blows up near 0 and 1. Correspondingly the MLE’s asymptotic variance p(1−p) is smallest near the edges. It is tempting to pick p = 1/2 because the data are most variable there — but high data variance means each observation tells you less, not more.',
    },
    {
      id: 'ch6-q3',
      question: 'X₁,…,Xₙ i.i.d. Exp(λ). The method-of-moments estimator uses m₁(λ) = 1/λ. What is the asymptotic variance of λ̂ᴹᴹ = 1/X̄ₙ, and how does it compare with the MLE?',
      options: [
        { id: 'a', text: '1/λ², which is smaller than the MLE’s asymptotic variance.' },
        { id: 'b', text: 'λ², exactly equal to the MLE’s asymptotic variance 1/I(λ) = λ².' },
        { id: 'c', text: 'λ⁴, larger than the MLE’s asymptotic variance.' },
        { id: 'd', text: 'It cannot be computed without the second moment.' },
      ],
      correctId: 'b',
      explanation: 'Delta method with g(m) = 1/m: g′(m) = −1/m², so Γ = g′(1/λ)² · Var(X) = λ⁴ · (1/λ²) = λ². Fisher information is I(λ) = 1/λ², so 1/I(λ) = λ² too — here the two estimators coincide (both equal 1/X̄ₙ). λ⁴ is what you get if you forget to multiply by Var(X) = 1/λ².',
    },
    {
      id: 'ch6-q4',
      question: 'An M-estimator is defined with the loss ρ(x, μ) = |x − μ|. Under mild conditions, what does μ̂ₙ estimate?',
      options: [
        { id: 'a', text: 'The mean E[X].' },
        { id: 'b', text: 'A median of the distribution of X.' },
        { id: 'c', text: 'The 1/4-quantile, because |·| is the check function with α = 1/4.' },
        { id: 'd', text: 'The mode of the density.' },
      ],
      correctId: 'b',
      explanation: 'E|X − μ| is minimised at a median, so the empirical minimiser is the sample median. The absolute loss is the check function C_α with α = 1/2 (up to the factor 1/2), not α = 1/4. The squared loss (x − μ)² is the one that targets the mean.',
    },
    {
      id: 'ch6-q5',
      question: 'Data come from the density f(x − m) with f the standard Gaussian. Using the M-estimation sandwich J⁻¹KJ⁻¹, what is the asymptotic variance of the sample median, and what does it tell you?',
      options: [
        { id: 'a', text: '1 — the median is as efficient as the mean for Gaussian data.' },
        { id: 'b', text: 'π/2 ≈ 1.57 — about 57% more variance than the mean, the price paid for robustness.' },
        { id: 'c', text: '2/π ≈ 0.64 — the median beats the mean even for Gaussian data.' },
        { id: 'd', text: 'Infinite — the median is not asymptotically normal.' },
      ],
      correctId: 'b',
      explanation: 'For ρ = |x − m|, ψ = sign(x − m), so K = Var(ψ) = 1 and J = 2f(0) = 2/√(2π) (f is the standard normal density; the true median is m = 0). The sandwich gives 1/(4f(0)²) = 2π/4 = π/2. The mean has asymptotic variance 1 = 1/I(m), the Fisher bound, so the median is less efficient on clean Gaussian data. 2/π is J² — inverting the sandwich the wrong way round.',
    },
  ],
  flashcards: [
    { front: 'Give three equivalent formulas for Cov(X, Y).', back: 'E[(X − E X)(Y − E Y)] = E[XY] − E[X]E[Y] = E[X(Y − E Y)] = E[(X − E X)Y].', chapter: 'ch6' },
    { front: 'When does zero covariance imply independence?', back: 'When (X, Y)ᵀ is a Gaussian vector, i.e. αX + βY is Gaussian for every (α, β) ≠ (0, 0). In general it does not: Y = R·X with a random sign R has Cov = 0 but |X| = |Y|.', chapter: 'ch6' },
    { front: 'How does a covariance matrix transform under X ↦ AX + B?', back: 'Cov(AX + B) = A Σ Aᵀ. The shift B drops out; this generalises Var(aX + b) = a² Var(X).', chapter: 'ch6' },
    { front: 'State the multivariate CLT for i.i.d. vectors with mean μ and covariance Σ.', back: '√n (X̄ₙ − μ) → N_d(0, Σ) in distribution; equivalently √n Σ^(−1/2)(X̄ₙ − μ) → N_d(0, I_d).', chapter: 'ch6' },
    { front: 'In the multivariate Delta method, what is the limiting covariance of √n (g(Tₙ) − g(θ))?', back: '∇g(θ)ᵀ Σ ∇g(θ), where ∇g(θ) is the d × k matrix of partial derivatives ∂g_j/∂θ_i and Σ is the limiting covariance of √n (Tₙ − θ).', chapter: 'ch6' },
    { front: 'Two ways to compute the Fisher information of a one-parameter model?', back: 'I(θ) = Var[ℓ′(θ)] = −E[ℓ″(θ)], where ℓ is the log-likelihood of one observation. The first is the variance of the score, the second the expected curvature.', chapter: 'ch6' },
    { front: 'What is the asymptotic distribution of the MLE in a regular model?', back: '√n (θ̂ₙ − θ*) → N_d(0, I(θ*)⁻¹). Regularity: identifiable, support not depending on θ, θ* interior, I invertible near θ*, plus technical conditions.', chapter: 'ch6' },
    { front: 'How is the method-of-moments estimator defined?', back: 'Write the moment map M(θ) = (m₁(θ), …, m_d(θ)), assume it is one-to-one, and set θ̂ᴹᴹ = M⁻¹(m̂₁, …, m̂_d) where m̂_k = (1/n) Σ X_i^k.', chapter: 'ch6' },
    { front: 'What is the sandwich formula for an M-estimator’s asymptotic covariance?', back: 'J(μ*)⁻¹ K(μ*) J(μ*)⁻¹, with J = the Hessian of Q(μ) = E[ρ(X, μ)] (curvature of the expected loss; equal to E[∂²ρ/∂μ∂μᵀ] when ρ is smooth) and K = Cov[∂ρ/∂μ] (spread of the gradient). For ρ = −log L₁, J = K = I(θ).', chapter: 'ch6' },
    { front: 'Which loss gives the α-quantile as an M-estimator target?', back: 'The check function C_α(x − μ), with C_α(x) = −(1 − α)x for x < 0 and αx for x ≥ 0. α = 1/2 gives (half) the absolute loss, i.e. the median.', chapter: 'ch6' },
  ],
  formulas: [
    { name: 'Covariance', tex: String.raw`\mathrm{Cov}(X,Y)=\mathbb E\big[(X-\mathbb E X)(Y-\mathbb E Y)\big]=\mathbb E[XY]-\mathbb E[X]\,\mathbb E[Y]`, chapter: 'ch6' },
    { name: 'Covariance matrix & linear maps', tex: String.raw`\Sigma=\mathbb E\big[(X-\mathbb E X)(X-\mathbb E X)^\top\big],\qquad \mathrm{Cov}(AX+B)=A\Sigma A^\top`, chapter: 'ch6' },
    { name: 'Multivariate Gaussian density', tex: String.raw`f(x)=\frac{1}{\sqrt{(2\pi)^d\det\Sigma}}\exp\!\Big(-\tfrac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\Big)`, chapter: 'ch6' },
    { name: 'Multivariate CLT', tex: String.raw`\sqrt n(\bar X_n-\mu)\xrightarrow[n\to\infty]{(d)}\mathcal N_d(0,\Sigma)`, chapter: 'ch6' },
    { name: 'Multivariate Delta method', tex: String.raw`\sqrt n\big(g(T_n)-g(\theta)\big)\xrightarrow[n\to\infty]{(d)}\mathcal N_k\big(0,\nabla g(\theta)^\top\Sigma\,\nabla g(\theta)\big)`, chapter: 'ch6', note: '∇g(θ) is d × k' },
    { name: 'Fisher information', tex: String.raw`I(\theta)=\mathbb E\big[\nabla\ell(\theta)\nabla\ell(\theta)^\top\big]-\mathbb E[\nabla\ell(\theta)]\,\mathbb E[\nabla\ell(\theta)]^\top=-\mathbb E\big[\mathbf H\ell(\theta)\big]`, chapter: 'ch6', note: '1-D: Var[ℓ′(θ)] = −E[ℓ″(θ)]' },
    { name: 'Asymptotic normality of the MLE', tex: String.raw`\sqrt n\big(\hat\theta_n^{MLE}-\theta^*\big)\xrightarrow[n\to\infty]{(d)}\mathcal N_d\big(0,I(\theta^*)^{-1}\big)`, chapter: 'ch6' },
    { name: 'Method of moments (asymptotics)', tex: String.raw`\sqrt n\big(\hat\theta_n^{MM}-\theta\big)\xrightarrow{(d)}\mathcal N(0,\Gamma(\theta)),\ \ \Gamma=\Big[\tfrac{\partial M^{-1}}{\partial\theta}(M(\theta))\Big]^\top\Sigma(\theta)\Big[\tfrac{\partial M^{-1}}{\partial\theta}(M(\theta))\Big]`, chapter: 'ch6' },
    { name: 'M-estimator', tex: String.raw`\hat\mu_n\in\arg\min_{\mu}\ \frac1n\sum_{i=1}^n\rho(X_i,\mu)`, chapter: 'ch6' },
    { name: 'M-estimator sandwich', tex: String.raw`\sqrt n(\hat\mu_n-\mu^*)\xrightarrow{(d)}\mathcal N\big(0,J(\mu^*)^{-1}K(\mu^*)J(\mu^*)^{-1}\big)`, chapter: 'ch6' },
  ],
  concepts: [
    {
      id: 'covariance',
      displayName: 'Covariance',
      shortDefinition: 'The expected product of two variables’ deviations from their means; it measures how they move together linearly and is zero for independent variables.',
      content: (
        <div className="space-y-2">
          <p>For random variables X and Y,</p>
          <MathBlock display math={String.raw`\mathrm{Cov}(X,Y)=\mathbb E\big[(X-\mathbb E X)(Y-\mathbb E Y)\big]=\mathbb E[XY]-\mathbb E[X]\mathbb E[Y].`} />
          <p>It is symmetric, Cov(X, X) = Var(X), and independence implies Cov = 0. The converse fails in general (take Y = R·X with a random sign R), but holds when (X, Y) is a Gaussian vector.</p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch6',
      category: 'multivariate',
    },
    {
      id: 'covariance-matrix',
      displayName: 'Covariance Matrix',
      shortDefinition: 'The d × d matrix whose (i, j) entry is the covariance between coordinates i and j of a random vector; variances sit on the diagonal.',
      content: (
        <div className="space-y-2">
          <p>For a random vector X ∈ ℝᵈ, <MathBlock inline math={String.raw`\Sigma=\mathbb E[(X-\mathbb E X)(X-\mathbb E X)^\top]`} />, so <MathBlock inline math={String.raw`\Sigma_{ij}=\mathrm{Cov}(X^{(i)},X^{(j)})`} /> built from <ConceptLink conceptId="covariance">covariances</ConceptLink>.</p>
          <p>It is symmetric and positive semidefinite, and transforms under linear maps as <MathBlock inline math={String.raw`\mathrm{Cov}(AX+B)=A\Sigma A^\top`} />.</p>
        </div>
      ),
      prerequisites: ['covariance'],
      chapterOrigin: 'ch6',
      category: 'multivariate',
    },
    {
      id: 'multivariate-gaussian',
      displayName: 'Multivariate Gaussian Distribution',
      shortDefinition: 'A random vector is Gaussian if every nonzero linear combination of its coordinates is Gaussian; its law is fixed by its mean vector and covariance matrix.',
      content: (
        <div className="space-y-2">
          <p>We write X ∼ N_d(μ, Σ). When Σ is invertible it has density</p>
          <MathBlock display math={String.raw`f(x)=\frac{1}{\sqrt{(2\pi)^d\det\Sigma}}\exp\!\Big(-\tfrac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\Big).`} />
          <p>Its <ConceptLink conceptId="covariance-matrix">covariance matrix</ConceptLink> Σ determines the shape of the elliptical level sets. For a Gaussian vector, uncorrelated coordinates are independent.</p>
        </div>
      ),
      prerequisites: ['covariance-matrix'],
      chapterOrigin: 'ch6',
      category: 'multivariate',
    },
    {
      id: 'multivariate-clt',
      displayName: 'Multivariate Central Limit Theorem',
      shortDefinition: 'The average of n i.i.d. random vectors with mean μ and covariance Σ, centred and scaled by √n, converges to a N_d(0, Σ) distribution.',
      content: (
        <div className="space-y-2">
          <p>This is the vector version of the <ConceptLink conceptId="central-limit-theorem">central limit theorem</ConceptLink>:</p>
          <MathBlock display math={String.raw`\sqrt n(\bar X_n-\mu)\xrightarrow{(d)}\mathcal N_d(0,\Sigma),\qquad \sqrt n\,\Sigma^{-1/2}(\bar X_n-\mu)\xrightarrow{(d)}\mathcal N_d(0,I_d).`} />
          <p>It describes not just each coordinate’s fluctuation but how the coordinates fluctuate jointly, through the <ConceptLink conceptId="multivariate-gaussian">multivariate Gaussian</ConceptLink> limit.</p>
        </div>
      ),
      prerequisites: ['central-limit-theorem', 'covariance-matrix', 'multivariate-gaussian'],
      chapterOrigin: 'ch6',
      category: 'multivariate',
    },
    {
      id: 'multivariate-delta-method',
      displayName: 'Multivariate Delta Method',
      shortDefinition: 'If √n(Tₙ − θ) is asymptotically N_d(0, Σ) and g is smooth, then √n(g(Tₙ) − g(θ)) is asymptotically normal with covariance ∇gᵀ Σ ∇g.',
      content: (
        <div className="space-y-2">
          <p>Generalising the one-dimensional <ConceptLink conceptId="delta-method">Delta method</ConceptLink>: for g : ℝᵈ → ℝᵏ continuously differentiable at θ,</p>
          <MathBlock display math={String.raw`\sqrt n\big(g(T_n)-g(\theta)\big)\xrightarrow{(d)}\mathcal N_k\big(0,\nabla g(\theta)^\top\Sigma\,\nabla g(\theta)\big),\quad \nabla g(\theta)=\Big(\tfrac{\partial g_j}{\partial\theta_i}\Big)\in\mathbb R^{d\times k}.`} />
          <p>It is usually combined with the <ConceptLink conceptId="multivariate-clt">multivariate CLT</ConceptLink> applied to a vector of averages.</p>
        </div>
      ),
      prerequisites: ['delta-method', 'multivariate-clt'],
      chapterOrigin: 'ch6',
      category: 'multivariate',
    },
    {
      id: 'fisher-information',
      displayName: 'Fisher Information',
      shortDefinition: 'The variance of the score, equivalently minus the expected Hessian of the one-observation log-likelihood; it measures how sharply the data pin down the parameter.',
      content: (
        <div className="space-y-2">
          <p>With ℓ(θ) = log L₁(X, θ) the <ConceptLink conceptId="log-likelihood">log-likelihood</ConceptLink> of one observation,</p>
          <MathBlock display math={String.raw`I(\theta)=\mathrm{Cov}\big(\nabla\ell(\theta)\big)=-\mathbb E\big[\mathbf H\ell(\theta)\big];\qquad d=1:\ I(\theta)=\mathrm{var}[\ell'(\theta)]=-\mathbb E[\ell''(\theta)].`} />
          <p>Large information means a sharply curved expected log-likelihood (see the <ConceptLink conceptId="hessian-matrix">Hessian</ConceptLink>) and hence a precise MLE. For Ber(p), I(p) = 1/(p(1 − p)).</p>
        </div>
      ),
      prerequisites: ['log-likelihood', 'hessian-matrix', 'covariance-matrix'],
      chapterOrigin: 'ch6',
      category: 'estimation',
    },
    {
      id: 'mle-asymptotic-normality',
      displayName: 'Asymptotic Normality of the MLE',
      shortDefinition: 'In regular models the MLE is consistent and √n(θ̂ₙ − θ*) converges to a Gaussian whose covariance is the inverse Fisher information.',
      content: (
        <div className="space-y-2">
          <p>If the parameter is identifiable, the support does not depend on θ, θ* is interior, and I(θ) is invertible near θ*, then the <ConceptLink conceptId="maximum-likelihood-estimator">MLE</ConceptLink> satisfies</p>
          <MathBlock display math={String.raw`\sqrt n\big(\hat\theta_n^{MLE}-\theta^*\big)\xrightarrow{(d)}\mathcal N_d\big(0,I(\theta^*)^{-1}\big).`} />
          <p>So the <ConceptLink conceptId="asymptotic-variance">asymptotic variance</ConceptLink> of the MLE is the inverse <ConceptLink conceptId="fisher-information">Fisher information</ConceptLink>.</p>
        </div>
      ),
      prerequisites: ['maximum-likelihood-estimator', 'fisher-information', 'asymptotic-normality', 'identifiability', 'asymptotic-variance'],
      chapterOrigin: 'ch6',
      category: 'estimation',
    },
    {
      id: 'moments',
      displayName: 'Population and Empirical Moments',
      shortDefinition: 'The k-th population moment is E_θ[X^k]; the k-th empirical moment is the sample average of X_i^k, which converges to it by the law of large numbers.',
      content: (
        <div className="space-y-2">
          <p>Population moments <MathBlock inline math={String.raw`m_k(\theta)=\mathbb E_\theta[X_1^k]`} /> and empirical moments <MathBlock inline math={String.raw`\hat m_k=\overline{X^k_n}=\frac1n\sum_{i=1}^n X_i^k`} />.</p>
          <p>By the <ConceptLink conceptId="law-of-large-numbers">law of large numbers</ConceptLink>, <MathBlock inline math={String.raw`(\hat m_1,\dots,\hat m_d)\to(m_1(\theta),\dots,m_d(\theta))`} /> in probability and almost surely.</p>
        </div>
      ),
      prerequisites: ['law-of-large-numbers'],
      chapterOrigin: 'ch6',
      category: 'estimation',
    },
    {
      id: 'method-of-moments',
      displayName: 'Method of Moments',
      shortDefinition: 'Estimate θ by matching empirical moments to population moments and inverting the one-to-one moment map M(θ) = (m₁(θ), …, m_d(θ)).',
      content: (
        <div className="space-y-2">
          <p>If M : Θ → ℝᵈ, θ ↦ (m₁(θ), …, m_d(θ)) is one-to-one, the moments <ConceptLink conceptId="estimator">estimator</ConceptLink> is</p>
          <MathBlock display math={String.raw`\hat\theta_n^{MM}=M^{-1}(\hat m_1,\dots,\hat m_d).`} />
          <p>It is often easy to compute (polynomial equations) and is consistent because the empirical <ConceptLink conceptId="moments">moments</ConceptLink> are. It is usually less accurate than the MLE.</p>
        </div>
      ),
      prerequisites: ['moments', 'estimator', 'consistency'],
      chapterOrigin: 'ch6',
      category: 'estimation',
    },
    {
      id: 'generalized-method-of-moments',
      displayName: 'Generalized Method of Moments',
      shortDefinition: 'Method of moments with arbitrary practitioner-chosen functions g_k in place of powers x^k; its asymptotic covariance follows from the multivariate CLT and Delta method.',
      content: (
        <div className="space-y-2">
          <p>Set <MathBlock inline math={String.raw`m_k(\theta)=\mathbb E_\theta[g_k(X)]`} /> (e.g. g_k(x) = cos(2πkx)), let Σ(θ) = Cov_θ(g₁(X₁), …, g_d(X₁)), and invert M as in the <ConceptLink conceptId="method-of-moments">method of moments</ConceptLink>. Then</p>
          <MathBlock display math={String.raw`\sqrt n(\hat\theta_n^{MM}-\theta)\xrightarrow{(d)}\mathcal N(0,\Gamma(\theta)),\ \ \Gamma=\Big[\tfrac{\partial M^{-1}}{\partial\theta}(M(\theta))\Big]^\top\Sigma(\theta)\Big[\tfrac{\partial M^{-1}}{\partial\theta}(M(\theta))\Big].`} />
          <p>This is the <ConceptLink conceptId="multivariate-delta-method">multivariate Delta method</ConceptLink> applied to the vector of empirical moments.</p>
        </div>
      ),
      prerequisites: ['method-of-moments', 'multivariate-clt', 'multivariate-delta-method'],
      chapterOrigin: 'ch6',
      category: 'estimation',
    },
    {
      id: 'loss-function',
      displayName: 'Loss Function (M-estimation)',
      shortDefinition: 'A function ρ(x, μ) chosen so that its expectation Q(μ) = E[ρ(X, μ)] is minimised exactly at the target parameter μ*.',
      content: (
        <div className="space-y-2">
          <p>Examples: (x − μ)² targets the mean, |x − μ| a median, the check function C_α(x − μ) the α-quantile, and −log L₁(x, θ) the true parameter of a model.</p>
          <MathBlock display math={String.raw`C_\alpha(x)=\begin{cases}-(1-\alpha)x & x<0\\ \alpha x & x\ge 0\end{cases}`} />
          <p>Choosing the loss is choosing what you estimate — and how sensitive the <ConceptLink conceptId="estimator">estimator</ConceptLink> is to outliers.</p>
        </div>
      ),
      prerequisites: ['estimator'],
      chapterOrigin: 'ch6',
      category: 'estimation',
    },
    {
      id: 'm-estimator',
      displayName: 'M-estimator',
      shortDefinition: 'An estimator defined as a minimiser of the empirical average loss (1/n) Σ ρ(X_i, μ); it needs no statistical model and includes the mean, median, quantiles and the MLE.',
      content: (
        <div className="space-y-2">
          <p>Replace the expectation in Q(μ) = E[ρ(X₁, μ)] by an average: <MathBlock inline math={String.raw`\hat\mu_n\in\arg\min_\mu \frac1n\sum_i\rho(X_i,\mu)`} />, for a chosen <ConceptLink conceptId="loss-function">loss function</ConceptLink> ρ.</p>
          <p>Under regularity, <MathBlock inline math={String.raw`\sqrt n(\hat\mu_n-\mu^*)\to\mathcal N(0,J^{-1}KJ^{-1})`} /> with J the Hessian of Q(μ) = E[ρ(X, μ)] (equal to E[∂²ρ/∂μ∂μᵀ] when ρ is smooth) and K = Cov[∂ρ/∂μ]. With ρ = −log L₁ this is the <ConceptLink conceptId="maximum-likelihood-estimator">MLE</ConceptLink> and J = K = I(θ).</p>
        </div>
      ),
      prerequisites: ['loss-function', 'maximum-likelihood-estimator', 'fisher-information'],
      chapterOrigin: 'ch6',
      category: 'estimation',
    },
    {
      id: 'robust-statistics',
      displayName: 'Robust Statistics',
      shortDefinition: 'The study of estimators that still behave well when the model is wrong or some data are outliers, such as the median instead of the mean for a location.',
      content: (
        <div className="space-y-2">
          <p>For a location model with density f(· − m), f unknown, even and positive (e.g. Cauchy), different <ConceptLink conceptId="m-estimator">M-estimators</ConceptLink> (mean, median, Huber) can be compared by their <ConceptLink conceptId="asymptotic-variance">asymptotic variances</ConceptLink>.</p>
          <p>The empirical median is more robust: a few wild observations cannot drag it arbitrarily far, whereas they can move the mean anywhere. Under Cauchy data the mean does not even converge.</p>
        </div>
      ),
      prerequisites: ['m-estimator', 'asymptotic-variance'],
      chapterOrigin: 'ch6',
      category: 'estimation',
    },
  ],
  searchKeywords: [
    'covariance', 'covariance matrix', 'multivariate gaussian', 'gaussian vector', 'multivariate clt', 'multivariate delta method',
    'fisher information', 'score', 'asymptotic normality of the mle', 'efficiency', 'method of moments', 'moments',
    'generalized method of moments', 'm-estimator', 'loss function', 'check function', 'quantile', 'robust statistics', 'huber', 'median',
  ],
}
