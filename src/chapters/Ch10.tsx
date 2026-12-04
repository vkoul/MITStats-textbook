import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { RegressionPlaygroundWidget } from '../components/widgets/RegressionPlaygroundWidget'
import { chapters } from '../data/chapters'

const meta = chapters[9]

const blue = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 text-blue-800 dark:text-blue-200'
const green = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-green-800 dark:text-green-200'
const amber = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-amber-800 dark:text-amber-200'
const indigo = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'
const indigoTitle = 'font-semibold text-indigo-800 dark:text-indigo-200 mb-3'

export default function Ch10() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Lectures 19–20 · Recitations 8–9`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Explain the regression function IE[Y | X = x] and why we model it instead of the full conditional density</li>
          <li>Derive the theoretical linear regression b* = cov(X, Y)/var(X), a* = IE[Y] − b*IE[X] and the properties of the noise</li>
          <li>Compute the least-squares estimator by hand in one dimension and in matrix form, β̂ = (𝕏ᵀ𝕏)⁻¹𝕏ᵀY</li>
          <li>Interpret the fit geometrically as an orthogonal projection, and read off residuals</li>
          <li>State the Gaussian noise model and the exact distributions of β̂ and σ̂²</li>
          <li>Run t-tests and build confidence intervals for individual coefficients, and use Bonferroni for groups</li>
          <li>Describe ridge regression and the bias–variance trade-off controlled by λ</li>
        </ul>
      </div>

      {/* ══════════════ SECTION 1 ══════════════ */}
      <h2>Why Regression? Predicting Y from X</h2>

      <p>
        Every statistical method so far has dealt with a single sample X₁, …, Xₙ. In practice, though, the most common
        question is about a <em>relationship</em> between two quantities. The slides open with two marketing datasets:
      </p>
      <ol className="list-decimal list-inside space-y-1">
        <li>X is the amount of money spent on a Facebook ad campaign and Y is the total number of conversions;</li>
        <li>X is the age (bracket) of a user and Y is the number of clicks.</li>
      </ol>
      <p>
        Given a pair of random variables (X, Y), we want to answer questions like: <em>How do we predict Y from X?</em> What
        error bars should go around that prediction? How many more conversions do we get for one additional dollar? Does the
        number of clicks even depend on age? And what if X is a vector, e.g. X = (X₁, X₂) with X₁ the ad spend and X₂ the
        duration of the campaign in days?
      </p>

      <h3>The full answer: the conditional density</h3>
      <p>
        Suppose the pairs (Xᵢ, Yᵢ), i = 1, …, n, are <ConceptLink conceptId="iid">i.i.d.</ConceptLink> from some unknown joint
        distribution IP. Assuming densities exist, IP is described <em>entirely</em> either by the joint density h(x, y), or by
        the marginal density of X together with the conditional density of Y given X:
      </p>
      <MathBlock math={String.raw`h(x) = \int h(x,y)\,dy, \qquad h(y\mid x) = \frac{h(x,y)}{h(x)}.`} />
      <p>
        In words: h(y|x) is the distribution of the response among all individuals with covariate value x. It contains all the
        information about Y given X, so in principle it answers every question above. The catch is that a whole density, for every
        x, is a very large object to estimate from data.
      </p>

      <h3>Partial modeling: the regression function</h3>
      <p>
        So we settle for describing the distribution only <em>partially</em>. Just as IE[Y] summarizes the location of Y, the
        conditional expectation summarizes the location of Y for each x. The function
      </p>
      <MathBlock math={String.raw`x \;\mapsto\; f(x) := \mathbb E[Y\mid X=x] = \int y\,h(y\mid x)\,dy`} />
      <p>
        is called the <ConceptLink conceptId="regression-function">regression function</ConceptLink>. Read it as "the average
        response at covariate value x". Other location summaries are possible: the <strong>conditional median</strong> m(x),
        defined by
      </p>
      <MathBlock math={String.raw`\int_{-\infty}^{m(x)} h(y\mid x)\,dy = \frac12,`} />
      <p>
        and more generally conditional quantiles. The conditional variance is useful too, but it is not informative about
        location.
      </p>

      <div className={blue}>
        <p>
          <strong>What the pictures show.</strong> On the conversions data, the slides overlay a smooth estimate of IE[Y | X = x]
          together with bands one conditional standard deviation above and below: the spread clearly grows with spending. On the
          clicks-vs-age data the conditional means of the four age brackets look almost identical, yet the conditional densities and
          boxplots differ visibly (the 45–49 bracket has a much longer upper tail). The mean is a useful but partial summary.
        </p>
      </div>

      {/* ══════════════ SECTION 2 ══════════════ */}
      <h2>From Nonparametric to Linear Regression</h2>

      <p>
        Without assumptions, f could be any function — a <ConceptLink conceptId="nonparametric-model">nonparametric</ConceptLink>{' '}
        problem with "too many" candidates. It is useful to restrict to <strong>simple</strong> functions described by a few
        parameters. The simplest is an affine function,
      </p>
      <MathBlock math={String.raw`f(x) = a + bx,`} />
      <p>
        and under this assumption we talk about <ConceptLink conceptId="linear-regression">linear regression</ConceptLink>. (The
        slides contrast a flexible nonparametric smoother on the conversions data, which bends slightly upward, with the straight
        least-squares line — they tell a similar story over most of the range.)
      </p>

      <h3>The theoretical linear regression</h3>
      <p>
        Let X and Y be two real random variables, not necessarily independent, with two moments and var(X) &gt; 0. The{' '}
        <strong>theoretical linear regression</strong> of Y on X is the line x ↦ a* + b*x that best approximates Y in mean square:
      </p>
      <MathBlock math={String.raw`(a^*, b^*) = \operatorname*{argmin}_{(a,b)\in\mathbb R^2} \mathbb E\big[(Y - a - bX)^2\big].`} />
      <p>Setting the two partial derivatives to zero gives</p>
      <MathBlock math={String.raw`b^* = \frac{\mathrm{cov}(X,Y)}{\mathrm{var}(X)}, \qquad a^* = \mathbb E[Y] - b^*\,\mathbb E[X] = \mathbb E[Y] - \frac{\mathrm{cov}(X,Y)}{\mathrm{var}(X)}\,\mathbb E[X].`} />
      <p>
        The slope is the <ConceptLink conceptId="covariance">covariance</ConceptLink> between X and Y measured in units of the
        variance of X; the intercept makes the line pass through the point (IE[X], IE[Y]). Notice that this definition makes sense
        whether or not the true regression function is linear: (a*, b*) is simply the best <em>linear</em> approximation.
      </p>

      <ExpandableReading title="Derivation: setting the partial derivatives to zero">
        <p>Write L(a, b) = IE[(Y − a − bX)²]. Differentiating under the expectation,</p>
        <MathBlock math={String.raw`\frac{\partial L}{\partial a} = -2\,\mathbb E[Y - a - bX] = 0 \;\Longrightarrow\; a = \mathbb E[Y] - b\,\mathbb E[X].`} />
        <MathBlock math={String.raw`\frac{\partial L}{\partial b} = -2\,\mathbb E[X(Y - a - bX)] = 0 \;\Longrightarrow\; \mathbb E[XY] = a\,\mathbb E[X] + b\,\mathbb E[X^2].`} />
        <p>Plug the first equation into the second:</p>
        <MathBlock math={String.raw`\mathbb E[XY] - \mathbb E[X]\mathbb E[Y] = b\big(\mathbb E[X^2]-\mathbb E[X]^2\big) \;\Longrightarrow\; b = \frac{\mathrm{cov}(X,Y)}{\mathrm{var}(X)}.`} />
        <p>
          L is a convex quadratic in (a, b) (its Hessian is 2·IE[(1, X)ᵀ(1, X)], positive definite when var(X) &gt; 0), so this
          critical point is the global minimum.
        </p>
      </ExpandableReading>

      <h3>Noise</h3>
      <p>
        The data points do not lie exactly on the line x ↦ a* + b*x as soon as Var(Y | X = x) &gt; 0. The random variable
      </p>
      <MathBlock math={String.raw`\varepsilon = Y - (a^* + b^*X)`} />
      <p>is called the <em>noise</em>, and by construction</p>
      <MathBlock math={String.raw`Y = a^* + b^*X + \varepsilon, \qquad \mathbb E[\varepsilon] = 0, \qquad \mathrm{cov}(X,\varepsilon) = 0.`} />
      <p>
        These are exactly the two first-order conditions above in disguise: IE[ε] = IE[Y] − a* − b*IE[X] = 0 by the first one,
        and cov(X, ε) = cov(X, Y) − b* var(X) = 0 by the second. Geometrically, ε is the vertical gap between Y and the line at the
        observed X.
      </p>

      <div className={amber}>
        <p>
          <strong>Pitfall.</strong> cov(X, ε) = 0 does <em>not</em> mean X and ε are independent, nor that IE[ε | X] = 0. If the
          true regression function is curved, the noise of the best line has systematic patterns (positive in the middle, negative at
          the ends, say). Only when f really is linear does a* + b*x coincide with IE[Y | X = x].
        </p>
      </div>

      {/* ══════════════ SECTION 3 ══════════════ */}
      <h2>Least Squares with One Covariate</h2>

      <p>
        In practice a* and b* are unknown and must be estimated from n i.i.d. pairs (X₁, Y₁), …, (Xₙ, Yₙ) with the same
        distribution as (X, Y):
      </p>
      <MathBlock math={String.raw`Y_i = a^* + b^* X_i + \varepsilon_i, \qquad i = 1,\dots,n.`} />
      <p>
        The natural idea is to replace the expectation in the definition of (a*, b*) by an empirical average. This gives the{' '}
        <ConceptLink conceptId="least-squares-estimator">least squares estimator</ConceptLink> (LSE): the minimizer of the sum of
        squared errors
      </p>
      <MathBlock math={String.raw`\sum_{i=1}^n (Y_i - a - bX_i)^2.`} />
      <p>Repeating the derivation with sample averages in place of expectations, (â, b̂) is given by</p>
      <MathBlock math={String.raw`\hat b = \frac{\overline{XY} - \bar X\,\bar Y}{\overline{X^2} - \bar X^2}, \qquad \hat a = \bar Y - \hat b\,\bar X,`} />
      <p>
        where a bar denotes an average over the sample (e.g. <MathBlock math={String.raw`\overline{XY} = \frac1n\sum_i X_iY_i`} inline />).
        In plain English: the estimated slope is the sample covariance over the sample variance of X, and the line passes through
        the center of mass (X̄, Ȳ) of the data. This is the <ConceptLink conceptId="plug-in-method">plug-in</ConceptLink> version
        of b* and a*.
      </p>

      <h3>Residuals</h3>
      <p>
        Once the line is fitted, the vertical distances from the points to it are the{' '}
        <ConceptLink conceptId="residuals">residuals</ConceptLink>:
      </p>
      <MathBlock math={String.raw`\hat\varepsilon_i = Y_i - \hat a - \hat b X_i.`} />
      <p>
        They are our estimates of the unobserved noise εᵢ. The first-order conditions of least squares say that the residuals sum to
        zero and are uncorrelated with the covariate in the sample: <MathBlock math={String.raw`\sum_i\hat\varepsilon_i = 0`} inline /> and{' '}
        <MathBlock math={String.raw`\sum_i X_i\hat\varepsilon_i = 0`} inline /> — the empirical twins of IE[ε] = 0 and cov(X, ε) = 0.
      </p>

      <div className={indigo}>
        <p className={indigoTitle}>Worked Example 1: Fitting a line to four points</p>
        <p>Take n = 4 points: (0, 1), (1, 3), (2, 4), (3, 6).</p>
        <p className="mt-2"><strong>Step 1 — averages.</strong></p>
        <MathBlock math={String.raw`\bar X = \tfrac{0+1+2+3}{4} = 1.5,\quad \bar Y = \tfrac{1+3+4+6}{4} = 3.5,`} />
        <MathBlock math={String.raw`\overline{XY} = \tfrac{0+3+8+18}{4} = 7.25,\quad \overline{X^2} = \tfrac{0+1+4+9}{4} = 3.5.`} />
        <p className="mt-2"><strong>Step 2 — slope.</strong></p>
        <MathBlock math={String.raw`\hat b = \frac{7.25 - 1.5\times 3.5}{3.5 - 1.5^2} = \frac{7.25 - 5.25}{3.5 - 2.25} = \frac{2}{1.25} = 1.6.`} />
        <p className="mt-2"><strong>Step 3 — intercept.</strong></p>
        <MathBlock math={String.raw`\hat a = 3.5 - 1.6\times 1.5 = 3.5 - 2.4 = 1.1.`} />
        <p className="mt-2"><strong>Step 4 — fitted values and residuals.</strong> The fitted values 1.1 + 1.6x are 1.1, 2.7, 4.3, 5.9, so</p>
        <MathBlock math={String.raw`\hat\varepsilon = (1-1.1,\ 3-2.7,\ 4-4.3,\ 6-5.9) = (-0.1,\ 0.3,\ -0.3,\ 0.1).`} />
        <p className="mt-2"><strong>Step 5 — check the first-order conditions.</strong></p>
        <MathBlock math={String.raw`\textstyle\sum\hat\varepsilon_i = -0.1+0.3-0.3+0.1 = 0,\qquad \sum X_i\hat\varepsilon_i = 0 + 0.3 - 0.6 + 0.3 = 0.`} />
        <p className="mt-2">
          The residual sum of squares is 0.01 + 0.09 + 0.09 + 0.01 = 0.2, while the total sum of squares
          Σ(Yᵢ − Ȳ)² = 6.25 + 0.25 + 0.25 + 6.25 = 13. So the line explains R² = 1 − 0.2/13 ≈ 0.985 of the variation in Y.
        </p>
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> four averages are all you need for simple regression, and the residuals automatically balance
          out. We will reuse these numbers to test whether the slope is significant.
        </p>
      </div>

      <p>
        Now play with the fit yourself. The widget simulates data from a known line (intercept 0.3, as in the slides' simulated
        example on [0, 2]) so you can compare the true line with the estimate. It also previews the inference tools of the next
        sections — the t statistic and confidence interval for the slope — and the ridge penalty from the end of the chapter.
      </p>

      <RegressionPlaygroundWidget />

      {/* ══════════════ SECTION 4 ══════════════ */}
      <h2>Multivariate Regression and the Design Matrix</h2>

      <p>
        With several explanatory variables the model becomes
      </p>
      <MathBlock math={String.raw`Y_i = \mathbf X_i^\top \boldsymbol\beta^* + \varepsilon_i, \qquad i = 1,\dots,n,`} />
      <p>where</p>
      <ul className="list-disc list-inside space-y-1">
        <li>
          <MathBlock math={String.raw`\mathbf X_i\in\mathbb R^p`} inline /> is the vector of <strong>explanatory variables</strong> or{' '}
          <strong>covariates</strong>; without loss of generality its first coordinate is 1, so that{' '}
          <MathBlock math={String.raw`\mathbf X_i^\top\boldsymbol\beta^* = \sum_{j=1}^p X_i^{(j)}\beta_j^*`} inline /> contains an intercept;
        </li>
        <li>Yᵢ is the <strong>response</strong> or dependent variable;</li>
        <li>
          <MathBlock math={String.raw`\boldsymbol\beta^* = (a^*, \mathbf b^{*\top})^\top`} inline />; its first entry β₁* (= a*) is
          called the <strong>intercept</strong>;
        </li>
        <li>the noise terms {'{'}εᵢ{'}'} satisfy cov(Xᵢ, εᵢ) = 0.</li>
      </ul>
      <p>The least squares estimator of β* is again the minimizer of the sum of squared errors:</p>
      <MathBlock math={String.raw`\hat{\boldsymbol\beta} = \operatorname*{argmin}_{\boldsymbol\beta\in\mathbb R^p}\sum_{i=1}^n\big(Y_i - \mathbf X_i^\top\boldsymbol\beta\big)^2.`} />

      <h3>Matrix form</h3>
      <p>Bookkeeping becomes much easier if we stack the n observations:</p>
      <ul className="list-disc list-inside space-y-1">
        <li><MathBlock math={String.raw`\mathbf Y = (Y_1,\dots,Y_n)^\top\in\mathbb R^n`} inline />;</li>
        <li>
          𝕏 is the n × p matrix whose rows are X₁ᵀ, …, Xₙᵀ — the{' '}
          <ConceptLink conceptId="design-matrix">design matrix</ConceptLink>;
        </li>
        <li><MathBlock math={String.raw`\boldsymbol\varepsilon = (\varepsilon_1,\dots,\varepsilon_n)^\top\in\mathbb R^n`} inline /> is the unobserved noise.</li>
      </ul>
      <p>Then the whole model is one line, with β* unknown:</p>
      <MathBlock math={String.raw`\mathbf Y = \mathbb X\boldsymbol\beta^* + \boldsymbol\varepsilon, \qquad \hat{\boldsymbol\beta} = \operatorname*{argmin}_{\boldsymbol\beta\in\mathbb R^p}\|\mathbf Y - \mathbb X\boldsymbol\beta\|_2^2,`} />
      <p>
        where <MathBlock math={String.raw`\|w\|_2^2 = \sum_{i=1}^n w_i^2`} inline /> for w ∈ ℝⁿ. The sum of squared errors is just the
        squared Euclidean length of the vector Y − 𝕏β.
      </p>

      <h3>Closed-form solution and geometry</h3>
      <p>Assume rank(𝕏) = p (no covariate is a linear combination of the others). Then the LSE has the analytic form</p>
      <MathBlock math={String.raw`\hat{\boldsymbol\beta} = (\mathbb X^\top\mathbb X)^{-1}\mathbb X^\top\mathbf Y.`} />
      <p>
        Its <strong>geometric interpretation</strong> is the heart of the chapter: 𝕏β̂ is the orthogonal projection of Y onto the
        subspace spanned by the columns of 𝕏,
      </p>
      <MathBlock math={String.raw`\mathbb X\hat{\boldsymbol\beta} = P\mathbf Y, \qquad P = \mathbb X(\mathbb X^\top\mathbb X)^{-1}\mathbb X^\top.`} />
      <p>
        The <ConceptLink conceptId="projection-matrix">projection matrix</ConceptLink> P (often called the "hat matrix" because it
        puts a hat on Y) is symmetric, satisfies P² = P, and has trace p. Every vector of the form 𝕏β lies in a p-dimensional
        subspace of ℝⁿ; least squares picks the point of that subspace closest to Y, and the residual vector Y − PY = (Iₙ − P)Y is
        perpendicular to it.
      </p>

      <ExpandableReading title="Proof sketch: the normal equations and why P is a projection">
        <p>Expand the objective:</p>
        <MathBlock math={String.raw`\|\mathbf Y-\mathbb X\boldsymbol\beta\|_2^2 = \mathbf Y^\top\mathbf Y - 2\boldsymbol\beta^\top\mathbb X^\top\mathbf Y + \boldsymbol\beta^\top\mathbb X^\top\mathbb X\boldsymbol\beta.`} />
        <p>Its gradient in β is −2𝕏ᵀY + 2𝕏ᵀ𝕏β. Setting it to zero gives the <strong>normal equations</strong></p>
        <MathBlock math={String.raw`\mathbb X^\top\mathbb X\,\hat{\boldsymbol\beta} = \mathbb X^\top\mathbf Y \quad\Longleftrightarrow\quad \mathbb X^\top(\mathbf Y - \mathbb X\hat{\boldsymbol\beta}) = 0.`} />
        <p>
          The right-hand form says the residual vector is orthogonal to every column of 𝕏 — that is exactly what "orthogonal
          projection" means. If rank(𝕏) = p then 𝕏ᵀ𝕏 is positive definite, hence invertible, and the Hessian 2𝕏ᵀ𝕏 makes the
          objective strictly convex, so the solution is unique: β̂ = (𝕏ᵀ𝕏)⁻¹𝕏ᵀY.
        </p>
        <p>Finally, P is idempotent and symmetric:</p>
        <MathBlock math={String.raw`P^2 = \mathbb X(\mathbb X^\top\mathbb X)^{-1}\underbrace{\mathbb X^\top\mathbb X(\mathbb X^\top\mathbb X)^{-1}}_{=I_p}\mathbb X^\top = P,\qquad \mathrm{tr}(P) = \mathrm{tr}\big((\mathbb X^\top\mathbb X)^{-1}\mathbb X^\top\mathbb X\big) = p.`} />
        <p>
          With p = 2 and a column of ones, the normal equations are exactly the two conditions Σε̂ᵢ = 0 and ΣXᵢε̂ᵢ = 0 from
          Worked Example 1.
        </p>
      </ExpandableReading>

      <div className={green}>
        <p>
          <strong>Key insight:</strong> least squares is geometry, not statistics. β̂ = (𝕏ᵀ𝕏)⁻¹𝕏ᵀY and the projection picture hold
          for <em>any</em> data. Probability enters only when we ask how far β̂ is from β* — which needs assumptions on the noise.
        </p>
      </div>

      {/* ══════════════ SECTION 5 ══════════════ */}
      <h2>The Gaussian Noise Model and Properties of the LSE</h2>

      <p>
        To make inference — confidence regions and tests — we need more assumptions on Y = 𝕏β* + ε. The{' '}
        <ConceptLink conceptId="gaussian-noise-model">Gaussian noise model</ConceptLink> assumes:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>the design matrix 𝕏 is <strong>deterministic</strong> and rank(𝕏) = p;</li>
        <li>the model is <strong>homoscedastic</strong>: ε₁, …, εₙ are i.i.d. (in particular, they all have the same variance);</li>
        <li>the noise vector is Gaussian, for some known or unknown σ² &gt; 0:</li>
      </ul>
      <MathBlock math={String.raw`\boldsymbol\varepsilon\sim\mathcal N_n(0,\sigma^2 I_n) \quad\Longrightarrow\quad \mathbf Y\sim\mathcal N_n(\mathbb X\boldsymbol\beta^*,\ \sigma^2 I_n).`} />
      <p>
        So Y is a <ConceptLink conceptId="multivariate-gaussian">multivariate Gaussian</ConceptLink> vector with mean 𝕏β* and
        independent coordinates. Under these assumptions the LSE has remarkably clean properties.
      </p>

      <h3>LSE = MLE</h3>
      <p>The log-likelihood of β (for fixed σ²) is</p>
      <MathBlock math={String.raw`\ell(\boldsymbol\beta) = -\frac n2\log(2\pi\sigma^2) - \frac{1}{2\sigma^2}\|\mathbf Y - \mathbb X\boldsymbol\beta\|_2^2,`} />
      <p>
        so maximizing it is the same as minimizing ‖Y − 𝕏β‖²: the LSE is the{' '}
        <ConceptLink conceptId="maximum-likelihood-estimator">maximum likelihood estimator</ConceptLink>. Least squares, which we
        motivated geometrically, is also optimal from the likelihood point of view when the noise is Gaussian.
      </p>

      <h3>Distribution, risk and prediction error</h3>
      <p>
        Since β̂ = (𝕏ᵀ𝕏)⁻¹𝕏ᵀY is a linear transformation of a Gaussian vector, it is Gaussian. Substituting Y = 𝕏β* + ε gives
        β̂ = β* + (𝕏ᵀ𝕏)⁻¹𝕏ᵀε, hence
      </p>
      <MathBlock math={String.raw`\hat{\boldsymbol\beta}\sim\mathcal N_p\big(\boldsymbol\beta^*,\ \sigma^2(\mathbb X^\top\mathbb X)^{-1}\big).`} />
      <p>
        β̂ is unbiased, and its <ConceptLink conceptId="covariance-matrix">covariance matrix</ConceptLink> is σ²(𝕏ᵀ𝕏)⁻¹: large when
        the noise is large or when the design gives little information (𝕏ᵀ𝕏 "small", e.g. covariates bunched together or
        nearly collinear). Summing the variances along the diagonal gives the{' '}
        <ConceptLink conceptId="quadratic-risk">quadratic risk</ConceptLink>:
      </p>
      <MathBlock math={String.raw`\mathbb E\big[\|\hat{\boldsymbol\beta} - \boldsymbol\beta^*\|_2^2\big] = \sigma^2\,\mathrm{tr}\big((\mathbb X^\top\mathbb X)^{-1}\big).`} />
      <p>The in-sample prediction error (the expected residual sum of squares) is</p>
      <MathBlock math={String.raw`\mathbb E\big[\|\mathbf Y - \mathbb X\hat{\boldsymbol\beta}\|_2^2\big] = \sigma^2(n-p),`} />
      <p>which immediately suggests the unbiased estimator of σ²:</p>
      <MathBlock math={String.raw`\hat\sigma^2 = \frac{\|\mathbf Y - \mathbb X\hat{\boldsymbol\beta}\|_2^2}{n-p} = \frac{1}{n-p}\sum_{i=1}^n\hat\varepsilon_i^2.`} />

      <div className={blue}>
        <p className="font-semibold mb-1">Theorem (distribution of σ̂²)</p>
        <MathBlock math={String.raw`(n-p)\frac{\hat\sigma^2}{\sigma^2}\sim\chi^2_{n-p}, \qquad \hat{\boldsymbol\beta}\ \perp\!\!\!\perp\ \hat\sigma^2.`} />
        <p>
          The first statement says the scaled residual sum of squares is{' '}
          <ConceptLink conceptId="chi-squared-distribution">chi-squared</ConceptLink> with n − p degrees of freedom; the second
          says β̂ and σ̂² are independent. Both follow from{' '}
          <ConceptLink conceptId="cochran-theorem">Cochran’s theorem</ConceptLink> — exactly as X̄ₙ and the sample variance were
          independent for a Gaussian sample.
        </p>
      </div>

      <ExpandableReading title="Why n − p? A projection argument">
        <p>
          The residual vector is ε̂ = (Iₙ − P)Y = (Iₙ − P)(𝕏β* + ε) = (Iₙ − P)ε, because P𝕏 = 𝕏. Now Iₙ − P is the orthogonal
          projection onto an (n − p)-dimensional subspace (its trace is n − p). Choose an orthonormal basis in which this
          projection keeps the last n − p coordinates; since ε ∼ N(0, σ²Iₙ) is rotation invariant, its coordinates in the new basis
          are still i.i.d. N(0, σ²). Then
        </p>
        <MathBlock math={String.raw`\|\hat{\boldsymbol\varepsilon}\|_2^2 = \|(I_n-P)\boldsymbol\varepsilon\|_2^2 = \sigma^2\,(Z_1^2+\cdots+Z_{n-p}^2),\qquad Z_k\overset{iid}{\sim}\mathcal N(0,1),`} />
        <p>
          which is σ² times a χ²ₙ₋ₚ, with mean σ²(n − p). Meanwhile β̂ − β* = (𝕏ᵀ𝕏)⁻¹𝕏ᵀε depends on ε only through Pε, the
          coordinates in the complementary p-dimensional subspace — independent of the residual coordinates. Each fitted parameter
          "uses up" one dimension, which is why we lose p degrees of freedom.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 6 ══════════════ */}
      <h2>Significance Tests for the Coefficients</h2>

      <p>
        Back to the question "does the number of clicks even depend on age?". In the linear model it becomes: is the j-th
        explanatory variable <em>significant</em> (1 ≤ j ≤ p)? We test
      </p>
      <MathBlock math={String.raw`H_0:\ \beta_j = 0 \qquad\text{vs.}\qquad H_1:\ \beta_j\neq 0.`} />
      <p>
        Let γⱼ be the j-th diagonal coefficient of (𝕏ᵀ𝕏)⁻¹ (γⱼ &gt; 0). From the distribution of β̂, β̂ⱼ ∼ N(βⱼ, σ²γⱼ). If σ² were
        known we would standardize and get a N(0, 1). Replacing σ² by σ̂² — independent of β̂ and with a scaled χ²ₙ₋ₚ
        distribution — produces a <ConceptLink conceptId="student-t-distribution">Student’s t</ConceptLink> pivot:
      </p>
      <MathBlock math={String.raw`\frac{\hat\beta_j - \beta_j}{\sqrt{\hat\sigma^2\gamma_j}}\sim t_{n-p}.`} />
      <p>
        This is the <ConceptLink conceptId="coefficient-significance-test">coefficient significance test</ConceptLink>. Define the
        test statistic
      </p>
      <MathBlock math={String.raw`T_n^{(j)} = \frac{\hat\beta_j}{\sqrt{\hat\sigma^2\gamma_j}}.`} />
      <p>The test with <strong>non-asymptotic</strong> level α ∈ (0, 1) has rejection region</p>
      <MathBlock math={String.raw`R_{j,\alpha} = \Big\{\,\big|T_n^{(j)}\big| > q_{\alpha/2}(t_{n-p})\Big\},`} />
      <p>
        where <MathBlock math={String.raw`q_{\alpha/2}(t_{n-p})`} inline /> is the (1 − α/2)-quantile of tₙ₋ₚ. It is the familiar{' '}
        <ConceptLink conceptId="t-test">t-test</ConceptLink> with n − p degrees of freedom. We can also compute{' '}
        <ConceptLink conceptId="p-value">p-values</ConceptLink>, <MathBlock math={String.raw`\mathbb P(|t_{n-p}| > |T_n^{(j)}|)`} inline />, and invert the pivot to get an exact{' '}
        <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink>:
      </p>
      <MathBlock math={String.raw`\beta_j\in\Big[\hat\beta_j - q_{\alpha/2}(t_{n-p})\sqrt{\hat\sigma^2\gamma_j},\ \ \hat\beta_j + q_{\alpha/2}(t_{n-p})\sqrt{\hat\sigma^2\gamma_j}\Big]\ \text{ with probability } 1-\alpha.`} />

      <div className={indigo}>
        <p className={indigoTitle}>Worked Example 2: Is the slope significant?</p>
        <p>Continue with the four points of Worked Example 1: β̂ = (â, b̂) = (1.1, 1.6), RSS = 0.2, n = 4, p = 2.</p>
        <p className="mt-2"><strong>Step 1 — design matrix and (𝕏ᵀ𝕏)⁻¹.</strong> Rows of 𝕏 are (1, xᵢ), so</p>
        <MathBlock math={String.raw`\mathbb X^\top\mathbb X = \begin{pmatrix} 4 & 6\\ 6 & 14\end{pmatrix},\quad \det = 56-36 = 20,\quad (\mathbb X^\top\mathbb X)^{-1} = \frac{1}{20}\begin{pmatrix} 14 & -6\\ -6 & 4\end{pmatrix}.`} />
        <p>So γ₁ = 14/20 = 0.7 (intercept) and γ₂ = 4/20 = 0.2 (slope).</p>
        <p className="mt-2"><strong>Step 2 — noise variance.</strong></p>
        <MathBlock math={String.raw`\hat\sigma^2 = \frac{0.2}{4-2} = 0.1.`} />
        <p className="mt-2"><strong>Step 3 — t statistics.</strong></p>
        <MathBlock math={String.raw`T^{(2)} = \frac{1.6}{\sqrt{0.1\times0.2}} = \frac{1.6}{0.1414} \approx 11.31,\qquad T^{(1)} = \frac{1.1}{\sqrt{0.1\times0.7}} = \frac{1.1}{0.2646}\approx 4.16.`} />
        <p className="mt-2">
          <strong>Step 4 — compare with t₂.</strong> The 97.5% quantile of t₂ is 4.303. The slope test rejects H₀: β₂ = 0 at level
          5% (11.31 &gt; 4.303). The intercept test does <em>not</em> reject H₀: β₁ = 0 (4.16 &lt; 4.303) — with only two degrees of
          freedom, the t quantile is large.
        </p>
        <p className="mt-2"><strong>Step 5 — 95% confidence interval for the slope.</strong></p>
        <MathBlock math={String.raw`1.6 \pm 4.303\times0.1414 = 1.6\pm0.609 = [0.991,\ 2.209].`} />
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> the interval excludes 0, consistent with rejecting H₀. Had we used the Gaussian quantile 1.96
          instead of 4.303 we would have badly overstated our confidence; the t correction matters most when n − p is small.
        </p>
      </div>

      <h3>Testing a group of variables: Bonferroni</h3>
      <p>
        Often we want to know whether a whole <strong>group</strong> of explanatory variables is significant. For a subset
        S ⊆ {'{'}1, …, p{'}'} we test
      </p>
      <MathBlock math={String.raw`H_0:\ \beta_j = 0\ \ \forall j\in S \qquad\text{vs.}\qquad H_1:\ \exists j\in S,\ \beta_j\neq0.`} />
      <p>
        Running k = |S| separate t-tests at level α and rejecting if any one of them rejects would inflate the{' '}
        <ConceptLink conceptId="type-1-error">Type I error</ConceptLink>: each test gets its own chance of a false alarm.{' '}
        <ConceptLink conceptId="bonferroni-correction">Bonferroni’s test</ConceptLink> fixes this by running each test at the
        stricter level α/k:
      </p>
      <MathBlock math={String.raw`R_{S,\alpha} = \bigcup_{j\in S} R_{j,\alpha/k}, \qquad k = |S|.`} />
      <p>This test has non-asymptotic level at most α, by the union bound:</p>
      <MathBlock math={String.raw`\mathbb P_{H_0}\big[R_{S,\alpha}\big]\ \le\ \sum_{j\in S}\mathbb P_{H_0}\big[R_{j,\alpha/k}\big]\ =\ k\cdot\frac{\alpha}{k}\ =\ \alpha.`} />
      <p>
        In Worked Example 2, testing H₀: β₁ = β₂ = 0 at α = 5% with Bonferroni means each test is at level 2.5%, i.e. we compare
        with the 98.75% quantile of t₂, which is about 6.205. The slope statistic 11.31 still exceeds it, so we reject the joint
        null.
      </p>

      <div className={amber}>
        <p>
          <strong>Pitfall — Bonferroni is conservative.</strong> The union bound ignores overlaps between the rejection events, so
          the true level is often well below α, and the test loses <ConceptLink conceptId="power-of-test">power</ConceptLink> as k
          grows. Its strength is that it needs no assumption about how the k statistics depend on each other (and the T⁽ʲ⁾ are
          correlated, since they share σ̂² and (𝕏ᵀ𝕏)⁻¹ is not diagonal in general).
        </p>
      </div>

      {/* ══════════════ SECTION 7 ══════════════ */}
      <h2>Remarks, Caveats and Ridge Regression</h2>

      <p>The slides close with three remarks that every user of regression should keep in mind.</p>
      <ul className="list-disc list-inside space-y-2">
        <li>
          <strong>Linear regression exhibits correlations, NOT causality.</strong> A significant b̂ in the ads data says that
          campaigns with larger budgets had more conversions, not that adding a dollar will cause more conversions — budget may be
          larger precisely for products that sell well anyway.
        </li>
        <li>
          <strong>Normality of the noise can be checked.</strong> All the exact t and χ² results rely on Gaussian noise. One can
          apply <ConceptLink conceptId="goodness-of-fit">goodness-of-fit</ConceptLink> tests (e.g.{' '}
          <ConceptLink conceptId="kolmogorov-lilliefors-test">Kolmogorov–Lilliefors</ConceptLink> or a{' '}
          <ConceptLink conceptId="qq-plot">QQ-plot</ConceptLink>) to the residuals ε̂ᵢ = Yᵢ − Xᵢᵀβ̂.
        </li>
        <li>
          <strong>Deterministic design.</strong> If 𝕏 is random, all the results above can be understood <em>conditionally on</em>{' '}
          𝕏, provided the noise is Gaussian conditionally on X.
        </li>
      </ul>

      <h3>When least squares struggles</h3>
      <p>
        The risk formula σ² tr((𝕏ᵀ𝕏)⁻¹) shows the weak spot of the LSE: if some columns of 𝕏 are nearly collinear, 𝕏ᵀ𝕏 has a tiny
        eigenvalue, its inverse has a huge one, and β̂ becomes wildly variable. If p &gt; n, rank(𝕏) &lt; p and 𝕏ᵀ𝕏 is not
        invertible at all. Recitation 9 introduces the classic remedy.
      </p>

      <ExpandableReading title="Ridge regression (Recitation 9)">
        <p>
          <ConceptLink conceptId="ridge-regression">Ridge regression</ConceptLink> adds a penalty on the size of the coefficients to
          the least-squares criterion, with a tuning parameter λ ≥ 0:
        </p>
        <MathBlock math={String.raw`\hat{\boldsymbol\beta}_\lambda = \operatorname*{argmin}_{\boldsymbol\beta\in\mathbb R^p}\ \|\mathbf Y - \mathbb X\boldsymbol\beta\|_2^2 + \lambda\|\boldsymbol\beta\|_2^2.`} />
        <p>The gradient is −2𝕏ᵀ(Y − 𝕏β) + 2λβ; setting it to zero gives the closed form</p>
        <MathBlock math={String.raw`\hat{\boldsymbol\beta}_\lambda = (\mathbb X^\top\mathbb X + \lambda I_p)^{-1}\mathbb X^\top\mathbf Y.`} />
        <p>
          For λ &gt; 0 the matrix 𝕏ᵀ𝕏 + λIₚ has all eigenvalues ≥ λ, so it is always invertible — ridge works even when p &gt; n or
          the covariates are collinear. λ = 0 recovers the LSE; λ → ∞ shrinks every coefficient to 0.
        </p>
        <p>
          <strong>Bias–variance trade-off.</strong> Under the Gaussian noise model,{' '}
          <MathBlock math={String.raw`\mathbb E[\hat{\boldsymbol\beta}_\lambda] = (\mathbb X^\top\mathbb X+\lambda I_p)^{-1}\mathbb X^\top\mathbb X\,\boldsymbol\beta^*\neq\boldsymbol\beta^*`} inline />,
          so ridge is <ConceptLink conceptId="bias">biased</ConceptLink>, but its covariance{' '}
          <MathBlock math={String.raw`\sigma^2(\mathbb X^\top\mathbb X+\lambda I)^{-1}\mathbb X^\top\mathbb X(\mathbb X^\top\mathbb X+\lambda I)^{-1}`} inline /> is
          smaller than σ²(𝕏ᵀ𝕏)⁻¹. For a well-chosen λ the reduction in variance outweighs the squared bias and the quadratic risk
          goes down. In practice λ is picked by cross-validation.
        </p>
        <p>
          <strong>Simple regression case.</strong> With centered data and an unpenalized intercept, the ridge slope is
          b̂_λ = Sₓᵧ/(Sₓₓ + λ), where Sₓᵧ = Σ(Xᵢ − X̄)(Yᵢ − Ȳ) and Sₓₓ = Σ(Xᵢ − X̄)². In Worked Example 1, Sₓᵧ = 8 and Sₓₓ = 5, so
          λ = 5 halves the slope: b̂₅ = 8/10 = 0.8 instead of 1.6. This is what the λ slider in the widget does.
        </p>
        <p>
          <strong>Bayesian reading.</strong> Ridge is the{' '}
          <ConceptLink conceptId="map-estimator">MAP estimator</ConceptLink> of β under the Gaussian noise model with prior
          β ∼ N(0, (σ²/λ) Iₚ): the log-posterior is −‖Y − 𝕏β‖²/(2σ²) − λ‖β‖²/(2σ²) + const. A stronger prior (larger λ) means
          more shrinkage toward 0.
        </p>
        <p className="text-sm">
          Note that the coefficient t-tests of this chapter are designed for the unpenalized LSE; they do not carry over directly to
          ridge estimates, and in practice one usually standardizes the covariates before applying a common penalty λ.
        </p>
      </ExpandableReading>

      <DecisionScenario
        title="Interpreting a regression report"
        scenario="A colleague regresses weekly conversions on ad spend and campaign duration (n = 40, p = 3 with intercept). The output shows β̂_spend = 0.042 with T = 3.1, and β̂_duration = 0.80 with T = 1.4. She concludes: 'Duration has a bigger coefficient, so it matters more — and spend causes conversions.' What is the best response?"
        options={[
          {
            label: 'Agree: the coefficient for duration is about 20 times larger, so it is the more important variable.',
            feedback: 'It is natural to read size as importance, but coefficients depend on units (dollars vs. days). The t statistic, which divides by the standard error, is what measures evidence: duration’s |T| = 1.4 is below the t₃₇ 97.5% quantile (≈ 2.03), so we cannot even reject β_duration = 0 at 5%.',
            isCorrect: false,
          },
          {
            label: 'Spend is significant (|T| = 3.1 > q ≈ 2.03 for t₃₇) while duration is not at 5%; but the regression shows an association, not that spending causes conversions.',
            feedback: 'Exactly. Compare each |T⁽ʲ⁾| with the (1 − α/2)-quantile of tₙ₋ₚ = t₃₇, not raw coefficient sizes. And linear regression exhibits correlations, not causality: budgets may be larger for products that would sell anyway. Checking the residuals for normality would also be wise before trusting the exact t-test.',
            isCorrect: true,
          },
          {
            label: 'Neither variable can be assessed because n = 40 is too small for the CLT to apply.',
            feedback: 'A reasonable worry in earlier chapters, where tests were asymptotic. Under the Gaussian noise model the coefficient t-test is exact for any n > p, so n = 40 is fine — what we should check is whether the Gaussian assumption on the residuals is plausible.',
            isCorrect: false,
          },
        ]}
      />

      <KeyTakeaways
        items={[
          'The regression function f(x) = IE[Y | X = x] is a partial summary of the conditional density h(y|x); linear regression approximates it by a + bx, with b* = cov(X,Y)/var(X) and a* = IE[Y] − b*IE[X].',
          'The least-squares estimator β̂ = (𝕏ᵀ𝕏)⁻¹𝕏ᵀY (in 1D: b̂ = (mean(XY) − X̄Ȳ)/(mean(X²) − X̄²), â = Ȳ − b̂X̄) makes 𝕏β̂ = PY the orthogonal projection of Y onto the columns of 𝕏; residuals are orthogonal to every column.',
          'Under the Gaussian noise model, LSE = MLE, β̂ ∼ Nₚ(β*, σ²(𝕏ᵀ𝕏)⁻¹), σ̂² = RSS/(n − p) is unbiased, (n − p)σ̂²/σ² ∼ χ²ₙ₋ₚ and β̂ ⊥ σ̂².',
          'Test H₀: βⱼ = 0 with T = β̂ⱼ/√(σ̂²γⱼ) against the (1 − α/2)-quantile of tₙ₋ₚ; for a group of k coefficients use Bonferroni (each at α/k) to keep the overall level ≤ α.',
          'Regression shows association, not causation; check residual normality with goodness-of-fit tools, and use ridge (𝕏ᵀ𝕏 + λI)⁻¹𝕏ᵀY when 𝕏ᵀ𝕏 is ill-conditioned.',
          'Next chapter: when Y is binary or a count, a Gaussian linear model no longer fits — generalized linear models keep the linear predictor Xᵀβ but connect it to IE[Y | X] through a link function.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-3">
        <li>
          Show that the noise ε = Y − (a* + b*X) of the theoretical linear regression satisfies IE[ε] = 0 and cov(X, ε) = 0. Give an
          example where cov(X, ε) = 0 but IE[ε | X] is not zero.
        </li>
        <li>
          Derive b̂ = (mean(XY) − X̄Ȳ)/(mean(X²) − X̄²) from the sum of squared errors, and compute (â, b̂) for the points (0, 2), (1, 2),
          (2, 5), (3, 7).
        </li>
        <li>
          Prove that P = 𝕏(𝕏ᵀ𝕏)⁻¹𝕏ᵀ is symmetric, idempotent and has trace p. What is the dimension of the space in which the
          residual vector lives?
        </li>
        <li>
          Under the Gaussian noise model, compute IE[β̂] and Cov(β̂). Why is β̂ − β* independent of σ̂²?
        </li>
        <li>
          With n = 30 and p = 4, you obtain β̂₃ = 0.9, σ̂² = 2 and γ₃ = 0.05. Compute T⁽³⁾, decide whether to reject H₀: β₃ = 0 at
          level 5% (q ≈ 2.056 for t₂₆), and give a 95% confidence interval for β₃.
        </li>
        <li>
          You test 10 coefficients simultaneously at overall level 5% with Bonferroni. At what level is each individual test run, and
          why can the actual overall Type I error be strictly smaller than 5%? How does the ridge estimator change as λ increases
          from 0 to ∞?
        </li>
      </ol>

      <QuizSection chapterId="ch10" />
    </ChapterLayout>
  )
}
