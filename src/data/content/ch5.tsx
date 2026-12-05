import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch5Data: ChapterData = {
  quiz: [
    {
      id: 'ch5-q1',
      question: 'What is the total variation distance TV(Ber(0.2), Ber(0.5))?',
      options: [
        { id: 'a', text: '0.6' },
        { id: 'b', text: '0.3' },
        { id: 'c', text: '0.15' },
        { id: 'd', text: '0.09' },
      ],
      correctId: 'b',
      explanation:
        'TV = ½(|0.8 − 0.5| + |0.2 − 0.5|) = ½(0.3 + 0.3) = 0.3. For two Bernoullis it is always |p − q|. The tempting 0.6 is the sum of absolute differences without the factor ½ — that factor is what makes TV equal the largest gap |ℙ(A) − ℙ′(A)| over events, and keeps it between 0 and 1.',
    },
    {
      id: 'ch5-q2',
      question: 'Which of the following properties does the KL divergence generally FAIL to satisfy?',
      options: [
        { id: 'a', text: 'KL(ℙ, ℙ′) ≥ 0' },
        { id: 'b', text: 'KL(ℙ, ℙ′) = 0 implies ℙ = ℙ′' },
        { id: 'c', text: 'KL(ℙ, ℙ′) = KL(ℙ′, ℙ)' },
        { id: 'd', text: 'KL(ℙ, ℙ) = 0' },
      ],
      correctId: 'c',
      explanation:
        'KL is nonnegative and definite (zero only when the two distributions coincide), and of course KL(ℙ, ℙ) = 0. What it lacks is symmetry (and the triangle inequality), which is why it is called a divergence rather than a distance. For example KL(Ber(0.5), Ber(0.1)) ≈ 0.51 but KL(Ber(0.1), Ber(0.5)) ≈ 0.37.',
    },
    {
      id: 'ch5-q3',
      question: 'Why does the estimation strategy "minimise an estimated distance to ℙθ*" work with KL(ℙθ*, ℙθ) but stall with TV(ℙθ*, ℙθ)?',
      options: [
        { id: 'a', text: 'Because KL is a true distance and TV is not.' },
        { id: 'b', text: 'Because the θ-dependent part of KL(ℙθ*, ℙθ) is an expectation under ℙθ*, −𝔼θ*[log pθ(X)], which the law of large numbers lets us estimate by a sample average.' },
        { id: 'c', text: 'Because KL is always smaller than TV, so its estimate is more accurate.' },
        { id: 'd', text: 'Because TV can only be computed for discrete distributions.' },
      ],
      correctId: 'b',
      explanation:
        'KL(ℙθ*, ℙθ) = 𝔼θ*[log pθ*(X)] − 𝔼θ*[log pθ(X)]. The first term does not depend on θ, and the second is an expectation under the true distribution, so (1/n) Σ log pθ(Xᵢ) estimates it. TV involves |pθ − pθ*| summed over points, with no such expectation form. Option a has it backwards: TV is the distance; KL is only a divergence.',
    },
    {
      id: 'ch5-q4',
      question: 'A twice-differentiable h on ℝ² has constant Hessian with rows (−2, 3) and (3, −2). Is h concave?',
      options: [
        { id: 'a', text: 'Yes, because both diagonal entries are negative.' },
        { id: 'b', text: 'Yes, because the Hessian is symmetric.' },
        { id: 'c', text: 'No, because xᵀHx = 2 > 0 for x = (1, 1).' },
        { id: 'd', text: 'No, because a concave function must have a diagonal Hessian.' },
      ],
      correctId: 'c',
      explanation:
        'Concavity needs xᵀHx ≤ 0 for every x. With x = (1, 1): xᵀHx = −2 + 3 + 3 − 2 = 2 > 0, so h is not concave. Non-positive diagonal entries are necessary (take x = eⱼ) but not sufficient: large off-diagonal terms can create an upward-curving direction. This is exactly h(θ) = −(θ₁ − θ₂)² + θ₁θ₂ from the slide exercise.',
    },
    {
      id: 'ch5-q5',
      question: 'Let X₁, …, Xₙ iid Ber(0.5) and Z ∼ N(0, 1). By the CLT, 2√n(X̄ₙ − 1/2) converges in distribution to Z. What is TV(2√n(X̄ₙ − 1/2), Z) for every n?',
      options: [
        { id: 'a', text: 'It tends to 0 as n → ∞, by the CLT.' },
        { id: 'b', text: 'It equals 1/2 for every n.' },
        { id: 'c', text: 'It equals 1 for every n.' },
        { id: 'd', text: 'It cannot be defined because one variable is discrete.' },
      ],
      correctId: 'c',
      explanation:
        'The left variable takes only finitely many values; call that set A. Then ℙ(2√n(X̄ₙ − 1/2) ∈ A) = 1 while ℙ(Z ∈ A) = 0, so the maximal gap over events is 1. TV is well defined between any two distributions (d is wrong), and convergence in distribution does NOT imply convergence in total variation (a is the trap): TV is a much stronger notion of closeness.',
    },
  ],

  flashcards: [
    { front: 'TV(ℙθ, ℙθ′) as a maximum over events', back: 'TV(ℙθ, ℙθ′) = max over A ⊂ E of |ℙθ(A) − ℙθ′(A)|: the largest disagreement the two distributions can have about the probability of any single event.', chapter: 'ch5' },
    { front: 'TV formula for two PMFs pθ and pθ′', back: 'TV = ½ Σₓ |pθ(x) − pθ′(x)|. For densities replace the sum by ½ ∫ |fθ(x) − fθ′(x)| dx.', chapter: 'ch5' },
    { front: 'Four properties that make TV a distance', back: 'Symmetric, nonnegative (and at most 1), definite (TV = 0 forces ℙθ = ℙθ′), and the triangle inequality.', chapter: 'ch5' },
    { front: 'TV(Exp(1), Unif[0, 1]) — value and reason', back: '1/e. On [0, 1] the uniform density 1 exceeds e^(−x), and TV = ∫₀¹ (1 − e^(−x)) dx = 1 − (1 − 1/e) = 1/e.', chapter: 'ch5' },
    { front: 'KL(ℙθ, ℙθ′) for discrete E', back: 'Σₓ pθ(x) log(pθ(x)/pθ′(x)); for continuous E use ∫ fθ log(fθ/fθ′) dx. Also called relative entropy.', chapter: 'ch5' },
    { front: 'Which distance properties does KL keep and which does it lose?', back: 'Keeps nonnegativity and definiteness. Loses symmetry and the triangle inequality, so it is a divergence, not a distance.', chapter: 'ch5' },
    { front: 'Why is asymmetry "the key" to estimating KL(ℙθ*, ℙθ)?', back: 'Putting the true ℙθ* first makes KL an expectation under ℙθ*: constant − 𝔼θ*[log pθ(X)]. The LLN turns that into constant − (1/n) Σ log pθ(Xᵢ).', chapter: 'ch5' },
    { front: 'Bernoulli likelihood L(x₁, …, xₙ, p)', back: 'p^(Σxᵢ) (1 − p)^(n − Σxᵢ). Setting the derivative of its log to zero gives p̂ = X̄ₙ.', chapter: 'ch5' },
    { front: 'Gaussian MLE (μ̂ₙ, σ̂²ₙ)', back: '(X̄ₙ, Ŝₙ) with Ŝₙ = (1/n) Σ (Xᵢ − X̄ₙ)², the biased (divide-by-n) sample variance.', chapter: 'ch5' },
    { front: 'Concavity test for h : Θ ⊂ ℝᵈ → ℝ', back: 'h is concave iff xᵀ Hh(θ) x ≤ 0 for all x ∈ ℝᵈ and θ ∈ Θ (strictly concave: < 0 for x ≠ 0). A strictly concave function has at most one maximiser; if it is interior, it solves ∇h(θ) = 0.', chapter: 'ch5' },
  ],

  formulas: [
    { name: 'Total variation distance', tex: String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})=\max_{A\subset E}\bigl|\mathbb P_\theta(A)-\mathbb P_{\theta'}(A)\bigr|`, chapter: 'ch5' },
    { name: 'TV, discrete case', tex: String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})=\tfrac12\sum_{x\in E}\bigl|p_\theta(x)-p_{\theta'}(x)\bigr|`, chapter: 'ch5' },
    { name: 'TV, continuous case', tex: String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})=\tfrac12\int\bigl|f_\theta(x)-f_{\theta'}(x)\bigr|\,dx`, chapter: 'ch5' },
    { name: 'KL divergence', tex: String.raw`\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta'})=\sum_{x\in E}p_\theta(x)\log\frac{p_\theta(x)}{p_{\theta'}(x)}\quad\text{or}\quad\int_E f_\theta(x)\log\frac{f_\theta(x)}{f_{\theta'}(x)}\,dx`, chapter: 'ch5', note: 'Not symmetric; KL ≥ 0 with equality iff the distributions coincide.' },
    { name: 'Estimated KL', tex: String.raw`\widehat{\mathrm{KL}}(\mathbb P_{\theta^*},\mathbb P_\theta)=\text{"constant"}-\frac1n\sum_{i=1}^n\log p_\theta(X_i)`, chapter: 'ch5' },
    { name: 'Likelihood (iid sample)', tex: String.raw`L_n(x_1,\dots,x_n,\theta)=\prod_{i=1}^n p_\theta(x_i)\ \text{(discrete)},\qquad \prod_{i=1}^n f_\theta(x_i)\ \text{(continuous)}`, chapter: 'ch5' },
    { name: 'Maximum likelihood estimator', tex: String.raw`\hat\theta_n^{MLE}=\operatorname*{argmax}_{\theta\in\Theta}L(X_1,\dots,X_n,\theta)=\operatorname*{argmax}_{\theta\in\Theta}\log L(X_1,\dots,X_n,\theta)`, chapter: 'ch5' },
    { name: 'Gaussian likelihood', tex: String.raw`L(x_1,\dots,x_n;\mu,\sigma^2)=\frac{1}{(\sigma\sqrt{2\pi})^n}\exp\Bigl(-\frac1{2\sigma^2}\sum_{i=1}^n(x_i-\mu)^2\Bigr)`, chapter: 'ch5' },
    { name: 'Concavity via the Hessian', tex: String.raw`h\ \text{concave}\iff x^\top\mathbf H h(\theta)\,x\le 0\quad\forall x\in\mathbb R^d,\ \theta\in\Theta`, chapter: 'ch5' },
    { name: 'Common MLEs', tex: String.raw`\hat p_n=\bar X_n,\quad \hat\lambda_n=\bar X_n,\quad(\hat\mu_n,\hat\sigma_n^2)=\Bigl(\bar X_n,\ \tfrac1n\textstyle\sum_i(X_i-\bar X_n)^2\Bigr)`, chapter: 'ch5', note: 'Bernoulli, Poisson and Gaussian models.' },
  ],

  concepts: [
    {
      id: 'total-variation-distance',
      displayName: 'Total Variation Distance',
      shortDefinition: 'The largest possible difference between the probabilities two distributions assign to the same event; equals half the summed (or integrated) absolute difference of their PMFs or densities.',
      content: (
        <div className="space-y-2">
          <p>
            For two distributions on the same sample space,
            <MathBlock math={String.raw`\mathrm{TV}(\mathbb P,\mathbb P')=\max_{A\subset E}|\mathbb P(A)-\mathbb P'(A)|`} inline />.
            It can be computed as <MathBlock math={String.raw`\tfrac12\sum_x|p(x)-p'(x)|`} inline /> for PMFs, or
            <MathBlock math={String.raw`\tfrac12\int|f-f'|`} inline /> for densities.
          </p>
          <p>
            TV is a genuine distance: symmetric, between 0 and 1, zero only for identical distributions, and it obeys the
            triangle inequality. It is the natural yardstick for "is my fitted model in a{' '}
            <ConceptLink conceptId="statistical-model">statistical model</ConceptLink> close to the truth?", but it is hard
            to estimate from data, which is why we move on to the KL divergence.
          </p>
        </div>
      ),
      prerequisites: ['statistical-model'],
      chapterOrigin: 'ch5',
      category: 'estimation',
    },
    {
      id: 'kl-divergence',
      displayName: 'Kullback–Leibler (KL) Divergence',
      shortDefinition: 'An asymmetric measure of how different one distribution is from another: the expected log-ratio of their PMFs or densities under the first distribution.',
      content: (
        <div className="space-y-2">
          <p>
            <MathBlock math={String.raw`\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta'})=\mathbb E_\theta\Bigl[\log\frac{p_\theta(X)}{p_{\theta'}(X)}\Bigr]`} inline />,
            also known as relative entropy. It is nonnegative and zero only when the two distributions coincide, but it is
            not symmetric and does not satisfy the triangle inequality, so it is a divergence rather than a distance
            (compare <ConceptLink conceptId="total-variation-distance">total variation</ConceptLink>).
          </p>
          <p>
            Its asymmetry is useful: with the true distribution first, KL(ℙθ*, ℙθ) = constant − 𝔼θ*[log pθ(X)], and that
            expectation can be estimated by a sample average. Minimising the estimate is exactly maximum likelihood.
          </p>
        </div>
      ),
      prerequisites: ['total-variation-distance', 'law-of-large-numbers'],
      chapterOrigin: 'ch5',
      category: 'estimation',
    },
    {
      id: 'likelihood',
      displayName: 'Likelihood',
      shortDefinition: 'The joint PMF or density of the observed sample, viewed as a function of the parameter θ with the data held fixed.',
      content: (
        <div className="space-y-2">
          <p>
            For an <ConceptLink conceptId="iid">i.i.d.</ConceptLink> sample from a{' '}
            <ConceptLink conceptId="statistical-model">statistical model</ConceptLink>{' '}
            <MathBlock math={String.raw`(E,(\mathbb P_\theta)_{\theta\in\Theta})`} inline />, the likelihood is
            <MathBlock math={String.raw`L_n(x_1,\dots,x_n,\theta)=\prod_{i=1}^n p_\theta(x_i)`} inline /> in the discrete case
            and <MathBlock math={String.raw`\prod_{i=1}^n f_\theta(x_i)`} inline /> in the continuous case.
          </p>
          <p>
            It answers: "how probable (or how dense) was the data we actually saw, if the parameter were θ?" It is not a
            probability distribution over θ. For Bernoulli trials it is p^(Σxᵢ)(1 − p)^(n − Σxᵢ).
          </p>
        </div>
      ),
      prerequisites: ['statistical-model', 'iid'],
      chapterOrigin: 'ch5',
      category: 'estimation',
    },
    {
      id: 'log-likelihood',
      displayName: 'Log-Likelihood',
      shortDefinition: 'The natural logarithm of the likelihood, which turns a product over observations into a sum and has the same maximiser as the likelihood.',
      content: (
        <div className="space-y-2">
          <p>
            <MathBlock math={String.raw`\ell_n(\theta)=\log L_n(X_1,\dots,X_n,\theta)=\sum_{i=1}^n\log p_\theta(X_i)`} inline />.
            Because log is strictly increasing, maximising ℓₙ is the same as maximising the{' '}
            <ConceptLink conceptId="likelihood">likelihood</ConceptLink>.
          </p>
          <p>
            Sums are easier to differentiate than products, avoid numerical underflow, and (1/n)ℓₙ(θ) is a sample average
            that converges to constant − KL(ℙθ*, ℙθ). For many models ℓₙ is concave, so setting its derivative to zero
            finds the maximum.
          </p>
        </div>
      ),
      prerequisites: ['likelihood'],
      chapterOrigin: 'ch5',
      category: 'estimation',
    },
    {
      id: 'concave-function',
      displayName: 'Concave Function',
      shortDefinition: 'A function that curves downward everywhere: h″(θ) ≤ 0 in one dimension, or a Hessian with xᵀHx ≤ 0 for all x in several dimensions.',
      content: (
        <div className="space-y-2">
          <p>
            A twice-differentiable <MathBlock math={String.raw`h:\Theta\subset\mathbb R\to\mathbb R`} inline /> is concave if
            <MathBlock math={String.raw`h''(\theta)\le0`} inline /> for all θ, and strictly concave if the inequality is
            strict. h is (strictly) convex when −h is (strictly) concave. Examples: −θ², √θ, log θ (strictly concave);
            sin θ on [0, π] (concave); 2θ − 3 (both concave and convex).
          </p>
          <p>
            Strictly concave functions are easy to maximise: a maximum, if it exists, is unique, and if it is interior it solves
            h′(θ) = 0 (or ∇h(θ) = 0). In several dimensions concavity is checked with the{' '}
            <ConceptLink conceptId="hessian-matrix">Hessian matrix</ConceptLink>.
          </p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch5',
      category: 'estimation',
    },
    {
      id: 'hessian-matrix',
      displayName: 'Hessian Matrix',
      shortDefinition: 'The d × d matrix of second partial derivatives of a multivariate function; its sign behaviour determines whether the function is concave or convex.',
      content: (
        <div className="space-y-2">
          <p>
            For <MathBlock math={String.raw`h:\Theta\subset\mathbb R^d\to\mathbb R`} inline />, the Hessian has entries
            <MathBlock math={String.raw`(\mathbf Hh(\theta))_{jk}=\frac{\partial^2 h}{\partial\theta_j\partial\theta_k}(\theta)`} inline />.
            It is the multivariate analogue of h″.
          </p>
          <p>
            h is <ConceptLink conceptId="concave-function">concave</ConceptLink> iff
            <MathBlock math={String.raw`x^\top\mathbf Hh(\theta)x\le0`} inline /> for all x and θ (negative semidefinite),
            and strictly concave iff the quadratic form is negative for every x ≠ 0. A positive diagonal entry rules
            concavity out immediately: take x to be the matching basis vector.
          </p>
        </div>
      ),
      prerequisites: ['concave-function'],
      chapterOrigin: 'ch5',
      category: 'estimation',
    },
    {
      id: 'maximum-likelihood-estimator',
      displayName: 'Maximum Likelihood Estimator (MLE)',
      shortDefinition: 'The parameter value that maximises the likelihood (equivalently the log-likelihood) of the observed sample; equivalently, the minimiser of the estimated KL divergence to the truth.',
      content: (
        <div className="space-y-2">
          <p>
            <MathBlock math={String.raw`\hat\theta_n^{MLE}=\operatorname*{argmax}_{\theta\in\Theta}\log L(X_1,\dots,X_n,\theta)`} inline />,
            provided the maximum exists. It arises by minimising the sample estimate of{' '}
            <ConceptLink conceptId="kl-divergence">KL(ℙθ*, ℙθ)</ConceptLink>, i.e. maximising the{' '}
            <ConceptLink conceptId="log-likelihood">log-likelihood</ConceptLink>.
          </p>
          <p>
            Examples: p̂ = X̄ₙ for Bernoulli, λ̂ = X̄ₙ for Poisson, (μ̂, σ̂²) = (X̄ₙ, Ŝₙ) for Gaussian. Under mild regularity
            conditions and <ConceptLink conceptId="identifiability">identifiability</ConceptLink>, the MLE is a{' '}
            <ConceptLink conceptId="consistency">consistent</ConceptLink>{' '}
            <ConceptLink conceptId="estimator">estimator</ConceptLink> of θ*.
          </p>
        </div>
      ),
      prerequisites: ['log-likelihood', 'kl-divergence', 'concave-function', 'estimator', 'consistency', 'identifiability'],
      chapterOrigin: 'ch5',
      category: 'estimation',
    },
  ],

  searchKeywords: [
    'total variation', 'tv distance', 'kullback-leibler', 'kl divergence', 'relative entropy', 'divergence',
    'likelihood', 'log-likelihood', 'maximum likelihood', 'mle', 'maximum likelihood principle', 'concave',
    'convex', 'hessian', 'gradient', 'optimality conditions', 'bernoulli mle', 'poisson mle', 'gaussian mle',
    'consistency of mle',
  ],
}
