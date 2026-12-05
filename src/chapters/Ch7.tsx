import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { TChiSquaredExplorerWidget } from '../components/widgets/TChiSquaredExplorerWidget'
import { chapters } from '../data/chapters'

const meta = chapters[6]

const blueBox = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 text-blue-800 dark:text-blue-200'
const greenBox = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-green-800 dark:text-green-200'
const amberBox = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-amber-800 dark:text-amber-200'
const indigoBox = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'

export default function Ch7() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Parametric hypothesis testing (slides 1–27)`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Explain why CLT + Slutsky tests break down for small samples, and what replaces them when the data are Gaussian</li>
          <li>Define the χ² and Student’s t distributions and compute the mean and variance of a χ² variable</li>
          <li>State Cochran’s theorem and use it to derive the exact distribution of the t statistic</li>
          <li>Carry out one-sample (one- and two-sided) and two-sample t-tests, including the Welch–Satterthwaite degrees of freedom</li>
          <li>Build Wald’s test from the asymptotic normality of the MLE and the likelihood ratio test from Wilks’ theorem</li>
          <li>Test implicit hypotheses g(θ) = 0 by combining the multivariate delta method with a Wald statistic</li>
        </ul>
      </div>

      {/* ══════════════ SECTION 1 ══════════════ */}
      <h2>From the CLT to Exact Tests: A Clinical Trial</h2>

      <p>
        In Chapter 4 we met the vocabulary of <ConceptLink conceptId="hypothesis-test">hypothesis testing</ConceptLink>: null and alternative
        hypotheses, Type 1 and Type 2 errors, <ConceptLink conceptId="level-of-test">level</ConceptLink> and power, a{' '}
        <ConceptLink conceptId="test-statistic">test statistic</ConceptLink> with its rejection region, and the{' '}
        <ConceptLink conceptId="p-value">p-value</ConceptLink>. Every test we built rested on the{' '}
        <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink>, usually patched with{' '}
        <ConceptLink conceptId="slutsky-theorem">Slutsky’s theorem</ConceptLink> to replace an unknown variance by an estimate. That leaves
        several questions open, and this chapter answers the first three:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>What if the data are Gaussian, σ² is unknown, and n is too small for Slutsky to be trusted?</li>
        <li>Can we use the asymptotic normality of the MLE to build tests in any parametric model?</li>
        <li>How do we test statements about multivariate parameters θ = (θ₁, …, θ_d), such as θ₁ = θ₂?</li>
        <li>(Chapter 8) How do we test “does my data follow a Gaussian distribution?” at all?</li>
      </ul>

      <h3>The cholesterol trial</h3>
      <p>
        Pharmaceutical companies use hypothesis tests to decide whether a new drug works. They give the drug to a <em>test group</em> and a
        placebo to a <em>control group</em>. Our running example is a drug meant to lower LDL (“bad cholesterol”) in patients whose LDL is above
        200 mg/dL. Let <MathBlock inline math={String.raw`\Delta_d > 0`} /> be the expected decrease in LDL for a patient on the drug and{' '}
        <MathBlock inline math={String.raw`\Delta_c \ge 0`} /> the expected decrease on placebo (the placebo effect is real, so it need not be zero).
        We want to know whether <MathBlock inline math={String.raw`\Delta_d > \Delta_c`} />. We observe two independent samples:
      </p>
      <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim} \mathcal N(\Delta_d, \sigma_d^2)\ \ \text{(test group)},\qquad Y_1,\dots,Y_m \overset{iid}{\sim} \mathcal N(\Delta_c, \sigma_c^2)\ \ \text{(control group)}.`} />
      <p>The hypotheses are</p>
      <MathBlock math={String.raw`H_0:\ \Delta_d = \Delta_c \qquad \text{vs.} \qquad H_1:\ \Delta_d > \Delta_c .`} />
      <p>
        Because the data are Gaussian by assumption, we do not even need the CLT for the means:{' '}
        <MathBlock inline math={String.raw`\bar X_n \sim \mathcal N(\Delta_d, \sigma_d^2/n)`} /> and{' '}
        <MathBlock inline math={String.raw`\bar Y_m \sim \mathcal N(\Delta_c, \sigma_c^2/m)`} /> exactly, and by independence
      </p>
      <MathBlock math={String.raw`\frac{\bar X_n - \bar Y_m - (\Delta_d - \Delta_c)}{\sqrt{\dfrac{\sigma_d^2}{n} + \dfrac{\sigma_c^2}{m}}} \sim \mathcal N(0,1).`} />
      <p>
        In words: the observed difference in means, re-centred and divided by its true standard deviation, is exactly standard normal. The catch
        is that σ²_d and σ²_c are unknown.
      </p>

      <h3>The asymptotic two-sample test</h3>
      <p>
        Assume <MathBlock inline math="m = cn" /> and <MathBlock inline math={String.raw`n \to \infty`} />. Replacing the variances by the unbiased
        estimates
      </p>
      <MathBlock math={String.raw`\hat\sigma_d^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar X_n)^2, \qquad \hat\sigma_c^2 = \frac{1}{m-1}\sum_{i=1}^m (Y_i - \bar Y_m)^2,`} />
      <p>Slutsky’s lemma gives</p>
      <MathBlock math={String.raw`\frac{\bar X_n - \bar Y_m - (\Delta_d - \Delta_c)}{\sqrt{\dfrac{\hat\sigma_d^2}{n} + \dfrac{\hat\sigma_c^2}{m}}} \xrightarrow[n\to\infty]{(d)} \mathcal N(0,1),`} />
      <p>and hence a test with asymptotic level α whose rejection region is</p>
      <MathBlock math={String.raw`R_\psi = \left\{ \frac{\bar X_n - \bar Y_m}{\sqrt{\hat\sigma_d^2/n + \hat\sigma_c^2/m}} > q_\alpha \right\},`} />
      <p>
        where <MathBlock inline math={String.raw`q_\alpha`} /> is the <ConceptLink conceptId="gaussian-quantile">(1 − α)-quantile of N(0,1)</ConceptLink>.
        This is a <ConceptLink conceptId="one-sided-test">one-sided</ConceptLink>, two-sample test.
      </p>
      <p>
        The slides illustrate it with <MathBlock inline math="n = 70" />, <MathBlock inline math="m = 50" />,{' '}
        <MathBlock inline math={String.raw`\bar X_n = 156.4`} />, <MathBlock inline math={String.raw`\bar Y_m = 132.7`} />,{' '}
        <MathBlock inline math={String.raw`\hat\sigma_d^2 = 5198.4`} />, <MathBlock inline math={String.raw`\hat\sigma_c^2 = 3867.0`} />, and report
        the statistic as 1.57. Since <MathBlock inline math={String.raw`q_{5\%} = 1.645`} />, they <em>fail to reject</em> H₀, with p-value{' '}
        <MathBlock inline math={String.raw`\mathbb P(\mathcal N(0,1) > 1.57) = 0.0582`} />.
      </p>

      <div className={amberBox}>
        <p className="font-medium">Check the arithmetic yourself.</p>
        <p className="mt-1 text-sm">
          With the numbers printed on the slide, the denominator is{' '}
          <MathBlock inline math={String.raw`\sqrt{5198.4/70 + 3867.0/50} = \sqrt{74.26 + 77.34} = \sqrt{151.60} \approx 12.31`} />, so the statistic
          is <MathBlock inline math={String.raw`23.7/12.31 \approx 1.92`} />, not 1.57, giving a p-value near 0.027 — which <em>would</em> reject at
          5%. The value 1.57 appears to be a slip in the slides (the n = 20, m = 12 version later in the slides is internally consistent). We
          quote the slide’s numbers below to follow its argument, but the lesson stands either way: always recompute a test statistic before
          trusting its conclusion.
        </p>
      </div>

      <p>
        Now suppose instead that <MathBlock inline math="n = 20" /> and <MathBlock inline math="m = 12" />. We can no longer realistically appeal
        to Slutsky. We needed it only to find the distribution of quantities like
      </p>
      <MathBlock math={String.raw`\frac{\bar X_n - \mu}{\sqrt{\hat\sigma^2}} \qquad \text{when } X_1,\dots,X_n \overset{iid}{\sim}\mathcal N(\mu,\sigma^2).`} />
      <p>
        The remarkable fact that rescues us: for Gaussian data this distribution <strong>does not depend on μ or σ</strong>, so we can compute its
        quantiles once and tabulate them. Doing that requires two new distributions.
      </p>

      {/* ══════════════ SECTION 2 ══════════════ */}
      <h2>The χ² Distribution</h2>

      <div className={blueBox}>
        <p className="font-semibold">Definition</p>
        <p className="mt-1">
          For a positive integer d, the <ConceptLink conceptId="chi-squared-distribution">χ² (“kai-squared”) distribution</ConceptLink> with{' '}
          <em>d degrees of freedom</em> is the law of the random variable
        </p>
        <MathBlock math={String.raw`Z_1^2 + Z_2^2 + \dots + Z_d^2, \qquad \text{where } Z_1,\dots,Z_d \overset{iid}{\sim} \mathcal N(0,1).`} />
      </div>
      <p>Two immediate examples:</p>
      <ul className="list-disc list-inside space-y-1">
        <li>
          If <MathBlock inline math={String.raw`Z \sim \mathcal N_d(\mathbf 0, I_d)`} /> (a standard{' '}
          <ConceptLink conceptId="multivariate-gaussian">multivariate Gaussian</ConceptLink>), then{' '}
          <MathBlock inline math={String.raw`\|Z\|_2^2 \sim \chi^2_d`} /> — a squared length of a standard Gaussian vector is χ².
        </li>
        <li>
          <MathBlock inline math={String.raw`\chi^2_2 = \mathrm{Exp}(1/2)`} />. More generally the density of <MathBlock inline math={String.raw`\chi^2_k`} /> is that of a{' '}
          <MathBlock inline math={String.raw`\Gamma(k/2, 1/2)`} />:
        </li>
      </ul>
      <MathBlock math={String.raw`f_k(x) = \frac{1}{2^{k/2}\,\Gamma(k/2)}\, x^{k/2-1} e^{-x/2}, \qquad x > 0.`} />
      <p>
        Plug in k = 2 and the formula collapses to <MathBlock inline math={String.raw`\tfrac12 e^{-x/2}`} />, the exponential density with rate
        1/2. The slides plot the density for d = 1, 2, 3, 4, 5, 10, 20: for d = 1 and 2 it is decreasing and piles up near 0; from d = 3 on it is a
        skewed hump whose peak moves right (near d − 2) and spreads out as d grows.
      </p>

      <h3>Mean and variance</h3>
      <p>If <MathBlock inline math={String.raw`V \sim \chi^2_d`} />, linearity and independence give</p>
      <MathBlock math={String.raw`\mathbb E[V] = \mathbb E[Z_1^2] + \dots + \mathbb E[Z_d^2] = d, \qquad \operatorname{var}[V] = \operatorname{var}[Z_1^2] + \dots + \operatorname{var}[Z_d^2] = 2d,`} />
      <p>because</p>
      <MathBlock math={String.raw`\operatorname{var}[Z_1^2] = \mathbb E[Z_1^4] - \left(\mathbb E[Z_1^2]\right)^2 = 3 - 1 = 2.`} />
      <p>
        So a χ²_d variable is centred at its degrees of freedom, with standard deviation <MathBlock inline math={String.raw`\sqrt{2d}`} />. That is
        a handy sanity check: a χ²₁₀ value of 25 is about 3.4 standard deviations above its mean of 10 — suspicious.
      </p>

      <div className={greenBox}>
        <p className="font-medium">
          Key insight: whenever a statistic is (asymptotically) the squared norm of a standard Gaussian vector in d dimensions, it is
          (asymptotically) χ²_d. This one observation powers every test in the second half of this chapter — and the goodness-of-fit tests of
          Chapter 8.
        </p>
      </div>

      {/* ══════════════ SECTION 3 ══════════════ */}
      <h2>The Sample Variance and Cochran’s Theorem</h2>

      <p>Recall the <ConceptLink conceptId="sample-variance">sample variance</ConceptLink>:</p>
      <MathBlock math={String.raw`S_n = \frac1n \sum_{i=1}^n (X_i - \bar X_n)^2 = \frac1n \sum_{i=1}^n X_i^2 - (\bar X_n)^2 .`} />

      <div className={blueBox}>
        <p className="font-semibold">Cochran’s theorem</p>
        <p className="mt-1">
          For <MathBlock inline math={String.raw`X_1,\dots,X_n \overset{iid}{\sim} \mathcal N(\mu,\sigma^2)`} />, if <MathBlock inline math="S_n" /> is the
          sample variance then, <strong>for every n</strong>,
        </p>
        <MathBlock math={String.raw`\bar X_n \perp\!\!\!\perp S_n \qquad \text{and} \qquad \frac{nS_n}{\sigma^2} \sim \chi^2_{n-1}.`} />
      </div>
      <p>
        Read it as: for Gaussian data, knowing where the sample is centred tells you nothing about how spread out it is, and the rescaled spread
        is exactly χ² — with <em>n − 1</em>, not n, degrees of freedom. (See{' '}
        <ConceptLink conceptId="cochran-theorem">Cochran’s theorem</ConceptLink>.)
      </p>

      <h3>The unbiased estimator S̃ₙ</h3>
      <p>
        From <MathBlock inline math={String.raw`\mathbb E[\chi^2_{n-1}] = n-1`} /> we get <MathBlock inline math={String.raw`\mathbb E[S_n] = \frac{n-1}{n}\sigma^2`} />:
        the sample variance has a small downward <ConceptLink conceptId="bias">bias</ConceptLink>. We therefore often prefer
      </p>
      <MathBlock math={String.raw`\tilde S_n = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar X_n)^2 = \frac{n}{n-1}\, S_n,`} />
      <p>which is unbiased:</p>
      <MathBlock math={String.raw`\mathbb E[\tilde S_n] = \frac{n}{n-1}\,\mathbb E\!\left[\frac{\sigma^2}{n}\chi^2_{n-1}\right] = \frac{n\sigma^2}{n-1}\cdot\frac{n-1}{n} = \sigma^2 .`} />

      <ExpandableReading title="Why only n − 1 degrees of freedom? A geometric sketch">
        <p>
          Write <MathBlock inline math={String.raw`X = (X_1,\dots,X_n)^\top`} /> and let <MathBlock inline math={String.raw`\mathbf 1`} /> be the all-ones vector. The
          residual vector <MathBlock inline math={String.raw`X - \bar X_n \mathbf 1`} /> is the orthogonal projection of X onto the (n − 1)-dimensional
          subspace orthogonal to <MathBlock inline math={String.raw`\mathbf 1`} />, while <MathBlock inline math={String.raw`\bar X_n`} /> is determined by
          the projection onto <MathBlock inline math={String.raw`\mathbf 1`} /> itself.
        </p>
        <p className="mt-2">
          A standard Gaussian vector is rotation-invariant, so its projections onto orthogonal subspaces are independent Gaussian vectors. That
          gives the independence <MathBlock inline math={String.raw`\bar X_n \perp\!\!\!\perp S_n`} />. And the squared length of the projection onto an
          (n − 1)-dimensional subspace is a sum of n − 1 squared independent standard Gaussians (after dividing by σ²) — that is,
          <MathBlock inline math={String.raw`nS_n/\sigma^2 = \|X - \bar X_n\mathbf 1\|^2/\sigma^2 \sim \chi^2_{n-1}`} />. One dimension is “spent” estimating the
          centre.
        </p>
        <p className="mt-2">
          The general Cochran theorem says the same for any decomposition of <MathBlock inline math={String.raw`\|Z\|^2`} /> into quadratic forms given by
          orthogonal projections: the pieces are independent χ² variables whose degrees of freedom are the subspace dimensions. You will see this
          again in linear regression (Chapter 10).
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 4 ══════════════ */}
      <h2>Student’s t Distribution and the One-Sample t-Test</h2>

      <div className={blueBox}>
        <p className="font-semibold">Definition</p>
        <p className="mt-1">
          For a positive integer d, the <ConceptLink conceptId="student-t-distribution">Student’s T distribution</ConceptLink> with d degrees of
          freedom, denoted <MathBlock inline math="t_d" />, is the law of
        </p>
        <MathBlock math={String.raw`\frac{Z}{\sqrt{V/d}}, \qquad Z \sim \mathcal N(0,1),\ \ V \sim \chi^2_d,\ \ Z \perp\!\!\!\perp V .`} />
      </div>
      <p>
        The numerator is a standard Gaussian; the denominator is a random “standard deviation” that equals 1 on average
        (<MathBlock inline math={String.raw`\mathbb E[V/d] = 1`} />) but fluctuates. When it happens to be small, the ratio becomes large — so{' '}
        <MathBlock inline math="t_d" /> has <strong>heavier tails</strong> than N(0,1). As d grows, <MathBlock inline math={String.raw`V/d \to 1`} /> by the law
        of large numbers and <MathBlock inline math="t_d" /> converges to N(0,1).
      </p>

      <div className={blueBox}>
        <p className="font-medium">Who was Student?</p>
        <p className="mt-1 text-sm">
          The distribution was introduced in 1908 in <em>Biometrika</em>, in a paper titled “The Probable Error of a Mean”, signed simply “Student”.
          The author was William Sealy Gosset (1876–1937), a chemist working for the Guinness brewery in Dublin, Ireland, who needed reliable
          conclusions from the small batches of barley and hops available in quality control — exactly the small-n problem we face here.
        </p>
      </div>

      <TChiSquaredExplorerWidget />

      <h3>The two-sided test</h3>
      <p>
        Let <MathBlock inline math={String.raw`X_1,\dots,X_n \overset{iid}{\sim}\mathcal N(\mu,\sigma^2)`} /> with <em>both</em> μ and σ² unknown, and test
      </p>
      <MathBlock math={String.raw`H_0:\ \mu = 0 \qquad\text{vs}\qquad H_1:\ \mu \ne 0 .`} />
      <p>Use the test statistic</p>
      <MathBlock math={String.raw`T_n = \frac{\bar X_n}{\sqrt{\tilde S_n/n}} = \frac{\sqrt n\,\bar X_n/\sigma}{\sqrt{\tilde S_n/\sigma^2}} .`} />
      <p>
        The second form explains everything. Under H₀ the numerator <MathBlock inline math={String.raw`\sqrt n\,\bar X_n/\sigma \sim \mathcal N(0,1)`} />. By
        Cochran, <MathBlock inline math={String.raw`\tilde S_n/\sigma^2 \sim \chi^2_{n-1}/(n-1)`} />, and the two are independent. That is precisely the
        definition of Student’s distribution:
      </p>
      <MathBlock math={String.raw`T_n \sim t_{n-1} \quad \text{under } H_0 .`} />
      <p>
        Notice that σ cancelled — the distribution of <MathBlock inline math="T_n" /> is free of the unknown σ. The{' '}
        <ConceptLink conceptId="t-test">Student’s test</ConceptLink> with <em>non-asymptotic</em> level <MathBlock inline math={String.raw`\alpha \in (0,1)`} /> is
      </p>
      <MathBlock math={String.raw`\psi_\alpha = \mathbb 1\{|T_n| > q_{\alpha/2}\},`} />
      <p>
        where <MathBlock inline math={String.raw`q_{\alpha/2}`} /> is the (1 − α/2)-quantile of <MathBlock inline math="t_{n-1}" />. This is a{' '}
        <ConceptLink conceptId="two-sided-test">two-sided test</ConceptLink> whose Type 1 error is exactly α for every n, not just in the limit.
      </p>

      <h3>The one-sided test</h3>
      <p>To test</p>
      <MathBlock math={String.raw`H_0:\ \mu \le \mu_0 \qquad\text{vs}\qquad H_1:\ \mu > \mu_0,`} />
      <p>use</p>
      <MathBlock math={String.raw`T_n = \frac{\sqrt n\,(\bar X_n - \mu_0)}{\sqrt{\tilde S_n}} \sim t_{n-1}\ \ \text{at } \mu = \mu_0, \qquad \psi_\alpha = \mathbb 1\{T_n > q_\alpha\},`} />
      <p>
        with <MathBlock inline math={String.raw`q_\alpha`} /> the (1 − α)-quantile of <MathBlock inline math="t_{n-1}" />. For μ &lt; μ₀ the statistic is
        shifted left, so the probability of rejecting is even smaller than α: the boundary μ = μ₀ is the worst case.
      </p>

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: A five-observation t-test that a z-test gets wrong</p>
        <p>
          We observe n = 5 Gaussian measurements: 3, 5, 4, 6, 2. Test <MathBlock inline math={String.raw`H_0: \mu = 2.5`} /> vs{' '}
          <MathBlock inline math={String.raw`H_1: \mu \ne 2.5`} /> at level 5%.
        </p>
        <p className="mt-2"><strong>Step 1 — Sample mean:</strong></p>
        <MathBlock math={String.raw`\bar X_5 = \frac{3+5+4+6+2}{5} = \frac{20}{5} = 4 .`} />
        <p className="mt-2"><strong>Step 2 — Unbiased variance:</strong> deviations are −1, 1, 0, 2, −2, with squares 1, 1, 0, 4, 4.</p>
        <MathBlock math={String.raw`\tilde S_5 = \frac{1+1+0+4+4}{5-1} = \frac{10}{4} = 2.5 .`} />
        <p className="mt-2"><strong>Step 3 — Test statistic:</strong></p>
        <MathBlock math={String.raw`T_5 = \frac{\sqrt5\,(4 - 2.5)}{\sqrt{2.5}} = 1.5\sqrt{\frac{5}{2.5}} = 1.5\sqrt2 \approx 2.121 .`} />
        <p className="mt-2"><strong>Step 4 — Compare with the right quantile:</strong> under H₀, <MathBlock inline math={String.raw`T_5 \sim t_4`} />, whose 97.5% quantile is 2.776.</p>
        <MathBlock math={String.raw`|T_5| = 2.121 < 2.776 \ \Rightarrow\ \text{fail to reject } H_0 .`} />
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> had we naively used the Gaussian quantile 1.96 (pretending S̃₅ were the true σ²), we would have rejected,
          since 2.121 &gt; 1.96. With only 4 degrees of freedom the estimated variance is itself very noisy, and the t-quantile — 42% larger —
          correctly accounts for that. Set d = 4 in the widget above to see the gap.
        </p>
      </div>

      {/* ══════════════ SECTION 5 ══════════════ */}
      <h2>The Two-Sample t-Test and Welch–Satterthwaite</h2>

      <p>
        Back to the cholesterol trial with small samples. We want the distribution of the{' '}
        <ConceptLink conceptId="two-sample-t-test">two-sample statistic</ConceptLink>
      </p>
      <MathBlock math={String.raw`\frac{\bar X_n - \bar Y_m - (\Delta_d - \Delta_c)}{\sqrt{\dfrac{\hat\sigma_d^2}{n} + \dfrac{\hat\sigma_c^2}{m}}} .`} />
      <p>
        When σ²_d ≠ σ²_c the denominator mixes two independent χ² pieces with different scales, and the ratio is no longer exactly Student. It
        is, however, very close to one:
      </p>
      <MathBlock math={String.raw`\frac{\bar X_n - \bar Y_m - (\Delta_d - \Delta_c)}{\sqrt{\dfrac{\hat\sigma_d^2}{n} + \dfrac{\hat\sigma_c^2}{m}}} \approx t_N,`} />
      <p>with the <ConceptLink conceptId="welch-satterthwaite">Welch–Satterthwaite</ConceptLink> degrees of freedom</p>
      <MathBlock math={String.raw`N = \frac{\left(\hat\sigma_d^2/n + \hat\sigma_c^2/m\right)^2}{\dfrac{\hat\sigma_d^4}{n^2(n-1)} + \dfrac{\hat\sigma_c^4}{m^2(m-1)}} \ \ge\ \min(n, m) - 1 .`} />
      <p>
        In practice N is rarely an integer and we round it. A quick shorthand, used in the slides, is <MathBlock inline math={String.raw`N = \min(n,m)`} /> (the strictly conservative choice is min(n, m) − 1):
        fewer degrees of freedom means a fatter-tailed reference distribution, larger quantiles and a slightly larger p-value.
      </p>

      <h3>The example, revisited</h3>
      <p>
        With the slide’s n = 70, m = 50 numbers and its statistic value 1.57, the shorthand N = min(70, 50) = 50 gives{' '}
        <MathBlock inline math={String.raw`q_{5\%} = 1.68`} /> and p-value <MathBlock inline math={String.raw`\mathbb P[t_{50} > 1.57] = 0.0614`} />. The W-S formula
        gives
      </p>
      <MathBlock math={String.raw`N = \frac{\left(\frac{5198.4}{70} + \frac{3867.0}{50}\right)^2}{\frac{5198.4^2}{70^2(70-1)} + \frac{3867.0^2}{50^2(50-1)}} = 113.78,`} />
      <p>
        which we round to 113, giving p-value <MathBlock inline math={String.raw`\mathbb P[t_{113} > 1.57] = 0.0596`} /> — almost the Gaussian answer
        0.0582, as expected with over 100 degrees of freedom.
      </p>

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: The small trial (n = 20, m = 12)</p>
        <p>Same means and variances as before, but only 20 treated and 12 control patients.</p>
        <p className="mt-2"><strong>Step 1 — Standard error:</strong></p>
        <MathBlock math={String.raw`\frac{5198.4}{20} + \frac{3867.0}{12} = 259.92 + 322.25 = 582.17, \qquad \sqrt{582.17} \approx 24.13 .`} />
        <p className="mt-2"><strong>Step 2 — Statistic:</strong></p>
        <MathBlock math={String.raw`\frac{156.4 - 132.7}{24.13} = \frac{23.7}{24.13} \approx 0.982 .`} />
        <p className="mt-2"><strong>Step 3 — Shorthand N = min(20, 12) = 12:</strong> <MathBlock inline math={String.raw`q_{5\%}(t_{12}) = 1.78`} />, and</p>
        <MathBlock math={String.raw`\text{p-value} = \mathbb P[t_{12} > 0.982] \approx 17.27\% .`} />
        <p className="mt-2"><strong>Step 4 — Welch–Satterthwaite:</strong></p>
        <MathBlock math={String.raw`N = \frac{582.17^2}{\frac{5198.4^2}{20^2\cdot 19} + \frac{3867.0^2}{12^2\cdot 11}} = \frac{338{,}922}{3555.7 + 9440.5} = \frac{338{,}922}{12{,}996.2} \approx 26.07 \to 26,`} />
        <MathBlock math={String.raw`\text{p-value} = \mathbb P[t_{26} > 0.982] \approx 16.76\% .`} />
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> with these small groups there is no evidence that the drug beats placebo (p ≈ 17%). The W-S value N ≈ 26 is
          larger than the shorthand 12 — the shorthand is safe but wasteful — and both choices lead to the same decision here.
        </p>
      </div>

      <ExpandableReading title="Where does the Welch–Satterthwaite formula come from?">
        <p>
          Write <MathBlock inline math={String.raw`W = \hat\sigma_d^2/n + \hat\sigma_c^2/m`} />. By Cochran, each piece is a scaled χ²:{' '}
          <MathBlock inline math={String.raw`\hat\sigma_d^2/n \sim \frac{\sigma_d^2}{n(n-1)}\chi^2_{n-1}`} />, so its variance is{' '}
          <MathBlock inline math={String.raw`2\sigma_d^4/(n^2(n-1))`} />; similarly for the control group.
        </p>
        <p className="mt-2">
          If W were exactly <MathBlock inline math={String.raw`\frac{\mathbb E[W]}{N}\chi^2_N`} />, its variance would be{' '}
          <MathBlock inline math={String.raw`2\,\mathbb E[W]^2/N`} />. Satterthwaite’s idea is to pick N so that the variances match:
        </p>
        <MathBlock math={String.raw`\frac{2\left(\sigma_d^2/n + \sigma_c^2/m\right)^2}{N} = \frac{2\sigma_d^4}{n^2(n-1)} + \frac{2\sigma_c^4}{m^2(m-1)} .`} />
        <p>
          Solving for N and plugging in the estimates gives the formula. It is a moment-matching approximation, which is why the two-sample
          statistic is only <em>approximately</em> t-distributed. (If you are willing to assume σ²_d = σ²_c, a pooled-variance version is exactly
          t with n + m − 2 degrees of freedom.) A small caveat on the bound: in general N always lies between min(n, m) − 1 and n + m − 2; the
          slides’ rounder “≥ min(n, m)” is the usual informal version, and min(n, m) − 1 is the value that is guaranteed to be
          conservative.
        </p>
      </ExpandableReading>

      <h3>Discussion: when to use Student’s test</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Advantage</h4>
          <p className="text-sm text-green-700 dark:text-green-300">
            Non-asymptotic: it can be run on small samples, with exact level α. And it can always be used for large samples too, since t_d → N(0,1)
            — you lose nothing by using it.
          </p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
          <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">Drawback</h4>
          <p className="text-sm text-amber-700 dark:text-amber-300">
            It relies on the assumption that the sample is Gaussian. With small n and skewed or heavy-tailed data, the exact level is lost.
            Chapter 8 shows how to test that assumption.
          </p>
        </div>
      </div>

      <DecisionScenario
        scenario="A start-up runs a pilot: 8 users try a new onboarding flow and you record time-to-first-action; 10 users get the old flow. A histogram of each group looks roughly bell-shaped, and the two sample variances differ by a factor of three. Your colleague proposes the asymptotic two-sample z-test (compare to 1.645). What should you do?"
        options={[
          {
            label: 'Use the two-sample t-test with Welch–Satterthwaite (or min(n, m)) degrees of freedom',
            feedback:
              'Right. With 8 and 10 observations Slutsky’s approximation is not trustworthy, and the variance estimates are themselves noisy. Under the (roughly checked) Gaussian assumption the Welch statistic is approximately t_N with N from the W-S formula — here somewhere between 7 and 16 — so the critical value is noticeably larger than 1.645. The unequal variances are exactly the case Welch handles.',
            isCorrect: true,
          },
          {
            label: 'Use the z-test: the means are Gaussian anyway, so N(0,1) is exact',
            feedback:
              'It is a natural thought — and it would be correct if σ²_d and σ²_c were known. But we divide by estimated variances, and with single-digit sample sizes that extra randomness fattens the tails. Using 1.645 would make the actual Type 1 error noticeably larger than 5%.',
            isCorrect: false,
          },
          {
            label: 'Pool the two groups’ variances and use t with n + m − 2 = 16 degrees of freedom',
            feedback:
              'The pooled t-test is exact — but only when the two variances are equal. Here they differ by a factor of three, and with unequal group sizes the pooled test can have the wrong level. Welch’s version drops the equal-variance assumption at the cost of an approximate (but very accurate) t reference.',
            isCorrect: false,
          },
        ]}
      />

      {/* ══════════════ SECTION 6 ══════════════ */}
      <h2>A Test Based on the MLE: Wald’s Test</h2>

      <p>
        The t-test needs Gaussian data. For a general parametric model we fall back on asymptotics — but now with a much more powerful tool than
        the CLT for a mean: the asymptotic normality of the <ConceptLink conceptId="maximum-likelihood-estimator">MLE</ConceptLink>.
      </p>
      <p>
        Consider an i.i.d. sample <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> with statistical model{' '}
        <MathBlock inline math={String.raw`(E, (\mathbb P_\theta)_{\theta\in\Theta})`} />, where <MathBlock inline math={String.raw`\Theta \subseteq \mathbb R^d`} /> (d ≥ 1),
        and let <MathBlock inline math={String.raw`\theta_0 \in \Theta`} /> be fixed and given. Writing θ* for the true parameter, test
      </p>
      <MathBlock math={String.raw`H_0:\ \theta^* = \theta_0 \qquad\text{vs}\qquad H_1:\ \theta^* \ne \theta_0 .`} />
      <p>
        Let <MathBlock inline math={String.raw`\hat\theta^{MLE}_n`} /> be the MLE and assume the MLE technical conditions hold. By{' '}
        <ConceptLink conceptId="mle-asymptotic-normality">asymptotic normality of the MLE</ConceptLink>, if H₀ is true,
      </p>
      <MathBlock math={String.raw`\sqrt n\, I(\theta_0)^{1/2}\left(\hat\theta_n^{MLE} - \theta_0\right) \xrightarrow[n\to\infty]{(d)} \mathcal N_d(0, I_d),`} />
      <p>
        where I(θ) is the <ConceptLink conceptId="fisher-information">Fisher information</ConceptLink> matrix. The matrix square root may be
        evaluated at θ₀, at θ* (the same thing under H₀) or, by Slutsky, at the consistent estimate <MathBlock inline math={String.raw`\hat\theta_n^{MLE}`} />.
        Taking the squared norm of this standard Gaussian vector yields a χ²_d limit:
      </p>
      <MathBlock math={String.raw`T_n = \underbrace{n\left(\hat\theta_n^{MLE} - \theta_0\right)^\top I(\hat\theta^{MLE})\left(\hat\theta_n^{MLE} - \theta_0\right)}_{T_n} \xrightarrow[n\to\infty]{(d)} \chi^2_d .`} />
      <p>
        <ConceptLink conceptId="wald-test">Wald’s test</ConceptLink> with asymptotic level α ∈ (0, 1) is
      </p>
      <MathBlock math={String.raw`\psi = \mathbb 1\{T_n > q_\alpha\}, \qquad q_\alpha = (1-\alpha)\text{-quantile of } \chi^2_d \ \text{(see tables)} .`} />
      <p>
        In plain words: Wald measures how far the MLE landed from θ₀, in units adapted to the estimator’s own uncertainty (directions where
        the Fisher information is large count more), and rejects if that distance is unusually large for a χ²_d variable.
      </p>

      <div className={amberBox}>
        <p className="font-medium">Remark: valid, but not always the best.</p>
        <p className="mt-1 text-sm">
          Wald’s test is also <em>valid</em> (its level is still α asymptotically) if H₁ has the form “θ &gt; θ₀”, “θ &lt; θ₀” or “θ = θ₁”. But it
          is then <em>less powerful</em> than a test that uses the direction of the alternative — it wastes rejection probability on deviations
          the alternative does not allow. For a one-dimensional one-sided problem, use the signed statistic{' '}
          <MathBlock inline math={String.raw`\sqrt{n I(\hat\theta)}\,(\hat\theta - \theta_0)`} /> with a one-sided Gaussian quantile instead.
        </p>
      </div>

      {/* ══════════════ SECTION 7 ══════════════ */}
      <h2>A Test Based on the Log-Likelihood: The Likelihood Ratio Test</h2>

      <p>
        Wald’s test looks at the distance between parameters. A second classic idea looks at the distance between{' '}
        <ConceptLink conceptId="log-likelihood">log-likelihood</ConceptLink> values: if forcing the null constraints costs us a lot of
        likelihood, the data disagree with H₀.
      </p>
      <p>
        Same i.i.d. model with <MathBlock inline math={String.raw`\Theta\subseteq\mathbb R^d`} />. Suppose the null hypothesis fixes the last d − r
        coordinates:
      </p>
      <MathBlock math={String.raw`H_0:\ (\theta_{r+1},\dots,\theta_d) = (\theta_{r+1}^{(0)},\dots,\theta_d^{(0)})`} />
      <p>for some fixed, given numbers. Define the unconstrained and the constrained MLEs</p>
      <MathBlock math={String.raw`\hat\theta_n = \underset{\theta\in\Theta}{\operatorname{argmax}}\ \ell_n(\theta)\ \ \text{(MLE)}, \qquad \hat\theta_n^c = \underset{\theta\in\Theta_0}{\operatorname{argmax}}\ \ell_n(\theta)\ \ \text{(“constrained MLE”)},`} />
      <MathBlock math={String.raw`\Theta_0 = \left\{\theta\in\Theta:\ (\theta_{r+1},\dots,\theta_d) = (\theta_{r+1}^{(0)},\dots,\theta_d^{(0)})\right\}.`} />
      <p>The test statistic is</p>
      <MathBlock math={String.raw`T_n = 2\left(\ell_n(\hat\theta_n) - \ell_n(\hat\theta_n^c)\right) \ \ge 0 .`} />

      <div className={blueBox}>
        <p className="font-semibold">Wilks’ theorem</p>
        <p className="mt-1">
          Assume H₀ is true and the MLE technical conditions are satisfied. Then{' '}
          <MathBlock inline math={String.raw`T_n \xrightarrow[n\to\infty]{(d)} \chi^2_{d-r}`} /> (see{' '}
          <ConceptLink conceptId="wilks-theorem">Wilks’ theorem</ConceptLink>).
        </p>
      </div>
      <p>
        The <ConceptLink conceptId="likelihood-ratio-test">likelihood ratio test</ConceptLink> with asymptotic level α ∈ (0, 1) is
      </p>
      <MathBlock math={String.raw`\psi = \mathbb 1\{T_n > q_\alpha\}, \qquad q_\alpha = (1-\alpha)\text{-quantile of } \chi^2_{d-r} .`} />
      <p>
        The degrees of freedom count the <em>constraints</em> imposed by H₀ (d − r of them), not the dimension of the model. The r free
        coordinates are re-estimated under H₀ and cost no degrees of freedom.
      </p>

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Is the coin fair? Wald vs. likelihood ratio</p>
        <p>
          We toss a coin n = 100 times and see 60 heads. Model: <MathBlock inline math={String.raw`X_i \overset{iid}{\sim}\mathrm{Ber}(p)`} />, so d = 1. Test{' '}
          <MathBlock inline math={String.raw`H_0: p = 0.5`} /> vs <MathBlock inline math={String.raw`H_1: p \ne 0.5`} /> at level 5%; then r = 0 and both statistics
          are compared with <MathBlock inline math={String.raw`q_{5\%}(\chi^2_1) = 3.841`} />.
        </p>
        <p className="mt-2"><strong>Step 1 — MLE and Fisher information:</strong></p>
        <MathBlock math={String.raw`\hat p = \frac{60}{100} = 0.6, \qquad I(p) = \frac{1}{p(1-p)} \ \Rightarrow\ I(\hat p) = \frac{1}{0.6\times0.4} = \frac{1}{0.24}.`} />
        <p className="mt-2"><strong>Step 2 — Wald statistic:</strong></p>
        <MathBlock math={String.raw`T_n^{W} = n(\hat p - 0.5)^2 I(\hat p) = 100\times\frac{(0.1)^2}{0.24} = \frac{1}{0.24} \approx 4.167 > 3.841 .`} />
        <p className="mt-2"><strong>Step 3 — Log-likelihoods:</strong> <MathBlock inline math={String.raw`\ell_n(p) = 60\ln p + 40\ln(1-p)`} />.</p>
        <MathBlock math={String.raw`\ell_n(0.6) = 60(-0.5108) + 40(-0.9163) = -30.650 - 36.652 = -67.301,`} />
        <MathBlock math={String.raw`\ell_n(0.5) = 100\ln 0.5 = 100(-0.6931) = -69.315 .`} />
        <p className="mt-2"><strong>Step 4 — Likelihood ratio statistic:</strong> the constrained MLE is just <MathBlock inline math={String.raw`\hat p^c = 0.5`} />.</p>
        <MathBlock math={String.raw`T_n^{LR} = 2\left(-67.301 - (-69.315)\right) = 2(2.014) \approx 4.027 > 3.841 .`} />
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> both tests reject at 5% (asymptotic p-values ≈ 0.041 and ≈ 0.045). The two statistics are close but not
          equal: they agree to first order under H₀ and differ by terms that vanish as n → ∞. (Evaluating the Fisher information at p₀ = 0.5
          instead gives the Wald value 100 × 0.01/0.25 = 4.0 — yet another asymptotically equivalent choice.)
        </p>
      </div>

      <ExpandableReading title="Why do Wald and the likelihood ratio agree? A Taylor-expansion sketch">
        <p>
          Take d = 1 for simplicity and expand the log-likelihood around its maximiser <MathBlock inline math={String.raw`\hat\theta_n`} />, where{' '}
          <MathBlock inline math={String.raw`\ell_n'(\hat\theta_n) = 0`} />:
        </p>
        <MathBlock math={String.raw`\ell_n(\theta_0) \approx \ell_n(\hat\theta_n) + \tfrac12 \ell_n''(\hat\theta_n)(\theta_0 - \hat\theta_n)^2 .`} />
        <p>
          By the law of large numbers, <MathBlock inline math={String.raw`-\ell_n''(\hat\theta_n)/n \to I(\theta_0)`} />. Therefore
        </p>
        <MathBlock math={String.raw`2\left(\ell_n(\hat\theta_n) - \ell_n(\theta_0)\right) \approx n\, I(\theta_0)\,(\hat\theta_n - \theta_0)^2,`} />
        <p>
          which is exactly the Wald statistic. Since <MathBlock inline math={String.raw`\sqrt{n I(\theta_0)}(\hat\theta_n - \theta_0) \to \mathcal N(0,1)`} />, both converge to
          χ²₁. In higher dimensions the same argument, applied only to the constrained directions, gives a χ² limit with d − r degrees of freedom: that is the content of Wilks’
          theorem. The approximation is about a quadratic — if the log-likelihood is far from quadratic (small n, parameter near the boundary),
          the two tests can disagree noticeably.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 8 ══════════════ */}
      <h2>Implicit Hypotheses and Wald’s Test via the Delta Method</h2>

      <p>
        Many interesting nulls do not pin θ down to a single point. “The two treatments have the same effect” is θ₁ = θ₂, whatever their common
        value. Such statements are <ConceptLink conceptId="implicit-hypothesis">implicit hypotheses</ConceptLink>.
      </p>
      <p>
        Let <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> be i.i.d. and let <MathBlock inline math={String.raw`\theta\in\mathbb R^d`} /> be a parameter associated with the
        distribution of X₁ (a moment, the parameter of a statistical model, …). Let <MathBlock inline math={String.raw`g:\mathbb R^d\to\mathbb R^k`} /> be continuously
        differentiable, with k ≤ d and ∇g(θ) of full rank k, and consider
      </p>
      <MathBlock math={String.raw`H_0:\ g(\theta) = 0 \qquad\text{vs}\qquad H_1:\ g(\theta) \ne 0 .`} />
      <p>
        Examples: <MathBlock inline math={String.raw`g(\theta) = (\theta_1,\theta_2)`} /> (k = 2) tests that the first two coordinates are both zero;{' '}
        <MathBlock inline math={String.raw`g(\theta) = \theta_1 - \theta_2`} /> (k = 1) tests their equality.
      </p>

      <h3>The delta method, in k dimensions</h3>
      <p>Suppose an <ConceptLink conceptId="asymptotic-normality">asymptotically normal</ConceptLink> estimator is available:</p>
      <MathBlock math={String.raw`\sqrt n\left(\hat\theta_n - \theta\right) \xrightarrow[n\to\infty]{(d)} \mathcal N_d(0, \Sigma(\theta)).`} />
      <p>The <ConceptLink conceptId="multivariate-delta-method">multivariate delta method</ConceptLink> gives</p>
      <MathBlock math={String.raw`\sqrt n\left(g(\hat\theta_n) - g(\theta)\right) \xrightarrow[n\to\infty]{(d)} \mathcal N_k(0, \Gamma(\theta)), \qquad \Gamma(\theta) = \nabla g(\theta)^\top \Sigma(\theta)\nabla g(\theta) \in \mathbb R^{k\times k},`} />
      <p>
        where <MathBlock inline math={String.raw`\nabla g(\theta)`} /> is the d × k matrix of partial derivatives. Assume Σ(θ) is invertible and ∇g(θ) has rank k;
        then Γ(θ) is invertible and we can standardise:
      </p>
      <MathBlock math={String.raw`\sqrt n\,\Gamma(\theta)^{-1/2}\left(g(\hat\theta_n) - g(\theta)\right) \xrightarrow[n\to\infty]{(d)} \mathcal N_k(0, I_k).`} />

      <h3>Wald’s test for implicit hypotheses</h3>
      <p>Then, by Slutsky’s theorem, if Γ(θ) is continuous in θ we may plug in the estimate:</p>
      <MathBlock math={String.raw`\sqrt n\,\Gamma(\hat\theta_n)^{-1/2}\left(g(\hat\theta_n) - g(\theta)\right) \xrightarrow[n\to\infty]{(d)} \mathcal N_k(0, I_k).`} />
      <p>Hence, if H₀ is true, i.e. g(θ) = 0, the squared norm is χ² with k degrees of freedom:</p>
      <MathBlock math={String.raw`T_n = \underbrace{n\, g(\hat\theta_n)^\top \Gamma^{-1}(\hat\theta_n)\, g(\hat\theta_n)}_{T_n} \xrightarrow[n\to\infty]{(d)} \chi^2_k .`} />
      <p>The test with asymptotic level α is</p>
      <MathBlock math={String.raw`\psi = \mathbb 1\{T_n > q_\alpha\}, \qquad q_\alpha = (1-\alpha)\text{-quantile of } \chi^2_k .`} />

      <div className={greenBox}>
        <p className="font-medium">
          Key insight: the degrees of freedom are always “how many independent equations does H₀ impose?” — d for Wald with H₀: θ = θ₀, d − r for
          the likelihood ratio test, and k for an implicit hypothesis g(θ) = 0 with g valued in ℝ^k. When g(θ) = θ − θ₀ (k = d) and θ̂ is the MLE
          with Σ = I⁻¹, this test reduces exactly to the original Wald test.
        </p>
      </div>

      <ExpandableReading title="A concrete implicit test: do two coordinates agree?">
        <p>
          Take θ ∈ ℝ² estimated by θ̂ₙ with asymptotic covariance Σ, and g(θ) = θ₁ − θ₂. Then <MathBlock inline math={String.raw`\nabla g = (1, -1)^\top`} /> and
        </p>
        <MathBlock math={String.raw`\Gamma = (1, -1)\begin{pmatrix}\Sigma_{11} & \Sigma_{12}\\ \Sigma_{12} & \Sigma_{22}\end{pmatrix}\begin{pmatrix}1\\-1\end{pmatrix} = \Sigma_{11} - 2\Sigma_{12} + \Sigma_{22},`} />
        <p>
          the familiar variance of a difference. The statistic is <MathBlock inline math={String.raw`T_n = n(\hat\theta_1 - \hat\theta_2)^2/\hat\Gamma`} /> and is compared with
          χ²₁ quantiles (3.841 at 5%). Equivalently, <MathBlock inline math={String.raw`\sqrt{T_n}`} /> is compared with 1.96 — a two-sided z-test on the difference.
        </p>
        <p className="mt-2">
          A common pitfall is to forget the covariance term Σ₁₂. If θ̂₁ and θ̂₂ come from the same data they are usually correlated, and ignoring
          that correlation can make the test far too liberal or too conservative.
        </p>
      </ExpandableReading>

      <KeyTakeaways
        items={[
          'χ²_d is the law of a sum of d squared independent N(0,1) variables: mean d, variance 2d. Squared norms of (asymptotically) standard Gaussian vectors are (asymptotically) χ².',
          'Cochran: for Gaussian data X̄ₙ ⊥ Sₙ and nSₙ/σ² ∼ χ²ₙ₋₁ for every n; use S̃ₙ = nSₙ/(n−1) as the unbiased variance estimate.',
          'For small Gaussian samples with unknown σ², use the t-test: √n(X̄ₙ − μ₀)/√S̃ₙ ∼ tₙ₋₁ exactly, so compare with t quantiles — they are larger than Gaussian ones and the gap matters for small n.',
          'Comparing two groups with unequal variances, use the Welch two-sample t-test with Welch–Satterthwaite degrees of freedom (or the quick shorthand min(n, m); min(n, m) − 1 is guaranteed conservative).',
          'In any regular parametric model, Wald’s test (MLE distance weighted by Fisher information) and the likelihood ratio test (twice the log-likelihood gap) are asymptotically χ², with degrees of freedom equal to the number of constraints; the delta method extends Wald to implicit hypotheses g(θ) = 0.',
          'All of this assumes a parametric (often Gaussian) model. Next, Chapter 8 asks how to test the model itself — goodness of fit via χ², Kolmogorov–Smirnov and QQ-plots.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>
          Let Z₁, Z₂, Z₃ be iid N(0,1). Give the distribution, mean and variance of Z₁² + Z₂² + Z₃². What is the distribution of
          Z₁/√((Z₂² + Z₃²)/2)?
        </li>
        <li>
          A sample of n = 10 Gaussian observations has X̄ = 12.4 and S̃ₙ = 9. Carry out the two-sided t-test of H₀: μ = 10 at level 5%
          (q₀.₉₇₅(t₉) ≈ 2.262). Would a z-test with 1.96 reach the same conclusion?
        </li>
        <li>
          Using Cochran’s theorem, compute E[Sₙ] and E[S̃ₙ]. Why does centring at X̄ₙ instead of μ cost exactly one degree of freedom?
        </li>
        <li>
          In the cholesterol example with n = 20 and m = 12, which choice of degrees of freedom — min(n, m) or Welch–Satterthwaite — gives the
          larger p-value, and why is that choice called conservative?
        </li>
        <li>
          For X₁, …, Xₙ iid Poisson(λ), write down Wald’s statistic and the likelihood ratio statistic for H₀: λ = λ₀ (recall I(λ) = 1/λ). What
          limiting distribution does each have under H₀?
        </li>
        <li>
          θ ∈ ℝ⁴ and you want to test H₀: θ₁ = θ₂ = θ₃. Write this as g(θ) = 0 for a suitable g. What is k, and what quantile do you compare the
          Wald statistic with at level 5%?
        </li>
      </ol>

      <QuizSection chapterId="ch7" />
    </ChapterLayout>
  )
}
