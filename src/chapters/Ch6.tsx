import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { RobustMEstimatorWidget } from '../components/widgets/RobustMEstimatorWidget'
import { chapters } from '../data/chapters'

const meta = chapters[5]

const blueBox = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 text-blue-900 dark:text-blue-100'
const amberBox = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-amber-900 dark:text-amber-100'
const greenBox = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-green-900 dark:text-green-100'
const indigoBox = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'
const indigoTitle = 'font-semibold text-indigo-800 dark:text-indigo-200 mb-3'

export default function Ch6() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Lectures 10–12`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Compute covariances and covariance matrices, and explain why zero covariance does not imply independence</li>
          <li>State the multivariate CLT and use the multivariate Delta method to get asymptotic covariance matrices</li>
          <li>Compute the Fisher information of a model in two ways and interpret it as curvature</li>
          <li>State the conditions under which the MLE is asymptotically normal with covariance I(θ*)⁻¹</li>
          <li>Build method-of-moments estimators and derive their asymptotic variance</li>
          <li>Define M-estimators via a loss function and apply the J⁻¹KJ⁻¹ sandwich formula</li>
          <li>Compare the mean, median and Huber estimators on efficiency versus robustness</li>
        </ul>
      </div>

      {/* ══════════════ SECTION 1 ══════════════ */}
      <h2>Covariance: When Parameters Come in Groups</h2>

      <p>
        In Chapter 5 we built the <ConceptLink conceptId="maximum-likelihood-estimator">maximum likelihood estimator</ConceptLink> and
        saw that it is often <ConceptLink conceptId="consistency">consistent</ConceptLink>. The natural next question is the same
        one we asked about the sample mean back in Chapter 2: <em>how about <ConceptLink conceptId="asymptotic-normality">asymptotic normality</ConceptLink>?</em> How
        big are its fluctuations, and what shape do they have?
      </p>
      <p>
        There is a wrinkle. Many models have more than one parameter. For a Gaussian model we estimate both a mean and a
        variance, so our estimator is a vector, for instance <MathBlock inline math={String.raw`\hat\theta=(\bar X_n,\hat S_n)^\top`} />.
        When <MathBlock inline math={String.raw`\theta\in\mathbb R^d`} /> with <MathBlock inline math="d\ge 2" />, the coordinates of
        the estimator are in general <strong>not independent</strong>: for exponential or Poisson data, for instance, an unusually
        large sample mean tends to come with an unusually large variance estimate (Gaussian data are the special case where{' '}
        <MathBlock inline math={String.raw`\bar X_n`} /> and <MathBlock inline math={String.raw`\hat S_n`} /> happen to be independent). To describe fluctuations of vectors we need a way to measure how two random
        quantities move together. That is the job of <ConceptLink conceptId="covariance">covariance</ConceptLink>.
      </p>

      <MathBlock display math={String.raw`\begin{aligned}\mathrm{Cov}(X,Y)&:=\mathbb E\big[(X-\mathbb E[X])(Y-\mathbb E[Y])\big]\\&=\mathbb E[X\cdot Y]-\mathbb E[X]\,\mathbb E[Y]\\&=\mathbb E\big[X\cdot(Y-\mathbb E[Y])\big]=\mathbb E\big[(X-\mathbb E[X])\cdot Y\big].\end{aligned}`} />

      <p>
        In words: covariance is the average product of the two deviations from the mean. If X tends to be above its mean
        when Y is above its mean, the products are mostly positive and so is the covariance. The last two forms say that you
        only need to centre <em>one</em> of the two variables — handy in calculations. A few properties follow immediately:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li><MathBlock inline math={String.raw`\mathrm{Cov}(X,X)=\mathrm{Var}(X)`} /> — covariance generalises variance;</li>
        <li><MathBlock inline math={String.raw`\mathrm{Cov}(X,Y)=\mathrm{Cov}(Y,X)`} /> — it is symmetric;</li>
        <li>if X and Y are independent, then <MathBlock inline math={String.raw`\mathrm{Cov}(X,Y)=0`} />, since <MathBlock inline math={String.raw`\mathbb E[XY]=\mathbb E[X]\mathbb E[Y]`} />.</li>
      </ul>

      <div className={amberBox}>
        <p className="font-semibold mb-1">Pitfall: the converse is false</p>
        <p>
          Zero covariance does <strong>not</strong> imply independence — except when <MathBlock inline math={String.raw`(X,Y)^\top`} /> is
          a <strong>Gaussian vector</strong>, meaning <MathBlock inline math={String.raw`\alpha X+\beta Y`} /> is Gaussian for every
          <MathBlock inline math={String.raw`(\alpha,\beta)\in\mathbb R^2\setminus\{(0,0)\}`} />. Having each coordinate Gaussian is not enough.
        </p>
      </div>

      <p>
        Here is the classic counterexample from the lecture. Take <MathBlock inline math={String.raw`X\sim\mathcal N(0,1)`} /> and,
        independently, <MathBlock inline math={String.raw`B\sim\mathrm{Ber}(1/2)`} />. Set <MathBlock inline math="R=2B-1" />, a
        <em> Rademacher</em> sign that equals ±1 with probability 1/2 each, and let <MathBlock inline math="Y=R\cdot X" />. By symmetry
        of the Gaussian, <MathBlock inline math={String.raw`Y\sim\mathcal N(0,1)`} /> too. Its covariance with X is
      </p>
      <MathBlock display math={String.raw`\mathrm{Cov}(X,Y)=\mathbb E[RX^2]=\mathbb E[R]\,\mathbb E[X^2]=0\cdot 1=0.`} />
      <p>
        Yet X and Y are clearly dependent: <MathBlock inline math="|X|=|Y|" /> always, so knowing X tells you Y up to a sign.
        And <MathBlock inline math="(X,Y)" /> is not a Gaussian vector: taking <MathBlock inline math={String.raw`\alpha=\beta=1`} />,
      </p>
      <MathBlock display math={String.raw`X+Y=\begin{cases}2X & \text{with prob. } 1/2\\ 0 & \text{with prob. } 1/2\end{cases}`} />
      <p>
        (conditionally on X), which has an atom at 0 and therefore cannot be Gaussian. Covariance only sees <em>linear</em> association;
        here the dependence is entirely in the sign.
      </p>

      {/* ══════════════ SECTION 2 ══════════════ */}
      <h2>Covariance Matrices and Gaussian Vectors</h2>

      <h3>The covariance matrix</h3>
      <p>
        For a random vector <MathBlock inline math={String.raw`X=(X^{(1)},\dots,X^{(d)})^\top\in\mathbb R^d`} /> we collect all pairwise
        covariances in one object, the <ConceptLink conceptId="covariance-matrix">covariance matrix</ConceptLink>:
      </p>
      <MathBlock display math={String.raw`\Sigma=\mathbf{Cov}(X)=\mathbb E\Big[\big(X-\mathbb E(X)\big)\big(X-\mathbb E(X)\big)^\top\Big].`} />
      <p>
        The outer product of a d-vector with itself is a <MathBlock inline math="d\times d" /> matrix, so Σ is <MathBlock inline math="d\times d" />.
        Its entry in row i, column j is
      </p>
      <MathBlock display math={String.raw`\Sigma_{ij}=\mathbb E\Big[\big(X^{(i)}-\mathbb E(X^{(i)})\big)\big(X^{(j)}-\mathbb E(X^{(j)})\big)\Big]=\mathrm{Cov}\big(X^{(i)},X^{(j)}\big),`} />
      <p>
        and in particular on the diagonal <MathBlock inline math={String.raw`\Sigma_{ii}=\mathrm{Cov}(X^{(i)},X^{(i)})=\mathrm{Var}(X^{(i)})`} />.
        Recall that for a scalar, <MathBlock inline math={String.raw`\mathrm{Var}(aX+b)=a^2\,\mathrm{Var}(X)`} />. The matrix version, for
        <MathBlock inline math={String.raw`X\in\mathbb R^d`} /> and matrices (or vectors) A, B of compatible sizes, is
      </p>
      <MathBlock display math={String.raw`\mathrm{Cov}(AX+B)=\mathrm{Cov}(AX)=A\,\mathrm{Cov}(X)\,A^\top=A\Sigma A^\top.`} />
      <p>
        Shifting by B does nothing to the spread, and the "square" of A becomes the sandwich <MathBlock inline math={String.raw`A\,\cdot\,A^\top`} />.
      </p>

      <div className={greenBox}>
        <p className="font-semibold mb-1">Quick check</p>
        <p>
          If <MathBlock inline math={String.raw`\Sigma=\begin{pmatrix}2&1\\1&3\end{pmatrix}`} /> and <MathBlock inline math="A=(1\ \ 1)" />, then
          <MathBlock inline math={String.raw`\mathrm{Var}(X^{(1)}+X^{(2)})=A\Sigma A^\top=2+1+1+3=7`} /> — the familiar
          <MathBlock inline math={String.raw`\mathrm{Var}+\mathrm{Var}+2\,\mathrm{Cov}`} />.
        </p>
      </div>

      <h3>The multivariate Gaussian distribution</h3>
      <p>
        If <MathBlock inline math={String.raw`(X,Y)^\top`} /> is a Gaussian vector, its density depends on just five numbers:
        <MathBlock inline math={String.raw`\mathbb E[X],\ \mathrm{Var}(X),\ \mathbb E[Y],\ \mathrm{Var}(Y)`} /> and <MathBlock inline math={String.raw`\mathrm{Cov}(X,Y)`} />.
        More generally, a Gaussian vector <MathBlock inline math={String.raw`X\in\mathbb R^d`} /> (one for which <MathBlock inline math={String.raw`\alpha^\top X`} /> is
        Gaussian for every <MathBlock inline math={String.raw`\alpha\ne 0`} />) is completely determined by its mean
        <MathBlock inline math={String.raw`\mathbb E[X]=\mu\in\mathbb R^d`} /> and covariance matrix Σ. We write
        <MathBlock inline math={String.raw`X\sim\mathcal N_d(\mu,\Sigma)`} />; this is the <ConceptLink conceptId="multivariate-gaussian">multivariate Gaussian</ConceptLink>.
        When Σ is invertible it has density over <MathBlock inline math={String.raw`\mathbb R^d`} />
      </p>
      <MathBlock display math={String.raw`f(x)=f(x^{(1)},\dots,x^{(d)})=\frac{1}{\sqrt{(2\pi)^d\det(\Sigma)}}\exp\!\Big(-\frac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\Big).`} />
      <p>
        Read it as the one-dimensional bell curve with <MathBlock inline math={String.raw`(x-\mu)^2/\sigma^2`} /> replaced by the
        quadratic form <MathBlock inline math={String.raw`(x-\mu)^\top\Sigma^{-1}(x-\mu)`} />: the level sets are ellipses whose axes
        and widths are set by Σ.
      </p>

      {/* ══════════════ SECTION 3 ══════════════ */}
      <h2>The Multivariate CLT and Delta Method</h2>

      <p>
        The <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink> generalises directly to averages of random vectors
        (or, equivalently, vectors of averages). Let <MathBlock inline math={String.raw`X_1,\dots,X_n\in\mathbb R^d`} /> be independent
        copies of a random vector X with <MathBlock inline math={String.raw`\mathbb E[X]=\mu`} /> and <MathBlock inline math={String.raw`\mathrm{Cov}(X)=\Sigma`} />.
        The <ConceptLink conceptId="multivariate-clt">multivariate CLT</ConceptLink> says
      </p>
      <MathBlock display math={String.raw`\sqrt n\,(\bar X_n-\mu)\xrightarrow[n\to\infty]{(d)}\mathcal N_d(0,\Sigma),\qquad\text{equivalently}\qquad \sqrt n\,\Sigma^{-1/2}(\bar X_n-\mu)\xrightarrow[n\to\infty]{(d)}\mathcal N_d(0,I_d),`} />
      <p className="text-sm text-gray-600 dark:text-gray-400">
        (This needs finite second moments, so that Σ exists; the second form also needs Σ to be invertible.)
      </p>
      <p>
        where <MathBlock inline math="I_d" /> is the d × d identity. The second form "whitens" the fluctuations: after multiplying by
        <MathBlock inline math={String.raw`\Sigma^{-1/2}`} /> the d coordinates become asymptotically independent standard normals.
        Notice what is new compared to running d separate CLTs: the limit also captures the <em>correlations</em> between coordinates.
      </p>

      <h3>The multivariate Delta method</h3>
      <p>
        Often we don't care about the vector of averages itself but about a smooth function of it. The
        <ConceptLink conceptId="multivariate-delta-method"> multivariate Delta method</ConceptLink> extends the scalar
        <ConceptLink conceptId="delta-method"> Delta method</ConceptLink> of Chapter 3. Let <MathBlock inline math={String.raw`(T_n)_{n\ge1}`} /> be
        random vectors in <MathBlock inline math={String.raw`\mathbb R^d`} /> with
      </p>
      <MathBlock display math={String.raw`\sqrt n\,(T_n-\theta)\xrightarrow[n\to\infty]{(d)}\mathcal N_d(0,\Sigma)`} />
      <p>
        for some <MathBlock inline math={String.raw`\theta\in\mathbb R^d`} /> and covariance <MathBlock inline math={String.raw`\Sigma\in\mathbb R^{d\times d}`} />.
        Let <MathBlock inline math={String.raw`g:\mathbb R^d\to\mathbb R^k`} /> (<MathBlock inline math="k\ge1" />) be continuously differentiable at θ. Then
      </p>
      <MathBlock display math={String.raw`\sqrt n\,\big(g(T_n)-g(\theta)\big)\xrightarrow[n\to\infty]{(d)}\mathcal N_k\big(0,\ \nabla g(\theta)^\top\,\Sigma\,\nabla g(\theta)\big),\qquad \nabla g(\theta)=\frac{\partial g}{\partial\theta}(\theta)=\Big(\frac{\partial g_j}{\partial\theta_i}\Big)_{\substack{1\le i\le d\\1\le j\le k}}\in\mathbb R^{d\times k}.`} />
      <p>
        This is exactly the <MathBlock inline math={String.raw`A\Sigma A^\top`} /> rule from the previous section with
        <MathBlock inline math={String.raw`A=\nabla g(\theta)^\top`} />: near θ, g behaves like the linear map given by its Jacobian, and
        linear maps transform covariance matrices by sandwiching. With d = k = 1 it collapses to
        <MathBlock inline math={String.raw`g'(\theta)^2\sigma^2`} />.
      </p>

      <div className={amberBox}>
        <p className="font-semibold mb-1">Watch the shape convention</p>
        <p>
          In these slides ∇g(θ) is <MathBlock inline math="d\times k" /> (one column per output), so the covariance is
          <MathBlock inline math={String.raw`\nabla g^\top\Sigma\nabla g`} />. Many texts use the k × d Jacobian
          <MathBlock inline math={String.raw`J_g`} /> instead and write <MathBlock inline math={String.raw`J_g\Sigma J_g^\top`} />. Same thing — just check
          that the dimensions multiply to <MathBlock inline math="k\times k" />.
        </p>
      </div>

      {/* ══════════════ SECTION 4 ══════════════ */}
      <h2>Fisher Information</h2>

      <p>
        We now have the tools to describe the fluctuations of the MLE. The key quantity is the
        <ConceptLink conceptId="fisher-information"> Fisher information</ConceptLink>. Define the
        <ConceptLink conceptId="log-likelihood"> log-likelihood</ConceptLink> for <em>one</em> observation as
      </p>
      <MathBlock display math={String.raw`\ell(\theta)=\log L_1(X,\theta),\qquad \theta\in\Theta\subset\mathbb R^d.`} />
      <p>
        Note that ℓ is random — it depends on the observation X. Assume ℓ is almost surely twice differentiable. Under some
        regularity conditions, the Fisher information of the statistical model is defined as
      </p>
      <MathBlock display math={String.raw`I(\theta)=\mathbb E\big[\nabla\ell(\theta)\nabla\ell(\theta)^\top\big]-\mathbb E\big[\nabla\ell(\theta)\big]\,\mathbb E\big[\nabla\ell(\theta)\big]^\top=-\mathbb E\big[\mathbf H\ell(\theta)\big].`} />
      <p>
        The first expression is simply the covariance matrix of the gradient <MathBlock inline math={String.raw`\nabla\ell(\theta)`} /> (often
        called the <em>score</em>). The second says the same matrix equals minus the expected <ConceptLink conceptId="hessian-matrix">Hessian</ConceptLink> —
        the expected curvature of the log-likelihood. In one dimension, <MathBlock inline math={String.raw`\Theta\subset\mathbb R`} />:
      </p>
      <MathBlock display math={String.raw`I(\theta)=\mathrm{var}\big[\ell'(\theta)\big]=-\mathbb E\big[\ell''(\theta)\big].`} />

      <div className={greenBox}>
        <p className="font-semibold mb-1">Intuition: information is curvature</p>
        <p>
          If the expected log-likelihood is sharply peaked around the truth, a small change in θ makes the data much less likely,
          so the data discriminate well between nearby parameters — high information. A flat log-likelihood means many θ's
          explain the data about equally well — low information, imprecise estimates.
        </p>
      </div>

      <h3>Fisher information of the Bernoulli experiment</h3>
      <p>Let <MathBlock inline math={String.raw`X\sim\mathrm{Ber}(p)`} />. The one-observation log-likelihood and its derivatives are</p>
      <MathBlock display math={String.raw`\ell(p)=X\log p+(1-X)\log(1-p),\qquad \ell'(p)=\frac{X}{p}-\frac{1-X}{1-p},\qquad \ell''(p)=-\frac{X}{p^2}-\frac{1-X}{(1-p)^2}.`} />
      <p>Both routes give the same answer:</p>
      <MathBlock display math={String.raw`\mathrm{var}[\ell'(p)]=\frac{1}{p(1-p)},\qquad -\mathbb E[\ell''(p)]=\frac{p}{p^2}+\frac{1-p}{(1-p)^2}=\frac1p+\frac1{1-p}=\frac{1}{p(1-p)}.`} />
      <p>
        For the variance route: <MathBlock inline math={String.raw`\ell'(p)=\frac{X-p}{p(1-p)}`} /> (put the two fractions over a common
        denominator), so <MathBlock inline math={String.raw`\mathrm{var}[\ell'(p)]=\frac{p(1-p)}{p^2(1-p)^2}=\frac{1}{p(1-p)}`} />.
      </p>

      <ExpandableReading title="Why the two formulas agree (the information identity)">
        <p>
          Work in one dimension with density <MathBlock inline math={String.raw`f_\theta`} />. Since <MathBlock inline math={String.raw`\int f_\theta(x)\,dx=1`} /> for every θ,
          differentiating under the integral sign (this is one of the "regularity conditions") gives
          <MathBlock inline math={String.raw`\int \partial_\theta f_\theta=0`} />. But <MathBlock inline math={String.raw`\partial_\theta f_\theta=f_\theta\,\partial_\theta\log f_\theta`} />, so
        </p>
        <MathBlock display math={String.raw`\mathbb E_\theta[\ell'(\theta)]=\int f_\theta\,\partial_\theta\log f_\theta=0.`} />
        <p>
          The score has mean zero — which is why the second term in the definition of I(θ) vanishes and
          <MathBlock inline math={String.raw`I(\theta)=\mathbb E[\ell'(\theta)^2]`} />. Differentiating once more,
          <MathBlock inline math={String.raw`0=\int \partial_\theta\big(f_\theta\,\ell'\big)=\int f_\theta\,\ell''+\int f_\theta\,(\ell')^2`} />, i.e.
          <MathBlock inline math={String.raw`\mathbb E[\ell'^2]=-\mathbb E[\ell'']`} />. The multivariate statement is the same computation entry by entry.
        </p>
        <p>
          The step "differentiate under the integral" fails when the support of <MathBlock inline math={String.raw`f_\theta`} /> moves with θ,
          as for Uniform[0, θ]. That is precisely why the MLE theorem below requires the support not to depend on θ.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 5 ══════════════ */}
      <h2>Asymptotic Normality of the MLE</h2>

      <p>
        Here is the payoff — the main theorem about the <ConceptLink conceptId="mle-asymptotic-normality">asymptotic behaviour of the MLE</ConceptLink>.
        Let <MathBlock inline math={String.raw`\theta^*\in\Theta`} /> be the <em>true</em> parameter and assume:
      </p>
      <ol className="list-decimal list-inside space-y-1">
        <li>The parameter is <ConceptLink conceptId="identifiability">identifiable</ConceptLink>.</li>
        <li>For all <MathBlock inline math={String.raw`\theta\in\Theta`} />, the support of <MathBlock inline math={String.raw`\mathbb P_\theta`} /> does not depend on θ.</li>
        <li><MathBlock inline math={String.raw`\theta^*`} /> is not on the boundary of Θ.</li>
        <li><MathBlock inline math={String.raw`I(\theta)`} /> is invertible in a neighbourhood of <MathBlock inline math={String.raw`\theta^*`} />.</li>
        <li>A few more technical conditions.</li>
      </ol>
      <p>Then <MathBlock inline math={String.raw`\hat\theta_n^{MLE}`} /> satisfies, with respect to <MathBlock inline math={String.raw`\mathbb P_{\theta^*}`} />,</p>
      <MathBlock display math={String.raw`\hat\theta_n^{MLE}\xrightarrow[n\to\infty]{\mathbb P}\theta^*\qquad\text{and}\qquad \sqrt n\big(\hat\theta_n^{MLE}-\theta^*\big)\xrightarrow[n\to\infty]{(d)}\mathcal N_d\big(0,\ I(\theta^*)^{-1}\big).`} />
      <p>
        In words: the MLE is consistent, and its <ConceptLink conceptId="asymptotic-variance">asymptotic covariance</ConceptLink> is the
        <em> inverse</em> Fisher information. More information means a tighter Gaussian. This is a remarkably general statement — you
        never need to find a closed form for the MLE to know its approximate distribution; you only need I(θ*).
      </p>

      <div className={indigoBox}>
        <p className={indigoTitle}>Worked Example: The Kiss Example, Revisited Through Fisher Information</p>
        <p>
          Recall the kiss study from Unit 2: of n = 124 kissing couples, a fraction <MathBlock inline math={String.raw`\hat p=0.645`} /> turned
          their heads to the right. Model each couple as <MathBlock inline math={String.raw`\mathrm{Ber}(p)`} />; the MLE is
          <MathBlock inline math={String.raw`\hat p=\bar X_n`} />.
        </p>
        <p className="mt-2"><strong>Step 1 — Fisher information at the estimate:</strong></p>
        <MathBlock display math={String.raw`\hat p(1-\hat p)=0.645\times0.355=0.228975,\qquad I(\hat p)=\frac{1}{0.228975}\approx 4.367.`} />
        <p className="mt-2"><strong>Step 2 — Asymptotic variance of the MLE:</strong></p>
        <MathBlock display math={String.raw`I(\hat p)^{-1}=0.228975,\qquad \frac{I(\hat p)^{-1}}{n}=\frac{0.228975}{124}\approx 0.0018466,\qquad \text{sd}\approx\sqrt{0.0018466}\approx 0.0430.`} />
        <p className="mt-2"><strong>Step 3 — Plug-in 95% confidence interval:</strong></p>
        <MathBlock display math={String.raw`0.645\pm 1.96\times0.0430=0.645\pm0.0842\ \Longrightarrow\ [0.561,\ 0.729].`} />
        <p className="mt-2 text-sm">
          Takeaway: the general theorem reproduces exactly the interval we built by hand from the CLT in Chapter 3, because for
          the Bernoulli model <MathBlock inline math={String.raw`I(p)^{-1}=p(1-p)=\mathrm{Var}(X)`} />. The value of the theorem is that
          the same recipe works for models where the MLE has no simple formula.
        </p>
      </div>

      <ExpandableReading title="Proof sketch: where I(θ*)⁻¹ comes from">
        <p>
          Write <MathBlock inline math={String.raw`\ell_n(\theta)=\frac1n\sum_i\log L_1(X_i,\theta)`} />. The MLE solves
          <MathBlock inline math={String.raw`\nabla\ell_n(\hat\theta)=0`} />. Taylor-expand the gradient around θ*:
        </p>
        <MathBlock display math={String.raw`0=\nabla\ell_n(\hat\theta)\approx\nabla\ell_n(\theta^*)+\mathbf H\ell_n(\theta^*)\,(\hat\theta-\theta^*).`} />
        <p>Rearranging and multiplying by √n,</p>
        <MathBlock display math={String.raw`\sqrt n(\hat\theta-\theta^*)\approx\big[-\mathbf H\ell_n(\theta^*)\big]^{-1}\,\sqrt n\,\nabla\ell_n(\theta^*).`} />
        <p>
          By the LLN, <MathBlock inline math={String.raw`-\mathbf H\ell_n(\theta^*)\to -\mathbb E[\mathbf H\ell(\theta^*)]=I(\theta^*)`} />. By the
          multivariate CLT, the average of mean-zero scores satisfies <MathBlock inline math={String.raw`\sqrt n\,\nabla\ell_n(\theta^*)\to\mathcal N_d(0,I(\theta^*))`} />.
          Slutsky and the <MathBlock inline math={String.raw`A\Sigma A^\top`} /> rule then give covariance
          <MathBlock inline math={String.raw`I^{-1}\,I\,I^{-1}=I^{-1}`} />. Each assumption of the theorem shows up somewhere: interior θ* so that the
          gradient vanishes at the MLE, fixed support so the score has mean zero, invertible I so we can divide by it.
        </p>
      </ExpandableReading>

      <div className={amberBox}>
        <p className="font-semibold mb-1">When the conditions fail</p>
        <p>
          For <MathBlock inline math={String.raw`X_i\sim\mathrm{Unif}[0,\theta]`} /> the support depends on θ. The MLE is
          <MathBlock inline math={String.raw`\max_i X_i`} />, which is always below θ and whose error shrinks like 1/n, not 1/√n. Its limit
          (after scaling by n) is exponential, not Gaussian. The theorem simply does not apply.
        </p>
      </div>

      {/* ══════════════ SECTION 6 ══════════════ */}
      <h2>The Method of Moments</h2>

      <p>
        Maximum likelihood is not the only principled way to build an estimator. The oldest one is the
        <ConceptLink conceptId="method-of-moments"> method of moments</ConceptLink>. Let <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> be an
        i.i.d. sample associated with a <ConceptLink conceptId="statistical-model">statistical model</ConceptLink>
        <MathBlock inline math={String.raw`\big(E,(\mathbb P_\theta)_{\theta\in\Theta}\big)`} />, with <MathBlock inline math={String.raw`E\subseteq\mathbb R`} /> and
        <MathBlock inline math={String.raw`\Theta\subseteq\mathbb R^d`} /> for some <MathBlock inline math="d\ge1" />. Define the <ConceptLink conceptId="moments">moments</ConceptLink>:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li><em>Population moments:</em> <MathBlock inline math={String.raw`m_k(\theta)=\mathbb E_\theta[X_1^k]`} />, <MathBlock inline math="1\le k\le d" />;</li>
        <li><em>Empirical moments:</em> <MathBlock inline math={String.raw`\hat m_k=\overline{X^k_n}=\frac1n\sum_{i=1}^nX_i^k`} />, <MathBlock inline math="1\le k\le d" />.</li>
      </ul>
      <p>From the <ConceptLink conceptId="law-of-large-numbers">LLN</ConceptLink>, each empirical moment converges to its population counterpart, and so does the whole vector:</p>
      <MathBlock display math={String.raw`\hat m_k\xrightarrow[n\to\infty]{\mathbb P/a.s.}m_k(\theta),\qquad (\hat m_1,\dots,\hat m_d)\xrightarrow[n\to\infty]{\mathbb P/a.s.}\big(m_1(\theta),\dots,m_d(\theta)\big).`} />

      <h3>The moments estimator</h3>
      <p>Package the population moments into a map</p>
      <MathBlock display math={String.raw`M:\Theta\to\mathbb R^d,\qquad \theta\mapsto M(\theta)=\big(m_1(\theta),\dots,m_d(\theta)\big).`} />
      <p>
        Assume M is one to one, so that <MathBlock inline math={String.raw`\theta=M^{-1}\big(m_1(\theta),\dots,m_d(\theta)\big)`} />. We don't know the
        true moments, but we have consistent estimates of them — so plug those in:
      </p>
      <MathBlock display math={String.raw`\hat\theta_n^{MM}=M^{-1}\big(\hat m_1,\dots,\hat m_d\big),`} />
      <p>
        provided it exists. Use as many moments as there are unknown parameters (d equations in d unknowns). The estimator is
        consistent by the <ConceptLink conceptId="continuous-mapping-theorem">continuous mapping theorem</ConceptLink> whenever
        <MathBlock inline math={String.raw`M^{-1}`} /> is continuous.
      </p>

      <div className={indigoBox}>
        <p className={indigoTitle}>Worked Example: Method of Moments for a Gaussian, and for an Exponential</p>
        <p><strong>Part A — Gaussian.</strong> Model <MathBlock inline math={String.raw`\mathcal N(\mu,\sigma^2)`} />, θ = (μ, σ²), data 1, 2, 3, 6 (n = 4).</p>
        <p className="mt-2"><strong>Step 1 — Moment map:</strong> <MathBlock inline math={String.raw`m_1=\mu`} />, <MathBlock inline math={String.raw`m_2=\mathbb E[X^2]=\mu^2+\sigma^2`} />, so
          <MathBlock inline math={String.raw`M^{-1}(m_1,m_2)=(m_1,\ m_2-m_1^2)`} />.</p>
        <p className="mt-2"><strong>Step 2 — Empirical moments:</strong></p>
        <MathBlock display math={String.raw`\hat m_1=\frac{1+2+3+6}{4}=\frac{12}{4}=3,\qquad \hat m_2=\frac{1+4+9+36}{4}=\frac{50}{4}=12.5.`} />
        <p className="mt-2"><strong>Step 3 — Invert:</strong></p>
        <MathBlock display math={String.raw`\hat\mu=3,\qquad \hat\sigma^2=12.5-3^2=3.5.`} />
        <p className="text-sm">Check: deviations −2, −1, 0, 3 have squares summing to 14, and 14/4 = 3.5. Here MoM coincides with the MLE.</p>
        <p className="mt-3"><strong>Part B — Exponential.</strong> <MathBlock inline math={String.raw`X\sim\mathrm{Exp}(\lambda)`} />: <MathBlock inline math={String.raw`m_1(\lambda)=1/\lambda`} />, so
          <MathBlock inline math={String.raw`\hat\lambda^{MM}=1/\bar X_n`} />. Its asymptotic variance by the Delta method, with
          <MathBlock inline math={String.raw`g(m)=1/m`} />, <MathBlock inline math={String.raw`g'(m)=-1/m^2`} /> and <MathBlock inline math={String.raw`\mathrm{Var}(X)=1/\lambda^2`} />:</p>
        <MathBlock display math={String.raw`\Gamma(\lambda)=g'(1/\lambda)^2\,\mathrm{Var}(X)=\lambda^4\cdot\frac1{\lambda^2}=\lambda^2.`} />
        <p>Fisher information: <MathBlock inline math={String.raw`\ell(\lambda)=\log\lambda-\lambda X`} />, <MathBlock inline math={String.raw`\ell''(\lambda)=-1/\lambda^2`} />, so
          <MathBlock inline math={String.raw`I(\lambda)=1/\lambda^2`} /> and <MathBlock inline math={String.raw`I(\lambda)^{-1}=\lambda^2`} /> as well.</p>
        <p className="mt-2 text-sm">
          Takeaway: in both models MoM and MLE give the same estimator. That is a coincidence of these simple families, not a rule —
          in models like the Gamma or a mixture, MoM is strictly less efficient than the MLE.
        </p>
      </div>

      <h3>Statistical analysis and the generalized method of moments</h3>
      <p>
        To get the asymptotic distribution of <MathBlock inline math={String.raw`\hat\theta_n^{MM}`} />, recall
        <MathBlock inline math={String.raw`M(\theta)=(m_1(\theta),\dots,m_d(\theta))`} /> and let <MathBlock inline math={String.raw`\hat M=(\hat m_1,\dots,\hat m_d)`} />.
        Let <MathBlock inline math={String.raw`\Sigma(\theta)=\mathrm{Cov}_\theta(X_1,X_1^2,\dots,X_1^d)`} /> be the covariance matrix of the random vector
        <MathBlock inline math={String.raw`(X_1,X_1^2,\dots,X_1^d)`} />, which we assume exists, and assume <MathBlock inline math={String.raw`M^{-1}`} /> is continuously
        differentiable at <MathBlock inline math={String.raw`M(\theta)`} />. Because <MathBlock inline math={String.raw`\hat M`} /> is an average of the i.i.d. vectors
        <MathBlock inline math={String.raw`(X_i,X_i^2,\dots,X_i^d)`} />, the multivariate CLT gives <MathBlock inline math={String.raw`\sqrt n(\hat M-M(\theta))\to\mathcal N_d(0,\Sigma(\theta))`} />.
      </p>
      <p>
        <strong>Remark.</strong> Nothing forces us to use powers. The method extends to general moments, even when
        <MathBlock inline math={String.raw`E\not\subset\mathbb R`} />. Let <MathBlock inline math={String.raw`g_1,\dots,g_d:E\to\mathbb R`} /> be functions chosen by the
        practitioner (previously <MathBlock inline math={String.raw`g_k(x)=x^k`} />; another choice is <MathBlock inline math={String.raw`g_k(x)=\cos(2\pi kx)`} />). Define
        <MathBlock inline math={String.raw`m_k(\theta)=\mathbb E_\theta[g_k(X)]`} />, let <MathBlock inline math={String.raw`\Sigma(\theta)=\mathrm{Cov}_\theta\big(g_1(X_1),\dots,g_d(X_1)\big)`} />,
        and assume M is one to one with <MathBlock inline math={String.raw`M^{-1}`} /> continuously differentiable at M(θ). This is the
        <ConceptLink conceptId="generalized-method-of-moments"> generalized method of moments</ConceptLink>. Applying the multivariate CLT and Delta method yields:
      </p>
      <MathBlock display math={String.raw`\sqrt n\big(\hat\theta_n^{MM}-\theta\big)\xrightarrow[n\to\infty]{(d)}\mathcal N\big(0,\Gamma(\theta)\big)\quad(\text{w.r.t. }\mathbb P_\theta),\qquad \Gamma(\theta)=\Big[\frac{\partial M^{-1}}{\partial\theta}\big(M(\theta)\big)\Big]^\top\Sigma(\theta)\Big[\frac{\partial M^{-1}}{\partial\theta}\big(M(\theta)\big)\Big].`} />
      <p>
        Here <MathBlock inline math={String.raw`\frac{\partial M^{-1}}{\partial\theta}(M(\theta))`} /> denotes the gradient matrix of <MathBlock inline math={String.raw`M^{-1}`} /> with respect to
        its (moment) argument, evaluated at the true moments. It is simply the multivariate Delta method with <MathBlock inline math={String.raw`g=M^{-1}`} /> and
        <MathBlock inline math={String.raw`T_n=\hat M`} />.
      </p>

      <h3>MLE vs. moment estimator</h3>
      <ul className="list-disc list-inside space-y-1">
        <li><strong>Accuracy:</strong> comparing <ConceptLink conceptId="quadratic-risk">quadratic risks</ConceptLink>, the MLE is in general more accurate — under regularity no reasonable estimator beats asymptotic covariance <MathBlock inline math={String.raw`I(\theta)^{-1}`} />.</li>
        <li><strong>Misspecification:</strong> if the model is misspecified the MLE converges to the KL-closest member of the family, which may be a good or a poor approximation to the truth; its asymptotic covariance is then the sandwich J⁻¹KJ⁻¹ (see M-estimation below), not I(θ)⁻¹.</li>
        <li><strong>Computation:</strong> sometimes the MLE is intractable while MM is easy — it only requires solving (often polynomial) equations.</li>
      </ul>

      {/* ══════════════ SECTION 7 ══════════════ */}
      <h2>M-Estimation</h2>

      <p>
        The third principled method unifies the first two in spirit. The idea of an <ConceptLink conceptId="m-estimator">M-estimator</ConceptLink>:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>Let <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> be i.i.d. with some unknown distribution ℙ on a sample space <MathBlock inline math={String.raw`E\subseteq\mathbb R^d`} />.</li>
        <li>No statistical model needs to be assumed (similar to machine learning).</li>
        <li>Goal: estimate some parameter μ* associated with ℙ — its mean, variance, median, other quantiles, the true parameter of some model…</li>
        <li>
          Find a function <MathBlock inline math={String.raw`\rho:E\times\mathcal M\to\mathbb R`} />, a <ConceptLink conceptId="loss-function">loss function</ConceptLink>,
          where <MathBlock inline math={String.raw`\mathcal M`} /> is the set of all possible values for μ*, such that
          <MathBlock display math={String.raw`\mathcal Q(\mu):=\mathbb E\big[\rho(X_1,\mu)\big]`} /> achieves its minimum at <MathBlock inline math={String.raw`\mu=\mu^*`} />.
        </li>
      </ul>

      <h3>Examples of losses</h3>
      <ul className="list-disc list-inside space-y-1">
        <li><MathBlock inline math={String.raw`E=\mathcal M=\mathbb R`} />, <MathBlock inline math={String.raw`\rho(x,\mu)=(x-\mu)^2`} />: <MathBlock inline math={String.raw`\mu^*=\mathbb E[X]`} />.</li>
        <li><MathBlock inline math={String.raw`E=\mathcal M=\mathbb R^d`} />, <MathBlock inline math={String.raw`\rho(x,\mu)=\|x-\mu\|_2^2`} />: <MathBlock inline math={String.raw`\mu^*=\mathbb E[X]\in\mathbb R^d`} />.</li>
        <li><MathBlock inline math={String.raw`E=\mathcal M=\mathbb R`} />, <MathBlock inline math={String.raw`\rho(x,\mu)=|x-\mu|`} />: μ* is a median of ℙ.</li>
        <li><MathBlock inline math={String.raw`E=\mathcal M=\mathbb R`} />, α ∈ (0, 1) fixed, <MathBlock inline math={String.raw`\rho(x,\mu)=C_\alpha(x-\mu)`} />: μ* is an α-quantile of ℙ, where <MathBlock inline math={String.raw`C_\alpha`} /> is the <em>check function</em></li>
      </ul>
      <MathBlock display math={String.raw`C_\alpha(x)=\begin{cases}-(1-\alpha)\,x & \text{if } x<0,\\ \alpha\,x & \text{if } x\ge 0.\end{cases}`} />
      <p>
        The check function is a tilted absolute value: slope −(1 − α) on the left and α on the right (the slide plots α = 3/4:
        value 0.5 at x = −2 and 1.5 at x = 2). Setting the derivative of <MathBlock inline math={String.raw`\mathbb E[C_\alpha(X-\mu)]`} /> to zero gives
        <MathBlock inline math={String.raw`-\alpha\,\mathbb P(X>\mu)+(1-\alpha)\,\mathbb P(X<\mu)=0`} />, i.e. <MathBlock inline math={String.raw`\mathbb P(X<\mu)=\alpha`} />.
      </p>

      <h3>MLE is an M-estimator</h3>
      <p>
        Assume <MathBlock inline math={String.raw`(E,\{\mathbb P_\theta\}_{\theta\in\Theta})`} /> is a statistical model associated with the data. Let
        <MathBlock inline math={String.raw`\mathcal M=\Theta`} /> and <MathBlock inline math={String.raw`\rho(x,\theta)=-\log L_1(x,\theta)`} />, provided the likelihood is positive
        everywhere. Then <MathBlock inline math={String.raw`\mu^*=\theta^*`} />, where <MathBlock inline math={String.raw`\mathbb P=\mathbb P_{\theta^*}`} />. The reason is Chapter 5's
        KL argument: <MathBlock inline math={String.raw`\mathbb E_{\theta^*}[-\log L_1(X,\theta)]`} /> equals the <ConceptLink conceptId="kl-divergence">KL divergence</ConceptLink> from <MathBlock inline math={String.raw`\mathbb P_{\theta^*}`} /> to
        <MathBlock inline math={String.raw`\mathbb P_\theta`} /> plus a constant, and is minimised at θ = θ*.
      </p>

      <h3>Definition and statistical analysis</h3>
      <p>Replace the expectation by an empirical average. Define <MathBlock inline math={String.raw`\hat\mu_n`} /> as a minimiser of</p>
      <MathBlock display math={String.raw`\mathcal Q_n(\mu):=\frac1n\sum_{i=1}^n\rho(X_i,\mu).`} />
      <p>Examples: empirical mean, empirical median, empirical quantiles, MLE, etc. To describe its fluctuations, let</p>
      <MathBlock display math={String.raw`J(\mu)=\frac{\partial^2\mathcal Q}{\partial\mu\,\partial\mu^\top}(\mu)\ \Big(=\mathbb E\Big[\frac{\partial^2\rho}{\partial\mu\,\partial\mu^\top}(X_1,\mu)\Big]\text{ under regularity}\Big),\qquad K(\mu)=\mathrm{Cov}\Big[\frac{\partial\rho}{\partial\mu}(X_1,\mu)\Big].`} />
      <p>
        J is the curvature of the expected loss; K is the spread of the loss gradient. <strong>Remark:</strong> in the log-likelihood
        case (write μ = θ), <MathBlock inline math={String.raw`J(\theta)=K(\theta)=I(\theta)`} />, the Fisher information — these are exactly the two
        formulas from the Fisher information section.
      </p>

      <h3>Asymptotic normality</h3>
      <p>Let <MathBlock inline math={String.raw`\mu^*\in\mathcal M`} /> be the true parameter. Assume:</p>
      <ol className="list-decimal list-inside space-y-1">
        <li>μ* is the only minimiser of the function <MathBlock inline math={String.raw`\mathcal Q`} />;</li>
        <li><MathBlock inline math={String.raw`J(\mu)`} /> is invertible for all <MathBlock inline math={String.raw`\mu\in\mathcal M`} />;</li>
        <li>a few more technical conditions.</li>
      </ol>
      <p>Then</p>
      <MathBlock display math={String.raw`\hat\mu_n\xrightarrow[n\to\infty]{\mathbb P}\mu^*\qquad\text{and}\qquad \sqrt n\,(\hat\mu_n-\mu^*)\xrightarrow[n\to\infty]{(d)}\mathcal N\big(0,\ J(\mu^*)^{-1}K(\mu^*)J(\mu^*)^{-1}\big).`} />
      <p>
        This "sandwich" covariance is the general rule; for the MLE it collapses to <MathBlock inline math={String.raw`I^{-1}II^{-1}=I^{-1}`} />. The proof is
        the same Taylor argument as for the MLE, with the score replaced by <MathBlock inline math={String.raw`\partial\rho/\partial\mu`} />.
      </p>

      <ExpandableReading title="Sandwich in action: mean vs. median for a location">
        <p>Take i.i.d. data with density f(x − m), f even. Compute J and K for two losses.</p>
        <p><strong>Squared loss</strong> <MathBlock inline math={String.raw`\rho=(x-\mu)^2`} />: <MathBlock inline math={String.raw`\partial_\mu\rho=-2(x-\mu)`} />, so
          <MathBlock inline math={String.raw`K=4\,\mathrm{Var}(X)`} /> and <MathBlock inline math="J=2" />. Sandwich: <MathBlock inline math={String.raw`\tfrac12\cdot4\mathrm{Var}(X)\cdot\tfrac12=\mathrm{Var}(X)`} /> — the CLT for the mean.</p>
        <p><strong>Absolute loss</strong> <MathBlock inline math={String.raw`\rho=|x-\mu|`} />: <MathBlock inline math={String.raw`\partial_\mu\rho=-\mathrm{sign}(x-\mu)`} />, so <MathBlock inline math="K=1" />;
          and <MathBlock inline math={String.raw`\mathcal Q'(\mu)=2F(\mu)-1`} />, so <MathBlock inline math={String.raw`J=2f(0)`} /> at μ* = m. Sandwich: <MathBlock inline math={String.raw`\frac{1}{4f(0)^2}`} />.</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Gaussian f: <MathBlock inline math={String.raw`f(0)=1/\sqrt{2\pi}`} />, median variance <MathBlock inline math={String.raw`2\pi/4=\pi/2\approx1.571`} /> vs. mean variance 1. The mean wins.</li>
          <li>Cauchy f: <MathBlock inline math={String.raw`f(0)=1/\pi`} />, median variance <MathBlock inline math={String.raw`\pi^2/4\approx2.47`} />; the mean has infinite variance (and in fact <MathBlock inline math={String.raw`\bar X_n`} /> is itself Cauchy for every n). The median wins by an infinite margin.</li>
        </ul>
        <p>Note that J for the absolute loss cannot be computed as the expectation of ∂²ρ (which is 0 almost everywhere) — this is why J is defined from Q itself.</p>
      </ExpandableReading>

      {/* ══════════════ SECTION 8 ══════════════ */}
      <h2>M-Estimators in Robust Statistics</h2>

      <p>
        Why bother with losses other than −log-likelihood? Because we rarely know the model exactly. Consider the
        <strong> location parameter</strong> problem: <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> are i.i.d. with density
        <MathBlock inline math={String.raw`f(\cdot-m)`} />, where
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>f is an unknown, positive, even function (e.g. the Cauchy density);</li>
        <li>m is a real number of interest, a <em>location parameter</em>.</li>
      </ul>
      <p>
        How should we estimate m? Since f is unknown we cannot write the likelihood, but M-estimators are available: empirical mean,
        empirical median, … We can compare their risks or <ConceptLink conceptId="asymptotic-variance">asymptotic variances</ConceptLink> using the
        sandwich formula. The lesson from the slides: <strong>the empirical median is more robust</strong>. This is the subject of
        <ConceptLink conceptId="robust-statistics"> robust statistics</ConceptLink> — designing estimators that degrade gracefully when the
        data contain outliers or the model is wrong.
      </p>
      <p>
        A popular compromise is the <em>Huber loss</em>, quadratic for small residuals and linear for large ones
        (<MathBlock inline math={String.raw`\rho_k(r)=r^2/2`} /> if <MathBlock inline math="|r|\le k" />, <MathBlock inline math={String.raw`k|r|-k^2/2`} /> otherwise). It behaves
        like the mean in the bulk of the data and like the median in the tails. The widget below lets you watch all three compete.
      </p>

      <RobustMEstimatorWidget />

      <div className={blueBox}>
        <p className="font-semibold mb-1">Reading the widget</p>
        <p>
          With ε = 0 and Gaussian noise, the red curve (mean) is the narrowest: the mean is the MLE and attains
          <MathBlock inline math={String.raw`I^{-1}=1`} />. The median's RMSE is about <MathBlock inline math={String.raw`\sqrt{\pi/2}\approx1.25`} /> times larger, as the
          sandwich predicts, and Huber sits within a few percent of the mean. Add 10% outliers at 10 and the mean shifts by roughly
          0.1 × 10 = 1, while the median and Huber move only slightly. Switch to Cauchy noise and the mean's RMSE explodes even with no outliers.
        </p>
      </div>

      <DecisionScenario
        title="Choosing a location estimator for sensor data"
        scenario="You are estimating the typical latency of a network link from 200 timing measurements. The bulk looks roughly bell-shaped, but about 5% of readings are huge spikes caused by occasional retransmissions. Your manager wants one number with a confidence interval. Which approach do you take?"
        options={[
          {
            label: 'Report the sample mean with the CLT interval — it is the MLE for Gaussian data, so it is the most efficient.',
            feedback: 'It is a natural instinct: the mean is optimal when the Gaussian model is right. But here the model is wrong in the tails. Each spike pulls the mean by (spike size)/200, and the CLT variance is inflated by the spikes too, so you would get a biased number with a wide interval. Efficiency under the wrong model is not efficiency.',
            isCorrect: false,
          },
          {
            label: 'Use a robust M-estimator (median or Huber) and get its variance from the sandwich J⁻¹KJ⁻¹ (or a plug-in version of it).',
            feedback: 'Exactly. A robust loss caps the influence of each spike, so the estimate reflects the typical latency, and the M-estimation theory still gives √n-asymptotic normality with covariance J⁻¹KJ⁻¹ for building an interval. Huber keeps nearly full efficiency on the clean bulk.',
            isCorrect: true,
          },
          {
            label: 'Delete every reading more than 2 standard deviations from the mean, then report the mean of what is left.',
            feedback: 'Trimming outliers is in the right spirit, and many people do it. But the standard deviation used for the cut-off is itself inflated by the spikes, the rule is ad hoc, and the usual CLT interval no longer accounts for the data-dependent deletion. A principled robust M-estimator does the same job with valid asymptotics.',
            isCorrect: false,
          },
        ]}
      />

      <KeyTakeaways
        items={[
          'Covariance measures linear co-movement; zero covariance implies independence only for Gaussian vectors (the Y = R·X example shows why).',
          'Linear maps transform covariances as AΣAᵀ; the multivariate Delta method is this rule applied to the gradient: ∇g(θ)ᵀ Σ ∇g(θ).',
          'Fisher information I(θ) = Var[score] = −E[Hessian of ℓ]; in regular models the MLE has asymptotic covariance I(θ*)⁻¹, so compute I to get standard errors.',
          'The method of moments inverts θ ↦ (m₁(θ), …, m_d(θ)); it is easy to compute, and its asymptotic covariance comes from the multivariate CLT plus Delta method.',
          'An M-estimator minimises an average loss; its asymptotic covariance is J⁻¹KJ⁻¹, which equals I⁻¹ for the MLE. Pick robust losses (median, Huber) when outliers are likely.',
          'Next up: these asymptotic normality results are exactly what we need to build parametric tests — Wald and likelihood ratio tests — in Chapter 7.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>Let X ∼ N(0,1) and Y = X². Compute Cov(X, Y). Are X and Y independent? Is (X, Y) a Gaussian vector?</li>
        <li>X has covariance matrix Σ = [[4, 1], [1, 2]]. Find Var(X⁽¹⁾ − 2X⁽²⁾) using AΣAᵀ.</li>
        <li>Compute the Fisher information of the Poisson(λ) model in both ways (variance of the score and minus the expected second derivative). What is the asymptotic variance of the MLE?</li>
        <li>For X ∼ N(μ, σ²) with θ = (μ, σ²), compute the 2 × 2 Fisher information matrix and use it to state the joint asymptotic distribution of the MLE (X̄ₙ, σ̂²).</li>
        <li>For X ∼ Unif[0, θ], find the method-of-moments estimator of θ and its asymptotic variance. Why does the MLE theorem not apply to this model?</li>
        <li>Show that the minimiser of Σᵢ C_α(Xᵢ − μ) is an empirical α-quantile. What happens with α = 1/2?</li>
      </ol>

      <QuizSection chapterId="ch6" />
    </ChapterLayout>
  )
}
