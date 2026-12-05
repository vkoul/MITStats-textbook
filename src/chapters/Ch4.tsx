import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { TestPowerWidget } from '../components/widgets/TestPowerWidget'
import { chapters } from '../data/chapters'

const meta = chapters[3]

const blue = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 text-blue-900 dark:text-blue-100'
const green = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-green-900 dark:text-green-100'
const amber = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-amber-900 dark:text-amber-100'
const indigo = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'
const indigoTitle = 'font-semibold text-indigo-800 dark:text-indigo-200 mb-3'

export default function Ch4() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Foundations of Inference, part 3: hypothesis testing`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Translate a yes/no question about data (boarding times, ER waits, coin tosses) into a null and an alternative hypothesis</li>
          <li>Explain why H₀ and H₁ play asymmetric roles, and what "not rejecting H₀" does and does not mean</li>
          <li>Define a test, its rejection region, its Type I and Type II errors, its level and its power</li>
          <li>Build an asymptotic test from the CLT and choose the threshold (1.645 vs 1.96) for one- and two-sided alternatives</li>
          <li>Handle a composite null hypothesis by controlling the worst case on its boundary</li>
          <li>Compute and correctly interpret a p-value, and apply the golden rule p-value ≤ α ⇔ reject</li>
        </ul>
      </div>

      {/* ══════════════════ SECTION 1 ══════════════════ */}
      <h2>From a Question to a Test: Two Motivating Stories</h2>

      <p>
        So far we have done two of the three things statisticians do with data: we have produced a single best
        guess (an <ConceptLink conceptId="estimator">estimator</ConceptLink>) and we have put "error bars" around it
        (a <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink>). The third member of the
        trinity of inference is <strong>testing</strong>: answering a <em>yes/no</em> question about an unknown
        parameter. Let's see where such questions come from before we formalize anything.
      </p>

      <h3>Story 1: what is the fastest way to board a plane?</h3>
      <p>
        Airlines use different boarding strategies. <strong>R2F</strong> (rear to front) boards the back rows first.
        <strong> WilMA</strong> (window, middle, aisle) boards from the outside seats inward, regardless of row.
        We collected boarding times from JetBlue (which uses R2F) and United (which uses WilMA):
      </p>

      <div className="overflow-x-auto my-4">
        <table className="mx-auto text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-300 dark:border-gray-600">
              <th className="px-4 py-1 text-left"></th>
              <th className="px-4 py-1">R2F (JetBlue)</th>
              <th className="px-4 py-1">WilMA (United)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="px-4 py-1">Average (mins)</td><td className="px-4 py-1 text-center">24.2</td><td className="px-4 py-1 text-center">15.9</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="px-4 py-1">Std. dev. (mins)</td><td className="px-4 py-1 text-center">2.1</td><td className="px-4 py-1 text-center">1.3</td></tr>
            <tr><td className="px-4 py-1">Sample size</td><td className="px-4 py-1 text-center">72</td><td className="px-4 py-1 text-center">56</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        To reason about these numbers we need a model. Let X (resp. Y) be the boarding time of a random JetBlue
        (resp. United) flight. We <em>assume</em>
      </p>
      <MathBlock math={String.raw`X\sim\mathcal N(\mu_1,\sigma_1^2),\qquad Y\sim\mathcal N(\mu_2,\sigma_2^2),`} />
      <p>
        and that we observe <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> <ConceptLink conceptId="iid">i.i.d.</ConceptLink> copies
        of X and <MathBlock math={String.raw`Y_1,\dots,Y_m`} inline /> i.i.d. copies of Y, with the two samples independent of each other
        (here n = 72 and m = 56). The question becomes:
      </p>
      <MathBlock math={String.raw`\text{Is } \mu_1=\mu_2 \text{ or is } \mu_1>\mu_2\,?`} />
      <p>
        Notice what the modeling assumptions bought us: we have <em>reduced</em> the number of ways the hypothesis
        <MathBlock math={String.raw`\mu_1=\mu_2`} inline /> can fail. We do not even allow <MathBlock math={String.raw`\mu_1<\mu_2`} inline />.
        Because two independent samples are compared, this is called a <strong>two-sample test</strong>.
      </p>

      <div className={amber}>
        <p className="font-semibold mb-1">Design check: what would a difference actually show?</p>
        <p className="text-sm">
          A test can tell us whether JetBlue flights board more slowly than United flights <em>on average</em>. It cannot, on its
          own, tell us that <strong>R2F causes</strong> slower boarding. Strategy is confounded with airline: the two airlines differ
          in aircraft type and size, number of doors used, occupancy, carry-on rules, passenger mix, routes and gate procedures, and
          any of these could explain the gap. The test answers "do the two populations of flights differ?", not "which strategy is
          faster?". To isolate the strategy we would need to compare strategies under otherwise equal conditions, ideally by randomly
          assigning R2F or WilMA to flights of the <em>same</em> airline, aircraft and route (a randomized experiment), or at least by
          comparing like with like and adjusting for occupancy and aircraft. Also check the sampling: were these flights a random
          sample of each airline's flights, or the ones that happened to be timed?
        </p>
      </div>

      <h3>A first heuristic, and why it is not enough</h3>
      <p>The simplest rule anyone would propose is</p>
      <MathBlock math={String.raw`\text{"If } \bar X_n>\bar Y_m, \text{ then } \mu_1>\mu_2\text{."}`} />
      <p>
        This can go badly wrong. If by chance our JetBlue sample contained only full flights and our United sample only
        nearly empty ones, <MathBlock math={String.raw`\bar X_n`} inline /> would exceed <MathBlock math={String.raw`\bar Y_m`} inline /> even if
        the two methods were equally fast. A better heuristic leaves room for random fluctuations:
      </p>
      <MathBlock math={String.raw`\text{"If } \bar X_n-\text{Buffer}_n>\bar Y_m+\text{Buffer}_m, \text{ then } \mu_1>\mu_2\text{."}`} />
      <p>
        To make "buffer" precise we must quantify how much <MathBlock math={String.raw`\bar X_n`} inline /> and
        <MathBlock math={String.raw`\bar Y_m`} inline /> fluctuate — exactly what the <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink> tells us.
        (We will finish the two-sample problem properly in Chapter 7.)
      </p>

      <h3>Story 2: waiting time in the ER</h3>
      <p>
        According to the CDC, the average waiting time in a US emergency room is 30 minutes. Patients claim that the
        new Princeton-Plainsboro hospital has a <em>longer</em> wait. Is it true? Here we collect a single sample
        <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> of waiting times (in minutes) for n random patients, with unknown
        expectation <MathBlock math={String.raw`\mathbb E[X_1]=\mu`} inline />, and we want to know whether <MathBlock math={String.raw`\mu>30`} inline />.
        This is a <strong>one-sample test</strong>. The same buffer idea gives:
      </p>
      <MathBlock math={String.raw`\text{"If } \bar X_n+\text{Buffer}_n<30, \text{ then conclude that } \mu\le 30\text{."}`} />

      <div className={blue}>
        <p>
          <strong>Context.</strong> In both stories the buffer must scale like the standard deviation of the sample
          average, <MathBlock math={String.raw`\sigma/\sqrt n`} inline />. With more data the buffer shrinks, and smaller differences become
          detectable. Everything in this chapter is a careful way of choosing that buffer.
        </p>
      </div>

      {/* ══════════════════ SECTION 2 ══════════════════ */}
      <h2>Measuring Surprise with the Standard Gaussian</h2>

      <p>
        The trick that turns a buffer into a decision is to <em>pretend the boring answer is true</em>, compute what the
        data should look like in that case, and ask whether what we saw is surprising. The
        <ConceptLink conceptId="central-limit-theorem"> CLT</ConceptLink> makes this possible because, after standardizing, every
        sample average looks like a standard Gaussian.
      </p>

      <h3>Example 1: news on YouTube</h3>
      <p>
        A 2017 survey of n = 4,971 randomly sampled Americans found that 32% get at least some of their news on YouTube.
        Can we conclude that <em>at most a third</em> of all Americans do? Model the answers as
        <MathBlock math={String.raw`X_1,\dots,X_n\overset{iid}{\sim}\mathrm{Ber}(p)`} inline />, with <MathBlock math={String.raw`\bar X_n=0.32`} inline />.
        If it were true that p = 0.33, then <MathBlock math={String.raw`\mathbb E[\bar X_n]=0.33`} inline />,
        <MathBlock math={String.raw`\mathrm{Var}(\bar X_n)=0.33(1-0.33)/4971`} inline />, and by the CLT
      </p>
      <MathBlock math={String.raw`\sqrt n\,\frac{\bar X_n-0.33}{\sqrt{0.33(1-0.33)}}\approx\mathcal N(0,1).`} />
      <p>Plugging in our data,</p>
      <MathBlock math={String.raw`\sqrt{4971}\,\frac{0.32-0.33}{\sqrt{0.33\cdot 0.67}}\approx\frac{70.51\times(-0.01)}{0.470}\approx-1.50.`} />
      <p>
        Is −1.50 a surprising draw from a standard Gaussian? Recall the 68–95–99.7 rule: about 68% of the mass of
        <MathBlock math={String.raw`\mathcal N(0,1)`} inline /> lies in [−1, 1], 95% in [−2, 2] and 99.7% in [−3, 3]. A value of −1.50 is
        unusual-ish but not rare: about 6.7% of standard Gaussian draws are even smaller. We will make "surprising" precise
        with a level and a p-value shortly.
      </p>

      <h3>Example 2: is the coin fair?</h3>
      <p>
        A coin is tossed 30 times and Heads comes up 13 times. Can we conclude the coin is significantly unfair? With
        <MathBlock math={String.raw`X_i\overset{iid}{\sim}\mathrm{Ber}(p)`} inline /> and <MathBlock math={String.raw`\bar X_n=13/30\approx0.43`} inline />,
        if it were true that p = 0.5, the CLT says
      </p>
      <MathBlock math={String.raw`\sqrt n\,\frac{\bar X_n-0.5}{\sqrt{0.5(1-0.5)}}\approx\mathcal N(0,1).`} />
      <p>
        Our data give a value of about −0.77 on the slides (using the rounded 0.43; the exact 13/30 gives −0.73). Either
        way, this is a perfectly <em>plausible</em> realization of a random variable <MathBlock math={String.raw`Z\sim\mathcal N(0,1)`} inline />
        — well inside the central 68%. Conclusion: the data give <strong>no evidence that the coin is unfair</strong>. This does not
        show that the coin is fair (a slightly biased coin would very often produce data like these); it only means we cannot
        reject fairness.
      </p>

      <div className={green}>
        <p>
          <strong>Key insight.</strong> In both examples the hypothesized value (0.33 or 0.5) is <em>plugged into the
          variance</em> as well as the mean. Here H₀ fixes the whole distribution (a Bernoulli with p = p₀), so the
          variance is known under H₀ and no plug-in estimate is needed — a small but real difference from the confidence
          intervals of Chapter 3. When H₀ leaves other parameters unknown (for example σ in the ER waiting-time test, where H₀
          only constrains μ), those must still be estimated.
        </p>
      </div>

      {/* ══════════════════ SECTION 3 ══════════════════ */}
      <h2>The Statistical Formulation: H₀ versus H₁</h2>

      <p>
        Let's now write down the general framework. Consider a sample <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> of i.i.d. random
        variables and a <ConceptLink conceptId="statistical-model">statistical model</ConceptLink>
        <MathBlock math={String.raw`(E,(\mathbb P_\theta)_{\theta\in\Theta})`} inline />. Let <MathBlock math={String.raw`\Theta_0`} inline /> and
        <MathBlock math={String.raw`\Theta_1`} inline /> be <strong>disjoint</strong> subsets of the
        <ConceptLink conceptId="parameter-space"> parameter space</ConceptLink> Θ, and consider the two hypotheses
      </p>
      <MathBlock math={String.raw`\begin{cases} H_0:\ \theta\in\Theta_0\\[2pt] H_1:\ \theta\in\Theta_1.\end{cases}`} />
      <p>
        <MathBlock math={String.raw`H_0`} inline /> is the <ConceptLink conceptId="null-hypothesis">null hypothesis</ConceptLink> and
        <MathBlock math={String.raw`H_1`} inline /> is the <ConceptLink conceptId="alternative-hypothesis">alternative hypothesis</ConceptLink>.
        If we believe the true θ lies either in Θ₀ or in Θ₁, we may want to <em>test H₀ against H₁</em>: decide, from the
        data, whether to <strong>reject H₀</strong>, i.e. whether the data contain enough evidence against it.
      </p>

      <h3>Asymmetry in the hypotheses</h3>
      <p>
        H₀ and H₁ do <strong>not</strong> play symmetric roles: the data are only used to try to disprove H₀. In particular,
        a lack of evidence does not mean that H₀ is true — "innocent until proven guilty". A juror who votes "not guilty"
        is not asserting innocence, only that guilt was not established beyond reasonable doubt.
      </p>

      <p>
        Formally, a <ConceptLink conceptId="hypothesis-test">test</ConceptLink> is a <ConceptLink conceptId="statistic">statistic</ConceptLink>
        <MathBlock math={String.raw`\psi\in\{0,1\}`} inline /> such that
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>if <MathBlock math={String.raw`\psi=0`} inline />, H₀ is not rejected;</li>
        <li>if <MathBlock math={String.raw`\psi=1`} inline />, H₀ is rejected (and we side with H₁).</li>
      </ul>
      <p>
        For the coin, we test <MathBlock math={String.raw`H_0: p=1/2`} inline /> vs <MathBlock math={String.raw`H_1: p\neq 1/2`} inline />, and a
        natural test is
      </p>
      <MathBlock math={String.raw`\psi=\mathbb 1\left\{\sqrt n\,\frac{|\bar X_n-1/2|}{\sqrt{0.5(1-0.5)}}>C\right\}\quad\text{for some } C>0.`} />
      <p>In words: reject fairness when the standardized distance between the observed frequency and 1/2 is large. The remaining question — <em>how to choose the threshold C?</em> — is what the next two sections answer.</p>

      <ExpandableReading title="Deep dive: why should the claim you want to prove be H₁?">
        <p>
          Because a test only ever produces evidence <em>against</em> H₀, the statement you want to establish must go in H₁.
          If a pharmaceutical company wants to show a drug works, it sets H₀: "no effect" and hopes to reject it. If it set
          H₀: "the drug works", then a small, noisy trial would almost never reject H₀ and the company could claim success
          simply by collecting too little data.
        </p>
        <p>
          The same logic explains the ER example: the patients' claim "the wait is longer than 30 minutes" is the alternative,
          <MathBlock math={String.raw`H_1:\mu>30`} inline />, and the CDC figure defines the null, <MathBlock math={String.raw`H_0:\mu\le 30`} inline />.
          The burden of proof is on the claim that challenges the status quo.
        </p>
        <p>
          A useful sanity check: ask "which mistake is worse?" The worse mistake should be the Type I error (rejecting a true
          H₀), because that is the one we control at level α.
        </p>
      </ExpandableReading>

      {/* ══════════════════ SECTION 4 ══════════════════ */}
      <h2>Rejection Regions and the Two Kinds of Error</h2>

      <p>
        Every test splits the space of possible samples into two parts. The <ConceptLink conceptId="rejection-region">rejection region</ConceptLink> of a test ψ is
      </p>
      <MathBlock math={String.raw`R_\psi=\{x\in E^n:\ \psi(x)=1\},\qquad\text{equivalently}\qquad \psi(x)=\mathbb 1\{x\in R_\psi\}.`} />
      <p>
        Note that <MathBlock math={String.raw`E^n`} inline /> is where the whole sample <MathBlock math={String.raw`(X_1,\dots,X_n)`} inline /> lives. Since a
        test outputs a binary decision while the truth is also binary, there are exactly two ways to be wrong.
      </p>

      <div className="overflow-x-auto my-4">
        <table className="mx-auto text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-300 dark:border-gray-600">
              <th className="px-4 py-1"></th>
              <th className="px-4 py-1">H₀ true (θ ∈ Θ₀)</th>
              <th className="px-4 py-1">H₁ true (θ ∈ Θ₁)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="px-4 py-1 font-medium">ψ = 0 (keep H₀)</td><td className="px-4 py-1 text-center">correct</td><td className="px-4 py-1 text-center text-blue-700 dark:text-blue-300">Type II error (β)</td></tr>
            <tr><td className="px-4 py-1 font-medium">ψ = 1 (reject H₀)</td><td className="px-4 py-1 text-center text-red-700 dark:text-red-300">Type I error (α)</td><td className="px-4 py-1 text-center">correct</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        A <ConceptLink conceptId="type-1-error">Type I error</ConceptLink> means rejecting H₀ when it is actually true. Its probability depends on
        where in Θ₀ the truth sits, so it is a <em>function</em>:
      </p>
      <MathBlock math={String.raw`\alpha_\psi:\ \Theta_0\to\mathbb R\ (\text{or }[0,1]),\qquad \theta\mapsto\mathbb P_\theta[\psi=1].`} />
      <p>
        A <ConceptLink conceptId="type-2-error">Type II error</ConceptLink> means not rejecting H₀ although H₁ is actually true:
      </p>
      <MathBlock math={String.raw`\beta_\psi:\ \Theta_1\to\mathbb R,\qquad \theta\mapsto\mathbb P_\theta[\psi=0].`} />
      <p>
        Finally, the <ConceptLink conceptId="power-of-test">power</ConceptLink> of a test measures how reliably it detects the alternative in the
        worst case:
      </p>
      <MathBlock math={String.raw`\pi_\psi=\inf_{\theta\in\Theta_1}\bigl(1-\beta_\psi(\theta)\bigr).`} />
      <p>
        Read it as: "whatever the true θ in the alternative, the test rejects H₀ with probability at least π_ψ." In practice
        we often look at the <em>power function</em> θ ↦ 1 − β_ψ(θ) at a specific alternative of interest, because for
        alternatives arbitrarily close to Θ₀ the infimum is typically no bigger than the level.
      </p>

      <div className={amber}>
        <p>
          <strong>Pitfall.</strong> You cannot make both errors small for free. Rejecting less often (a larger threshold)
          lowers α but raises β; rejecting more often does the opposite. The only way to lower both at once is more
          information — a larger sample or a bigger true effect.
        </p>
      </div>

      {/* ══════════════════ SECTION 5 ══════════════════ */}
      <h2>Level, Test Statistic and Threshold</h2>

      <p>
        The standard way out of the α–β trade-off is to <strong>fix the Type I error</strong> at an acceptable value and,
        subject to that, make β as small as possible. A test ψ has <ConceptLink conceptId="level-of-test">level α</ConceptLink> if
      </p>
      <MathBlock math={String.raw`\alpha_\psi(\theta)\le\alpha,\qquad\forall\,\theta\in\Theta_0,`} />
      <p>
        where you should think α = 5% or 1%. Most of our tests rely on the CLT, so we settle for an approximate version: ψ has
        <strong> asymptotic level α</strong> if
      </p>
      <MathBlock math={String.raw`\lim_{n\to\infty}\alpha_{\psi_n}(\theta)\le\alpha,\qquad\forall\,\theta\in\Theta_0.`} />
      <p>In general, a test has the form</p>
      <MathBlock math={String.raw`\psi=\mathbb 1\{T_n>c\}`} />
      <p>
        for some statistic <MathBlock math={String.raw`T_n`} inline /> and threshold <MathBlock math={String.raw`c\in\mathbb R`} inline />.
        <MathBlock math={String.raw`T_n`} inline /> is called the <ConceptLink conceptId="test-statistic">test statistic</ConceptLink> and the rejection
        region is <MathBlock math={String.raw`R_\psi=\{T_n>c\}`} inline />. Variants such as <MathBlock math={String.raw`\mathbb 1\{|T_n|>c\}`} inline />
        or <MathBlock math={String.raw`\mathbb 1\{T_n<c\}`} inline /> fit the same mold. The recipe is: pick a test statistic whose distribution under
        H₀ you know, then choose c so that the probability of landing beyond c under H₀ is α.
      </p>

      <p>
        The widget below lets you feel all of these objects at once. It shows a standardized statistic
        <MathBlock math={String.raw`T_n=\sqrt n(\bar X_n-\mu_0)/\sigma`} inline />, which is N(0,1) under H₀: μ = μ₀ and N(√n Δ, 1) when the true
        mean is μ = μ₀ + Δσ.
      </p>

      <TestPowerWidget />

      <ExpandableReading title="Deep dive: computing power by hand for the ER example">
        <p>
          Suppose waiting times have standard deviation σ = 10 minutes (an assumption for illustration), we sample n = 25
          patients, and we test <MathBlock math={String.raw`H_0:\mu\le30`} inline /> vs <MathBlock math={String.raw`H_1:\mu>30`} inline /> with
          <MathBlock math={String.raw`\psi=\mathbb 1\{\sqrt n(\bar X_n-30)/\sigma>1.645\}`} inline /> (level 5%). What is the power if the true mean is 34?
        </p>
        <p>Under μ = 34, the statistic is centred at</p>
        <MathBlock math={String.raw`\sqrt n\,\frac{\mu-30}{\sigma}=\sqrt{25}\cdot\frac{4}{10}=5\times0.4=2,`} />
        <p>so <MathBlock math={String.raw`T_n\approx\mathcal N(2,1)`} inline /> and</p>
        <MathBlock math={String.raw`1-\beta_\psi(34)=\mathbb P[\mathcal N(2,1)>1.645]=1-\Phi(1.645-2)=\Phi(0.355)\approx0.64.`} />
        <p>
          A 4-minute excess wait is detected only about 64% of the time. Quadrupling the sample to n = 100 doubles the shift to 4,
          and the power becomes <MathBlock math={String.raw`\Phi(4-1.645)=\Phi(2.355)\approx0.99`} inline />. Set Δ = 0.4 in the widget and try
          n = 25 and n = 100 to confirm.
        </p>
      </ExpandableReading>

      {/* ══════════════════ SECTION 6 ══════════════════ */}
      <h2>One-Sided vs Two-Sided Tests: the Bernoulli Experiment</h2>

      <p>
        We can refine the terminology when <MathBlock math={String.raw`\theta\in\Theta\subset\mathbb R`} inline /> and the null hypothesis is a single point,
      </p>
      <MathBlock math={String.raw`H_0:\ \theta=\theta_0\qquad\Longleftrightarrow\qquad\Theta_0=\{\theta_0\}.`} />
      <ul className="list-disc list-inside space-y-1">
        <li>If <MathBlock math={String.raw`H_1:\theta\neq\theta_0`} inline />, the test is a <ConceptLink conceptId="two-sided-test">two-sided test</ConceptLink>.</li>
        <li>If <MathBlock math={String.raw`H_1:\theta>\theta_0`} inline /> or <MathBlock math={String.raw`H_1:\theta<\theta_0`} inline />, it is a <ConceptLink conceptId="one-sided-test">one-sided test</ConceptLink>.</li>
      </ul>
      <p>
        Our examples sort neatly: the <strong>boarding method</strong> (is μ₁ &gt; μ₂?) and the <strong>ER waiting time</strong>
        (is μ &gt; 30?) are one-sided; the <strong>kiss example</strong> (do couples prefer one side?) and the <strong>fair coin</strong>
        are two-sided. One- and two-sided tests have different rejection regions: one tail versus both.
      </p>

      <h3>The Bernoulli experiment</h3>
      <p>
        Let <MathBlock math={String.raw`X_1,\dots,X_n\overset{iid}{\sim}\mathrm{Ber}(p)`} inline /> for some unknown p ∈ (0, 1). We want to test
      </p>
      <MathBlock math={String.raw`H_0:\ p=1/2\qquad\text{vs}\qquad H_1:\ p\neq1/2`} />
      <p>with asymptotic level α ∈ (0, 1). Let</p>
      <MathBlock math={String.raw`T_n=\left|\sqrt n\,\frac{\hat p_n-0.5}{\sqrt{0.5(1-0.5)}}\right|,`} />
      <p>
        where <MathBlock math={String.raw`\hat p_n=\bar X_n`} inline /> is the maximum likelihood estimator. If H₀ is true, then by the CLT the quantity
        inside the absolute value is approximately N(0,1), so with <MathBlock math={String.raw`q_{\alpha/2}`} inline /> the
        <ConceptLink conceptId="gaussian-quantile"> (1 − α/2)-quantile</ConceptLink> of N(0,1),
      </p>
      <MathBlock math={String.raw`\mathbb P[T_n>q_{\alpha/2}]\xrightarrow[n\to\infty]{}\alpha.`} />
      <p>Hence the test</p>
      <MathBlock math={String.raw`\psi_\alpha=\mathbb 1\{T_n>q_{\alpha/2}\}`} />
      <p>
        has asymptotic level α. For α = 5%, <MathBlock math={String.raw`q_{\alpha/2}=1.96`} inline />, while the one-sided threshold is
        <MathBlock math={String.raw`q_\alpha=1.645`} inline />.
      </p>

      <div className={indigo}>
        <p className={indigoTitle}>Worked Example: Testing the coin at level 5%</p>
        <p>Data: n = 30 tosses, 13 Heads. Test <MathBlock math={String.raw`H_0:p=1/2`} inline /> vs <MathBlock math={String.raw`H_1:p\neq1/2`} inline />.</p>
        <p className="mt-2"><strong>Step 1 — Estimate:</strong> <MathBlock math={String.raw`\hat p_n=13/30\approx0.4333`} inline />.</p>
        <p className="mt-2"><strong>Step 2 — Standardize under H₀</strong> (use p = 0.5 in the variance):</p>
        <MathBlock math={String.raw`\sqrt{30}\,\frac{0.4333-0.5}{\sqrt{0.25}}=\frac{5.477\times(-0.0667)}{0.5}\approx-0.73,\qquad T_n=|{-0.73}|=0.73.`} />
        <p className="mt-2"><strong>Step 3 — Compare to the threshold:</strong> two-sided, so <MathBlock math={String.raw`q_{\alpha/2}=1.96`} inline />. Since 0.73 &lt; 1.96, <MathBlock math={String.raw`\psi_{5\%}=0`} inline />.</p>
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> H₀ is <em>not rejected</em> at asymptotic level 5% (the slides, using 0.43, get 0.77 &lt; 1.96 — same verdict).
          Thirteen Heads in thirty is entirely compatible with a fair coin.
        </p>
      </div>

      <h3>A composite null: news on YouTube revisited</h3>
      <p>
        The YouTube question "can we conclude that at most a third…?" puts the claim in the alternative:
      </p>
      <MathBlock math={String.raw`H_0:\ p\ge0.33\qquad\text{vs}\qquad H_1:\ p<0.33,`} />
      <p>a one-sided test. We reject when the standardized estimate is very negative,</p>
      <MathBlock math={String.raw`\sqrt n\,\frac{\hat p_n-p}{\sqrt{p(1-p)}}<C.`} />
      <p>
        But which value of <MathBlock math={String.raw`p\in\Theta_0=[0.33,1]`} inline /> should go in the formula? The Type I error is the function
        <MathBlock math={String.raw`p\mapsto\mathbb P_p[\psi=1]`} inline />; to control the level we need the p that <strong>maximizes</strong> it over Θ₀.
        No computation is needed: the closer p is to the alternative, the easier it is for <MathBlock math={String.raw`\hat p_n`} inline /> to fall below
        0.33 by chance, so the worst case is the boundary <strong>p = 0.33</strong>. With C = −q_α = −1.645 and our statistic −1.50,
      </p>
      <MathBlock math={String.raw`-1.645<-1.50\quad\Longrightarrow\quad H_0 \text{ is not rejected at asymptotic level } 5\%.`} />

      <ExpandableReading title="Deep dive: why the boundary is the worst case for a composite null">
        <p>
          Take the test <MathBlock math={String.raw`\psi=\mathbb 1\{\sqrt n(\hat p_n-0.33)/\sqrt{0.33\cdot0.67}<-q_\alpha\}`} inline />, i.e. reject
          when <MathBlock math={String.raw`\hat p_n<0.33-q_\alpha\sqrt{0.33\cdot0.67/n}=:k_n`} inline />. For any true p ∈ Θ₀, the CLT gives
        </p>
        <MathBlock math={String.raw`\alpha_\psi(p)=\mathbb P_p[\hat p_n<k_n]\approx\Phi\!\left(\sqrt n\,\frac{k_n-p}{\sqrt{p(1-p)}}\right).`} />
        <p>
          As p increases above 0.33, the numerator <MathBlock math={String.raw`k_n-p`} inline /> becomes more negative while the denominator stays
          bounded, so the argument of Φ — and hence α_ψ(p) — decreases. At p = 0.33 the argument is exactly −q_α, giving α. So
          <MathBlock math={String.raw`\sup_{p\in\Theta_0}\alpha_\psi(p)\approx\alpha`} inline />, attained at the boundary.
        </p>
        <p>
          This is a general pattern: for one-sided composite nulls, calibrate the test at the point of Θ₀ closest to Θ₁.
        </p>
      </ExpandableReading>

      {/* ══════════════════ SECTION 7 ══════════════════ */}
      <h2>p-values: How Strong Is the Evidence?</h2>

      <p>
        A test at a fixed level only says "reject" or "don't reject". Two experiments that both reject at 5% may carry very
        different amounts of evidence. The <ConceptLink conceptId="p-value">p-value</ConceptLink> summarizes that strength in one number.
      </p>

      <div className={blue}>
        <p><strong>Definition.</strong> The (asymptotic) p-value of a test <MathBlock math={String.raw`\psi_\alpha`} inline /> is the smallest (asymptotic)
        level α at which <MathBlock math={String.raw`\psi_\alpha`} inline /> rejects H₀. It is random: it depends on the sample.</p>
        <p className="mt-2"><strong>Golden rule.</strong></p>
        <MathBlock math={String.raw`\text{p-value}\le\alpha\quad\Longleftrightarrow\quad H_0\text{ is rejected by }\psi_\alpha\text{ at the (asymptotic) level }\alpha.`} />
        <p className="font-semibold">The smaller the p-value, the more confidently one can reject H₀.</p>
      </div>

      <p>
        For a test that rejects when a z-statistic is large, lowering α raises the threshold until it passes the observed value
        <MathBlock math={String.raw`t_{\rm obs}`} inline />. The level at which that happens is the H₀-tail probability beyond <MathBlock math={String.raw`t_{\rm obs}`} inline />:
      </p>
      <MathBlock math={String.raw`\text{one-sided } (H_1:\theta>\theta_0):\ 1-\Phi(t_{\rm obs});\qquad \text{one-sided } (H_1:\theta<\theta_0):\ \Phi(t_{\rm obs});\qquad\text{two-sided}:\ 2\bigl(1-\Phi(|t_{\rm obs}|)\bigr).`} />
      <p>
        For the YouTube data, the p-value is <MathBlock math={String.raw`\Phi(-1.50)\approx0.067`} inline />: we would reject at 10% but not at 5%. For the coin,
        <MathBlock math={String.raw`2(1-\Phi(0.73))\approx0.47`} inline /> — no evidence at all against fairness. In the widget, tick
        "Show one simulated experiment" to see the p-value as the orange area under the H₀ curve.
      </p>

      <div className={indigo}>
        <p className={indigoTitle}>Worked Example: the kiss exercise</p>
        <p>In the kiss example, 80 out of 124 couples turned their heads to the right. Is there a preferred side?</p>
        <p className="mt-2"><strong>Step 1 — Hypotheses:</strong> with p the probability of turning right, <MathBlock math={String.raw`H_0:p=1/2`} inline /> vs <MathBlock math={String.raw`H_1:p\neq1/2`} inline /> (two-sided).</p>
        <p className="mt-2"><strong>Step 2 — Estimate:</strong> <MathBlock math={String.raw`\hat p_n=80/124\approx0.645`} inline />, so <MathBlock math={String.raw`\hat p_n-0.5\approx0.145`} inline />.</p>
        <p className="mt-2"><strong>Step 3 — Test statistic:</strong></p>
        <MathBlock math={String.raw`T_n=\sqrt{124}\,\frac{0.645-0.5}{0.5}=\frac{11.14\times0.145}{0.5}\approx3.23.`} />
        <p className="mt-2"><strong>Step 4 — p-value:</strong></p>
        <MathBlock math={String.raw`2\bigl(1-\Phi(3.23)\bigr)\approx2\times0.0006=0.0012.`} />
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> since 0.0012 ≤ 0.05 (and even ≤ 0.01), we reject H₀: the data are strong evidence that couples
          do not turn left and right equally often. Equivalently, 3.23 &gt; 1.96.
        </p>
      </div>

      <ExpandableReading title="Deep dive: what a p-value is not">
        <ul className="list-disc list-inside space-y-1">
          <li><strong>Not the probability that H₀ is true.</strong> In the frequentist framework θ is fixed; H₀ is either true or false. The p-value is a probability about the <em>data</em>, computed assuming H₀.</li>
          <li><strong>Not the probability your result is a fluke.</strong> That would require a prior over hypotheses (Chapter 9).</li>
          <li><strong>Not a measure of effect size.</strong> With n in the millions, a tiny and practically irrelevant effect gives a minuscule p-value. Always report the estimate, ideally with a confidence interval.</li>
          <li><strong>A large p-value is not evidence for H₀.</strong> It is a lack of evidence against it — possibly because the test has low power.</li>
        </ul>
      </ExpandableReading>

      <div className={amber}>
        <p>
          <strong>Pitfall.</strong> Decide α (and one- vs two-sided) <em>before</em> looking at the data. Switching to a one-sided
          test after seeing which way the data point halves the p-value and silently doubles your real Type I error.
        </p>
      </div>

      {/* ══════════════════ SECTION 8 ══════════════════ */}
      <h2>Recap: the Trinity of Statistical Inference</h2>

      <p>Unit 2 ends here, so let's take stock of the full toolkit.</p>
      <ul className="list-disc list-inside space-y-1">
        <li>A statistical model is a pair <MathBlock math={String.raw`(E,(\mathbb P_\theta)_{\theta\in\Theta})`} inline />, where E is the sample space and <MathBlock math={String.raw`(\mathbb P_\theta)_{\theta\in\Theta}`} inline /> a family of candidate distributions. A model can be well specified and <ConceptLink conceptId="identifiability">identifiable</ConceptLink>.</li>
        <li><strong>Estimation:</strong> one value, whose performance is measured by consistency, <ConceptLink conceptId="asymptotic-normality">asymptotic normality</ConceptLink>, bias, variance and quadratic risk.</li>
        <li><strong>Confidence intervals:</strong> "error bars" around estimators; their size depends on the confidence level.</li>
        <li><strong>Hypothesis testing:</strong> a yes/no answer about an unknown parameter, characterized by hypotheses, level, power, test statistic and rejection region. When H₀ fixes the whole distribution (e.g. Bernoulli with p = p₀), the variance is known under H₀ and needs no plug-in; parameters H₀ leaves free (such as σ) must still be estimated.</li>
      </ul>

      <DecisionScenario
        title="Choosing the hypotheses for a new screening algorithm"
        scenario="A hospital is told that a new machine-learning procedure reduces false positives in breast-cancer screening compared with the state of the art, which recommends surgery on 95% of benign tumors. You collect 297 benign tumors and the algorithm recommends surgery on 206. Let p be the proportion of benign tumors on which the algorithm prescribes surgery. How should you set up the test?"
        options={[
          {
            label: 'H₀: p ≥ 0.95 vs H₁: p < 0.95, one-sided, rejecting when √n(p̂ − 0.95)/√(0.95·0.05) is very negative',
            feedback: 'Exactly. The claim to be established ("fewer false positives") goes in H₁, the status quo in H₀, and the null is calibrated at its boundary p = 0.95. Here p̂ ≈ 0.694 and the statistic is about −20.3, so the p-value is essentially 0: strong evidence the algorithm improves on 95%.',
            isCorrect: true,
          },
          {
            label: 'H₀: p < 0.95 vs H₁: p ≥ 0.95, so that the algorithm must prove it is not worse',
            feedback: 'It is natural to want the new method to "prove itself", but this puts the claim you want to show in H₀. A test can only gather evidence against H₀, so a small or noisy study would "confirm" the improvement by default. Swap the roles: the improvement belongs in H₁.',
            isCorrect: false,
          },
          {
            label: 'H₀: p = 0.95 vs H₁: p ≠ 0.95, two-sided, to be safe',
            feedback: 'A two-sided test is a reasonable instinct when you are unsure of the direction, and it would also reject here. But the question is specifically about a reduction, and spreading α over both tails wastes power on a direction (more false positives) that would not support the claim. The one-sided formulation matches the question.',
            isCorrect: false,
          },
        ]}
      />

      <KeyTakeaways
        items={[
          'Put the claim you want to establish in H₁; the data can only gather evidence against H₀, so "not rejected" means "not enough evidence", never "H₀ is true".',
          'A test is ψ = 1{Tₙ > c}: choose a test statistic whose distribution under H₀ is known (usually via the CLT, plugging the null value into both mean and variance), then pick c to make the Type I error at most α.',
          'Type I error (α) is controlled by the threshold; Type II error (β) and power 1 − β depend on n and on how far the truth is from H₀ — more data is the only free lunch.',
          'Use q(α/2) = 1.96 for two-sided and q(α) = 1.645 for one-sided tests at 5%; for a composite one-sided null, calibrate at the boundary point closest to H₁.',
          'The p-value is the smallest level at which you would reject; reject exactly when p-value ≤ α, and report it alongside the estimate rather than as a measure of effect size.',
          'Next chapter: to build better estimators and tests we need a notion of distance between distributions — total variation and KL divergence — which leads to maximum likelihood.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>
          <strong>Cookies.</strong> Students count chocolate chips in 32 cookies and find an average of 14.77 with standard deviation 4.37.
          The packaging claims at least 20 chips per cookie. Formulate H₀ and H₁, compute the test statistic and a p-value, and conclude.
          (Hint: the statistic is about −6.77.)
        </li>
        <li>
          <strong>Kiss.</strong> Redo the kiss exercise as a one-sided test of H₁: p &gt; 1/2. What is the p-value now, and why is it half the
          two-sided one? When would choosing the one-sided version be illegitimate?
        </li>
        <li>
          <strong>Breast cancer.</strong> For the screening data (206 surgeries recommended out of 297 benign tumors, state of the art 95%),
          compute p̂, the test statistic and the p-value. Would your conclusion change at level 1%?
        </li>
        <li>
          <strong>Power.</strong> For a one-sided z-test at level 5% with effect Δ = (μ − μ₀)/σ = 0.2, how large must n be for the power at that
          alternative to reach 80%? (Use Φ(0.84) ≈ 0.80.) Check your answer with the widget.
        </li>
        <li>
          <strong>Errors.</strong> In a criminal trial with H₀: "the defendant is innocent", describe a Type I and a Type II error in words.
          Which does the "beyond reasonable doubt" standard keep small, and what is the cost?
        </li>
        <li>
          <strong>Boarding.</strong> Using the table for R2F and WilMA, explain why the rule "if X̄ₙ &gt; Ȳₘ then μ₁ &gt; μ₂" has no
          controlled Type I error, and sketch how the CLT could be used to define the buffers.
        </li>
      </ol>

      <QuizSection chapterId="ch4" />
    </ChapterLayout>
  )
}
