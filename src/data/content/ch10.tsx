import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch10Data: ChapterData = {
  quiz: [
    {
      id: 'ch10-q1',
      question: 'The regression function of Y on X is defined as which of the following?',
      options: [
        { id: 'a', text: 'f(x) = IE[X | Y = x]' },
        { id: 'b', text: 'f(x) = IE[Y | X = x], the conditional expectation of Y given X = x' },
        { id: 'c', text: 'f(x) = cov(X, Y) / var(X)' },
        { id: 'd', text: 'The joint density h(x, y) evaluated on the line y = x' },
      ],
      correctId: 'b',
      explanation:
        'The regression function is x ↦ IE[Y | X = x] = ∫ y h(y|x) dy: the average response for a given covariate value. Option c is the slope b* of the best linear approximation, not the regression function itself; option a swaps the roles of X and Y.',
    },
    {
      id: 'ch10-q2',
      question: 'For n data points with an intercept, which statement about the least-squares residuals ε̂ᵢ = Yᵢ − â − b̂Xᵢ is always true?',
      options: [
        { id: 'a', text: 'All residuals are zero when n > 2' },
        { id: 'b', text: 'The residuals are i.i.d. N(0, σ²)' },
        { id: 'c', text: 'The residuals sum to zero and are orthogonal to the covariate: Σ ε̂ᵢ = 0 and Σ Xᵢ ε̂ᵢ = 0' },
        { id: 'd', text: 'The residuals equal the true noise terms εᵢ' },
      ],
      correctId: 'c',
      explanation:
        'Setting the partial derivatives of Σ(Yᵢ − a − bXᵢ)² to zero gives exactly Σ ε̂ᵢ = 0 and Σ Xᵢ ε̂ᵢ = 0 (the normal equations). Residuals are estimates of the noise, not the noise itself (d), and even under Gaussian noise they are correlated with total variance σ²(n − p), not i.i.d. (b).',
    },
    {
      id: 'ch10-q3',
      question: 'Under the Gaussian noise model Y = 𝕏β* + ε with ε ∼ N(0, σ²Iₙ) and rank(𝕏) = p, why do we divide the residual sum of squares by n − p rather than n to estimate σ²?',
      options: [
        { id: 'a', text: 'Because IE‖Y − 𝕏β̂‖² = σ²(n − p): fitting p parameters uses up p degrees of freedom' },
        { id: 'b', text: 'Because dividing by n would give a biased estimator of β*' },
        { id: 'c', text: 'Because the residuals have variance σ²/(n − p) each' },
        { id: 'd', text: 'It is a convention with no mathematical justification' },
      ],
      correctId: 'a',
      explanation:
        'The residual vector (Iₙ − P)ε lives in an (n − p)-dimensional subspace, so its expected squared norm is σ²(n − p), and σ̂² = ‖Y − 𝕏β̂‖²/(n − p) is unbiased. The choice affects the estimate of σ², not of β* (b).',
    },
    {
      id: 'ch10-q4',
      question: 'In a regression with n = 25 observations and p = 5 coefficients (intercept included), you test H₀: βⱼ = 0 at level 5%. What is the correct rejection threshold for |T⁽ʲ⁾|?',
      options: [
        { id: 'a', text: 'The 97.5% quantile of N(0, 1), about 1.96, since β̂ⱼ is Gaussian' },
        { id: 'b', text: 'The 95% quantile of t₂₀' },
        { id: 'c', text: 'The 97.5% quantile of t₂₄' },
        { id: 'd', text: 'The 97.5% quantile of t₂₀, about 2.09' },
      ],
      correctId: 'd',
      explanation:
        'Because σ² is replaced by σ̂² (with (n − p)σ̂²/σ² ∼ χ²ₙ₋ₚ independent of β̂), T⁽ʲ⁾ follows Student’s t with n − p = 20 degrees of freedom, and the two-sided test uses the 1 − α/2 = 97.5% quantile. The Gaussian quantile (a) ignores the uncertainty in σ̂²; t₂₄ (c) uses n − 1 instead of n − p.',
    },
    {
      id: 'ch10-q5',
      question: 'You want to test H₀: β₂ = β₃ = β₄ = β₅ = 0 (k = 4 coefficients) at overall level α = 0.05 using Bonferroni. Which procedure is correct, and what does it guarantee?',
      options: [
        { id: 'a', text: 'Test each coefficient at level 0.05 and reject if any test rejects; the overall level is exactly 0.05' },
        { id: 'b', text: 'Test each coefficient at level 0.0125 and reject if any test rejects; the overall Type I error is at most 0.05' },
        { id: 'c', text: 'Test each coefficient at level 0.2 and reject only if all four reject; the overall level is at most 0.05' },
        { id: 'd', text: 'Test each coefficient at level 0.0125 and reject only if all four reject; the overall level is exactly 0.05' },
      ],
      correctId: 'b',
      explanation:
        'Bonferroni’s region is the union over j ∈ S of Rⱼ,α/k. By the union bound, IP_H₀(reject) ≤ Σ IP_H₀(Rⱼ,α/k) = k·(α/k) = α. Running each test at 0.05 (a) can inflate the overall Type I error to nearly 1 − 0.95⁴ ≈ 0.19; the guarantee is an upper bound, not an equality.',
    },
  ],

  flashcards: [
    { front: 'What does the conditional density h(y|x) = h(x, y)/h(x) contain, and why do we usually model only part of it?', back: 'It contains all the information about Y given X. It is hard to estimate, so we summarize it by a location parameter such as the regression function IE[Y|X = x] (or the conditional median/quantiles).', chapter: 'ch10' },
    { front: 'Population (theoretical) linear regression: formulas for b* and a*', back: 'Minimizing IE[(Y − a − bX)²] gives b* = cov(X, Y)/var(X) and a* = IE[Y] − b* IE[X].', chapter: 'ch10' },
    { front: 'Two properties of the noise ε = Y − (a* + b*X) in the theoretical linear regression', back: 'IE[ε] = 0 and cov(X, ε) = 0. Both follow from the first-order conditions of the least-squares problem; they hold even if the true regression function is not linear.', chapter: 'ch10' },
    { front: 'Least-squares slope and intercept in one dimension, written with sample averages', back: 'b̂ = (mean(XY) − X̄Ȳ) / (mean(X²) − X̄²) and â = Ȳ − b̂X̄. They are the plug-in versions of cov(X,Y)/var(X) and IE[Y] − b*IE[X].', chapter: 'ch10' },
    { front: 'Closed form of the least-squares estimator when rank(𝕏) = p', back: 'β̂ = (𝕏ᵀ𝕏)⁻¹𝕏ᵀY. It solves the normal equations 𝕏ᵀ𝕏β = 𝕏ᵀY.', chapter: 'ch10' },
    { front: 'What is the matrix P = 𝕏(𝕏ᵀ𝕏)⁻¹𝕏ᵀ geometrically?', back: 'The orthogonal projection onto the column span of 𝕏. Fitted values are 𝕏β̂ = PY and residuals are (I − P)Y, which is orthogonal to every column of 𝕏.', chapter: 'ch10' },
    { front: 'Distribution of β̂ under the Gaussian noise model ε ∼ Nₙ(0, σ²Iₙ) with deterministic 𝕏', back: 'β̂ ∼ Nₚ(β*, σ²(𝕏ᵀ𝕏)⁻¹). Hence β̂ is unbiased and its quadratic risk is σ² tr((𝕏ᵀ𝕏)⁻¹).', chapter: 'ch10' },
    { front: 'Which two facts make the coefficient t-test exact (non-asymptotic)?', back: '(n − p)σ̂²/σ² ∼ χ²ₙ₋ₚ and β̂ is independent of σ̂² (Cochran’s theorem). Then (β̂ⱼ − βⱼ)/√(σ̂²γⱼ) ∼ tₙ₋ₚ, with γⱼ the j-th diagonal entry of (𝕏ᵀ𝕏)⁻¹.', chapter: 'ch10' },
    { front: 'Why does Bonferroni’s test have level at most α?', back: 'Its rejection region is a union of k single tests each run at level α/k; by the union bound the probability of any false rejection under H₀ is at most k·α/k = α.', chapter: 'ch10' },
    { front: 'Ridge regression estimator and what λ does', back: 'β̂_λ = (𝕏ᵀ𝕏 + λI)⁻¹𝕏ᵀY, the minimizer of ‖Y − 𝕏β‖² + λ‖β‖². Larger λ shrinks coefficients toward 0, adding bias but reducing variance; it is invertible even when 𝕏ᵀ𝕏 is not.', chapter: 'ch10' },
  ],

  formulas: [
    { name: 'Regression function', tex: String.raw`f(x) = \mathbb E[Y\mid X=x] = \int y\, h(y\mid x)\,dy`, chapter: 'ch10' },
    { name: 'Theoretical linear regression', tex: String.raw`b^* = \frac{\mathrm{cov}(X,Y)}{\mathrm{var}(X)},\qquad a^* = \mathbb E[Y] - b^*\,\mathbb E[X]`, chapter: 'ch10', note: 'Minimizer of E[(Y − a − bX)²]' },
    { name: 'Least squares (one covariate)', tex: String.raw`\hat b = \frac{\overline{XY}-\bar X\bar Y}{\overline{X^2}-\bar X^2},\qquad \hat a = \bar Y - \hat b\bar X`, chapter: 'ch10' },
    { name: 'Least squares (matrix form)', tex: String.raw`\hat{\boldsymbol\beta} = \operatorname*{argmin}_{\boldsymbol\beta\in\mathbb R^p}\|\mathbf Y-\mathbb X\boldsymbol\beta\|_2^2 = (\mathbb X^\top\mathbb X)^{-1}\mathbb X^\top\mathbf Y`, chapter: 'ch10', note: 'Requires rank(𝕏) = p' },
    { name: 'Projection (hat) matrix', tex: String.raw`\mathbb X\hat{\boldsymbol\beta} = P\mathbf Y,\qquad P=\mathbb X(\mathbb X^\top\mathbb X)^{-1}\mathbb X^\top`, chapter: 'ch10' },
    { name: 'Distribution of the LSE (Gaussian noise)', tex: String.raw`\hat{\boldsymbol\beta}\sim\mathcal N_p\big(\boldsymbol\beta^*,\ \sigma^2(\mathbb X^\top\mathbb X)^{-1}\big)`, chapter: 'ch10' },
    { name: 'Unbiased noise-variance estimator', tex: String.raw`\hat\sigma^2 = \frac{\|\mathbf Y-\mathbb X\hat{\boldsymbol\beta}\|_2^2}{n-p},\qquad (n-p)\frac{\hat\sigma^2}{\sigma^2}\sim\chi^2_{n-p}`, chapter: 'ch10' },
    { name: 'Coefficient t statistic', tex: String.raw`T_n^{(j)} = \frac{\hat\beta_j}{\sqrt{\hat\sigma^2\gamma_j}},\qquad R_{j,\alpha}=\big\{|T_n^{(j)}|>q_{\alpha/2}(t_{n-p})\big\}`, chapter: 'ch10', note: 'γⱼ = j-th diagonal entry of (𝕏ᵀ𝕏)⁻¹' },
    { name: 'Bonferroni test', tex: String.raw`R_{S,\alpha} = \bigcup_{j\in S} R_{j,\alpha/k},\quad k=|S|`, chapter: 'ch10', note: 'Level at most α by the union bound' },
    { name: 'Ridge regression', tex: String.raw`\hat{\boldsymbol\beta}_\lambda = \operatorname*{argmin}_{\boldsymbol\beta}\ \|\mathbf Y-\mathbb X\boldsymbol\beta\|_2^2+\lambda\|\boldsymbol\beta\|_2^2 = (\mathbb X^\top\mathbb X+\lambda I_p)^{-1}\mathbb X^\top\mathbf Y`, chapter: 'ch10' },
  ],

  concepts: [
    {
      id: 'regression-function',
      displayName: 'Regression Function',
      shortDefinition: 'The function x ↦ IE[Y | X = x] giving the average value of the response Y for each value of the covariate X.',
      content: (
        <div className="space-y-2">
          <p>
            The joint distribution of a pair (X, Y) is fully described by the conditional density{' '}
            <MathBlock math={String.raw`h(y\mid x) = h(x,y)/h(x)`} inline />. Rather than estimating that whole object, we
            usually describe it <em>partially</em> through its center:
          </p>
          <MathBlock math={String.raw`f(x) = \mathbb E[Y\mid X=x] = \int y\,h(y\mid x)\,dy.`} />
          <p>
            Without further assumptions f can be any function — a <ConceptLink conceptId="nonparametric-model">nonparametric</ConceptLink>{' '}
            problem. Alternatives such as the conditional median or conditional quantiles describe other aspects of h(y|x).
          </p>
        </div>
      ),
      prerequisites: ['nonparametric-model'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'linear-regression',
      displayName: 'Linear Regression',
      shortDefinition: 'Modeling the regression function as an affine function of the covariates, f(x) = a + bx or f(x) = xᵀβ.',
      content: (
        <div className="space-y-2">
          <p>
            Linear regression restricts the <ConceptLink conceptId="regression-function">regression function</ConceptLink> to the simplest
            family described by a few parameters. The <em>theoretical</em> linear regression of Y on X is the line{' '}
            <MathBlock math={String.raw`x\mapsto a^*+b^*x`} inline /> minimizing{' '}
            <MathBlock math={String.raw`\mathbb E[(Y-a-bX)^2]`} inline />, which gives
          </p>
          <MathBlock math={String.raw`b^*=\frac{\mathrm{cov}(X,Y)}{\mathrm{var}(X)},\qquad a^*=\mathbb E[Y]-b^*\mathbb E[X].`} />
          <p>
            The noise <MathBlock math={String.raw`\varepsilon = Y-(a^*+b^*X)`} inline /> then satisfies IE[ε] = 0 and
            cov(X, ε) = 0. Linear regression exhibits <ConceptLink conceptId="covariance">correlations</ConceptLink>, not causality.
          </p>
        </div>
      ),
      prerequisites: ['regression-function', 'covariance'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'least-squares-estimator',
      displayName: 'Least Squares Estimator (LSE)',
      shortDefinition: 'The coefficients minimizing the sum of squared differences between observed responses and the fitted linear predictions.',
      content: (
        <div className="space-y-2">
          <p>
            Given data (X₁, Y₁), …, (Xₙ, Yₙ), the LSE is the plug-in <ConceptLink conceptId="estimator">estimator</ConceptLink> of the
            theoretical regression line:
          </p>
          <MathBlock math={String.raw`\hat{\boldsymbol\beta}=\operatorname*{argmin}_{\boldsymbol\beta}\sum_{i=1}^n(Y_i-\mathbf X_i^\top\boldsymbol\beta)^2=(\mathbb X^\top\mathbb X)^{-1}\mathbb X^\top\mathbf Y.`} />
          <p>
            In one dimension this is <MathBlock math={String.raw`\hat b = (\overline{XY}-\bar X\bar Y)/(\overline{X^2}-\bar X^2)`} inline />,{' '}
            <MathBlock math={String.raw`\hat a=\bar Y-\hat b\bar X`} inline />. Under Gaussian noise the LSE coincides with the{' '}
            <ConceptLink conceptId="maximum-likelihood-estimator">MLE</ConceptLink>.
          </p>
        </div>
      ),
      prerequisites: ['linear-regression', 'estimator', 'maximum-likelihood-estimator'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'design-matrix',
      displayName: 'Design Matrix',
      shortDefinition: 'The n × p matrix 𝕏 whose i-th row is the covariate vector Xᵢᵀ of observation i (first column usually all ones).',
      content: (
        <div className="space-y-2">
          <p>
            Stacking the n equations <MathBlock math={String.raw`Y_i=\mathbf X_i^\top\boldsymbol\beta^*+\varepsilon_i`} inline /> gives
            the compact model <MathBlock math={String.raw`\mathbf Y=\mathbb X\boldsymbol\beta^*+\boldsymbol\varepsilon`} inline />,
            where 𝕏 has rows X₁ᵀ, …, Xₙᵀ. A first column of ones encodes the intercept β₁* = a*.
          </p>
          <p>
            The assumption rank(𝕏) = p (no column is a linear combination of the others) makes 𝕏ᵀ𝕏 invertible, so the{' '}
            <ConceptLink conceptId="linear-regression">linear regression</ConceptLink> coefficients are identifiable.
          </p>
        </div>
      ),
      prerequisites: ['linear-regression'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'gaussian-noise-model',
      displayName: 'Gaussian Noise Model',
      shortDefinition: 'The linear model with deterministic full-rank design and i.i.d. Gaussian homoscedastic noise, ε ∼ Nₙ(0, σ²Iₙ).',
      content: (
        <div className="space-y-2">
          <p>
            To build confidence regions and tests we assume: the <ConceptLink conceptId="design-matrix">design matrix</ConceptLink> is
            deterministic with rank p; the noise is homoscedastic (ε₁, …, εₙ i.i.d.); and the noise is Gaussian:
          </p>
          <MathBlock math={String.raw`\boldsymbol\varepsilon\sim\mathcal N_n(0,\sigma^2 I_n)\ \Longrightarrow\ \mathbf Y\sim\mathcal N_n(\mathbb X\boldsymbol\beta^*,\sigma^2 I_n).`} />
          <p>
            Then <MathBlock math={String.raw`\hat{\boldsymbol\beta}\sim\mathcal N_p(\boldsymbol\beta^*,\sigma^2(\mathbb X^\top\mathbb X)^{-1})`} inline />,
            a <ConceptLink conceptId="multivariate-gaussian">multivariate Gaussian</ConceptLink>, and all inference becomes exact rather than asymptotic.
          </p>
        </div>
      ),
      prerequisites: ['design-matrix', 'multivariate-gaussian', 'iid'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'residuals',
      displayName: 'Residuals',
      shortDefinition: 'The observed minus fitted values, ε̂ᵢ = Yᵢ − Xᵢᵀβ̂: the estimated noise left over after the least-squares fit.',
      content: (
        <div className="space-y-2">
          <p>
            Residuals are the vertical distances from each point to the fitted line. In vector form,{' '}
            <MathBlock math={String.raw`\hat{\boldsymbol\varepsilon}=\mathbf Y-\mathbb X\hat{\boldsymbol\beta}=(I_n-P)\mathbf Y`} inline />, which is
            orthogonal to every column of 𝕏 (so with an intercept, the residuals sum to zero).
          </p>
          <p>
            They estimate the noise: <MathBlock math={String.raw`\hat\sigma^2=\|\hat{\boldsymbol\varepsilon}\|_2^2/(n-p)`} inline /> is
            unbiased for σ², and <ConceptLink conceptId="goodness-of-fit">goodness-of-fit</ConceptLink> tests on the residuals check the
            Gaussian assumption. The <ConceptLink conceptId="least-squares-estimator">LSE</ConceptLink> minimizes their sum of squares.
          </p>
        </div>
      ),
      prerequisites: ['least-squares-estimator'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'projection-matrix',
      displayName: 'Projection (Hat) Matrix',
      shortDefinition: 'P = 𝕏(𝕏ᵀ𝕏)⁻¹𝕏ᵀ, the orthogonal projection onto the column span of the design matrix; fitted values are PY.',
      content: (
        <div className="space-y-2">
          <p>
            The least-squares fit has a clean geometric meaning: <MathBlock math={String.raw`\mathbb X\hat{\boldsymbol\beta}`} inline /> is the
            point of the column span of 𝕏 closest to Y, i.e. its orthogonal projection:
          </p>
          <MathBlock math={String.raw`\mathbb X\hat{\boldsymbol\beta}=P\mathbf Y,\qquad P=\mathbb X(\mathbb X^\top\mathbb X)^{-1}\mathbb X^\top.`} />
          <p>
            P is symmetric and idempotent (P² = P) with trace p; I − P projects onto the orthogonal complement, of dimension n − p.
            These facts, combined with <ConceptLink conceptId="cochran-theorem">Cochran’s theorem</ConceptLink>, explain why the residual
            sum of squares has n − p degrees of freedom.
          </p>
        </div>
      ),
      prerequisites: ['design-matrix', 'least-squares-estimator'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'coefficient-significance-test',
      displayName: 'Coefficient Significance Test',
      shortDefinition: 'A Student t-test of H₀: βⱼ = 0 using T = β̂ⱼ / √(σ̂²γⱼ), which follows tₙ₋ₚ under the Gaussian noise model.',
      content: (
        <div className="space-y-2">
          <p>
            Is the j-th explanatory variable useful? Test H₀: βⱼ = 0 vs H₁: βⱼ ≠ 0. With γⱼ the j-th diagonal entry of
            (𝕏ᵀ𝕏)⁻¹, the <ConceptLink conceptId="gaussian-noise-model">Gaussian noise model</ConceptLink> gives
          </p>
          <MathBlock math={String.raw`\frac{\hat\beta_j-\beta_j}{\sqrt{\hat\sigma^2\gamma_j}}\sim t_{n-p},\qquad R_{j,\alpha}=\Big\{\big|T_n^{(j)}\big|>q_{\alpha/2}(t_{n-p})\Big\}.`} />
          <p>
            This is an exact <ConceptLink conceptId="t-test">t-test</ConceptLink>: the numerator is Gaussian, (n − p)σ̂²/σ² is χ²ₙ₋ₚ,
            and the two are independent, so the ratio is <ConceptLink conceptId="student-t-distribution">Student’s t</ConceptLink> with n − p
            degrees of freedom. p-values and confidence intervals follow from the same pivot.
          </p>
        </div>
      ),
      prerequisites: ['gaussian-noise-model', 'student-t-distribution', 't-test', 'cochran-theorem', 'chi-squared-distribution'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'bonferroni-correction',
      displayName: 'Bonferroni Correction',
      shortDefinition: 'Testing k hypotheses each at level α/k and rejecting if any rejects, which keeps the overall Type I error at most α.',
      content: (
        <div className="space-y-2">
          <p>
            To test whether a <em>group</em> S of k coefficients matters (H₀: βⱼ = 0 for all j ∈ S), combine the individual{' '}
            <ConceptLink conceptId="coefficient-significance-test">significance tests</ConceptLink>, each at the stricter level α/k:
          </p>
          <MathBlock math={String.raw`R_{S,\alpha}=\bigcup_{j\in S}R_{j,\alpha/k},\qquad \mathbb P_{H_0}[R_{S,\alpha}]\le\sum_{j\in S}\mathbb P_{H_0}[R_{j,\alpha/k}]=\alpha.`} />
          <p>
            The union bound makes the guarantee valid with no assumption on how the tests depend on each other, at the cost of being
            conservative: its <ConceptLink conceptId="level-of-test">level</ConceptLink> is at most α, often noticeably less.
          </p>
        </div>
      ),
      prerequisites: ['coefficient-significance-test', 'level-of-test', 'type-1-error'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
    {
      id: 'ridge-regression',
      displayName: 'Ridge Regression',
      shortDefinition: 'Least squares with an added penalty λ‖β‖², giving (𝕏ᵀ𝕏 + λI)⁻¹𝕏ᵀY and coefficients shrunk toward zero.',
      content: (
        <div className="space-y-2">
          <p>
            Ridge regression modifies the <ConceptLink conceptId="least-squares-estimator">least-squares</ConceptLink> criterion:
          </p>
          <MathBlock math={String.raw`\hat{\boldsymbol\beta}_\lambda=\operatorname*{argmin}_{\boldsymbol\beta}\|\mathbf Y-\mathbb X\boldsymbol\beta\|_2^2+\lambda\|\boldsymbol\beta\|_2^2=(\mathbb X^\top\mathbb X+\lambda I_p)^{-1}\mathbb X^\top\mathbf Y.`} />
          <p>
            For λ &gt; 0 the matrix is always invertible, even when p &gt; n or columns are collinear. The estimator is{' '}
            <ConceptLink conceptId="bias">biased</ConceptLink> toward 0 but has smaller variance, and it is the{' '}
            <ConceptLink conceptId="map-estimator">MAP estimator</ConceptLink> under a Gaussian prior β ∼ N(0, (σ²/λ)I).
          </p>
        </div>
      ),
      prerequisites: ['least-squares-estimator', 'bias', 'map-estimator'],
      chapterOrigin: 'ch10',
      category: 'regression',
    },
  ],

  searchKeywords: [
    'linear regression', 'regression function', 'conditional expectation', 'least squares', 'lse', 'ols',
    'design matrix', 'normal equations', 'projection matrix', 'hat matrix', 'residuals', 'gaussian noise',
    'homoscedastic', 'intercept', 't-test coefficient', 'significance test', 'bonferroni', 'multiple testing',
    'ridge regression', 'shrinkage',
  ],
}
