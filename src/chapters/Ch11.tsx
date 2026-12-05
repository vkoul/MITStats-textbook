import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { GLMLinkExplorerWidget } from '../components/widgets/GLMLinkExplorerWidget'
import { chapters } from '../data/chapters'

const meta = chapters[10]

const blueBox = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 text-blue-800 dark:text-blue-200'
const greenBox = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-green-800 dark:text-green-200'
const amberBox = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-amber-800 dark:text-amber-200'
const indigoBox = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'
const th = 'px-3 py-2 text-left'
const td = 'px-3 py-2'

export default function Ch11() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Lectures 21–22 · Recitation 10`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Name the two components of a linear model and explain how a GLM relaxes each of them</li>
          <li>Recognize a distribution as an exponential family and put it in canonical form (θ, b, φ, c)</li>
          <li>Read the mean and variance of Y directly off the cumulant function: E(Y) = b′(θ), var(Y) = φb″(θ)</li>
          <li>Choose a link function for binary, count and positive responses, and derive the canonical link g = (b′)⁻¹</li>
          <li>Write the GLM log-likelihood, explain why it is strictly concave under the canonical link, and run an IRLS step</li>
          <li>Test hypotheses on logistic-regression coefficients with the Wald test and the likelihood ratio test</li>
        </ul>
      </div>

      {/* ══════════════ SECTION 1 ══════════════ */}
      <h2>From Linear Models to Generalized Linear Models</h2>

      <p>
        In Chapter 10 we studied the Gaussian <ConceptLink conceptId="linear-regression">linear model</ConceptLink>. It makes two
        assumptions at once. Given the covariates, the response is Gaussian,
      </p>
      <MathBlock math={String.raw`Y \mid X = x \sim \mathcal N\big(\mu(x), \sigma^2 I\big),`} />
      <p>and its mean — the <ConceptLink conceptId="regression-function">regression function</ConceptLink> — is linear in the parameters:</p>
      <MathBlock math={String.raw`\mathbb E(Y \mid X = x) = \mu(x) = x^\top\beta.`} />
      <p>(Throughout this chapter we drop boldface for vectors.) Let's give those two assumptions names, because they are exactly what we are about to relax:</p>
      <ol className="list-decimal list-inside space-y-1">
        <li><strong>Random component:</strong> the response Y is continuous and Y | X = x is Gaussian with mean μ(x).</li>
        <li><strong>Regression function:</strong> μ(x) = xᵀβ, a linear function of x.</li>
      </ol>

      <h3>Kyphosis: when the response is binary</h3>
      <p>
        The Kyphosis data consist of measurements on 81 children following corrective spinal surgery. The response Y indicates
        the presence (1) or absence (0) of a postoperative deformity. There are three covariates: X⁽¹⁾, the age of the child in
        months; X⁽²⁾, the number of vertebrae involved in the operation; and X⁽³⁾, the start of the range of vertebrae involved.
        As usual we add an intercept and write
      </p>
      <MathBlock math={String.raw`X = \big(1, X^{(1)}, X^{(2)}, X^{(3)}\big)^\top \in \mathbb R^4.`} />
      <p>
        Since Y is binary there is no choice for the random component: Y | X = x is Bernoulli, with expected value
        μ(x) = E[Y | X = x] ∈ (0, 1). But now we cannot write μ(x) = xᵀβ, because the right-hand side ranges through all of ℝ.
        What we need is an invertible function f with f(xᵀβ) ∈ (0, 1). Equivalently, we need an invertible g = f⁻¹ that takes
        a probability and stretches it onto the whole real line.
      </p>

      <h3>The generalization</h3>
      <p>
        A <ConceptLink conceptId="generalized-linear-model">generalized linear model</ConceptLink> (GLM) generalizes normal linear
        regression in exactly these two directions:
      </p>
      <ol className="list-decimal list-inside space-y-1">
        <li><strong>Random component:</strong> Y | X = x ∼ some distribution (e.g. Bernoulli, exponential, Poisson).</li>
        <li><strong>Regression function:</strong> <MathBlock inline math={String.raw`g\big(\mu(x)\big) = x^\top\beta`} />, where g is called the{' '}
          <ConceptLink conceptId="link-function">link function</ConceptLink> and μ(x) = E(Y | X = x) is still the regression function.</li>
      </ol>
      <p>
        In words: we keep a linear predictor xᵀβ, but we no longer insist that it equals the mean. It equals a <em>transformed</em> mean.
      </p>

      <div className={blueBox}>
        <p>
          Context: GLMs were introduced by Nelder and Wedderburn in 1972 to unify models that had been developed separately —
          linear regression, logistic and probit models for dose–response studies, and log-linear models for counts. One
          theory (exponential families plus a link) and one algorithm (IRLS) fit all of them.
        </p>
      </div>

      <h3>Predator and prey</h3>
      <p>
        Here is a second example where the linear mean is wrong for a different reason. Let Y be the number of prey (mice) a
        predator (a hawk) catches per day, given a number X of prey in its hunting territory. Y is a count, and the variance of
        the capture rate is known to be approximately equal to its expectation, so a natural random component is
        Y | X = x ∼ Poiss(μ(x)) with μ(x) = E[Y | X = x]. For the regression function, ecology suggests a saturating curve:
      </p>
      <MathBlock math={String.raw`\mu(x) = \frac{m x}{h + x}, \qquad \text{for some unknown } m, h > 0,`} />
      <p>
        where m is the maximum expected number of daily prey the predator can cope with, and h is the number of prey such that
        μ(h) = m/2. With m = h = 10 the curve rises steeply and then flattens towards 10: more mice help, but a hawk can only
        eat so many. Obviously μ(x) is not linear in x (μ(x) = β₀ + β₁x is ruled out). But with the <strong>reciprocal link</strong>{' '}
        g(μ) = 1/μ the right-hand side becomes linear in the parameters:
      </p>
      <MathBlock math={String.raw`g\big(\mu(x)\big) = \frac{1}{\mu(x)} = \frac{h + x}{m x} = \frac1m + \frac hm\cdot\frac1x = \beta_0 + \beta_1\frac1x.`} />
      <p>
        So β₀ = 1/m and β₁ = h/m, with covariate 1/x. For m = h = 10 we get β₀ = 0.1 and β₁ = 1; at x = 10 the linear predictor is
        0.1 + 1·(1/10) = 0.2, so μ(10) = 1/0.2 = 5 = m/2, as promised. "Linear" in GLM always means linear in β — the covariates
        may be transformed however we like.
      </p>

      {/* ══════════════ SECTION 2 ══════════════ */}
      <h2>Exponential Families</h2>

      <p>
        To make "some distribution" precise, GLMs restrict the random component to a large but very well-behaved class. A family
        of distributions {'{'}P<sub>θ</sub> : θ ∈ Θ{'}'}, Θ ⊂ ℝᵏ, is a k-parameter{' '}
        <ConceptLink conceptId="exponential-family">exponential family</ConceptLink> on ℝ<sup>q</sup> if there exist real-valued
        functions η₁, …, η<sub>k</sub> and B of θ, and T₁, …, T<sub>k</sub> and h of y ∈ ℝ<sup>q</sup>, such that the density (pmf or pdf) of P<sub>θ</sub> can be written
      </p>
      <MathBlock math={String.raw`f_\theta(y) = \exp\Big[\sum_{i=1}^k \eta_i(\theta)T_i(y) - B(\theta)\Big]h(y) = \exp\big(\eta(\theta)^\top T(y) - B(\theta)\big)h(y).`} />
      <p>
        Read it as: the parameter and the data interact <em>only</em> through the inner product η(θ)ᵀT(y). Everything that
        depends on θ alone sits in the normalizer B(θ), and everything that depends on y alone sits in h(y). This structure is
        what makes likelihoods of exponential families so pleasant — the log-likelihood is linear in T(y).
      </p>

      <h3>The Normal distribution</h3>
      <p>Consider Y ∼ 𝒩(μ, σ²) with θ = (μ, σ²). Expanding the square in the exponent gives</p>
      <MathBlock math={String.raw`f_\theta(y) = \exp\Big(\frac{\mu}{\sigma^2}y - \frac{1}{2\sigma^2}y^2 - \frac{\mu^2}{2\sigma^2}\Big)\frac{1}{\sigma\sqrt{2\pi}},`} />
      <p>which is a two-parameter exponential family with</p>
      <MathBlock math={String.raw`\eta_1 = \frac{\mu}{\sigma^2},\ \ \eta_2 = -\frac{1}{2\sigma^2},\ \ T_1(y) = y,\ \ T_2(y) = y^2,\ \ B(\theta) = \frac{\mu^2}{2\sigma^2} + \log(\sigma\sqrt{2\pi}),\ \ h(y) = 1.`} />
      <p>When σ² is known, it becomes a one-parameter exponential family on ℝ, with the y² term absorbed into h:</p>
      <MathBlock math={String.raw`\eta = \frac{\mu}{\sigma^2},\quad T(y) = y,\quad B(\theta) = \frac{\mu^2}{2\sigma^2},\quad h(y) = \frac{e^{-y^2/(2\sigma^2)}}{\sigma\sqrt{2\pi}}.`} />

      <h3>A zoo of examples</h3>
      <p>The following form <strong>discrete</strong> exponential families, with pmf</p>
      <ul className="list-disc list-inside space-y-1">
        <li>Bernoulli(p): <MathBlock inline math={String.raw`p^y(1-p)^{1-y},\ y\in\{0,1\}`} /></li>
        <li>Poisson(λ): <MathBlock inline math={String.raw`\frac{\lambda^y}{y!}e^{-\lambda},\ y = 0, 1, \ldots`} /></li>
      </ul>
      <p>and these form <strong>continuous</strong> exponential families, with pdf</p>
      <ul className="list-disc list-inside space-y-1">
        <li>Gamma(a, b), a the shape and b the scale: <MathBlock inline math={String.raw`\frac{1}{\Gamma(a)b^a}y^{a-1}e^{-y/b}`} />;
          reparametrized by its mean μ = ab it reads <MathBlock inline math={String.raw`\frac{1}{\Gamma(a)}\Big(\frac a\mu\Big)^a y^{a-1}e^{-ay/\mu}`} /></li>
        <li>Inverse Gamma(α, β): <MathBlock inline math={String.raw`\frac{\beta^\alpha}{\Gamma(\alpha)}y^{-\alpha-1}e^{-\beta/y}`} /></li>
        <li>Inverse Gaussian(μ, σ²): <MathBlock inline math={String.raw`\sqrt{\frac{\sigma^2}{2\pi y^3}}\,e^{-\frac{\sigma^2(y-\mu)^2}{2\mu^2 y}}`} /></li>
      </ul>
      <p>Others include the χ², Beta, Binomial and Negative Binomial distributions.</p>

      <div className={amberBox}>
        <p className="font-medium">
          Pitfall: the exponential family is <em>not</em> the same thing as the exponential distribution. The family is a
          structural property of a density (it can be written as exp(η(θ)ᵀT(y) − B(θ))h(y)). The exponential distribution happens
          to be one member — a Gamma with shape a = 1 — but so are Bernoulli and Poisson.
        </p>
      </div>

      {/* ══════════════ SECTION 3 ══════════════ */}
      <h2>The Canonical Exponential Family</h2>

      <p>
        For GLMs we only need one-parameter families (k = 1, y ∈ ℝ), and it pays to write them in a standard shape. The{' '}
        <ConceptLink conceptId="canonical-exponential-family">canonical exponential family</ConceptLink> has density
      </p>
      <MathBlock math={String.raw`f_\theta(y) = \exp\Big(\frac{y\theta - b(\theta)}{\phi} + c(y,\phi)\Big)`} />
      <p>for some <em>known</em> functions b(·) and c(·, ·). Equivalently, f<sub>θ</sub>(y) = exp((yθ − b(θ))/φ)·h(y) with h(y) = e<sup>c(y, φ)</sup>.</p>
      <ul className="list-disc list-inside space-y-1">
        <li>If φ is known, this is a one-parameter exponential family with θ being the <strong>canonical parameter</strong>.</li>
        <li>If φ is unknown, this may or may not be a two-parameter exponential family.</li>
        <li>φ is called the <ConceptLink conceptId="dispersion-parameter">dispersion parameter</ConceptLink>.</li>
        <li>In this class we always assume that φ is known.</li>
      </ul>

      <h3>Normal distribution, again</h3>
      <p>With known variance σ², the Normal density can be rearranged as</p>
      <MathBlock math={String.raw`f_\theta(y) = \frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(y-\mu)^2}{2\sigma^2}} = \exp\Big\{\frac{y\mu - \frac12\mu^2}{\sigma^2} - \frac12\Big(\frac{y^2}{\sigma^2} + \log(2\pi\sigma^2)\Big)\Big\},`} />
      <p>so we read off</p>
      <MathBlock math={String.raw`\theta = \mu,\quad \phi = \sigma^2,\quad b(\theta) = \frac{\theta^2}{2},\quad c(y,\phi) = -\frac12\Big(\frac{y^2}{\phi} + \log(2\pi\phi)\Big).`} />

      <h3>The three families we will use most</h3>
      <div className="overflow-x-auto my-4">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr><th className={th}></th><th className={th}>Normal</th><th className={th}>Poisson</th><th className={th}>Bernoulli</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr><td className={td}>Notation</td><td className={td}><MathBlock inline math={String.raw`\mathcal N(\mu,\sigma^2)`} /></td><td className={td}><MathBlock inline math={String.raw`\mathcal P(\mu)`} /></td><td className={td}><MathBlock inline math={String.raw`\mathcal B(p)`} /></td></tr>
            <tr><td className={td}>Range of y</td><td className={td}><MathBlock inline math={String.raw`(-\infty,\infty)`} /></td><td className={td}><MathBlock inline math={String.raw`[0,\infty)`} /></td><td className={td}><MathBlock inline math={String.raw`\{0,1\}`} /></td></tr>
            <tr><td className={td}>φ</td><td className={td}><MathBlock inline math={String.raw`\sigma^2`} /></td><td className={td}>1</td><td className={td}>1</td></tr>
            <tr><td className={td}>b(θ)</td><td className={td}><MathBlock inline math={String.raw`\theta^2/2`} /></td><td className={td}><MathBlock inline math={String.raw`e^\theta`} /></td><td className={td}><MathBlock inline math={String.raw`\log(1+e^\theta)`} /></td></tr>
            <tr><td className={td}>c(y, φ)</td><td className={td}><MathBlock inline math={String.raw`-\tfrac12\big(\tfrac{y^2}{\phi}+\log(2\pi\phi)\big)`} /></td><td className={td}><MathBlock inline math={String.raw`-\log y!`} /></td><td className={td}>0</td></tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">(The slide's table prints the Poisson range as [0, −∞); it means the non-negative integers.)</p>

      {/* ══════════════ SECTION 4 ══════════════ */}
      <h2>Mean and Variance from b(θ)</h2>

      <p>
        The function b(θ) is far more than a normalizing constant: it encodes the mean and the variance of Y. Let
        ℓ(θ) = log f<sub>θ</sub>(Y) denote the <ConceptLink conceptId="log-likelihood">log-likelihood</ConceptLink> of a single
        observation. Two identities hold for any regular model (they are the facts behind{' '}
        <ConceptLink conceptId="fisher-information">Fisher information</ConceptLink> in Chapter 6):
      </p>
      <MathBlock math={String.raw`\textbf{First identity:}\quad \mathbb E\Big(\frac{\partial\ell}{\partial\theta}\Big) = 0, \qquad \textbf{Second identity:}\quad \mathbb E\Big(\frac{\partial^2\ell}{\partial\theta^2}\Big) + \mathbb E\Big(\frac{\partial\ell}{\partial\theta}\Big)^2 = 0.`} />
      <p>The second one is just the statement that the two expressions for Fisher information agree: E[(∂ℓ/∂θ)²] = −E[∂²ℓ/∂θ²].</p>

      <h3>The mean</h3>
      <p>For the canonical family,</p>
      <MathBlock math={String.raw`\ell(\theta) = \frac{Y\theta - b(\theta)}{\phi} + c(Y;\phi) \quad\Longrightarrow\quad \frac{\partial\ell}{\partial\theta} = \frac{Y - b'(\theta)}{\phi}.`} />
      <p>Taking expectations and using the first identity,</p>
      <MathBlock math={String.raw`0 = \mathbb E\Big(\frac{\partial\ell}{\partial\theta}\Big) = \frac{\mathbb E(Y) - b'(\theta)}{\phi} \quad\Longrightarrow\quad \boxed{\mathbb E(Y) = b'(\theta).}`} />

      <h3>The variance</h3>
      <p>Differentiating once more, ∂²ℓ/∂θ² = −b″(θ)/φ, so</p>
      <MathBlock math={String.raw`\frac{\partial^2\ell}{\partial\theta^2} + \Big(\frac{\partial\ell}{\partial\theta}\Big)^2 = -\frac{b''(\theta)}{\phi} + \Big(\frac{Y - b'(\theta)}{\phi}\Big)^2,`} />
      <p>and from the previous result (Y − b′(θ))/φ = (Y − E(Y))/φ. Together with the second identity this yields</p>
      <MathBlock math={String.raw`0 = -\frac{b''(\theta)}{\phi} + \frac{\operatorname{var}(Y)}{\phi^2} \quad\Longrightarrow\quad \boxed{\operatorname{var}(Y) = \phi\, b''(\theta).}`} />
      <p>
        That is why we call b the <ConceptLink conceptId="cumulant-generating-function">cumulant function</ConceptLink>: its first
        derivative is the mean and its second derivative (times φ) is the variance. Since a variance is positive, b″ &gt; 0 —
        b is strictly convex.
      </p>

      <h3>Example: the Poisson distribution</h3>
      <p>Consider a Poisson likelihood:</p>
      <MathBlock math={String.raw`f(y) = \frac{\mu^y}{y!}e^{-\mu} = \exp\big(y\log\mu - \mu - \log(y!)\big).`} />
      <p>Matching with the canonical form,</p>
      <MathBlock math={String.raw`\theta = \log\mu,\qquad b(\theta) = e^\theta,\qquad \phi = 1,\qquad c(y,\phi) = -\log(y!).`} />
      <p>
        So μ = e<sup>θ</sup>, b′(θ) = e<sup>θ</sup> = μ and b″(θ) = e<sup>θ</sup> = μ: E(Y) = μ and var(Y) = μ·1 = μ. The famous
        "Poisson mean equals variance" drops out of two derivatives.
      </p>

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Bernoulli in canonical form, with p = 0.2</p>
        <p><strong>Step 1 — Rewrite the pmf.</strong> For y ∈ {'{'}0, 1{'}'},</p>
        <MathBlock math={String.raw`p^y(1-p)^{1-y} = \exp\big(y\log p + (1-y)\log(1-p)\big) = \exp\Big(y\log\frac{p}{1-p} + \log(1-p)\Big).`} />
        <p><strong>Step 2 — Read off θ, φ, c.</strong> θ = log(p/(1 − p)), φ = 1, c = 0, and b(θ) = −log(1 − p). Since p = e<sup>θ</sup>/(1 + e<sup>θ</sup>), 1 − p = 1/(1 + e<sup>θ</sup>), so</p>
        <MathBlock math={String.raw`b(\theta) = -\log(1-p) = \log(1+e^\theta).`} />
        <p><strong>Step 3 — Plug in p = 0.2.</strong></p>
        <MathBlock math={String.raw`\theta = \log\frac{0.2}{0.8} = \log 0.25 \approx -1.386, \qquad b(\theta) = \log(1 + 0.25) = \log 1.25 \approx 0.223.`} />
        <p><strong>Step 4 — Recover the mean.</strong> e<sup>θ</sup> = 0.25, so</p>
        <MathBlock math={String.raw`b'(\theta) = \frac{e^\theta}{1+e^\theta} = \frac{0.25}{1.25} = 0.2 = p. \;\checkmark`} />
        <p><strong>Step 5 — Recover the variance.</strong></p>
        <MathBlock math={String.raw`b''(\theta) = \frac{e^\theta}{(1+e^\theta)^2} = \frac{0.25}{1.5625} = 0.16 = 0.2\times0.8 = p(1-p). \;\checkmark`} />
        <p className="mt-2 text-sm text-indigo-800 dark:text-indigo-200">
          Takeaway: once a family is in canonical form you never need to compute a sum or integral to get the mean and
          variance — two derivatives of b do it. Notice also that the canonical parameter of the Bernoulli is the log-odds; this
          will become the logit link.
        </p>
      </div>

      <ExpandableReading title="Why b is called the cumulant function: the moment generating function">
        <p>
          Let's compute the moment generating function of Y directly. For t small enough,
        </p>
        <MathBlock math={String.raw`\mathbb E[e^{tY}] = \int \exp\Big(\frac{y(\theta + t\phi) - b(\theta)}{\phi} + c(y,\phi)\Big)dy = \exp\Big(\frac{b(\theta+t\phi) - b(\theta)}{\phi}\Big)\underbrace{\int f_{\theta+t\phi}(y)\,dy}_{=1}.`} />
        <p>So the cumulant generating function (log of the MGF) is</p>
        <MathBlock math={String.raw`K(t) = \log\mathbb E[e^{tY}] = \frac{b(\theta+t\phi) - b(\theta)}{\phi}.`} />
        <p>
          Its derivatives at t = 0 are the cumulants: K′(0) = b′(θ) is the mean, K″(0) = φ b″(θ) is the variance, and in
          general the r-th cumulant is φ<sup>r−1</sup>b<sup>(r)</sup>(θ). The likelihood-identity derivation in the main text and
          this MGF derivation are two routes to the same result. (For discrete Y, replace the integral by a sum.)
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 5 ══════════════ */}
      <h2>Link Functions</h2>

      <p>
        Back to regression. β is the parameter of interest, and it needs to appear somehow in the likelihood function so that we
        can use maximum likelihood. A <ConceptLink conceptId="link-function">link function</ConceptLink> g relates the linear
        predictor Xᵀβ to the mean parameter μ:
      </p>
      <MathBlock math={String.raw`X^\top\beta = g(\mu) = g\big(\mu(X)\big).`} />
      <p>g is required to be monotone increasing and differentiable, so it can be inverted:</p>
      <MathBlock math={String.raw`\mu = g^{-1}(X^\top\beta).`} />
      <p>The job of g is to map the set of <em>possible means</em> onto ℝ. Some standard choices:</p>
      <ul className="list-disc list-inside space-y-2">
        <li><strong>Linear model:</strong> g(·) = identity.</li>
        <li><strong>Poisson data</strong>, Y | X ∼ Poisson(μ(X)): μ(X) &gt; 0, so a link for count data should map (0, +∞) to ℝ.
          The <strong>log link</strong>, log(μ(X)) = Xᵀβ, is the natural one.</li>
        <li><strong>Bernoulli/Binomial data:</strong> 0 &lt; μ &lt; 1, so g should map (0, 1) to ℝ. Two classic choices:
          <ol className="list-decimal list-inside ml-6 mt-1 space-y-1">
            <li>logit: <MathBlock inline math={String.raw`\log\Big(\frac{\mu(X)}{1-\mu(X)}\Big) = X^\top\beta`} /></li>
            <li>probit: <MathBlock inline math={String.raw`\Phi^{-1}\big(\mu(X)\big) = X^\top\beta`} />, where Φ(·) is the normal cdf.</li>
          </ol>
          The logit link is the natural choice (we'll see why in the next section).
        </li>
      </ul>

      <h3>Logit versus probit</h3>
      <p>
        It helps to look at both the link g and its inverse f = g⁻¹, the curve that actually turns the linear predictor into a
        probability. For the logit, <MathBlock inline math={String.raw`g_1(x) = \log\frac{x}{1-x}`} /> with inverse{' '}
        <MathBlock inline math={String.raw`f_1(x) = \frac{e^x}{1+e^x}`} />. For the probit, g₂(x) = Φ⁻¹(x) with inverse f₂(x) = Φ(x),
        the Gaussian CDF. Both inverse links are S-shaped and pass through (0, 0.5); the probit curve is steeper in the middle
        and has much thinner tails, reaching 0 and 1 almost by x = ±3, while the logistic curve approaches them slowly. On the
        link scale, logit(0.99) ≈ 4.6 while Φ⁻¹(0.99) ≈ 2.3.
      </p>

      <GLMLinkExplorerWidget />

      <div className={greenBox}>
        <p className="font-medium">
          Key insight: whatever β you choose, g⁻¹(xᵀβ) is automatically a legal mean — a probability for the Bernoulli, a positive
          rate for the Poisson. The link moves the constraint off the parameters and into the model, which is why we can keep
          β ∈ ℝᵖ completely unconstrained.
        </p>
      </div>

      <DecisionScenario
        title="Modelling emergency-room visits"
        scenario="A hospital wants to model the number of asthma-related emergency visits per day (0, 1, 2, …, rarely above 15) as a function of air-pollution level and temperature. A colleague proposes ordinary least squares on the raw counts. What would you recommend?"
        options={[
          {
            label: 'A Poisson GLM with the log link: log μ(x) = xᵀβ',
            feedback: 'Recommended. Counts suggest a Poisson random component, and the log link guarantees a positive mean for every β. It is also the canonical link for the Poisson, so with a full-rank design the log-likelihood is strictly concave and the MLE, if it exists, is unique; IRLS typically finds it in a few iterations. Coefficients read multiplicatively: e^(β_j) is the ratio of expected counts between days that differ by one unit in x_j with the other covariates fixed (an association, not necessarily a causal effect). Do check whether the variance really is close to the mean.',
            isCorrect: true,
          },
          {
            label: 'Ordinary least squares on the counts, as proposed',
            feedback: 'It is an understandable first instinct, and least squares does estimate a linear mean. But the fitted mean xᵀβ̂ can go negative at low pollution levels, the Gaussian constant-variance assumption is wrong for counts whose variance grows with the mean, and the resulting standard errors and tests are unreliable.',
            isCorrect: false,
          },
          {
            label: 'Logistic regression on whether the day had any visit',
            feedback: 'This is a valid model for a different question, so it is not a silly choice. But collapsing counts to "any visit vs. none" throws away most of the information — a day with 12 visits counts the same as a day with 1 — and the hospital wants the number of visits, not its presence.',
            isCorrect: false,
          },
        ]}
      />

      {/* ══════════════ SECTION 6 ══════════════ */}
      <h2>The Canonical Link</h2>

      <p>
        Among all possible links, one is singled out by the exponential family itself. The function g that links the mean μ to
        the canonical parameter θ is called the <ConceptLink conceptId="canonical-link">canonical link</ConceptLink>:
      </p>
      <MathBlock math={String.raw`g(\mu) = \theta.`} />
      <p>Since μ = b′(θ), the canonical link is given by</p>
      <MathBlock math={String.raw`g(\mu) = (b')^{-1}(\mu).`} />
      <p>
        If φ &gt; 0, the canonical link function is <strong>strictly increasing</strong>. Why? Follow the chain:
        g is strictly increasing ⇔ g⁻¹ = b′ is strictly increasing ⇔ (g⁻¹)′ = b″ &gt; 0 ⇔ var(Y) = φb″(θ) &gt; 0, which holds
        whenever φ &gt; 0 and Y is not degenerate. So the requirement that a link be monotone is automatically satisfied.
      </p>

      <h3>Example: the Bernoulli distribution</h3>
      <p>We checked above that b(θ) = log(1 + e<sup>θ</sup>). Hence we solve</p>
      <MathBlock math={String.raw`b'(\theta) = \frac{\exp(\theta)}{1+\exp(\theta)} = \mu \quad\Longleftrightarrow\quad \theta = \log\Big(\frac{\mu}{1-\mu}\Big).`} />
      <p>The canonical link for the Bernoulli distribution is the <strong>logit link</strong>. That is the precise sense in which logit is "the natural choice".</p>

      <h3>Other examples</h3>
      <div className="overflow-x-auto my-4">
        <table className="min-w-full text-sm border border-gray-200 dark:border-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr><th className={th}></th><th className={th}>b(θ)</th><th className={th}>g(μ)</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            <tr><td className={td}>Normal</td><td className={td}><MathBlock inline math={String.raw`\theta^2/2`} /></td><td className={td}><MathBlock inline math={String.raw`\mu`} /></td></tr>
            <tr><td className={td}>Poisson</td><td className={td}><MathBlock inline math={String.raw`\exp(\theta)`} /></td><td className={td}><MathBlock inline math={String.raw`\log\mu`} /></td></tr>
            <tr><td className={td}>Bernoulli</td><td className={td}><MathBlock inline math={String.raw`\log(1+e^\theta)`} /></td><td className={td}><MathBlock inline math={String.raw`\log\frac{\mu}{1-\mu}`} /></td></tr>
            <tr><td className={td}>Gamma</td><td className={td}><MathBlock inline math={String.raw`-\log(-\theta)`} /></td><td className={td}><MathBlock inline math={String.raw`-\frac1\mu`} /></td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Verifying each row is a good exercise: compute b′, set it equal to μ and solve for θ. For the Gamma, b′(θ) = −1/θ = μ
        gives θ = −1/μ. (The sign makes the canonical link increasing; in practice people often use the inverse link 1/μ or the
        log link for Gamma responses.)
      </p>

      <ExpandableReading title="Do we have to use the canonical link?">
        <p>
          No. The link is a modelling choice; the canonical one is mathematically convenient, not mandatory. Probit regression,
          the hawk model's reciprocal link with Poisson counts, or a log link for Gamma data are all legitimate GLMs. What you
          gain with the canonical link:
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>θᵢ = Xᵢᵀβ exactly, so the log-likelihood simplifies and is always concave, and strictly concave when the design 𝕏 has full rank (next section).</li>
          <li>The score equations become Σ(Yᵢ − μᵢ)Xᵢ = 0 — "residuals orthogonal to the covariates", just like least squares.
            In particular, with an intercept the fitted means sum to the observed total.</li>
          <li>Newton's method and Fisher scoring coincide, so IRLS is exactly Newton–Raphson.</li>
        </ul>
        <p className="mt-2">
          What you might lose: interpretability or fit. If subject-matter knowledge says the mean saturates like mx/(h + x), the
          reciprocal link is the right one even though the Poisson's canonical link is the log. Choose the link for the science,
          and enjoy the canonical conveniences when they come for free.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 7 ══════════════ */}
      <h2>Maximum Likelihood for GLMs</h2>

      <h3>Model and notation</h3>
      <p>
        Let (Xᵢ, Yᵢ) ∈ ℝᵖ × ℝ, i = 1, …, n, be independent random pairs such that the conditional distribution of Yᵢ given
        Xᵢ = xᵢ has density in the canonical exponential family:
      </p>
      <MathBlock math={String.raw`f_{\theta_i}(y_i) = \exp\Big\{\frac{y_i\theta_i - b(\theta_i)}{\phi} + c(y_i,\phi)\Big\}.`} />
      <p>
        Collect the data as 𝐘 = (Y₁, …, Yₙ)ᵀ and 𝕏 = (X₁, …, Xₙ)ᵀ ∈ ℝ<sup>n×p</sup>, the{' '}
        <ConceptLink conceptId="design-matrix">design matrix</ConceptLink> whose rows are the Xᵢᵀ. The mean μᵢ = E[Yᵢ | Xᵢ] is related to the canonical parameter via μᵢ = b′(θᵢ),
        and μᵢ depends linearly on the covariates through the link: g(μᵢ) = Xᵢᵀβ.
      </p>

      <h3>Back to β</h3>
      <p>Given a link g, θ and β are related by</p>
      <MathBlock math={String.raw`\theta_i = (b')^{-1}(\mu_i) = (b')^{-1}\big(g^{-1}(X_i^\top\beta)\big) \equiv h(X_i^\top\beta), \qquad h = (b')^{-1}\circ g^{-1} = (g\circ b')^{-1}.`} />
      <p>Remark: if g is the canonical link, g = (b′)⁻¹, then h is the identity: θᵢ = Xᵢᵀβ.</p>

      <h3>The log-likelihood</h3>
      <p>Up to a constant term (the c(Yᵢ, φ) do not involve β), the log-likelihood is</p>
      <MathBlock math={String.raw`\ell_n(\mathbf Y,\mathbb X,\beta) = \sum_i \frac{Y_i\theta_i - b(\theta_i)}{\phi} = \sum_i \frac{Y_i\,h(X_i^\top\beta) - b\big(h(X_i^\top\beta)\big)}{\phi}.`} />
      <p>When we use the <strong>canonical</strong> link function, we obtain the simpler expression</p>
      <MathBlock math={String.raw`\ell_n(\mathbf Y,\mathbb X,\beta) = \sum_i \frac{Y_iX_i^\top\beta - b(X_i^\top\beta)}{\phi}.`} />
      <p>For logistic regression (b(θ) = log(1 + e<sup>θ</sup>), φ = 1) this is <MathBlock inline math={String.raw`\sum_i \big[Y_iX_i^\top\beta - \log(1+e^{X_i^\top\beta})\big]`} />; for Poisson regression it is <MathBlock inline math={String.raw`\sum_i \big[Y_iX_i^\top\beta - e^{X_i^\top\beta}\big]`} />.</p>

      <h3>Strict concavity</h3>
      <p>
        The first term YᵢXᵢᵀβ is linear in β, so only −b(Xᵢᵀβ) curves. Its <ConceptLink conceptId="hessian-matrix">Hessian</ConceptLink> gives
      </p>
      <MathBlock math={String.raw`-\nabla^2_\beta\,\ell_n = \frac1\phi\sum_{i=1}^n b''(X_i^\top\beta)\,X_iX_i^\top, \qquad -x^\top\nabla^2_\beta\ell_n\, x = \frac1\phi\sum_{i=1}^n b''(X_i^\top\beta)\,(x^\top X_i)^2 .`} />
      <p>
        Every b″ is positive (it is a variance divided by φ), so the quadratic form is ≥ 0, and it is strictly positive for x ≠ 0
        as long as no nonzero x is orthogonal to all the Xᵢ, i.e. rank(𝕏) = p. Hence the log-likelihood is strictly{' '}
        <ConceptLink conceptId="concave-function">concave</ConceptLink> using the canonical link when φ &gt; 0 and rank(𝕏) = p.
        As a consequence the <ConceptLink conceptId="maximum-likelihood-estimator">maximum likelihood estimator</ConceptLink> is
        unique (when it exists). On the other hand, if another parameterization is used, the likelihood may not be strictly
        concave, leading to several local maxima.
      </p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-sm text-amber-900 dark:text-amber-100">
        <p className="font-semibold mb-2">Four different questions — do not merge them</p>
        <ol className="list-decimal list-inside space-y-1">
          <li><strong>Concavity.</strong> With the canonical link, ℓₙ is concave in β for <em>any</em> data, because b″ &gt; 0.</li>
          <li><strong>Strict concavity.</strong> Only when rank(𝕏) = p. A covariate that is constant, or an exact linear combination of others, leaves a flat direction and β is not identifiable.</li>
          <li><strong>Existence.</strong> Strict concavity gives <em>at most one</em> maximizer; it does not give one. The supremum can be approached only as ‖β‖ → ∞. Logistic regression with perfectly separated classes is the classic case (see the pitfall below). Poisson regression has its own version: with x = (0, 0, 1, 1) and counts y = (2, 3, 0, 0), every count in the x = 1 group is zero, the fitted mean there wants to be exactly 0, and ℓₙ keeps increasing as β₁ → −∞.</li>
          <li><strong>Numerical convergence.</strong> Newton's method (IRLS) is not guaranteed to converge from every starting point even for a strictly concave ℓₙ: a full step can overshoot, so careful software halves the step until ℓₙ increases. And software that stops because its steps got small may still print "converged" when the MLE does not exist — statsmodels does exactly this for both examples above, reporting coefficients like β₁ ≈ −21 for the Poisson data.</li>
        </ol>
        <p className="mt-2">
          Practical diagnostics: check that ℓₙ increased at every iteration and the gradient is near zero; look for very large |β̂ⱼ|
          or standard errors, fitted probabilities of 0 or 1 (or Poisson means near 0), a large iteration count, and rank or
          separation warnings. The widget below reports when IRLS fails to find a finite MLE instead of showing a fake one.
        </p>
      </div>

      <h3>Computing the MLE: IRLS</h3>
      <p>
        <strong>Maximum likelihood for Bernoulli Y with the logit link is called <ConceptLink conceptId="logistic-regression">logistic regression</ConceptLink>.</strong>{' '}
        Maximum likelihood for Poisson Y with the log link is <ConceptLink conceptId="poisson-regression">Poisson regression</ConceptLink>.
        In general there is no closed form for the MLE, and we have to use optimization algorithms (gradient ascent, Newton's
        method). Setting the gradient to zero, the canonical-link score equations are
      </p>
      <MathBlock math={String.raw`\nabla_\beta\,\ell_n = \frac1\phi\sum_{i=1}^n \big(Y_i - b'(X_i^\top\beta)\big)X_i = \frac1\phi\,\mathbb X^\top(\mathbf Y - \mu) = 0,`} />
      <p>
        nonlinear in β because μ depends on β. Newton's method updates β ← β − (∇²ℓₙ)⁻¹∇ℓₙ. Writing W = diag(b″(Xᵢᵀβ)), this is
        β ← β + (𝕏ᵀW𝕏)⁻¹𝕏ᵀ(𝐘 − μ), which can be rearranged as a weighted least squares solve:
      </p>
      <MathBlock math={String.raw`\beta^{(t+1)} = (\mathbb X^\top W\mathbb X)^{-1}\mathbb X^\top W z, \qquad z_i = X_i^\top\beta^{(t)} + \frac{Y_i - \mu_i}{b''(X_i^\top\beta^{(t)})}.`} />
      <p>
        Because the weights W and the "working responses" z change every iteration, the algorithm is called{' '}
        <ConceptLink conceptId="iteratively-reweighted-least-squares">iteratively reweighted least squares</ConceptLink> (IRLS).
        For a general link the same recipe (Fisher scoring) uses wᵢ = (dμᵢ/dηᵢ)²/V(μᵢ) and zᵢ = ηᵢ + (Yᵢ − μᵢ)/(dμᵢ/dηᵢ),
        where ηᵢ = Xᵢᵀβ and V(μ) is the variance as a function of the mean; this is what the widget's "Jump to MLE" button runs.
      </p>

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: one IRLS step for logistic regression</p>
        <p>
          Four observations, intercept plus one covariate: x = (0, 1, 2, 3), y = (0, 1, 0, 1). So the rows of 𝕏 are (1, 0), (1, 1),
          (1, 2), (1, 3). Start at β⁽⁰⁾ = (0, 0).
        </p>
        <p className="mt-2"><strong>Step 1 — Means and weights.</strong> Every ηᵢ = 0, so μᵢ = e⁰/(1 + e⁰) = 0.5 and wᵢ = μᵢ(1 − μᵢ) = 0.25.</p>
        <p className="mt-2"><strong>Step 2 — Gradient.</strong> Residuals Yᵢ − μᵢ = (−0.5, 0.5, −0.5, 0.5).</p>
        <MathBlock math={String.raw`\mathbb X^\top(\mathbf Y-\mu) = \begin{pmatrix} -0.5+0.5-0.5+0.5 \\ 0(-0.5)+1(0.5)+2(-0.5)+3(0.5) \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}.`} />
        <p><strong>Step 3 — Weighted Gram matrix.</strong> Σ1 = 4, Σxᵢ = 6, Σxᵢ² = 0 + 1 + 4 + 9 = 14, so</p>
        <MathBlock math={String.raw`\mathbb X^\top W\mathbb X = 0.25\begin{pmatrix} 4 & 6\\ 6 & 14\end{pmatrix} = \begin{pmatrix} 1 & 1.5\\ 1.5 & 3.5\end{pmatrix}, \quad \det = 3.5 - 2.25 = 1.25,`} />
        <MathBlock math={String.raw`(\mathbb X^\top W\mathbb X)^{-1} = \frac{1}{1.25}\begin{pmatrix} 3.5 & -1.5\\ -1.5 & 1\end{pmatrix} = \begin{pmatrix} 2.8 & -1.2\\ -1.2 & 0.8\end{pmatrix}.`} />
        <p><strong>Step 4 — Newton/IRLS update.</strong></p>
        <MathBlock math={String.raw`\beta^{(1)} = \beta^{(0)} + \begin{pmatrix} 2.8 & -1.2\\ -1.2 & 0.8\end{pmatrix}\begin{pmatrix} 0 \\ 1\end{pmatrix} = \begin{pmatrix} -1.2 \\ 0.8\end{pmatrix}.`} />
        <p><strong>Step 5 — Did the likelihood go up?</strong> At β⁽⁰⁾: ℓ = 4·(−log 2) ≈ −2.773. At β⁽¹⁾ the linear predictors are (−1.2, −0.4, 0.4, 1.2) and</p>
        <MathBlock math={String.raw`\ell = \underbrace{(-0.4 + 1.2)}_{\sum Y_i\eta_i} - \underbrace{(0.263 + 0.513 + 0.913 + 1.463)}_{\sum\log(1+e^{\eta_i})} \approx 0.8 - 3.153 = -2.353.`} />
        <p className="mt-2 text-sm text-indigo-800 dark:text-indigo-200">
          Takeaway: a single step already captures almost all of the improvement. Two more iterations converge to the MLE
          β̂ ≈ (−1.362, 0.908) with ℓₙ(β̂) ≈ −2.347. Here the classes overlap (x = 1 has y = 1 but x = 2 has y = 0), so a finite MLE
          exists; the design has rank 2, so strict concavity makes it unique; and we confirm numerical convergence by checking that
          ℓₙ stopped increasing and the score is ≈ 0.
        </p>
      </div>

      <ExpandableReading title="Pitfall: perfect separation and MLEs that do not exist">
        <p>
          Strict concavity guarantees that there is <em>at most one</em> maximizer, not that one exists. Suppose instead the data
          were x = (0, 1, 2), y = (0, 0, 1): every y = 1 has a larger x than every y = 0, so a threshold at x = 1.5 separates
          the classes perfectly. Then pushing β₁ → ∞ (with β₀ = −1.5 β₁) sends every fitted probability towards the observed label
          and the log-likelihood increases towards 0 without ever reaching it. There is no finite MLE.
        </p>
        <p className="mt-2">
          In practice IRLS diverges, coefficients and standard errors blow up, and software prints a warning about fitted
          probabilities of 0 or 1 — though it may still report "converged" once the steps become tiny, so read the warnings and
          the size of the coefficients, not just the convergence flag. Quasi-separation (a threshold that separates the classes
          except for ties exactly at the threshold) causes the same problem for some coefficients. Remedies include penalization (ridge-style shrinkage, as in Chapter 10), Bayesian priors, or
          simply recognizing that the covariate predicts the outcome perfectly in your sample.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 8 ══════════════ */}
      <h2>Testing Coefficients in Logistic Regression</h2>

      <p>
        The final message of the lecture is that the{' '}
        <ConceptLink conceptId="mle-asymptotic-normality">asymptotic normality of the MLE</ConceptLink> also applies to GLMs. With
        the canonical link the Fisher information of β is the negative Hessian above, which does not depend on 𝐘:
      </p>
      <MathBlock math={String.raw`I_n(\beta) = \frac1\phi\sum_{i=1}^n b''(X_i^\top\beta)\,X_iX_i^\top = \frac1\phi\,\mathbb X^\top W\mathbb X, \qquad \hat\beta \overset{\text{approx}}{\sim} \mathcal N_p\big(\beta,\ I_n(\beta)^{-1}\big).`} />
      <p>
        For logistic regression, b″(Xᵢᵀβ) = μᵢ(1 − μᵢ). Plugging in β̂ gives the estimated covariance matrix, and the standard
        error of β̂ⱼ is the square root of its j-th diagonal entry. This is all we need for the two tests of Chapter 7, which
        Recitation 10 applies to logistic regression.
      </p>

      <h3>Wald test</h3>
      <p>
        To test H₀: βⱼ = 0 against H₁: βⱼ ≠ 0, the <ConceptLink conceptId="wald-test">Wald test</ConceptLink> uses
      </p>
      <MathBlock math={String.raw`T_n = \frac{\hat\beta_j}{\sqrt{\big(I_n(\hat\beta)^{-1}\big)_{jj}}} \xrightarrow[H_0]{(d)} \mathcal N(0,1), \qquad \text{reject if } |T_n| > q_{\alpha/2}.`} />
      <p>
        Equivalently T<sub>n</sub>² is compared with a χ²₁ quantile. For several coefficients at once, H₀: β<sub>S</sub> = 0 with |S| = q,
        use the quadratic form β̂<sub>S</sub>ᵀ[(I<sub>n</sub>(β̂)⁻¹)<sub>SS</sub>]⁻¹β̂<sub>S</sub>, approximately{' '}
        <ConceptLink conceptId="chi-squared-distribution">χ²<sub>q</sub></ConceptLink> under H₀.
      </p>

      <h3>Likelihood ratio test</h3>
      <p>
        The <ConceptLink conceptId="likelihood-ratio-test">likelihood ratio test</ConceptLink> fits two nested models: the full
        model (MLE β̂) and the constrained model with β<sub>S</sub> = 0 (MLE β̂<sup>c</sup>). Then
      </p>
      <MathBlock math={String.raw`T_n = 2\big(\ell_n(\hat\beta) - \ell_n(\hat\beta^{c})\big) \xrightarrow[H_0]{(d)} \chi^2_q.`} />
      <p>
        In GLM software, 2(ℓ of the saturated model − ℓₙ(β̂)) is called the <em>deviance</em>, and this LRT is reported as a
        difference in deviances between the two models.
      </p>

      <h3>Back to the four-point example</h3>
      <p>
        At the MLE β̂ = (−1.362, 0.908) of the worked example, inverting 𝕏ᵀŴ𝕏 gives standard errors ≈ 1.975 for the intercept and
        ≈ 1.085 for the slope. The Wald statistic for H₀: β₁ = 0 is 0.908/1.085 ≈ 0.84, well below 1.96. For the LRT, the
        intercept-only model fits p̂ = 2/4 = 0.5 with ℓ = 4 log 0.5 ≈ −2.773, so T<sub>n</sub> = 2(−2.347 + 2.773) ≈ 0.85 &lt; 3.84 = q<sub>0.05</sub>(χ²₁).
        Both tests agree: no evidence that x matters — unsurprising with four observations whose labels alternate.
      </p>

      <div className={amberBox}>
        <p className="font-medium">
          Caution: both tests are asymptotic. With n = 4 the χ² and normal approximations are not to be trusted; the example is
          for arithmetic only. Wald and LRT agree for large n, but in small or nearly separated samples the Wald test can behave
          badly (huge standard errors make |Tₙ| small even when the effect is strong), and the LRT is usually preferred.
        </p>
      </div>

      <ExpandableReading title="Interpreting logistic coefficients as odds ratios">
        <p>
          Under the logit link, log(μ/(1 − μ)) = xᵀβ. The quantity μ/(1 − μ) is the <em>odds</em> of Y = 1. Increasing xⱼ by one
          unit, holding the other covariates fixed, adds βⱼ to the log-odds — that is, multiplies the odds by e<sup>βⱼ</sup>.
        </p>
        <p className="mt-2">
          In the Kyphosis study, a coefficient of 0.4 on the number of vertebrae involved would mean that, among children with
          the same age and starting vertebra, the odds of a postoperative deformity are e<sup>0.4</sup> ≈ 1.49 times higher for each
          additional vertebra involved. With observational data this is an association; it is a causal effect only if the model
          includes every confounder. A Wald confidence interval for βⱼ,
          β̂ⱼ ± 1.96·SE, maps to an interval for the odds ratio by exponentiating both ends. Note the effect on the probability
          itself is not constant: it is largest near μ = 0.5, where the logistic curve is steepest (slope βⱼ·μ(1 − μ)).
        </p>
      </ExpandableReading>

      <KeyTakeaways
        items={[
          'A GLM keeps the linear predictor xᵀβ but (1) lets Y | X follow any exponential-family distribution and (2) links it to the mean through g(μ(x)) = xᵀβ.',
          'Put the response family in canonical form exp((yθ − b(θ))/φ + c(y, φ)); then E(Y) = b′(θ) and var(Y) = φb″(θ) — no sums or integrals required.',
          'Choose the link so that g⁻¹ maps ℝ into the set of valid means: log for counts, logit or probit for probabilities, identity for Gaussian responses.',
          'The canonical link g = (b′)⁻¹ makes θᵢ = Xᵢᵀβ, so the log-likelihood Σ(YᵢXᵢᵀβ − b(Xᵢᵀβ))/φ is strictly concave when rank(𝕏) = p; fit it with IRLS (Newton’s method).',
          'β̂ is asymptotically normal with covariance I(β)⁻¹ = φ(𝕏ᵀW𝕏)⁻¹, so Wald and likelihood ratio tests work exactly as in Chapter 7 — watch out for small samples and separation.',
          'Next, in Chapter 12, we leave the response variable behind and study the covariates themselves: principal component analysis finds the directions in which a cloud of X’s varies most.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-3">
        <li>Write the Gamma(a, b) density, reparametrized by its mean μ = ab with a known, in canonical form. Identify θ, φ and b(θ), and use them to compute E(Y) and var(Y).</li>
        <li>Show that the canonical link of the Normal family with known σ² is the identity, and conclude that the Gaussian linear model of Chapter 10 is a GLM with canonical link. What is IRLS doing in that case?</li>
        <li>For Poisson regression with the canonical log link, write the log-likelihood, its gradient and its Hessian. Why is the MLE unique (when it exists) when rank(𝕏) = p? Construct a small data set for which it does not exist.</li>
        <li>In the hawk–mice model with Poisson counts and the reciprocal link, find h = (b′)⁻¹ ∘ g⁻¹. Is it the identity? What does that imply for concavity of the log-likelihood?</li>
        <li>Explain why the probit link Φ⁻¹(μ) is a valid link for Bernoulli data but not the canonical one. Sketch how logit and probit fits of the same data might differ in the tails.</li>
        <li>A logistic regression on the Kyphosis data gives β̂ for Age of 0.011 with standard error 0.006. Carry out the Wald test of H₀: β_Age = 0 at level 5%, compute an approximate p-value, and give a 95% confidence interval for the odds ratio per month of age.</li>
      </ol>

      <QuizSection chapterId="ch11" />
    </ChapterLayout>
  )
}
