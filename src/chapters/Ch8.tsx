import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { KSQQPlotWidget } from '../components/widgets/KSQQPlotWidget'
import { chapters } from '../data/chapters'

const meta = chapters[7]

const zodiac: [string, number][] = [
  ['Aries', 23], ['Taurus', 20], ['Gemini', 18], ['Cancer', 23], ['Leo', 20], ['Virgo', 19],
  ['Libra', 18], ['Scorpio', 21], ['Sagittarius', 19], ['Capricorn', 22], ['Aquarius', 24], ['Pisces', 29],
]

const th = 'px-3 py-1 border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 font-semibold'
const td = 'px-3 py-1 border border-gray-300 dark:border-gray-600 text-center'

export default function Ch8() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Goodness-of-fit testing`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Explain what a goodness-of-fit test is and why it needs no parametric model under the alternative</li>
          <li>Set up categorical data as a multinomial model on the simplex Δ<sub>K</sub> and find its MLE</li>
          <li>Compute the χ² goodness-of-fit statistic, its degrees of freedom (K − 1) and its p-value</li>
          <li>Define the empirical CDF and state the Glivenko–Cantelli and Donsker theorems</li>
          <li>Compute the Kolmogorov–Smirnov statistic by hand from the order statistics and use the K-S table</li>
          <li>Explain why the K-S statistic is pivotal, and why plugging in estimated parameters requires the Kolmogorov–Lilliefors test instead</li>
          <li>Read a QQ-plot and recognise heavy tails, light tails and skewness</li>
        </ul>
      </div>

      {/* ══════════════════ SECTION 1 ══════════════════ */}
      <h2>What Is a Goodness-of-Fit Test?</h2>

      <p>
        So far every test we have built lived inside a parametric model: we assumed the data were, say, Gaussian, and asked a
        question about the mean or the variance. In this chapter we flip the question around. Let <MathBlock math="X" inline /> be a random
        variable and suppose we observe i.i.d. copies of it. We now want to answer questions like:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>Does <MathBlock math="X" inline /> have distribution <MathBlock math={String.raw`\mathcal N(0,1)`} inline />? (Recall that the Student's T test of Chapter 7 relied on exactly this kind of assumption.)</li>
        <li>Does <MathBlock math="X" inline /> have distribution <MathBlock math={String.raw`\mathcal U([0,1])`} inline />?</li>
        <li>Does <MathBlock math="X" inline /> have PMF <MathBlock math={String.raw`p_1 = 0.3,\ p_2 = 0.5,\ p_3 = 0.2`} inline />?</li>
      </ul>
      <p>
        These are all <ConceptLink conceptId="goodness-of-fit">goodness-of-fit</ConceptLink> (GoF) tests: we want to know whether a hypothesized
        distribution is a good fit for the data. They are still <ConceptLink conceptId="hypothesis-test">hypothesis tests</ConceptLink>, with a{' '}
        <ConceptLink conceptId="null-hypothesis">null hypothesis</ConceptLink> that pins down one distribution. The key characteristic is that there is{' '}
        <strong>no parametric modeling</strong>: the alternative is "anything else", not "a Gaussian with a different mean".
      </p>

      <h3>Two motivating examples</h3>
      <p>
        <strong>Zodiac signs.</strong> Can your zodiac sign predict how successful you will be later in life? Fortune magazine collected the signs
        of 256 heads of Fortune 500 companies:
      </p>
      <div className="overflow-x-auto my-3">
        <table className="text-sm border-collapse mx-auto">
          <thead><tr><th className={th}>Sign</th>{zodiac.map(([s]) => <th key={s} className={th}>{s.slice(0, 3)}</th>)}</tr></thead>
          <tbody><tr><td className={td}>Count</td>{zodiac.map(([s, c]) => <td key={s} className={td}>{c}</td>)}</tr></tbody>
        </table>
      </div>
      <p>
        If signs were irrelevant we would expect about <MathBlock math="256/12 = 21.33" inline /> CEOs per sign. Pisces has 29, Gemini and Libra only 18.
        Is there statistical evidence that successful people are more likely to be born under some signs than others? The null hypothesis is the
        uniform distribution <MathBlock math={String.raw`\mathbf p^0 = (\tfrac1{12},\dots,\tfrac1{12}) \in \Delta_{12}`} inline />.
      </p>
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-sm text-amber-800 dark:text-amber-200">
        <p className="font-semibold mb-1">What this test can and cannot tell us</p>
        <p>
          The goodness-of-fit test only compares the CEOs' signs with a reference distribution. Two design problems limit what it can say.
          First, the right reference is not exactly uniform: signs span 29 to 32 days and births are seasonal, so the fair comparison is the
          distribution of signs among <em>all</em> people of the same birth cohorts and countries as the CEOs. Second, and more fundamentally,
          the data contain <strong>only successful people</strong>. Even a clear departure from the reference would show an{' '}
          <em>association</em> between sign and being a Fortune 500 CEO in this sample, not that a sign <em>predicts</em> success: for that we
          would need the success rates of comparable people born under each sign (a sample of everyone, successful or not), and even then
          season of birth could act through other factors (school-entry age, for instance) rather than through the sign itself.
        </p>
      </div>
      <p>
        <strong>Jurors.</strong> A county has 275 jurors with identified racial group. Is the jury representative of the county population?
      </p>
      <div className="overflow-x-auto my-3">
        <table className="text-sm border-collapse mx-auto">
          <thead><tr><th className={th}>Race</th><th className={th}>White</th><th className={th}>Black</th><th className={th}>Hispanic</th><th className={th}>Other</th><th className={th}>Total</th></tr></thead>
          <tbody>
            <tr><td className={td}># jurors</td><td className={td}>205</td><td className={td}>26</td><td className={td}>25</td><td className={td}>19</td><td className={td}>275</td></tr>
            <tr><td className={td}>proportion in county</td><td className={td}>0.72</td><td className={td}>0.07</td><td className={td}>0.12</td><td className={td}>0.09</td><td className={td}>1</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Here <MathBlock math="K = 4" inline /> and <MathBlock math={String.raw`\mathbf p^0 = (0.72, 0.07, 0.12, 0.09)`} inline />. Both examples share the
        same structure: a finite set of categories, observed counts, and a fully specified target distribution.
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        The conclusion is only as good as the target. For the jurors, "representative" should mean representative of the people{' '}
        <em>eligible</em> for jury service (adult citizens on the source lists), whose make-up can differ from the whole county's, and the
        275 jurors should be a fair sample of the county's juries over time. A significant mismatch says the counts are unlikely under
        that target; it does not by itself say why (source lists, exemptions, or selection at trial).
      </p>

      {/* ══════════════════ SECTION 2 ══════════════════ */}
      <h2>Discrete Distributions and the Multinomial Likelihood</h2>

      <p>
        Let <MathBlock math={String.raw`E = \{a_1,\dots,a_K\}`} inline /> be a finite space (the zodiac signs, the racial groups). Every probability
        distribution on <MathBlock math="E" inline /> is described by a vector of probabilities living in the <strong>probability simplex</strong>
      </p>
      <MathBlock math={String.raw`\Delta_K = \Big\{\mathbf p = (p_1,\dots,p_K) \in (0,1)^K : \sum_{j=1}^K p_j = 1\Big\}.`} display />
      <p>
        For <MathBlock math={String.raw`\mathbf p \in \Delta_K`} inline /> and <MathBlock math={String.raw`X \sim \mathbb P_{\mathbf p}`} inline />, we simply have{' '}
        <MathBlock math={String.raw`\mathbb P_{\mathbf p}[X = a_j] = p_j`} inline /> for <MathBlock math={String.raw`j = 1,\dots,K`} inline />. In words:{' '}
        <MathBlock math="p_j" inline /> is the chance of landing in category <MathBlock math="j" inline />, and the family{' '}
        <MathBlock math={String.raw`(\mathbb P_{\mathbf p})_{\mathbf p \in \Delta_K}`} inline /> is <em>every</em> distribution on <MathBlock math="E" inline />.
      </p>

      <h3>The testing problem</h3>
      <p>
        Let <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim} \mathbb P_{\mathbf p}`} inline /> for some unknown{' '}
        <MathBlock math={String.raw`\mathbf p \in \Delta_K`} inline />, and fix a target <MathBlock math={String.raw`\mathbf p^0 \in \Delta_K`} inline />. We want to test
      </p>
      <MathBlock math={String.raw`H_0: \mathbf p = \mathbf p^0 \quad \text{vs.} \quad H_1: \mathbf p \neq \mathbf p^0`} display />
      <p>
        with asymptotic level <MathBlock math={String.raw`\alpha \in (0,1)`} inline />. For example, if{' '}
        <MathBlock math={String.raw`\mathbf p^0 = (1/K,\dots,1/K)`} inline />, we are testing whether <MathBlock math={String.raw`\mathbb P_{\mathbf p}`} inline /> is the
        uniform distribution on <MathBlock math="E" inline /> — exactly the zodiac question.
      </p>

      <h3>Likelihood and MLE</h3>
      <p>
        Since the sample is a sequence of independent category draws, it is a{' '}
        <ConceptLink conceptId="multinomial-distribution">multinomial</ConceptLink> model with K modalities. Its{' '}
        <ConceptLink conceptId="likelihood">likelihood</ConceptLink> only depends on how many observations fell in each category:
      </p>
      <MathBlock math={String.raw`L_n(X_1,\dots,X_n,\mathbf p) = p_1^{N_1}p_2^{N_2}\cdots p_K^{N_K}, \qquad N_j = \#\{i = 1,\dots,n : X_i = a_j\}.`} display />
      <p>
        The <ConceptLink conceptId="maximum-likelihood-estimator">MLE</ConceptLink> is the vector of observed proportions:
      </p>
      <MathBlock math={String.raw`\hat{\mathbf p}_j = \frac{N_j}{n}, \qquad j = 1,\dots,K.`} display />

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-medium text-amber-800 dark:text-amber-200">
          Watch out: <MathBlock math={String.raw`\hat{\mathbf p}`} inline /> maximizes <MathBlock math={String.raw`\log L_n = \sum_j N_j\log p_j`} inline />{' '}
          <strong>under the constraint</strong> <MathBlock math={String.raw`\sum_j p_j = 1`} inline />. Without the constraint the log-likelihood increases forever
          as each <MathBlock math="p_j" inline /> grows, so you must use a Lagrange multiplier (or substitute <MathBlock math={String.raw`p_K = 1 - \sum_{j<K}p_j`} inline />).
          The multiplier works out to <MathBlock math="\lambda = n" inline />, giving <MathBlock math={String.raw`p_j = N_j/n`} inline />.
        </p>
      </div>

      {/* ══════════════════ SECTION 3 ══════════════════ */}
      <h2>The χ² Goodness-of-Fit Test</h2>

      <p>
        If <MathBlock math="H_0" inline /> is true, then <MathBlock math={String.raw`\sqrt n(\hat{\mathbf p} - \mathbf p^0)`} inline /> is asymptotically normal (each
        coordinate is a sample mean of indicators). Squaring and weighting each coordinate by <MathBlock math={String.raw`1/p_j^0`} inline /> leads to the
        following theorem.
      </p>
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-green-800 dark:text-green-200">Theorem (under H₀)</p>
        <MathBlock math={String.raw`T_n := n\sum_{j=1}^K \frac{\big(\hat{\mathbf p}_j - \mathbf p^0_j\big)^2}{\mathbf p^0_j} \xrightarrow[n\to\infty]{(d)} \chi^2_{K-1}.`} display />
      </div>
      <p>
        Reading it in plain English: multiply out <MathBlock math={String.raw`n(\hat p_j - p_j^0)^2/p_j^0 = (N_j - np_j^0)^2/(np_j^0)`} inline />, so{' '}
        <MathBlock math="T_n" inline /> is the familiar "sum of (observed − expected)² / expected". Under <MathBlock math="H_0" inline /> it behaves like a{' '}
        <ConceptLink conceptId="chi-squared-distribution">χ² random variable</ConceptLink> with <MathBlock math="K-1" inline /> degrees of freedom — one fewer
        than the number of categories.
      </p>
      <p>
        The approximation is <em>asymptotic</em>. Use it only when every expected count <MathBlock math={String.raw`np_j^0`} inline /> is reasonably large
        (a common rule of thumb is at least 5; merge sparse categories or use an exact multinomial test otherwise), and only when{' '}
        <MathBlock math={String.raw`\mathbf p^0`} inline /> is fully specified rather than estimated from the same data.
      </p>
      <p>This gives the <ConceptLink conceptId="chi-squared-gof-test">χ² goodness-of-fit test</ConceptLink> with asymptotic level α:</p>
      <MathBlock math={String.raw`\psi_\alpha = \mathbb 1\{T_n > q_\alpha\}, \qquad q_\alpha = (1-\alpha)\text{-quantile of } \chi^2_{K-1},`} display />
      <p>
        and its asymptotic <ConceptLink conceptId="p-value">p-value</ConceptLink> is{' '}
        <MathBlock math={String.raw`\mathbb P[Z > T_n \mid T_n]`} inline /> where <MathBlock math={String.raw`Z \sim \chi^2_{K-1}`} inline /> is independent of{' '}
        <MathBlock math="T_n" inline />: the probability that a fresh χ² variable beats the value we observed.
      </p>

      <ExpandableReading title="Why K − 1 degrees of freedom and not K?">
        <p>
          The vector <MathBlock math={String.raw`\sqrt n(\hat{\mathbf p} - \mathbf p^0)`} inline /> has K coordinates, but they always sum to zero because both{' '}
          <MathBlock math={String.raw`\hat{\mathbf p}`} inline /> and <MathBlock math={String.raw`\mathbf p^0`} inline /> sum to 1. Its limiting Gaussian therefore has a
          covariance matrix <MathBlock math={String.raw`\Sigma = \mathrm{diag}(\mathbf p^0) - \mathbf p^0(\mathbf p^0)^\top`} inline /> that is singular: it lives in a
          (K − 1)-dimensional hyperplane.
        </p>
        <p>
          In the lecture this is written informally as <MathBlock math={String.raw`\sqrt n\, I(\mathbf p^0)^{1/2}(\hat{\mathbf p} - \mathbf p^0) \to \mathcal N_{K-1}(0, I_{K-1})`} inline />:
          after the right rescaling (the Fisher information of the free coordinates), we get K − 1 independent standard normals, and the sum of their
          squares is <MathBlock math={String.raw`\chi^2_{K-1}`} inline />. Concretely, the rescaled vector{' '}
          <MathBlock math={String.raw`Y_j = \sqrt n(\hat p_j - p_j^0)/\sqrt{p_j^0}`} inline /> converges to a Gaussian with covariance{' '}
          <MathBlock math={String.raw`I_K - \sqrt{\mathbf p^0}\sqrt{\mathbf p^0}^\top`} inline />, a projection onto a (K − 1)-dimensional subspace. By the same
          argument as <ConceptLink conceptId="cochran-theorem">Cochran's theorem</ConceptLink>, <MathBlock math={String.raw`\|Y\|^2 = T_n`} inline /> has a χ² limit
          with as many degrees of freedom as the rank of that projection: K − 1.
        </p>
        <p>
          A useful sanity check: with K = 2 categories the test reduces to the two-sided test on a single Bernoulli proportion, whose squared Z-statistic is{' '}
          <MathBlock math={String.raw`\chi^2_1`} inline />.
        </p>
      </ExpandableReading>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Are Zodiac Signs and Jurors "Fair"?</p>
        <p><strong>Zodiac (K = 12, n = 256).</strong> Under H₀ every expected count is <MathBlock math="np_j^0 = 256/12 = 64/3 \approx 21.33" inline />.</p>
        <p className="mt-2"><strong>Step 1 — deviations.</strong> It is easiest to work with <MathBlock math="3N_j - 64" inline /> (three times the deviation):</p>
        <MathBlock math={String.raw`5,\ -4,\ -10,\ 5,\ -4,\ -7,\ -10,\ -1,\ -7,\ 2,\ 8,\ 23.`} display />
        <p className="mt-2"><strong>Step 2 — sum of squares.</strong></p>
        <MathBlock math={String.raw`25+16+100+25+16+49+100+1+49+4+64+529 = 978, \quad\text{so}\quad \sum_j (N_j - \tfrac{64}{3})^2 = \tfrac{978}{9}.`} display />
        <p className="mt-2"><strong>Step 3 — divide by the expected count.</strong></p>
        <MathBlock math={String.raw`T_n = \frac{978/9}{64/3} = \frac{978}{192} \approx 5.09.`} display />
        <p className="mt-2">
          <strong>Step 4 — compare.</strong> With K − 1 = 11 degrees of freedom, the 5% critical value is{' '}
          <MathBlock math={String.raw`q_{0.05}(\chi^2_{11}) \approx 19.68`} inline />, and the p-value is <MathBlock math={String.raw`\mathbb P[\chi^2_{11} > 5.09] \approx 0.93`} inline />.
          We do <strong>not</strong> reject H₀: the data are completely consistent with signs being irrelevant. Even Pisces' 29 is a fluctuation of the size we
          should expect among 12 categories.
        </p>
        <p className="mt-3"><strong>Jurors (K = 4, n = 275).</strong> Expected counts <MathBlock math="275 \times (0.72, 0.07, 0.12, 0.09) = (198,\ 19.25,\ 33,\ 24.75)" inline />.</p>
        <MathBlock math={String.raw`T_n = \frac{7^2}{198} + \frac{6.75^2}{19.25} + \frac{(-8)^2}{33} + \frac{(-5.75)^2}{24.75} = 0.247 + 2.367 + 1.939 + 1.336 \approx 5.89.`} display />
        <p className="mt-2">
          With 3 degrees of freedom, <MathBlock math={String.raw`q_{0.05}(\chi^2_3) \approx 7.81`} inline /> and the p-value is about 0.117. At level 5% we do not
          reject that the jury is representative (though Black jurors are somewhat over- and Hispanic jurors somewhat under-represented).
        </p>
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> the biggest single deviation does not decide the test — the χ² statistic aggregates all categories, each scaled by its
          expected count, and then compares to a reference whose spread grows with K − 1.
        </p>
      </div>

      {/* ══════════════════ SECTION 4 ══════════════════ */}
      <h2>The Empirical CDF: Consistency and Asymptotic Normality</h2>

      <p>
        What if the hypothesized distribution is continuous, like <MathBlock math={String.raw`\mathcal N(0,1)`} inline />? There are no categories to count. The
        right object is the CDF. Let <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> be <ConceptLink conceptId="iid">i.i.d.</ConceptLink> real random variables.
        Recall that the CDF of <MathBlock math="X_1" inline /> is
      </p>
      <MathBlock math={String.raw`F(t) = \mathbb P[X_1 \le t], \qquad \forall t \in \mathbb R,`} display />
      <p>and that it <strong>completely characterizes</strong> the distribution of <MathBlock math="X_1" inline />. Its data-driven counterpart is the following.</p>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-blue-800 dark:text-blue-200">Definition (empirical CDF, a.k.a. sample CDF)</p>
        <MathBlock math={String.raw`F_n(t) = \frac1n\sum_{i=1}^n \mathbb 1\{X_i \le t\} = \frac{\#\{i = 1,\dots,n : X_i \le t\}}{n}, \qquad \forall t\in\mathbb R.`} display />
      </div>
      <p>
        The <ConceptLink conceptId="empirical-cdf">empirical CDF</ConceptLink> is a staircase: it starts at 0, jumps by <MathBlock math="1/n" inline /> at every data
        point, and ends at 1. For a fixed <MathBlock math="t" inline />, each indicator <MathBlock math={String.raw`\mathbb 1\{X_i\le t\}`} inline /> is Bernoulli with
        parameter <MathBlock math="F(t)" inline />, so <MathBlock math="F_n(t)" inline /> is a sample mean of Bernoullis.
      </p>

      <h3>Consistency</h3>
      <p>By the <ConceptLink conceptId="law-of-large-numbers">law of large numbers</ConceptLink>, for all <MathBlock math={String.raw`t\in\mathbb R`} inline />,</p>
      <MathBlock math={String.raw`F_n(t) \xrightarrow[n\to\infty]{a.s.} F(t).`} display />
      <p>
        That is pointwise. The <ConceptLink conceptId="glivenko-cantelli">Glivenko–Cantelli theorem</ConceptLink>, nicknamed the <em>fundamental theorem of
        statistics</em>, says the convergence is in fact uniform:
      </p>
      <MathBlock math={String.raw`\sup_{t\in\mathbb R}|F_n(t) - F(t)| \xrightarrow[n\to\infty]{a.s.} 0.`} display />
      <p>
        The largest vertical gap anywhere between the staircase and the true CDF shrinks to zero, <ConceptLink conceptId="convergence-almost-surely">almost surely</ConceptLink>.
        With enough data, you can recover the entire distribution — no model needed.
      </p>

      <h3>Asymptotic normality</h3>
      <p>By the <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink>, for all <MathBlock math={String.raw`t\in\mathbb R`} inline />,</p>
      <MathBlock math={String.raw`\sqrt n\,\big(F_n(t) - F(t)\big) \xrightarrow[n\to\infty]{(d)} \mathcal N\big(0,\ F(t)(1-F(t))\big),`} display />
      <p>
        the variance being the Bernoulli variance <MathBlock math="F(t)(1-F(t))" inline />. It is largest near the median and vanishes in the far tails, where
        the staircase is pinned near 0 or 1. Again we want a statement about the worst case over all <MathBlock math="t" inline />:
      </p>
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-green-800 dark:text-green-200">Donsker's Theorem</p>
        <p className="text-green-800 dark:text-green-200">If <MathBlock math="F" inline /> is continuous, then</p>
        <MathBlock math={String.raw`\sqrt n\sup_{t\in\mathbb R}|F_n(t) - F(t)| \xrightarrow[n\to\infty]{(d)} \sup_{0\le t\le 1}|\mathbb B(t)|,`} display />
        <p className="text-green-800 dark:text-green-200">where <MathBlock math={String.raw`\mathbb B`} inline /> is a Brownian bridge on [0, 1].</p>
      </div>
      <p>
        <ConceptLink conceptId="donsker-theorem">Donsker's theorem</ConceptLink> is to Glivenko–Cantelli what the CLT is to the LLN: it gives the{' '}
        <MathBlock math={String.raw`1/\sqrt n`} inline /> rate and the exact limiting law of the rescaled worst-case gap. The remarkable part is that the limit{' '}
        <strong>does not depend on F</strong> (as long as F is continuous).
      </p>

      <ExpandableReading title="What is a Brownian bridge, and why does it appear?">
        <p>
          A Brownian bridge is a random continuous curve on [0, 1] that starts and ends at 0, with Gaussian marginals{' '}
          <MathBlock math={String.raw`\mathbb B(t) \sim \mathcal N(0, t(1-t))`} inline /> and covariance{' '}
          <MathBlock math={String.raw`\mathrm{Cov}(\mathbb B(s), \mathbb B(t)) = \min(s,t) - st`} inline />. You can build it from a Brownian motion W as{' '}
          <MathBlock math={String.raw`\mathbb B(t) = W(t) - tW(1)`} inline />: a random walk forced to come home.
        </p>
        <p>
          Compare with the pointwise CLT: with <MathBlock math="u = F(t)" inline />, the variance <MathBlock math="F(t)(1-F(t)) = u(1-u)" inline /> is exactly the variance of{' '}
          <MathBlock math={String.raw`\mathbb B(u)`} inline />. Donsker's theorem says the entire rescaled error curve{' '}
          <MathBlock math={String.raw`t \mapsto \sqrt n(F_n(t) - F(t))`} inline />, re-indexed by <MathBlock math="u = F(t)" inline />, behaves like one Brownian bridge.
          It is pinned at both ends because <MathBlock math="F_n" inline /> and <MathBlock math="F" inline /> both equal 0 at −∞ and 1 at +∞.
        </p>
        <p>
          The supremum of <MathBlock math={String.raw`|\mathbb B|`} inline /> has the Kolmogorov distribution,{' '}
          <MathBlock math={String.raw`\mathbb P[\sup|\mathbb B| > x] = 2\sum_{k\ge1}(-1)^{k-1}e^{-2k^2x^2}`} inline />, whose 95% quantile is about 1.358.
        </p>
      </ExpandableReading>

      {/* ══════════════════ SECTION 5 ══════════════════ */}
      <h2>The Kolmogorov–Smirnov Test</h2>

      <p>
        Let <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> be i.i.d. real random variables with unknown CDF <MathBlock math="F" inline />, and let{' '}
        <MathBlock math="F^0" inline /> be a <strong>continuous</strong> CDF. Consider
      </p>
      <MathBlock math={String.raw`H_0: F = F^0 \quad \text{v.s.} \quad H_1: F \neq F^0.`} display />
      <p>
        If <MathBlock math="F = F^0" inline />, then Glivenko–Cantelli tells us <MathBlock math={String.raw`F_n(t) \approx F^0(t)`} inline /> for all{' '}
        <MathBlock math={String.raw`t \in \mathbb R`} inline />. So a large gap between them is evidence against H₀. The{' '}
        <ConceptLink conceptId="kolmogorov-smirnov-test">Kolmogorov–Smirnov (K-S) test</ConceptLink> uses the{' '}
        <ConceptLink conceptId="test-statistic">test statistic</ConceptLink>
      </p>
      <MathBlock math={String.raw`T_n = \sup_{t\in\mathbb R}\sqrt n\,\big|F_n(t) - F^0(t)\big|.`} display />
      <p>
        By Donsker's theorem, if H₀ is true then <MathBlock math={String.raw`T_n \xrightarrow{(d)} Z`} inline />, where Z has a known distribution (the supremum of a
        Brownian bridge). The <strong>K-S test with asymptotic level α</strong> is
      </p>
      <MathBlock math={String.raw`\delta^{KS}_\alpha = \mathbb 1\{T_n > q_\alpha\},`} display />
      <p>
        where <MathBlock math={String.raw`q_\alpha`} inline /> is the <MathBlock math={String.raw`(1-\alpha)`} inline />-quantile of Z (obtained from tables), and its
        p-value is <MathBlock math={String.raw`\mathbb P[Z > T_n \mid T_n]`} inline />.
      </p>

      <h3>Computational issues</h3>
      <p>
        A supremum over all of <MathBlock math={String.raw`\mathbb R`} inline /> sounds impossible to compute. But <MathBlock math="F^0" inline /> is non-decreasing and{' '}
        <MathBlock math="F_n" inline /> is piecewise constant with jumps at <MathBlock math={String.raw`t_i = X_i`} inline />. Let{' '}
        <MathBlock math={String.raw`X_{(1)} \le X_{(2)} \le \dots \le X_{(n)}`} inline /> be the reordered sample. The expression reduces to the practical formula
      </p>
      <MathBlock math={String.raw`T_n = \sqrt n \max_{i=1,\dots,n}\Big\{\max\Big(\Big|\frac{i-1}{n} - F^0(X_{(i)})\Big|,\ \Big|\frac{i}{n} - F^0(X_{(i)})\Big|\Big)\Big\}.`} display />
      <p>
        At each order statistic we compare <MathBlock math="F^0" inline /> with the staircase height just <em>before</em> the jump,{' '}
        <MathBlock math="(i-1)/n" inline />, and just <em>after</em>, <MathBlock math="i/n" inline />. That is 2n numbers — easy.
      </p>

      <ExpandableReading title="Why only 2n points need checking">
        <p>
          Between two consecutive order statistics <MathBlock math={String.raw`X_{(i)} \le t < X_{(i+1)}`} inline />, the empirical CDF is constant at{' '}
          <MathBlock math="i/n" inline /> while <MathBlock math="F^0" inline /> increases from <MathBlock math={String.raw`F^0(X_{(i)})`} inline /> towards{' '}
          <MathBlock math={String.raw`F^0(X_{(i+1)})`} inline />. The gap <MathBlock math={String.raw`F^0(t) - i/n`} inline /> is monotone on that interval, so{' '}
          <MathBlock math={String.raw`|F_n - F^0|`} inline /> is maximized at one of the two endpoints.
        </p>
        <p>
          At the left endpoint the gap is <MathBlock math={String.raw`|i/n - F^0(X_{(i)})|`} inline />. At the right endpoint we approach{' '}
          <MathBlock math={String.raw`X_{(i+1)}`} inline /> from the left, where <MathBlock math="F_n" inline /> is still <MathBlock math="i/n" inline />, giving{' '}
          <MathBlock math={String.raw`|i/n - F^0(X_{(i+1)})|`} inline /> — which, after re-indexing, is the "before the jump" term{' '}
          <MathBlock math={String.raw`|(i'-1)/n - F^0(X_{(i')})|`} inline /> with <MathBlock math="i' = i+1" inline />. Continuity of <MathBlock math="F^0" inline /> makes the
          limit from the left equal to the value. The two tails (before <MathBlock math={String.raw`X_{(1)}`} inline /> and after <MathBlock math={String.raw`X_{(n)}`} inline />)
          are covered by <MathBlock math="i = 1" inline /> and <MathBlock math="i = n" inline />.
        </p>
      </ExpandableReading>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: K-S by Hand Against Uniform(0, 1)</p>
        <p>
          Test <MathBlock math={String.raw`H_0: X \sim \mathcal U([0,1])`} inline />, so <MathBlock math="F^0(t) = t" inline /> on [0, 1], with the n = 4 sorted observations{' '}
          <MathBlock math="0.05,\ 0.30,\ 0.45,\ 0.95" inline />.
        </p>
        <p className="mt-2"><strong>Step 1 — the two gaps at each order statistic.</strong></p>
        <div className="overflow-x-auto my-2">
          <table className="text-sm border-collapse mx-auto">
            <thead><tr><th className={th}>i</th><th className={th}>X₍ᵢ₎ = F⁰(X₍ᵢ₎)</th><th className={th}>(i−1)/n</th><th className={th}>|(i−1)/n − F⁰|</th><th className={th}>i/n</th><th className={th}>|i/n − F⁰|</th></tr></thead>
            <tbody>
              <tr><td className={td}>1</td><td className={td}>0.05</td><td className={td}>0</td><td className={td}>0.05</td><td className={td}>0.25</td><td className={td}>0.20</td></tr>
              <tr><td className={td}>2</td><td className={td}>0.30</td><td className={td}>0.25</td><td className={td}>0.05</td><td className={td}>0.50</td><td className={td}>0.20</td></tr>
              <tr><td className={td}>3</td><td className={td}>0.45</td><td className={td}>0.50</td><td className={td}>0.05</td><td className={td}>0.75</td><td className={td}><strong>0.30</strong></td></tr>
              <tr><td className={td}>4</td><td className={td}>0.95</td><td className={td}>0.75</td><td className={td}>0.20</td><td className={td}>1.00</td><td className={td}>0.05</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2"><strong>Step 2 — take the max.</strong> <MathBlock math={String.raw`D_n = \sup_t|F_n(t) - t| = 0.30`} inline />, attained just after the jump at 0.45 (three of four points are below 0.45, but the uniform only puts 45% of its mass there).</p>
        <p className="mt-2"><strong>Step 3 — scale.</strong> <MathBlock math={String.raw`T_n = \sqrt 4 \times 0.30 = 0.60`} inline />.</p>
        <p className="mt-2">
          <strong>Step 4 — decide.</strong> The K-S table on the slides tabulates the <em>unscaled</em> distance <MathBlock math="D_n" inline />: for n = 4 and α = 0.05
          the critical value is 0.62394. Since <MathBlock math="0.30 < 0.624" inline />, we fail to reject. (Equivalently, the asymptotic p-value{' '}
          <MathBlock math={String.raw`\mathbb P[Z > 0.60] \approx 0.86`} inline />, a rough figure at such a small n.)
        </p>
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> always check whether a table is for <MathBlock math="D_n" inline /> or for <MathBlock math={String.raw`\sqrt n D_n`} inline />. With
          only four points, even a gap of 0.30 is unremarkable — K-S has little power at small n.
        </p>
      </div>

      <p>
        Now explore the test interactively. The widget draws a seeded sample from a "true" distribution, overlays its empirical CDF on the{' '}
        <MathBlock math={String.raw`\mathcal N(0,1)`} inline /> CDF, highlights the largest vertical gap and reports the K-S statistic. The right panel previews the
        QQ-plot that we will meet at the end of the chapter.
      </p>

      <KSQQPlotWidget />

      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="font-medium text-green-800 dark:text-green-200">
          Key insight: under H₀, <MathBlock math={String.raw`D_n`} inline /> shrinks like <MathBlock math={String.raw`1/\sqrt n`} inline /> so <MathBlock math={String.raw`T_n`} inline /> stays
          around 0.5–1.4. Under any fixed alternative, Glivenko–Cantelli makes <MathBlock math={String.raw`D_n`} inline /> converge to a positive constant{' '}
          <MathBlock math={String.raw`\sup|F - F^0|`} inline />, so <MathBlock math={String.raw`T_n \approx \sqrt n \cdot \text{const} \to \infty`} inline />: the test eventually
          rejects every alternative. Try the t(3) option at n = 50 and then at n = 500.
        </p>
      </div>

      {/* ══════════════════ SECTION 6 ══════════════════ */}
      <h2>Pivotal Distributions, Quantiles and Tables</h2>

      <p>
        Donsker gives an asymptotic answer. For finite n we can do better, thanks to a beautiful property:{' '}
        <MathBlock math="T_n" inline /> is a <ConceptLink conceptId="pivotal-distribution">pivotal statistic</ConceptLink>. If H₀ is true, the distribution of{' '}
        <MathBlock math="T_n" inline /> does not depend on the distribution of the <MathBlock math="X_i" inline />'s, and it is easy to reproduce in simulations.
      </p>
      <p>
        Indeed, let <MathBlock math={String.raw`U_i = F^0(X_i)`} inline />, <MathBlock math={String.raw`i = 1,\dots,n`} inline />, and let <MathBlock math="G_n" inline /> be the
        empirical CDF of <MathBlock math={String.raw`U_1,\dots,U_n`} inline />. If H₀ is true, then{' '}
        <MathBlock math={String.raw`U_1,\dots,U_n \overset{i.i.d.}{\sim} \mathrm{Unif}([0,1])`} inline /> and
      </p>
      <MathBlock math={String.raw`T_n = \sup_{0\le x\le 1}\sqrt n\,|G_n(x) - x|.`} display />
      <p>
        Whatever continuous <MathBlock math="F^0" inline /> we test — Gaussian, exponential, Cauchy — the statistic is the same function of uniforms. One table
        serves them all.
      </p>

      <ExpandableReading title="Why is F⁰(X) uniform? (the probability integral transform)">
        <p>
          Suppose <MathBlock math={String.raw`X \sim F^0`} inline /> with <MathBlock math="F^0" inline /> continuous and, for simplicity, strictly increasing. For{' '}
          <MathBlock math={String.raw`u \in (0,1)`} inline />,
        </p>
        <MathBlock math={String.raw`\mathbb P[F^0(X) \le u] = \mathbb P[X \le (F^0)^{-1}(u)] = F^0\big((F^0)^{-1}(u)\big) = u,`} display />
        <p>
          which is the Uniform(0,1) CDF. Moreover, since <MathBlock math="F^0" inline /> is monotone, <MathBlock math={String.raw`X_i \le t \iff U_i \le F^0(t)`} inline />, so{' '}
          <MathBlock math={String.raw`F_n(t) = G_n(F^0(t))`} inline />. Substituting <MathBlock math="x = F^0(t)" inline /> (which sweeps out (0, 1) as t sweeps{' '}
          <MathBlock math={String.raw`\mathbb R`} inline />, by continuity) turns <MathBlock math={String.raw`\sup_t|F_n(t) - F^0(t)|`} inline /> into{' '}
          <MathBlock math={String.raw`\sup_x|G_n(x) - x|`} inline />.
        </p>
        <p>
          This is also why continuity matters: if <MathBlock math="F^0" inline /> had jumps, <MathBlock math="F^0(X)" inline /> would not be uniform and the table would be wrong.
          For discrete data use the χ² test instead.
        </p>
      </ExpandableReading>

      <h3>Quantiles and p-values by simulation</h3>
      <p>For some large integer <MathBlock math="M" inline />:</p>
      <ul className="list-disc list-inside space-y-1">
        <li>simulate M i.i.d. copies <MathBlock math={String.raw`T_n^1,\dots,T_n^M`} inline /> of <MathBlock math="T_n" inline /> (each from n fresh uniforms);</li>
        <li>estimate the <MathBlock math="(1-\alpha)" inline />-quantile <MathBlock math={String.raw`q_\alpha^{(n)}`} inline /> of <MathBlock math="T_n" inline /> by the sample{' '}
          <MathBlock math="(1-\alpha)" inline />-quantile <MathBlock math={String.raw`\hat q_\alpha^{(n,M)}`} inline /> of <MathBlock math={String.raw`T_n^1,\dots,T_n^M`} inline />.</li>
      </ul>
      <p>The test with approximate level α and its approximate p-value are then</p>
      <MathBlock math={String.raw`\delta_\alpha = \mathbb 1\{T_n > \hat q_\alpha^{(n,M)}\}, \qquad \text{p-value} \approx \frac{\#\{j = 1,\dots,M : T_n^j > T_n\}}{M}.`} display />
      <p>
        This is exact in n (only the Monte Carlo error from finite M remains), unlike the Donsker approximation. Historically the same quantiles were computed
        once and printed in <strong>K-S tables</strong>. A few rows (critical values of the unscaled <MathBlock math={String.raw`D_n = \sup|F_n - F|`} inline />):
      </p>
      <div className="overflow-x-auto my-3">
        <table className="text-sm border-collapse mx-auto">
          <thead><tr><th className={th}>n</th><th className={th}>α = 0.10</th><th className={th}>α = 0.05</th><th className={th}>α = 0.02</th><th className={th}>α = 0.01</th></tr></thead>
          <tbody>
            <tr><td className={td}>1</td><td className={td}>0.95000</td><td className={td}>0.97500</td><td className={td}>0.99000</td><td className={td}>0.99500</td></tr>
            <tr><td className={td}>4</td><td className={td}>0.56522</td><td className={td}>0.62394</td><td className={td}>0.68887</td><td className={td}>0.73424</td></tr>
            <tr><td className={td}>5</td><td className={td}>0.50945</td><td className={td}>0.56328</td><td className={td}>0.62718</td><td className={td}>0.66853</td></tr>
            <tr><td className={td}>10</td><td className={td}>0.36866</td><td className={td}>0.40925</td><td className={td}>0.45662</td><td className={td}>0.48893</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Sanity check: for n = 10, α = 0.05, the asymptotic rule gives <MathBlock math={String.raw`1.358/\sqrt{10} \approx 0.43`} inline />, close to the exact 0.409.
        For large n the table is replaced by <MathBlock math={String.raw`q_\alpha/\sqrt n`} inline />.
      </p>

      {/* ══════════════════ SECTION 7 ══════════════════ */}
      <h2>Other Distances and Composite Hypotheses</h2>

      <h3>Other goodness-of-fit tests</h3>
      <p>
        The K-S test measures the distance between the two functions <MathBlock math="F_n(t)" inline /> and <MathBlock math="F(t)" inline /> by their largest gap
        (an <MathBlock math={String.raw`L_\infty`} inline /> distance). There are other ways, leading to other tests:
      </p>
      <ul className="list-disc list-inside space-y-2">
        <li>Kolmogorov–Smirnov: <MathBlock math={String.raw`d(F_n, F) = \sup_{t\in\mathbb R}|F_n(t) - F(t)|`} inline /></li>
        <li>Cramér–von Mises (an <MathBlock math="L_2" inline /> distance): <MathBlock math={String.raw`d^2(F_n,F) = \int_{\mathbb R}[F_n(t) - F(t)]^2\,dF(t) = \mathbb E_{X\sim F}\big[(F_n(X) - F(X))^2\big]`} inline /></li>
        <li>Anderson–Darling: <MathBlock math={String.raw`d^2(F_n,F) = \int_{\mathbb R}\frac{[F_n(t) - F(t)]^2}{F(t)(1-F(t))}\,dF(t)`} inline /></li>
      </ul>
      <p>
        Anderson–Darling divides by <MathBlock math="F(t)(1-F(t))" inline /> — precisely the pointwise variance from the CLT — so it standardizes the gap at every{' '}
        <MathBlock math="t" inline />. Tail discrepancies, where the variance is tiny, get amplified; this makes it more sensitive than K-S to heavy or light tails.
      </p>

      <h3>Composite goodness of fit: the plug-in trap</h3>
      <p>
        What if I want to test "Does X have a Gaussian distribution?" but I don't know the parameters? The simple idea is the{' '}
        <ConceptLink conceptId="plug-in-method">plug-in</ConceptLink> statistic
      </p>
      <MathBlock math={String.raw`\sup_{t\in\mathbb R}\big|F_n(t) - \Phi_{\hat\mu,\hat\sigma^2}(t)\big|, \qquad \hat\mu = \bar X_n,\quad \hat\sigma^2 = S_n,`} display />
      <p className="text-sm text-gray-600 dark:text-gray-400">(As in Chapter 7, S<sub>n</sub> denotes the sample variance.)</p>
      <p>where <MathBlock math={String.raw`\Phi_{\hat\mu,\hat\sigma^2}`} inline /> is the CDF of <MathBlock math={String.raw`\mathcal N(\hat\mu,\hat\sigma^2)`} inline />.</p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-medium text-amber-800 dark:text-amber-200">
          In this case Donsker's theorem is <strong>no longer valid</strong>. Comparing the plug-in statistic to the K-S table is a common and serious mistake.
          The fitted normal was chosen to look like the sample, so the gap is systematically smaller than for a fixed <MathBlock math="F^0" inline />; the K-S
          quantiles are too big, the true level is far below α, and the test almost never rejects.
        </p>
      </div>

      <p>
        Instead, we compute the quantiles of this plug-in statistic itself. They <strong>do not depend on the unknown parameters</strong>: since{' '}
        <MathBlock math={String.raw`(X_i - \bar X_n)/\sqrt{S_n}`} inline /> has the same distribution whatever μ and σ² are, the statistic is again pivotal over the whole
        Gaussian family. This is the <ConceptLink conceptId="kolmogorov-lilliefors-test">Kolmogorov–Lilliefors test</ConceptLink>, with its own table (for{' '}
        <MathBlock math={String.raw`D = \max|F^*(X) - S_N(X)|`} inline /> in the original notation):
      </p>
      <div className="overflow-x-auto my-3">
        <table className="text-sm border-collapse mx-auto">
          <thead><tr><th className={th}>N</th><th className={th}>.20</th><th className={th}>.15</th><th className={th}>.10</th><th className={th}>.05</th><th className={th}>.01</th></tr></thead>
          <tbody>
            <tr><td className={td}>5</td><td className={td}>.285</td><td className={td}>.299</td><td className={td}>.315</td><td className={td}>.337</td><td className={td}>.405</td></tr>
            <tr><td className={td}>10</td><td className={td}>.215</td><td className={td}>.224</td><td className={td}>.239</td><td className={td}>.258</td><td className={td}>.294</td></tr>
            <tr><td className={td}>15</td><td className={td}>.177</td><td className={td}>.187</td><td className={td}>.201</td><td className={td}>.220</td><td className={td}>.257</td></tr>
            <tr><td className={td}>20</td><td className={td}>.160</td><td className={td}>.166</td><td className={td}>.174</td><td className={td}>.190</td><td className={td}>.231</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Compare n = 10, α = 0.05: Lilliefors says 0.258, while K-S says 0.409. Using the K-S value would require a gap almost 60% larger before rejecting.
      </p>

      {/* ══════════════════ SECTION 8 ══════════════════ */}
      <h2>Quantile–Quantile (QQ) Plots</h2>

      <p>
        Formal tests give a yes/no answer. <ConceptLink conceptId="qq-plot">QQ-plots</ConceptLink> provide a <strong>visual</strong> way to perform GoF tests. They are
        not a formal test, but a quick and easy check of whether a distribution is plausible — and, when it is not, <em>how</em> it fails.
      </p>
      <p>
        The main idea: we want to check visually whether the plot of <MathBlock math="F_n" inline /> is close to that of <MathBlock math="F" inline />, or equivalently
        whether the plot of <MathBlock math={String.raw`F_n^{-1}`} inline /> is close to that of <MathBlock math={String.raw`F^{-1}`} inline />. It is more convenient to check
        whether the points
      </p>
      <MathBlock math={String.raw`\Big(F^{-1}\big(\tfrac1n\big), F_n^{-1}\big(\tfrac1n\big)\Big),\ \Big(F^{-1}\big(\tfrac2n\big), F_n^{-1}\big(\tfrac2n\big)\Big),\ \dots,\ \Big(F^{-1}\big(\tfrac{n-1}{n}\big), F_n^{-1}\big(\tfrac{n-1}{n}\big)\Big)`} display />
      <p>
        are near the line <MathBlock math="y = x" inline />. <MathBlock math="F_n" inline /> is not technically invertible (it is a staircase), but we define{' '}
        <MathBlock math={String.raw`F_n^{-1}(i/n) = X_{(i)}`} inline />, the i-th smallest observation. For a normal QQ-plot, <MathBlock math={String.raw`F^{-1}`} inline /> is the{' '}
        <ConceptLink conceptId="gaussian-quantile">Gaussian quantile</ConceptLink> function <MathBlock math={String.raw`\Phi^{-1}`} inline />. (Why stop at n − 1? Because{' '}
        <MathBlock math={String.raw`F^{-1}(1) = +\infty`} inline /> for any distribution with unbounded support.)
      </p>
      <p>
        The lecture shows normal QQ-plots for samples of sizes 10, 50, 100, 1000, 5000 and 10000, first from a standard normal and then from a{' '}
        <MathBlock math="t_{15}" inline /> distribution. For the normal, the points wobble around the line at n = 10 and become a razor-thin straight line by n = 10000.
        For <MathBlock math="t_{15}" inline />, which is very close to normal, the small samples look just as good; only for large n do the extreme points visibly
        peel away from the line — a gentle reminder that a QQ-plot at small n cannot distinguish nearby distributions. Use the right panel of the widget above to
        reproduce this.
      </p>

      <ExpandableReading title="Reading a QQ-plot: the four classic shapes">
        <ul className="list-disc list-inside space-y-2">
          <li><strong>Straight line on y = x:</strong> the reference distribution fits.</li>
          <li><strong>Straight line, different slope or intercept:</strong> right family, wrong location/scale (e.g. <MathBlock math={String.raw`\mathcal N(\mu,\sigma^2)`} inline /> data on a <MathBlock math={String.raw`\mathcal N(0,1)`} inline /> plot gives the line <MathBlock math={String.raw`y = \mu + \sigma x`} inline />).</li>
          <li><strong>Heavy tails (S-shape, ends steeper than the line):</strong> the right end bends up, the left end bends down — the extreme sample quantiles are farther out than Gaussian ones. Typical of Student t with few degrees of freedom.</li>
          <li><strong>Light tails (ends flatter than the line):</strong> the extremes are closer in than Gaussian ones, as for the uniform.</li>
          <li><strong>Right skew (convex, banana shape):</strong> the left tail is compressed and the right tail stretched, as for the exponential.</li>
        </ul>
        <p className="mt-2">
          All four widget options have mean 0 and variance 1, so they all pass a check of the first two moments; only the shape tells them apart.
        </p>
      </ExpandableReading>

      {/* ── Decision scenario ── */}
      <DecisionScenario
        title="Are the regression errors Gaussian?"
        scenario="A colleague fitted a linear regression with an intercept and two covariates to n = 15 observations. Before trusting the t-tests on the coefficients, they want to check that the errors are Gaussian. They took the 15 residuals, computed their mean 0.12 and standard deviation 1.9, and the statistic sup|Fₙ − Φ_{0.12, 1.9²}| = 0.205. Their plan: compare 0.205 with a table and, if it is not rejected, conclude the Gaussian-error assumption holds. What do you advise?"
        options={[
          {
            label: 'Compare 0.205 with the K-S table (critical value about 0.34 at n = 15, α = 5%): not rejected, so the errors are Gaussian.',
            feedback: 'This is the trap the slides call a common and serious mistake. Because the mean and variance were estimated from the same data, Donsker no longer applies and the K-S critical values are far too large, so the test would almost never reject. And even a valid non-rejection would not show the errors are Gaussian.',
            isCorrect: false,
          },
          {
            label: 'Use the Kolmogorov–Lilliefors table (critical value 0.220 at n = 15, α = 5%): 0.205 is not rejected, so the assumption holds.',
            feedback: 'Closer: Lilliefors correctly accounts for estimating the mean and variance. But its table assumes an i.i.d. Gaussian sample, and regression residuals are not one: with Gaussian errors the residual vector is (I − H)ε, so residuals are correlated and their variances σ²(1 − hᵢᵢ) depend on each point\'s leverage hᵢᵢ, and they sum to zero. The calibration is only approximate, especially with n = 15 and p = 3. And "not rejected" with 15 points is weak evidence: the test has little power, so it does not establish normality.',
            isCorrect: false,
          },
          {
            label: 'Look at a normal QQ-plot of standardized residuals, plus residuals against fitted values and leverage. If a formal check is wanted, calibrate the statistic by simulating from the fitted Gaussian model (parametric bootstrap).',
            feedback: 'Right. Standardized residuals rᵢ/(σ̂√(1 − hᵢᵢ)) put the residuals on a common scale; the QQ-plot shows skewness or heavy tails, residuals-vs-fitted shows curvature or non-constant variance, and leverage flags points that pull the fit. For a formal test, simulate many data sets y* = Xβ̂ + σ̂ε* with Gaussian ε*, refit, recompute the same statistic, and compare 0.205 with that simulated distribution: this respects the residuals\' correlation and leverage. Whatever the result, report it as "no strong evidence against Gaussian errors", not as proof, and remember that with small n the t-tests lean on this assumption.',
            isCorrect: true,
          },
          {
            label: 'Use a χ² goodness-of-fit test with 15 categories, one per residual.',
            feedback: 'A natural thought — χ² is the other GoF test we learned. But it is designed for categorical data with reasonably large expected counts; one observation per bin gives expected counts of 1, where the χ² approximation is useless, and it still ignores that parameters were estimated and that residuals are not i.i.d.',
            isCorrect: false,
          },
        ]}
      />

      <KeyTakeaways
        items={[
          'A goodness-of-fit test checks H₀: "the data come from this exact distribution" against every alternative — no parametric model under H₁.',
          'For categorical data, compute Tₙ = Σ (observed − expected)²/expected and compare with the χ²(K − 1) quantile; one degree of freedom is lost because proportions sum to 1.',
          'The empirical CDF converges uniformly to F (Glivenko–Cantelli), and √n·sup|Fₙ − F| converges to the sup of a Brownian bridge (Donsker) — the same limit for every continuous F.',
          'Compute the K-S statistic from the order statistics, checking (i−1)/n and i/n at each point; check whether your table is for Dₙ or √n·Dₙ.',
          'If you estimate parameters from an i.i.d. sample before testing, the K-S table is wrong — use the Kolmogorov–Lilliefors table — and always complement formal tests with a QQ-plot. Regression residuals are not an i.i.d. sample: diagnose them with standardized-residual plots and leverage, and calibrate any formal test by simulating from the fitted model.',
          'Next, Chapter 9 changes perspective entirely: instead of asking whether data fit a fixed distribution, the Bayesian approach puts a distribution on the parameter itself.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>A die is rolled 120 times, giving counts (25, 17, 15, 23, 24, 16). Compute the χ² GoF statistic for fairness and decide at level 5% (the 95% quantile of χ²₅ is 11.07).</li>
        <li>Show that the multinomial MLE is p̂ⱼ = Nⱼ/n by maximizing Σ Nⱼ log pⱼ subject to Σ pⱼ = 1 with a Lagrange multiplier.</li>
        <li>For the sample (0.2, 0.6, 0.7) and H₀: X ∼ U([0, 1]), compute Dₙ = sup|Fₙ(t) − t| using the practical formula. Is H₀ rejected at α = 0.10 using the K-S table (critical value 0.63604 for n = 3)?</li>
        <li>Explain in your own words why the distribution of the K-S statistic under H₀ is the same whether F⁰ is N(0, 1) or Exp(1). Where does the argument use continuity of F⁰?</li>
        <li>You test H₀: X ∼ N(0, 1) with n = 10000 observations and K-S rejects with p-value 0.001, yet the QQ-plot looks almost perfectly straight. How can both be true, and what would you report?</li>
        <li>Sketch the normal QQ-plot you would expect for a large sample from (a) Exp(1), (b) U([−1, 1]), (c) N(2, 9).</li>
      </ol>

      <QuizSection chapterId="ch8" />
    </ChapterLayout>
  )
}
