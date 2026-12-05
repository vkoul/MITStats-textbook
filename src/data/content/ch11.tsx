import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch11Data: ChapterData = {
  quiz: [
    {
      id: 'ch11-q1',
      question: 'In the Kyphosis example the response Y is binary. Why can we not simply model μ(x) = E[Y | X = x] = xᵀβ as in ordinary linear regression?',
      options: [
        { id: 'a', text: 'Because the covariates are not Gaussian' },
        { id: 'b', text: 'Because μ(x) must lie in (0, 1) while xᵀβ can take any real value' },
        { id: 'c', text: 'Because least squares cannot be computed with binary responses' },
        { id: 'd', text: 'Because the design matrix is not of full rank' },
      ],
      correctId: 'b',
      explanation: 'For a Bernoulli response the mean is a probability, so it lives in (0, 1), but the linear predictor xᵀβ ranges over all of ℝ. We need an invertible link g mapping (0, 1) onto ℝ, with g(μ(x)) = xᵀβ. Option (c) is tempting but wrong: you can run least squares on 0/1 data, it just produces a model whose fitted "probabilities" can leave [0, 1]. Nothing in a GLM requires Gaussian covariates.',
    },
    {
      id: 'ch11-q2',
      question: 'A canonical exponential family has b(θ) = e^θ and φ = 1. What are E[Y] and var(Y)?',
      options: [
        { id: 'a', text: 'E[Y] = e^θ and var(Y) = e^θ' },
        { id: 'b', text: 'E[Y] = e^θ and var(Y) = e^(2θ)' },
        { id: 'c', text: 'E[Y] = θ and var(Y) = 1' },
        { id: 'd', text: 'E[Y] = log θ and var(Y) = 1/θ' },
      ],
      correctId: 'a',
      explanation: 'E[Y] = b′(θ) = e^θ and var(Y) = φ·b″(θ) = e^θ. This is the Poisson family with μ = e^θ: mean and variance coincide. Option (b) squares the mean, which is what you would get by confusing var(Y) with E[Y]²; (c) is the Gaussian with unit variance, whose b is θ²/2, not e^θ.',
    },
    {
      id: 'ch11-q3',
      question: 'Why does the canonical link make the GLM log-likelihood ℓₙ(β) = Σ (YᵢXᵢᵀβ − b(Xᵢᵀβ))/φ strictly concave (when φ > 0 and the design matrix has rank p)?',
      options: [
        { id: 'a', text: 'Because Yᵢ is always non-negative' },
        { id: 'b', text: 'Because the Hessian is −(1/φ) Σ b″(Xᵢᵀβ) XᵢXᵢᵀ and b″ > 0 is a variance' },
        { id: 'c', text: 'Because b is linear in θ' },
        { id: 'd', text: 'Because every link function is monotone increasing' },
      ],
      correctId: 'b',
      explanation: 'With the canonical link θᵢ = Xᵢᵀβ, the term YᵢXᵢᵀβ is linear in β, and −b(Xᵢᵀβ) contributes the Hessian −(1/φ)Σ b″(Xᵢᵀβ)XᵢXᵢᵀ. Since φb″(θ) = var(Y) > 0, this is negative definite as soon as the Xᵢ span ℝᵖ. Monotonicity of a general link (d) is not enough — a non-canonical link can give several local maxima.',
    },
    {
      id: 'ch11-q4',
      question: 'You fit a logistic regression and the software reports β̂₁ = 0.91 with standard error 1.09 for the only covariate. What does the Wald test of H₀: β₁ = 0 at level 5% conclude?',
      options: [
        { id: 'a', text: 'Reject H₀, since β̂₁ is positive' },
        { id: 'b', text: 'Reject H₀, since |β̂₁| > 0.5' },
        { id: 'c', text: 'Fail to reject H₀, since |β̂₁ / SE| ≈ 0.84 < 1.96' },
        { id: 'd', text: 'The Wald test cannot be used for logistic regression' },
      ],
      correctId: 'c',
      explanation: 'The MLE of a GLM is asymptotically normal with covariance given by the inverse Fisher information, so the Wald statistic β̂₁/SE is approximately N(0, 1) under H₀. Here 0.91/1.09 ≈ 0.84, well inside (−1.96, 1.96). The sign or raw size of β̂₁ (a, b) means nothing without its standard error.',
    },
    {
      id: 'ch11-q5',
      question: 'For a Bernoulli response we replace the logit link by the probit link Φ⁻¹(μ) = xᵀβ. Which statement is correct?',
      options: [
        { id: 'a', text: 'Probit is the canonical link for the Bernoulli, so the model becomes logistic regression' },
        { id: 'b', text: 'Probit is not canonical, so h = (b′)⁻¹ ∘ g⁻¹ is not the identity and θᵢ is a nonlinear function of Xᵢᵀβ' },
        { id: 'c', text: 'With probit, the mean μ(x) can exceed 1 for large xᵀβ' },
        { id: 'd', text: 'With probit, the MLE has a closed form' },
      ],
      correctId: 'b',
      explanation: 'The canonical link for the Bernoulli is the logit, (b′)⁻¹(μ) = log(μ/(1 − μ)). With probit, θᵢ = logit(Φ(Xᵢᵀβ)) = h(Xᵢᵀβ) with h ≠ identity, so the simplification of the log-likelihood and its guaranteed strict concavity are lost (for probit concavity still happens to hold, but it has to be proven separately). Φ maps into (0, 1), so (c) is false, and neither link gives a closed-form MLE.',
    },
  ],

  flashcards: [
    { front: 'What are the two components of a linear model that a GLM relaxes?', back: 'The random component (Y | X = x Gaussian) becomes any exponential-family distribution, and the regression function μ(x) = xᵀβ becomes g(μ(x)) = xᵀβ for a link function g.', chapter: 'ch11' },
    { front: 'Write the density of a one-parameter canonical exponential family.', back: 'f_θ(y) = exp( (yθ − b(θ))/φ + c(y, φ) ), with known functions b and c, canonical parameter θ and dispersion parameter φ (assumed known).', chapter: 'ch11' },
    { front: 'How do you read E[Y] and var(Y) off a canonical exponential family?', back: 'E[Y] = b′(θ) and var(Y) = φ·b″(θ). Both follow from E[∂ℓ/∂θ] = 0 and E[∂²ℓ/∂θ²] + E[(∂ℓ/∂θ)²] = 0.', chapter: 'ch11' },
    { front: 'Bernoulli(p) in canonical form: θ, b(θ), φ?', back: 'θ = log(p/(1 − p)), b(θ) = log(1 + e^θ), φ = 1, c = 0. Then b′(θ) = e^θ/(1 + e^θ) = p and b″(θ) = p(1 − p).', chapter: 'ch11' },
    { front: 'Poisson(μ) in canonical form: θ, b(θ), φ, c?', back: 'θ = log μ, b(θ) = e^θ, φ = 1, c(y, φ) = −log(y!). Mean = variance = e^θ = μ.', chapter: 'ch11' },
    { front: 'What is the canonical link of an exponential family?', back: 'The link that sends the mean to the canonical parameter, g(μ) = θ, i.e. g = (b′)⁻¹. It is strictly increasing because (b′)′ = b″ = var(Y)/φ > 0.', chapter: 'ch11' },
    { front: 'Canonical links of the Normal, Poisson, Bernoulli and Gamma families?', back: 'Normal: identity μ. Poisson: log μ. Bernoulli: logit log(μ/(1 − μ)). Gamma: −1/μ.', chapter: 'ch11' },
    { front: 'In the hawk–mice model μ(x) = mx/(h + x), which link makes the model linear and what are β₀, β₁?', back: 'The reciprocal link g(μ) = 1/μ gives 1/μ(x) = 1/m + (h/m)(1/x), so β₀ = 1/m and β₁ = h/m with covariate 1/x.', chapter: 'ch11' },
    { front: 'What is the Fisher information of β in a canonical-link GLM?', back: 'I(β) = (1/φ) Σ b″(Xᵢᵀβ) XᵢXᵢᵀ = 𝕏ᵀW𝕏/φ with W = diag(b″(Xᵢᵀβ)). Its inverse gives the asymptotic covariance of β̂ used in Wald tests.', chapter: 'ch11' },
    { front: 'One IRLS step for logistic regression, in words?', back: 'Compute μᵢ and weights wᵢ = μᵢ(1 − μᵢ) at the current β, form working responses zᵢ = Xᵢᵀβ + (Yᵢ − μᵢ)/wᵢ, then solve the weighted least squares problem β ← (𝕏ᵀW𝕏)⁻¹𝕏ᵀWz. This is exactly a Newton step.', chapter: 'ch11' },
  ],

  formulas: [
    { name: 'Generalized linear model', tex: String.raw`Y \mid X = x \sim \text{exp. family}, \qquad g\big(\mu(x)\big) = x^\top\beta, \quad \mu(x) = \mathbb E[Y\mid X=x]`, chapter: 'ch11' },
    { name: 'k-parameter exponential family', tex: String.raw`f_\theta(y) = \exp\Big[\sum_{i=1}^k \eta_i(\theta)T_i(y) - B(\theta)\Big]h(y)`, chapter: 'ch11' },
    { name: 'Canonical exponential family', tex: String.raw`f_\theta(y) = \exp\Big(\frac{y\theta - b(\theta)}{\phi} + c(y,\phi)\Big)`, chapter: 'ch11', note: 'θ canonical parameter, φ dispersion parameter (known)' },
    { name: 'Mean and variance from b', tex: String.raw`\mathbb E(Y) = b'(\theta), \qquad \operatorname{var}(Y) = \phi\, b''(\theta)`, chapter: 'ch11' },
    { name: 'Canonical link', tex: String.raw`g(\mu) = \theta = (b')^{-1}(\mu)`, chapter: 'ch11' },
    { name: 'From β to θ', tex: String.raw`\theta_i = h(X_i^\top\beta), \qquad h = (b')^{-1}\circ g^{-1} = (g\circ b')^{-1}`, chapter: 'ch11', note: 'h is the identity for the canonical link' },
    { name: 'GLM log-likelihood (canonical link)', tex: String.raw`\ell_n(\mathbf Y,\mathbb X,\beta) = \sum_{i=1}^n \frac{Y_iX_i^\top\beta - b(X_i^\top\beta)}{\phi} + \text{cst}`, chapter: 'ch11' },
    { name: 'Hessian of the canonical log-likelihood', tex: String.raw`\nabla^2_\beta\, \ell_n = -\frac1\phi\sum_{i=1}^n b''(X_i^\top\beta)\,X_iX_i^\top`, chapter: 'ch11' },
    { name: 'Logistic regression mean', tex: String.raw`\mu(x) = \frac{e^{x^\top\beta}}{1+e^{x^\top\beta}}`, chapter: 'ch11' },
    { name: 'IRLS update', tex: String.raw`\beta^{(t+1)} = (\mathbb X^\top W\mathbb X)^{-1}\mathbb X^\top W z, \quad z_i = \eta_i + \frac{Y_i-\mu_i}{g^{-1\,\prime}(\eta_i)}`, chapter: 'ch11', note: 'W = diag((dμ/dη)²/V(μ)); for the canonical link W = diag(b″(ηᵢ))' },
  ],

  concepts: [
    {
      id: 'exponential-family',
      displayName: 'Exponential Family',
      shortDefinition: 'A family of distributions whose density can be written as exp of a linear combination of statistics T_i(y) with parameter-dependent weights, minus a normalizer B(θ), times h(y).',
      content: (
        <div className="space-y-2">
          <p>
            A <ConceptLink conceptId="parametric-model">parametric family</ConceptLink> {'{'}P_θ : θ ∈ Θ{'}'} with Θ ⊂ ℝᵏ is a
            k-parameter exponential family if its pmf or pdf factors as
          </p>
          <MathBlock math={String.raw`f_\theta(y) = \exp\Big[\sum_{i=1}^k \eta_i(\theta)T_i(y) - B(\theta)\Big]h(y).`} />
          <p>
            The parameter and the data only "meet" through the products η_i(θ)T_i(y). Bernoulli, Poisson, Gaussian,
            Gamma, Inverse Gamma, Inverse Gaussian, Beta, χ², Binomial and Negative Binomial are all exponential families.
            For the Gaussian with θ = (μ, σ²): η₁ = μ/σ², η₂ = −1/(2σ²), T₁(y) = y, T₂(y) = y².
          </p>
        </div>
      ),
      prerequisites: ['parametric-model'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'canonical-exponential-family',
      displayName: 'Canonical Exponential Family',
      shortDefinition: 'A one-parameter exponential family written as f(y) = exp((yθ − b(θ))/φ + c(y, φ)), with canonical parameter θ and dispersion parameter φ.',
      content: (
        <div className="space-y-2">
          <p>For k = 1 and y ∈ ℝ, the canonical form is</p>
          <MathBlock math={String.raw`f_\theta(y) = \exp\Big(\frac{y\theta - b(\theta)}{\phi} + c(y,\phi)\Big)`} />
          <p>
            for known functions b and c. θ is the <em>canonical parameter</em> and φ the <em>dispersion parameter</em>,
            which we always treat as known. Examples: Normal (θ = μ, φ = σ², b = θ²/2), Poisson (θ = log μ, φ = 1,
            b = e^θ), Bernoulli (θ = log(p/(1 − p)), φ = 1, b = log(1 + e^θ)).
          </p>
        </div>
      ),
      prerequisites: ['exponential-family'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'dispersion-parameter',
      displayName: 'Dispersion Parameter',
      shortDefinition: 'The scale parameter φ in a canonical exponential family; it multiplies b″(θ) to give the variance and is assumed known in this course.',
      content: (
        <div className="space-y-2">
          <p>
            In <MathBlock inline math={String.raw`\exp\big((y\theta-b(\theta))/\phi + c(y,\phi)\big)`} /> the number φ &gt; 0
            controls the spread: var(Y) = φ b″(θ). It equals σ² for the Normal and 1 for the Poisson and Bernoulli.
          </p>
          <p>
            If φ is known the family is a one-parameter exponential family in θ; if unknown it may or may not be a
            two-parameter family. φ does not affect where the MLE of β is, only the scale of the log-likelihood.
          </p>
        </div>
      ),
      prerequisites: ['canonical-exponential-family'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'cumulant-generating-function',
      displayName: 'Cumulant (Log-Partition) Function b(θ)',
      shortDefinition: 'The function b(θ) of a canonical exponential family; its derivatives give the mean b′(θ) and, times φ, the variance φb″(θ).',
      content: (
        <div className="space-y-2">
          <p>
            The log-moment generating function of Y in a canonical family is
            <MathBlock inline math={String.raw`\log\mathbb E[e^{tY}] = \big(b(\theta+t\phi) - b(\theta)\big)/\phi`} />,
            so b generates the cumulants: differentiating at t = 0 gives
          </p>
          <MathBlock math={String.raw`\mathbb E(Y) = b'(\theta), \qquad \operatorname{var}(Y) = \phi\, b''(\theta).`} />
          <p>
            The slides derive the same two facts from the <ConceptLink conceptId="log-likelihood">log-likelihood</ConceptLink> identities
            E[∂ℓ/∂θ] = 0 and E[∂²ℓ/∂θ²] + E[(∂ℓ/∂θ)²] = 0. Because the variance is positive, b is strictly convex.
          </p>
        </div>
      ),
      prerequisites: ['canonical-exponential-family', 'moments', 'log-likelihood'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'link-function',
      displayName: 'Link Function',
      shortDefinition: 'A monotone increasing, differentiable function g relating the mean μ(x) = E[Y | X = x] to the linear predictor: g(μ(x)) = xᵀβ.',
      content: (
        <div className="space-y-2">
          <p>
            The link maps the range of possible means onto ℝ so that a linear predictor can describe it:
            <MathBlock inline math={String.raw`X^\top\beta = g(\mu)`} />, equivalently
            <MathBlock inline math={String.raw`\mu = g^{-1}(X^\top\beta)`} />.
          </p>
          <p>
            Examples: identity for linear models; log for counts (maps (0, ∞) to ℝ); logit log(μ/(1 − μ)) or probit
            Φ⁻¹(μ) for probabilities; reciprocal 1/μ for the hawk–mice capture-rate model.
            It generalizes the <ConceptLink conceptId="regression-function">regression function</ConceptLink> of linear regression.
          </p>
        </div>
      ),
      prerequisites: ['regression-function'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'generalized-linear-model',
      displayName: 'Generalized Linear Model (GLM)',
      shortDefinition: 'A regression model where Y given X follows an exponential-family distribution and a link function of the mean is linear in the covariates.',
      content: (
        <div className="space-y-2">
          <p>
            A GLM generalizes <ConceptLink conceptId="linear-regression">linear regression</ConceptLink> in two directions:
            (1) the random component Y | X = x can be Bernoulli, Poisson, Gamma… (any canonical exponential family);
            (2) the regression function satisfies <MathBlock inline math={String.raw`g(\mu(x)) = x^\top\beta`} /> for a link g.
          </p>
          <p>
            β is estimated by maximum likelihood; there is usually no closed form, so we use numerical optimization (IRLS /
            gradient ascent). The MLE is still asymptotically normal, so Wald and likelihood-ratio tests apply.
          </p>
        </div>
      ),
      prerequisites: ['linear-regression', 'canonical-exponential-family', 'link-function'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'canonical-link',
      displayName: 'Canonical Link',
      shortDefinition: 'The link that maps the mean to the canonical parameter, g(μ) = θ, i.e. g = (b′)⁻¹; it makes θᵢ = Xᵢᵀβ exactly.',
      content: (
        <div className="space-y-2">
          <p>
            Since μ = b′(θ), the canonical link is <MathBlock inline math={String.raw`g(\mu) = (b')^{-1}(\mu)`} />.
            It is strictly increasing when φ &gt; 0 because b″ = var(Y)/φ &gt; 0.
          </p>
          <p>
            Normal → identity, Poisson → log, Bernoulli → logit, Gamma → −1/μ. With the canonical link the
            log-likelihood becomes Σ(YᵢXᵢᵀβ − b(Xᵢᵀβ))/φ, which is strictly
            <ConceptLink conceptId="concave-function"> concave</ConceptLink> when the design has full rank, so the MLE is unique if it exists (it may not, e.g. under separation).
          </p>
        </div>
      ),
      prerequisites: ['link-function', 'cumulant-generating-function'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'logistic-regression',
      displayName: 'Logistic Regression',
      shortDefinition: 'The GLM for a Bernoulli response with the canonical logit link: log(μ/(1 − μ)) = xᵀβ, fitted by maximum likelihood.',
      content: (
        <div className="space-y-2">
          <p>
            Y | X = x ∼ Ber(μ(x)) with
            <MathBlock inline math={String.raw`\mu(x) = \frac{e^{x^\top\beta}}{1+e^{x^\top\beta}}`} />.
            The log-likelihood is Σ[YᵢXᵢᵀβ − log(1 + e^(Xᵢᵀβ))], concave, and strictly concave when rank(𝕏) = p; it is maximized numerically. Under (quasi-)separation of the classes no finite MLE exists.
          </p>
          <p>
            Coefficients are log-odds ratios: comparing units that differ by one in x_j with the other covariates fixed, the odds μ/(1 − μ) differ by the factor e^(β_j). Tests on β use
            the <ConceptLink conceptId="wald-test">Wald test</ConceptLink> or the
            <ConceptLink conceptId="likelihood-ratio-test"> likelihood ratio test</ConceptLink>.
          </p>
        </div>
      ),
      prerequisites: ['generalized-linear-model', 'canonical-link', 'maximum-likelihood-estimator'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'poisson-regression',
      displayName: 'Poisson Regression',
      shortDefinition: 'The GLM for count responses: Y given X is Poisson with mean μ(x) and log μ(x) = xᵀβ (the canonical log link).',
      content: (
        <div className="space-y-2">
          <p>
            For counts the mean must be positive, and the log link maps (0, ∞) onto ℝ:
            <MathBlock inline math={String.raw`\log\mu(x) = x^\top\beta`} />, i.e. μ(x) = e^(xᵀβ). It is the canonical link
            because b(θ) = e^θ gives (b′)⁻¹(μ) = log μ.
          </p>
          <p>
            A unit increase in x_j multiplies the expected count by e^(β_j). The model forces var(Y | X) = μ(X); with
            overdispersed counts this assumption fails.
          </p>
        </div>
      ),
      prerequisites: ['generalized-linear-model', 'canonical-link'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
    {
      id: 'iteratively-reweighted-least-squares',
      displayName: 'Iteratively Reweighted Least Squares (IRLS)',
      shortDefinition: 'The standard algorithm to compute a GLM MLE: repeatedly solve a weighted least squares problem on working responses; it equals Newton’s method for canonical links.',
      content: (
        <div className="space-y-2">
          <p>
            At the current β compute ηᵢ = Xᵢᵀβ, μᵢ = g⁻¹(ηᵢ), weights wᵢ = (dμᵢ/dηᵢ)²/V(μᵢ) and working responses
            zᵢ = ηᵢ + (Yᵢ − μᵢ)/(dμᵢ/dηᵢ); then update
          </p>
          <MathBlock math={String.raw`\beta \leftarrow (\mathbb X^\top W\mathbb X)^{-1}\mathbb X^\top W z.`} />
          <p>
            Each step is a <ConceptLink conceptId="least-squares-estimator">weighted least squares</ConceptLink> fit. This is
            Fisher scoring; with the canonical link the expected and observed
            <ConceptLink conceptId="hessian-matrix"> Hessians</ConceptLink> coincide, so IRLS is exactly Newton–Raphson. When the MLE exists it typically converges in a few iterations (with
            step-halving to guarantee that the likelihood increases); under separation it diverges.
          </p>
        </div>
      ),
      prerequisites: ['generalized-linear-model', 'log-likelihood', 'hessian-matrix', 'least-squares-estimator'],
      chapterOrigin: 'ch11',
      category: 'regression',
    },
  ],

  searchKeywords: [
    'generalized linear model', 'glm', 'exponential family', 'canonical exponential family', 'dispersion parameter',
    'cumulant function', 'link function', 'canonical link', 'logit', 'probit', 'logistic regression',
    'poisson regression', 'log link', 'reciprocal link', 'kyphosis', 'predator prey', 'irls',
    'fisher scoring', 'wald test logistic', 'deviance',
  ],
}
