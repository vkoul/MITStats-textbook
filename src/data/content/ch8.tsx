import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch8Data: ChapterData = {
  quiz: [
    {
      id: 'ch8-q1',
      question: 'A die is rolled n = 600 times to test whether it is fair (K = 6 faces). Under H₀, the χ² goodness-of-fit statistic Tₙ converges in distribution to which law?',
      options: [
        { id: 'a', text: 'χ² with 6 degrees of freedom' },
        { id: 'b', text: 'χ² with 5 degrees of freedom' },
        { id: 'c', text: 'N(0, 1)' },
        { id: 'd', text: 'χ² with 599 degrees of freedom' },
      ],
      correctId: 'b',
      explanation: 'The limit is χ² with K − 1 = 5 degrees of freedom. The tempting answer K = 6 forgets that the six proportions must sum to 1: once five are known, the sixth is determined, so one dimension is lost. The sample size n never enters the degrees of freedom.',
    },
    {
      id: 'ch8-q2',
      question: 'What does the Glivenko–Cantelli theorem add to what the law of large numbers already tells us about the empirical CDF Fₙ?',
      options: [
        { id: 'a', text: 'That Fₙ(t) is an unbiased estimator of F(t)' },
        { id: 'b', text: 'That √n(Fₙ(t) − F(t)) is asymptotically normal' },
        { id: 'c', text: 'That the convergence of Fₙ to F is uniform: sup over t of |Fₙ(t) − F(t)| → 0 almost surely' },
        { id: 'd', text: 'That Fₙ is continuous for large n' },
      ],
      correctId: 'c',
      explanation: 'The LLN already gives Fₙ(t) → F(t) almost surely for each fixed t. Glivenko–Cantelli upgrades this to the worst case over all t simultaneously. Asymptotic normality (b) is the CLT/Donsker story, and Fₙ is a step function for every n, so (d) is false.',
    },
    {
      id: 'ch8-q3',
      question: 'Why is the Kolmogorov–Smirnov statistic called pivotal?',
      options: [
        { id: 'a', text: 'Because under H₀ its distribution is the same for every continuous F⁰, so one table (or one simulation with uniforms) works for all of them' },
        { id: 'b', text: 'Because it pivots around the sample mean' },
        { id: 'c', text: 'Because its distribution is exactly N(0, 1) for every n' },
        { id: 'd', text: 'Because it does not depend on the sample size n' },
      ],
      correctId: 'a',
      explanation: 'Setting Uᵢ = F⁰(Xᵢ) turns the data into i.i.d. Uniform(0,1) variables under H₀, and Tₙ = sup √n |Gₙ(x) − x| depends only on the uniforms. Its law does depend on n (which is why the K-S table has rows by n), so (d) is wrong; it is not Gaussian, so (c) is wrong.',
    },
    {
      id: 'ch8-q4',
      question: 'You want to test "is my sample Gaussian?" without knowing μ or σ². You plug X̄ₙ and Sₙ² into the normal CDF and compare √n·sup|Fₙ − Φ_{μ̂,σ̂²}| to the usual K-S quantile 1.36 at α = 5%. What goes wrong?',
      options: [
        { id: 'a', text: 'Nothing: plug-in estimators are consistent, so the K-S quantiles remain valid' },
        { id: 'b', text: 'The test becomes too liberal: it rejects far more than 5% of the time under H₀' },
        { id: 'c', text: 'The test becomes conservative: fitting the parameters pulls Φ_{μ̂,σ̂²} towards the data, so the statistic is typically smaller and the true level is well below 5% (low power)' },
        { id: 'd', text: 'The statistic is no longer defined because Φ_{μ̂,σ̂²} is random' },
      ],
      correctId: 'c',
      explanation: 'Donsker no longer applies once parameters are estimated from the same data. Because the fitted normal is chosen to resemble the sample, the sup-gap is systematically smaller, so K-S quantiles are too large: the test rarely rejects and loses power. The fix is the Kolmogorov–Lilliefors table, whose critical values are smaller (e.g. 0.258 vs about 0.41 for n = 10, α = 5%). Option (a) is the "common and serious mistake" from the slides.',
    },
    {
      id: 'ch8-q5',
      question: 'A normal QQ-plot of your data lies close to y = x in the middle, but on the right end the points rise well above the line and on the left end they fall well below it. What does this suggest?',
      options: [
        { id: 'a', text: 'The data are right-skewed with a light left tail' },
        { id: 'b', text: 'The data have heavier tails than the normal (e.g. a Student t with few degrees of freedom)' },
        { id: 'c', text: 'The data have lighter tails than the normal (e.g. uniform)' },
        { id: 'd', text: 'The data are normal with a larger mean' },
      ],
      correctId: 'b',
      explanation: 'Sample quantiles more extreme than the normal quantiles at both ends (above the line on the right, below it on the left) mean the extremes are farther out than a Gaussian would produce: heavy tails. Light tails (c) give the opposite flattening at both ends; skewness (a) bends only one way; a shifted mean (d) moves the whole plot up, not just the ends.',
    },
  ],

  flashcards: [
    { front: 'In the χ² goodness-of-fit test, what is the test statistic Tₙ in terms of the counts Nⱼ?', back: 'Tₙ = n Σⱼ (p̂ⱼ − p⁰ⱼ)²/p⁰ⱼ = Σⱼ (Nⱼ − n p⁰ⱼ)²/(n p⁰ⱼ): the sum over categories of (observed − expected)²/expected.', chapter: 'ch8' },
    { front: 'Why does the χ² GoF statistic have K − 1 (not K) degrees of freedom?', back: 'The K estimated proportions are constrained to sum to 1, so only K − 1 of them vary freely; the asymptotic Gaussian vector lives in a (K − 1)-dimensional space.', chapter: 'ch8' },
    { front: 'What is the MLE of p in the multinomial model with counts N₁,…,N_K?', back: 'p̂ⱼ = Nⱼ/n, the observed proportion in category j. It maximizes the log-likelihood Σ Nⱼ log pⱼ under the constraint Σ pⱼ = 1.', chapter: 'ch8' },
    { front: 'Write the empirical CDF of a sample X₁,…,Xₙ.', back: 'Fₙ(t) = (1/n) Σᵢ 𝟙{Xᵢ ≤ t} = #{i : Xᵢ ≤ t}/n: a step function that jumps by 1/n at each observation.', chapter: 'ch8' },
    { front: 'Pointwise, what is the asymptotic variance of √n(Fₙ(t) − F(t))?', back: 'F(t)(1 − F(t)): Fₙ(t) is an average of Bernoulli(F(t)) indicators, so the CLT gives N(0, F(t)(1 − F(t))).', chapter: 'ch8' },
    { front: 'State Donsker\'s theorem as used for the K-S test.', back: 'If F is continuous, √n sup_t |Fₙ(t) − F(t)| converges in distribution to sup over 0 ≤ t ≤ 1 of |𝔹(t)|, where 𝔹 is a Brownian bridge on [0, 1].', chapter: 'ch8' },
    { front: 'How do you compute the K-S statistic in practice from the sorted sample X₍₁₎ ≤ … ≤ X₍ₙ₎?', back: 'Tₙ = √n maxᵢ max(|(i−1)/n − F⁰(X₍ᵢ₎)|, |i/n − F⁰(X₍ᵢ₎)|): the supremum is attained just before or just after one of the jumps.', chapter: 'ch8' },
    { front: 'How can you get K-S quantiles by simulation, and why does it work?', back: 'Simulate M samples of n i.i.d. Uniform(0,1), compute Tₙ for each, and take the empirical (1 − α)-quantile. It works because Tₙ is pivotal: under H₀ its law does not depend on F⁰.', chapter: 'ch8' },
    { front: 'What problem does the Kolmogorov–Lilliefors test solve?', back: 'Testing normality with unknown μ, σ². Plugging in X̄ₙ and Sₙ² invalidates Donsker, so it uses its own table of quantiles for sup|Fₙ − Φ_{μ̂,σ̂²}|, which do not depend on the unknown parameters.', chapter: 'ch8' },
    { front: 'Which points are plotted in a QQ-plot against a reference CDF F?', back: '(F⁻¹(i/n), Fₙ⁻¹(i/n)) for i = 1,…,n−1, where Fₙ⁻¹(i/n) = X₍ᵢ₎. If the data come from F, the points lie near y = x.', chapter: 'ch8' },
  ],

  formulas: [
    { name: 'Probability simplex', tex: String.raw`\Delta_K = \Big\{\mathbf p = (p_1,\dots,p_K) \in (0,1)^K : \sum_{j=1}^K p_j = 1\Big\}`, chapter: 'ch8', note: 'All distributions on a K-point set' },
    { name: 'Multinomial likelihood and MLE', tex: String.raw`L_n(X_1,\dots,X_n,\mathbf p) = p_1^{N_1}\cdots p_K^{N_K}, \qquad \hat{\mathbf p}_j = \frac{N_j}{n}`, chapter: 'ch8', note: 'N_j = number of observations equal to a_j' },
    { name: 'χ² goodness-of-fit statistic', tex: String.raw`T_n = n\sum_{j=1}^K \frac{(\hat{\mathbf p}_j - \mathbf p^0_j)^2}{\mathbf p^0_j} \xrightarrow[n\to\infty]{(d)} \chi^2_{K-1}`, chapter: 'ch8', note: 'Under H₀: p = p⁰; reject when T_n > q_α of χ²_{K−1}' },
    { name: 'Empirical CDF', tex: String.raw`F_n(t) = \frac1n \sum_{i=1}^n \mathbb 1\{X_i \le t\}`, chapter: 'ch8' },
    { name: 'Glivenko–Cantelli', tex: String.raw`\sup_{t\in\mathbb R} |F_n(t) - F(t)| \xrightarrow[n\to\infty]{a.s.} 0`, chapter: 'ch8', note: 'Fundamental theorem of statistics' },
    { name: 'Donsker\'s theorem', tex: String.raw`\sqrt n \sup_{t\in\mathbb R}|F_n(t)-F(t)| \xrightarrow[n\to\infty]{(d)} \sup_{0\le t\le 1}|\mathbb B(t)|`, chapter: 'ch8', note: 'F continuous; 𝔹 = Brownian bridge' },
    { name: 'K-S statistic (practical formula)', tex: String.raw`T_n = \sqrt n \max_{i=1,\dots,n}\Big\{\max\Big(\Big|\tfrac{i-1}{n} - F^0(X_{(i)})\Big|, \Big|\tfrac{i}{n} - F^0(X_{(i)})\Big|\Big)\Big\}`, chapter: 'ch8' },
    { name: 'Monte Carlo p-value', tex: String.raw`\text{p-value} \approx \frac{\#\{j = 1,\dots,M : T_n^j > T_n\}}{M}`, chapter: 'ch8', note: 'T_n^j simulated from uniforms (pivotal)' },
    { name: 'Cramér–von Mises and Anderson–Darling', tex: String.raw`\int_{\mathbb R}[F_n(t)-F(t)]^2\,dF(t), \qquad \int_{\mathbb R}\frac{[F_n(t)-F(t)]^2}{F(t)(1-F(t))}\,dF(t)`, chapter: 'ch8' },
    { name: 'Kolmogorov–Lilliefors statistic', tex: String.raw`\sup_{t\in\mathbb R}\big|F_n(t) - \Phi_{\hat\mu,\hat\sigma^2}(t)\big|, \quad \hat\mu = \bar X_n,\ \hat\sigma^2 = S_n\ \text{(sample variance)}`, chapter: 'ch8', note: 'Compare with the K-L table, not the K-S table' },
  ],

  concepts: [
    {
      id: 'goodness-of-fit',
      displayName: 'Goodness-of-Fit Test',
      shortDefinition: 'A test of whether i.i.d. data come from one fully specified distribution, without assuming any parametric family under the alternative.',
      content: (
        <div className="space-y-2">
          <p>
            A goodness-of-fit (GoF) test asks "is this hypothesized distribution a good fit for the data?" Examples: does X have
            distribution <MathBlock math={String.raw`\mathcal N(0,1)`} inline />? Is it <MathBlock math={String.raw`\mathcal U([0,1])`} inline />? Does it have PMF (0.3, 0.5, 0.2)?
          </p>
          <p>
            It is a <ConceptLink conceptId="hypothesis-test">hypothesis test</ConceptLink> with <MathBlock math={String.raw`H_0: F = F^0`} inline /> against the
            catch-all alternative <MathBlock math={String.raw`H_1: F \ne F^0`} inline />. The key characteristic is that there is no parametric modeling: the
            alternative contains every other distribution.
          </p>
        </div>
      ),
      prerequisites: ['hypothesis-test', 'null-hypothesis'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'multinomial-distribution',
      displayName: 'Multinomial Distribution',
      shortDefinition: 'The model for i.i.d. draws from a finite set of K categories with probabilities p₁,…,p_K; the category counts summarise the sample.',
      content: (
        <div className="space-y-2">
          <p>
            On a finite space <MathBlock math={String.raw`E = \{a_1,\dots,a_K\}`} inline />, every distribution is a vector <MathBlock math={String.raw`\mathbf p`} inline /> in the
            simplex <MathBlock math={String.raw`\Delta_K`} inline /> with <MathBlock math={String.raw`\mathbb P_{\mathbf p}[X = a_j] = p_j`} inline />. With counts <MathBlock math={String.raw`N_j`} inline />,
            the <ConceptLink conceptId="likelihood">likelihood</ConceptLink> is <MathBlock math={String.raw`p_1^{N_1}\cdots p_K^{N_K}`} inline />.
          </p>
          <p>
            The <ConceptLink conceptId="maximum-likelihood-estimator">MLE</ConceptLink> is the vector of observed proportions <MathBlock math={String.raw`\hat p_j = N_j/n`} inline />,
            found by maximizing the log-likelihood under the constraint <MathBlock math={String.raw`\sum_j p_j = 1`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['likelihood', 'maximum-likelihood-estimator'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'chi-squared-gof-test',
      displayName: 'χ² Goodness-of-Fit Test',
      shortDefinition: 'Test of H₀: p = p⁰ for categorical data, rejecting when the sum of (observed − expected)²/expected exceeds a χ²(K−1) quantile.',
      content: (
        <div className="space-y-2">
          <p>
            With <MathBlock math={String.raw`\hat{\mathbf p}`} inline /> the multinomial MLE, the statistic
          </p>
          <MathBlock math={String.raw`T_n = n\sum_{j=1}^K \frac{(\hat p_j - p^0_j)^2}{p^0_j}`} display />
          <p>
            converges under <MathBlock math={String.raw`H_0`} inline /> to a <ConceptLink conceptId="chi-squared-distribution">χ² distribution</ConceptLink> with
            K − 1 degrees of freedom (one is lost to the constraint that proportions sum to 1). The asymptotic level-α test (valid when all expected counts np⁰ⱼ are reasonably large) rejects when
            <MathBlock math={String.raw`T_n > q_\alpha`} inline />, the (1 − α)-quantile of <MathBlock math={String.raw`\chi^2_{K-1}`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['goodness-of-fit', 'multinomial-distribution', 'chi-squared-distribution', 'test-statistic', 'p-value'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'empirical-cdf',
      displayName: 'Empirical CDF',
      shortDefinition: 'The sample CDF Fₙ(t): the fraction of observations less than or equal to t, a step function jumping by 1/n at each data point.',
      content: (
        <div className="space-y-2">
          <p>
            For an <ConceptLink conceptId="iid">i.i.d.</ConceptLink> sample, the empirical (or sample) CDF is
          </p>
          <MathBlock math={String.raw`F_n(t) = \frac1n\sum_{i=1}^n \mathbb 1\{X_i \le t\} = \frac{\#\{i : X_i \le t\}}{n}.`} display />
          <p>
            For each t it is an average of Bernoulli(F(t)) indicators, so by the <ConceptLink conceptId="law-of-large-numbers">LLN</ConceptLink> it
            converges almost surely to the true CDF F(t), which completely characterizes the distribution.
          </p>
        </div>
      ),
      prerequisites: ['iid', 'law-of-large-numbers'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'glivenko-cantelli',
      displayName: 'Glivenko–Cantelli Theorem',
      shortDefinition: 'The "fundamental theorem of statistics": the empirical CDF converges to the true CDF uniformly in t, almost surely.',
      content: (
        <div className="space-y-2">
          <p>
            The LLN gives convergence of <MathBlock math={String.raw`F_n(t)`} inline /> one point at a time. Glivenko–Cantelli says much more:
          </p>
          <MathBlock math={String.raw`\sup_{t\in\mathbb R}|F_n(t) - F(t)| \xrightarrow[n\to\infty]{a.s.} 0.`} display />
          <p>
            The worst-case gap over the entire real line vanishes, so the whole <ConceptLink conceptId="empirical-cdf">empirical CDF</ConceptLink> is a
            consistent estimator of the whole distribution. It is the consistency result behind the K-S test.
          </p>
        </div>
      ),
      prerequisites: ['empirical-cdf', 'convergence-almost-surely'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'donsker-theorem',
      displayName: 'Donsker\'s Theorem',
      shortDefinition: 'For continuous F, √n times the sup-distance between the empirical and true CDFs converges in distribution to the sup of a Brownian bridge.',
      content: (
        <div className="space-y-2">
          <p>
            Pointwise, the <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink> gives <MathBlock math={String.raw`\sqrt n(F_n(t)-F(t)) \to \mathcal N(0, F(t)(1-F(t)))`} inline />.
            Donsker's theorem is the uniform version: if F is continuous,
          </p>
          <MathBlock math={String.raw`\sqrt n\sup_{t\in\mathbb R}|F_n(t)-F(t)| \xrightarrow[n\to\infty]{(d)} \sup_{0\le t\le 1}|\mathbb B(t)|,`} display />
          <p>
            where 𝔹 is a Brownian bridge on [0, 1] (a Brownian motion pinned to 0 at both ends). The limit does not depend on F.
          </p>
        </div>
      ),
      prerequisites: ['empirical-cdf', 'central-limit-theorem', 'convergence-in-distribution'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'kolmogorov-smirnov-test',
      displayName: 'Kolmogorov–Smirnov Test',
      shortDefinition: 'GoF test for a continuous CDF F⁰ that rejects when √n times the largest vertical gap between Fₙ and F⁰ exceeds a tabulated quantile.',
      content: (
        <div className="space-y-2">
          <p>
            To test <MathBlock math={String.raw`H_0: F = F^0`} inline /> for a continuous <MathBlock math={String.raw`F^0`} inline />, use
            <MathBlock math={String.raw`T_n = \sup_t \sqrt n\,|F_n(t) - F^0(t)|`} inline />. By <ConceptLink conceptId="donsker-theorem">Donsker's theorem</ConceptLink>,
            under H₀ it converges to Z = sup|𝔹(t)|.
          </p>
          <p>
            The test is <MathBlock math={String.raw`\delta^{KS}_\alpha = \mathbb 1\{T_n > q_\alpha\}`} inline /> with <MathBlock math={String.raw`q_\alpha`} inline /> the
            (1 − α)-quantile of Z (about 1.36 at α = 5%), and its p-value is <MathBlock math={String.raw`\mathbb P[Z > T_n \mid T_n]`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['goodness-of-fit', 'empirical-cdf', 'donsker-theorem', 'test-statistic', 'p-value'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'pivotal-distribution',
      displayName: 'Pivotal Statistic',
      shortDefinition: 'A statistic whose distribution under H₀ does not depend on the unknown distribution of the data, so it can be tabulated or simulated once.',
      content: (
        <div className="space-y-2">
          <p>
            The K-S statistic is pivotal: with <MathBlock math={String.raw`U_i = F^0(X_i)`} inline />, under H₀ the <MathBlock math={String.raw`U_i`} inline /> are i.i.d.
            Uniform(0,1) and <MathBlock math={String.raw`T_n = \sup_{0\le x\le 1}\sqrt n\,|G_n(x) - x|`} inline />, where <MathBlock math={String.raw`G_n`} inline /> is the empirical CDF of the U's.
          </p>
          <p>
            So the exact finite-n distribution of <MathBlock math={String.raw`T_n`} inline /> can be simulated with uniforms: draw M copies, take the sample
            (1 − α)-quantile as threshold, and estimate the p-value by the fraction of simulated copies exceeding the observed value.
          </p>
        </div>
      ),
      prerequisites: ['kolmogorov-smirnov-test', 'test-statistic'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'kolmogorov-lilliefors-test',
      displayName: 'Kolmogorov–Lilliefors Test',
      shortDefinition: 'A test of normality with unknown mean and variance: the K-S distance to the fitted normal, compared with its own (smaller) critical values.',
      content: (
        <div className="space-y-2">
          <p>
            To test "is X Gaussian?" when μ and σ² are unknown, plug in <MathBlock math={String.raw`\hat\mu = \bar X_n`} inline /> and <MathBlock math={String.raw`\hat\sigma^2 = S_n`} inline /> (the sample variance) and
            compute <MathBlock math={String.raw`\sup_t|F_n(t) - \Phi_{\hat\mu,\hat\sigma^2}(t)|`} inline />.
          </p>
          <p>
            Donsker's theorem no longer applies, so the <ConceptLink conceptId="kolmogorov-smirnov-test">K-S</ConceptLink> quantiles are wrong (too large, making
            the test conservative). The quantiles of this new statistic do not depend on the unknown parameters, and are tabulated in the Lilliefors (K-L) table.
          </p>
        </div>
      ),
      prerequisites: ['kolmogorov-smirnov-test', 'pivotal-distribution', 'plug-in-method'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
    {
      id: 'qq-plot',
      displayName: 'Quantile–Quantile (QQ) Plot',
      shortDefinition: 'A visual GoF check plotting sample quantiles against theoretical quantiles; points near the line y = x make the distribution plausible.',
      content: (
        <div className="space-y-2">
          <p>
            Instead of comparing <MathBlock math={String.raw`F_n`} inline /> with F, compare their inverses: plot the points
            <MathBlock math={String.raw`\big(F^{-1}(i/n),\, F_n^{-1}(i/n)\big)`} inline /> for i = 1, …, n − 1, where <MathBlock math={String.raw`F_n^{-1}(i/n) = X_{(i)}`} inline />.
          </p>
          <p>
            Not a formal test, but a quick check: points near y = x support F. Systematic departures in the tails reveal heavy or
            light tails; a curved shape reveals skewness. With a normal reference, F⁻¹ is the <ConceptLink conceptId="gaussian-quantile">Gaussian quantile</ConceptLink> function.
          </p>
        </div>
      ),
      prerequisites: ['empirical-cdf', 'goodness-of-fit', 'gaussian-quantile'],
      chapterOrigin: 'ch8',
      category: 'testing',
    },
  ],

  searchKeywords: [
    'goodness of fit', 'chi-squared test', 'chi square goodness of fit', 'multinomial', 'probability simplex',
    'empirical cdf', 'glivenko-cantelli', 'donsker', 'brownian bridge', 'kolmogorov-smirnov', 'ks test',
    'pivotal statistic', 'monte carlo p-value', 'cramer-von mises', 'anderson-darling', 'lilliefors',
    'normality test', 'qq plot', 'quantile-quantile', 'zodiac', 'jurors',
  ],
}
