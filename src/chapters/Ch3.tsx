import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { CICoverageWidget } from '../components/widgets/CICoverageWidget'
import { CheckUnderstanding, LabCard, MasteryExercise, Predict, ProblemFrame, References, TrackGuide, TrackTag } from '../components/pedagogy/Pedagogy'

const LAB_URL = 'https://github.com/vkoul/MITStats-textbook/tree/main/labs/ch03-confidence-intervals'
const pre = 'text-xs bg-gray-900 text-gray-100 rounded-md p-3 overflow-x-auto my-3'
import { chapters } from '../data/chapters'

const meta = chapters[2]

export default function Ch3() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Foundations of Inference, part 2: confidence intervals and the Delta method`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>State the definition of a confidence interval and of an asymptotic confidence interval of level 1 − α</li>
          <li>Build a CLT-based interval for a proportion and explain why the naive version is not a confidence interval</li>
          <li>Fix the dependence on the unknown parameter with a conservative bound, by solving a quadratic, or by plug-in</li>
          <li>Compute all three 95% intervals for the kiss example by hand</li>
          <li>State the Delta method and use it to find the asymptotic variance of 1/T̄ₙ in the subway example</li>
          <li>Build solve and plug-in intervals for an exponential rate λ</li>
          <li>Interpret a realised confidence interval correctly (frequentist reading) and avoid the "95% probability" trap</li>
          <li>Choose between Wald, Wilson and exact (Clopper–Pearson) intervals, read software output, and recognise when dependence invalidates all of them</li>
        </ul>
      </div>

      <ProblemFrame
        question="how precisely can we pin down an unknown proportion from a sample?"
        population={<>All kissing couples (the course's running example), or all users who could see a new product page</>}
        data={<>n independent yes/no observations: 80 of 124 couples turned right; or 12 of 20 users converted</>}
        estimand={<>The fixed, unknown proportion p (not the next sample's observed share)</>}
        decision={<>Report a range of plausible values of p with a stated, honest coverage guarantee, and say what the data cannot tell us</>}
      />
      <TrackGuide />

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 1 — DEFINITION
          ══════════════════════════════════════════════════════════════════ */}
      <h2>From a Point Estimate to an Interval</h2>
      <TrackTag tracks={['understand', 'derive']} />

      <p>
        In Chapter 1 we estimated the proportion p of couples who turn their head to the right when kissing by{' '}
        <MathBlock inline math={String.raw`\hat p = \bar R_n = 0.645`} />. That single number is our best guess, but it says nothing
        about how much to trust it. Had we watched a different set of 124 couples we would have gotten a slightly different{' '}
        <MathBlock inline math={String.raw`\bar R_n`} />. What we really want is a statement like the one from the start of this
        unit: <em>"[0.56, 0.73] is a 95% confidence interval for p."</em> This chapter makes that sentence precise.
      </p>

      <p>
        Let <MathBlock inline math={String.raw`(E, (\mathbb P_\theta)_{\theta\in\Theta})`} /> be a{' '}
        <ConceptLink conceptId="statistical-model">statistical model</ConceptLink> based on observations{' '}
        <MathBlock inline math={String.raw`X_1,\dots,X_n`} />, with a one-dimensional parameter{' '}
        <MathBlock inline math={String.raw`\Theta\subseteq\mathbb R`} />, and fix <MathBlock inline math={String.raw`\alpha\in(0,1)`} />.
      </p>

      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="font-medium text-green-800 dark:text-green-200">
          A <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink> (C.I.) <strong>of level 1 − α</strong> for θ
          is any random interval <MathBlock inline math={String.raw`\mathcal I`} /> (depending on{' '}
          <MathBlock inline math={String.raw`X_1,\dots,X_n`} />) whose boundaries do <strong>not</strong> depend on θ, such that
        </p>
        <MathBlock math={String.raw`\mathbb P_\theta\left[\mathcal I \ni \theta\right] \ge 1-\alpha, \qquad \forall\,\theta\in\Theta.`} />
        <p className="font-medium text-green-800 dark:text-green-200">
          A C.I. <strong>of asymptotic level 1 − α</strong> only requires this in the limit:
        </p>
        <MathBlock math={String.raw`\lim_{n\to\infty}\mathbb P_\theta\left[\mathcal I \ni \theta\right] \ge 1-\alpha, \qquad \forall\,\theta\in\Theta.`} />
      </div>

      <p>
        Read the first line as: "whatever the true θ is, the recipe that produces <MathBlock inline math={String.raw`\mathcal I`} /> from
        the data captures θ at least a fraction 1 − α of the time." The odd-looking notation{' '}
        <MathBlock inline math={String.raw`\mathcal I\ni\theta`} /> ("<MathBlock inline math={String.raw`\mathcal I`} /> contains θ") is
        the same as <MathBlock inline math={String.raw`\theta\in\mathcal I`} />, but it puts the random object first: θ is a fixed
        unknown number, and it is the interval that moves from sample to sample.
      </p>

      <p>Two details in the definition do a lot of work:</p>
      <ul className="list-disc list-inside space-y-1">
        <li>
          <strong>Boundaries free of θ.</strong> The interval must be a statistic, something you can actually compute from data.
          This is the requirement we will trip over in a moment.
        </li>
        <li>
          <strong>"≥", not "=".</strong> Coverage only has to be <em>at least</em> 1 − α. So a 95% interval is automatically a 90%
          interval, and a wider interval than necessary is still valid, just less informative.
        </li>
      </ul>

      <CheckUnderstanding question={<>We compute the interval [0.56, 0.73] from the kiss data. True or false: "there is a 95% probability that p lies in [0.56, 0.73]."</>}>
        False. Once the data are in, [0.56, 0.73] is a fixed interval and p is a fixed number, so p either is or is not in it — there is
        nothing left to be random. The 95% belongs to the <em>procedure</em>: before the data were collected, the random interval had
        (approximately) a 95% chance of covering p. A probability statement about p itself needs a prior — that is the Bayesian
        credible interval of Chapter 9.
      </CheckUnderstanding>

      <p>
        In this course nearly all intervals are <ConceptLink conceptId="asymptotic-confidence-interval">asymptotic</ConceptLink>:
        they come from the <ConceptLink conceptId="central-limit-theorem">central limit theorem</ConceptLink>, which is itself a
        statement about <MathBlock inline math={String.raw`n\to\infty`} />.
      </p>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 2 — FIRST TRY, KISS EXAMPLE
          ══════════════════════════════════════════════════════════════════ */}
      <h2>A First Attempt for the Kiss Example</h2>
      <TrackTag tracks={['derive']} />

      <p>
        Recall the setup. We observe <MathBlock inline math={String.raw`R_1,\dots,R_n \overset{iid}{\sim}\mathsf{Ber}(p)`} /> for some
        unknown <MathBlock inline math={String.raw`p\in(0,1)`} />; the statistical model is{' '}
        <MathBlock inline math={String.raw`\big(\{0,1\},(\mathsf{Ber}(p))_{p\in(0,1)}\big)`} />, and our{' '}
        <ConceptLink conceptId="estimator">estimator</ConceptLink> is <MathBlock inline math={String.raw`\hat p = \bar R_n`} />. Since{' '}
        <MathBlock inline math={String.raw`\mathsf{Var}(R_1) = p(1-p)`} />, the CLT gives
      </p>

      <MathBlock math={String.raw`\sqrt n\,\frac{\bar R_n - p}{\sqrt{p(1-p)}} \xrightarrow[n\to\infty]{(d)} \mathcal N(0,1).`} />

      <p>
        Precisely, this means: let <MathBlock inline math={String.raw`\Phi`} /> be the CDF of{' '}
        <MathBlock inline math={String.raw`\mathcal N(0,1)`} /> and <MathBlock inline math={String.raw`\Phi_n`} /> the CDF of the
        standardised mean on the left. Then <MathBlock inline math={String.raw`\Phi_n(x)\approx\Phi(x)`} /> when n is large, and so for
        every <MathBlock inline math={String.raw`x>0`} />,
      </p>

      <MathBlock math={String.raw`\mathbb P\left[|\bar R_n - p| \ge x\right] \simeq 2\left(1 - \Phi\left(\frac{x\sqrt n}{\sqrt{p(1-p)}}\right)\right).`} />

      <p>
        Now choose x so that this probability equals α. Let <MathBlock inline math={String.raw`q_{\alpha/2}`} /> be the{' '}
        (1 − α/2)-<ConceptLink conceptId="gaussian-quantile">quantile</ConceptLink> of{' '}
        <MathBlock inline math={String.raw`\mathcal N(0,1)`} />, i.e.{' '}
        <MathBlock inline math={String.raw`\Phi(q_{\alpha/2}) = 1-\alpha/2`} /> (for α = 5%,{' '}
        <MathBlock inline math={String.raw`q_{0.025}\approx 1.96`} />). Then, with probability{' '}
        <MathBlock inline math={String.raw`\simeq 1-\alpha`} /> (if n is large enough!),
      </p>

      <MathBlock math={String.raw`\bar R_n \in \left[p - \frac{q_{\alpha/2}\sqrt{p(1-p)}}{\sqrt n},\ p + \frac{q_{\alpha/2}\sqrt{p(1-p)}}{\sqrt n}\right].`} />

      <p>
        Flipping the roles of <MathBlock inline math={String.raw`\bar R_n`} /> and p (the distance between them is symmetric) gives
      </p>

      <MathBlock math={String.raw`\lim_{n\to\infty}\mathbb P\left(\left[\bar R_n - \frac{q_{\alpha/2}\sqrt{p(1-p)}}{\sqrt n},\ \bar R_n + \frac{q_{\alpha/2}\sqrt{p(1-p)}}{\sqrt n}\right]\ni p\right) = 1-\alpha.`} />

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-medium text-amber-800 dark:text-amber-200">
          The coverage is right, but this is <strong>not</strong> a confidence interval: its width contains{' '}
          <MathBlock inline math={String.raw`\sqrt{p(1-p)}`} />, and p is exactly what we do not know. We cannot compute the endpoints
          from the data. The definition forbids it.
        </p>
      </div>

      <p>
        The centre of the interval, <MathBlock inline math={String.raw`\bar R_n`} />, is fine. Only the <em>width</em> involves the
        unknown, through the <ConceptLink conceptId="asymptotic-variance">asymptotic variance</ConceptLink> p(1 − p). There are three
        standard ways to fix this, and we will meet all three again in the subway example.
      </p>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 3 — THREE SOLUTIONS
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Three Ways Around the Unknown Variance</h2>
      <TrackTag tracks={['derive', 'understand']} />

      <Predict prompt={<>
        We are about to replace the unknown <MathBlock inline math={String.raw`\sqrt{p(1-p)}`} /> in the width by its largest possible value,
        1/2. (a) Will the resulting interval be wider or narrower than the ideal one? (b) At n = 5 with p = 1/2, will it cover p at least 95%
        of the time?
      </>}>
        (a) Never narrower — usually wider, and much wider when p is near 0 or 1. (b) Surprisingly, <strong>no</strong>: its exact coverage is
        30/32 = 93.75%. Bounding the variance fixes the unknown in the width, but not the error of the normal approximation to a discrete
        count. The box after Solution 1 explains why.
      </Predict>

      <h3>Solution 1: the conservative bound</h3>
      <p>
        No matter what the unknown p is,
      </p>
      <MathBlock math={String.raw`p(1-p) \le \frac14,`} />
      <p>
        so <MathBlock inline math={String.raw`\sqrt{p(1-p)}\le 1/2`} />. Replacing the true standard deviation by this worst case can
        only make the interval wider. Hence, roughly with probability <em>at least</em> 1 − α,{' '}
        <MathBlock inline math={String.raw`\bar R_n\in\big[p - \tfrac{q_{\alpha/2}}{2\sqrt n},\ p + \tfrac{q_{\alpha/2}}{2\sqrt n}\big]`} />,
        and we get the asymptotic confidence interval
      </p>
      <MathBlock math={String.raw`\mathcal I_{\text{conserv}} = \left[\bar R_n - \frac{q_{\alpha/2}}{2\sqrt n},\ \bar R_n + \frac{q_{\alpha/2}}{2\sqrt n}\right], \qquad \lim_{n\to\infty}\mathbb P(\mathcal I_{\text{conserv}}\ni p)\ge 1-\alpha.`} />
      <p>
        Note the "≥": this is a <ConceptLink conceptId="conservative-confidence-interval">conservative</ConceptLink> interval. When p
        is near 1/2 we lose almost nothing; when p is near 0 or 1 the interval is much wider than it needs to be.
      </p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">"Conservative" is an asymptotic statement, not a finite-sample guarantee</p>
        <p className="text-amber-700 dark:text-amber-300">
          Bounding the variance removes the unknown p from the <em>width</em>, but the interval still rests on the normal
          approximation to a discrete binomial count. At a fixed n that approximation can fail. Take n = 5 and p = 1/2: the
          half-width is <MathBlock inline math={String.raw`1.96/(2\sqrt5)\approx 0.438`} />, so the interval misses p only when we see 0 or 5
          successes, which happens with probability 2/32. The exact coverage is therefore 30/32 = <strong>93.75%</strong>, below 95%.
          Discreteness keeps biting at larger n too: at n = 50, p = 1/2 the exact coverage is about 93.5%. The guarantee is only that
          the <em>limit</em> is at least 1 − α.
        </p>
        <p className="text-amber-700 dark:text-amber-300 mt-2">
          The interval that does guarantee coverage ≥ 1 − α for <em>every</em> n and p is the exact <strong>Clopper–Pearson</strong>{' '}
          interval, which inverts two one-sided binomial tests instead of using the CLT. Because the binomial is discrete it usually{' '}
          <em>overcovers</em> (often 97–99% for a nominal 95%), so it is wider than it strictly needs to be. Use the widget below to compare
          all four intervals' exact coverage as p varies.
        </p>
      </div>

      <h3>Solution 2: solving the (quadratic) equation for p</h3>
      <p>
        Instead of bounding p away, keep it as an unknown and ask: for which values of p does the event hold? The event is the system
        of two inequalities in p
      </p>
      <MathBlock math={String.raw`\bar R_n - \frac{q_{\alpha/2}\sqrt{p(1-p)}}{\sqrt n} \le p \le \bar R_n + \frac{q_{\alpha/2}\sqrt{p(1-p)}}{\sqrt n},`} />
      <p>which is the same as a single quadratic inequality</p>
      <MathBlock math={String.raw`(p-\bar R_n)^2 \le \frac{q_{\alpha/2}^2\,p(1-p)}{n}.`} />
      <p>
        Expanding and collecting powers of p, the boundary is given by the roots{' '}
        <MathBlock inline math={String.raw`p_1 < p_2`} /> of
      </p>
      <MathBlock math={String.raw`\Big(1+\frac{q_{\alpha/2}^2}{n}\Big)p^2 - \Big(2\bar R_n + \frac{q_{\alpha/2}^2}{n}\Big)p + \bar R_n^2 = 0.`} />
      <p>
        The parabola opens upwards, so the inequality holds exactly between the roots. This gives{' '}
        <MathBlock inline math={String.raw`\mathcal I_{\text{solve}} = [p_1, p_2]`} /> with{' '}
        <MathBlock inline math={String.raw`\lim_{n\to\infty}\mathbb P(\mathcal I_{\text{solve}}\ni p) = 1-\alpha`} />: no inequality
        was lost along the way, so coverage is asymptotically <em>exact</em>. The general formula is messy, so in practice we plug in
        the values of n, α and <MathBlock inline math={String.raw`\bar R_n`} /> and solve numerically. (Statisticians know this
        interval as the <em>Wilson score interval</em>.)
      </p>

      <h3>Solution 3: plug-in</h3>
      <p>
        By the <ConceptLink conceptId="law-of-large-numbers">LLN</ConceptLink>,{' '}
        <MathBlock inline math={String.raw`\hat p = \bar R_n \xrightarrow[n\to\infty]{\mathbb P,\ a.s.} p`} />. So by{' '}
        <ConceptLink conceptId="slutsky-theorem">Slutsky's theorem</ConceptLink> we may replace the true standard deviation by its
        estimate without changing the limit:
      </p>
      <MathBlock math={String.raw`\sqrt n\,\frac{\bar R_n - p}{\sqrt{\hat p(1-\hat p)}} \xrightarrow[n\to\infty]{(d)} \mathcal N(0,1).`} />
      <p>Repeating the first construction with this statistic, which no longer involves p in its scale, gives</p>
      <MathBlock math={String.raw`\mathcal I_{\text{plug-in}} = \left[\bar R_n - \frac{q_{\alpha/2}\sqrt{\hat p(1-\hat p)}}{\sqrt n},\ \bar R_n + \frac{q_{\alpha/2}\sqrt{\hat p(1-\hat p)}}{\sqrt n}\right], \qquad \lim_{n\to\infty}\mathbb P(\mathcal I_{\text{plug-in}}\ni p) = 1-\alpha.`} />
      <p>
        This <ConceptLink conceptId="plug-in-method">plug-in</ConceptLink> idea, "estimate whatever you don't know inside the
        variance", is the most widely used of the three because it works for almost any model.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4 text-sm">
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Conservative</h4>
          <p className="text-blue-700 dark:text-blue-300">Needs a known bound on the variance. Asymptotic coverage ≥ 1 − α, but no finite-n guarantee (93.75% at n = 5, p = 1/2). Widest when p is far from 1/2.</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Solve</h4>
          <p className="text-blue-700 dark:text-blue-300">Asymptotic coverage exactly 1 − α; always stays within [0, 1]; not centred at p̂. Usually the best default for proportions (the Wilson interval).</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Plug-in</h4>
          <p className="text-blue-700 dark:text-blue-300">Asymptotic coverage exactly 1 − α; simplest and most general (the Wald interval). Can undercover badly for small n or p near 0 or 1, and collapses to a point when p̂ = 0 or 1.</p>
        </div>
      </div>

      <CICoverageWidget />

      <ExpandableReading title="Why p(1 − p) ≤ 1/4, and where the quadratic comes from">
        <p>
          The bound is one line of algebra: <MathBlock inline math={String.raw`\tfrac14 - p(1-p) = p^2 - p + \tfrac14 = (p-\tfrac12)^2 \ge 0`} />.
          Equality holds only at p = 1/2, which is why the conservative and plug-in intervals nearly agree for the kiss data
          (p̂ = 0.645 is close to 1/2).
        </p>
        <p className="mt-2">
          For the quadratic, square both sides of <MathBlock inline math={String.raw`|p-\bar R_n|\le q\sqrt{p(1-p)}/\sqrt n`} /> (both are
          non-negative, so nothing is lost) and write <MathBlock inline math={String.raw`c = q^2/n`} />:
        </p>
        <MathBlock math={String.raw`p^2 - 2\bar R_n p + \bar R_n^2 \le c\,p - c\,p^2 \iff (1+c)p^2 - (2\bar R_n + c)p + \bar R_n^2 \le 0.`} />
        <p>
          Because the width term <MathBlock inline math={String.raw`\sqrt{p(1-p)}`} /> vanishes at p = 0 and p = 1, the inequality can
          only hold at those points when <MathBlock inline math={String.raw`\bar R_n`} /> equals them, so the solve interval always lies in
          [0, 1]. The quadratic formula gives a closed form centred at{' '}
          <MathBlock inline math={String.raw`(\bar R_n + c/2)/(1+c)`} />, which is also pulled slightly towards 1/2 compared with{' '}
          <MathBlock inline math={String.raw`\bar R_n`} />; that pull is why it behaves better than plug-in when p is small.
        </p>
      </ExpandableReading>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 4 — WORKED KISS NUMBERS
          ══════════════════════════════════════════════════════════════════ */}
      <h2>The 95% Intervals for the Kiss Example</h2>
      <TrackTag tracks={['practice']} />

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Three 95% CIs for p</p>
        <p>
          Data: <MathBlock inline math={String.raw`n = 124`} />, <MathBlock inline math={String.raw`\bar R_n = 0.645`} />,{' '}
          <MathBlock inline math={String.raw`\alpha = 5\%`} />, so <MathBlock inline math={String.raw`q_{\alpha/2} = 1.96`} /> and{' '}
          <MathBlock inline math={String.raw`\sqrt{124}\approx 11.136`} />.
        </p>
        <p className="mt-3"><strong>Step 1 — Conservative.</strong> Half-width:</p>
        <MathBlock math={String.raw`\frac{1.96}{2\times 11.136} = \frac{1.96}{22.271}\approx 0.088 \;\Rightarrow\; [0.645-0.088,\ 0.645+0.088] = [0.557,\ 0.733]\approx[0.56,\ 0.73].`} />
        <p className="mt-2"><strong>Step 2 — Plug-in.</strong> Estimated SD and half-width:</p>
        <MathBlock math={String.raw`\sqrt{0.645\times 0.355} = \sqrt{0.2290}\approx 0.4785,\qquad \frac{1.96\times 0.4785}{11.136}\approx 0.084`} />
        <MathBlock math={String.raw`\Rightarrow\; [0.645-0.084,\ 0.645+0.084] = [0.561,\ 0.729]\approx[0.56,\ 0.73].`} />
        <p className="mt-2"><strong>Step 3 — Solve.</strong> With <MathBlock inline math={String.raw`c = q^2/n = 3.8416/124 \approx 0.0310`} />, the quadratic is</p>
        <MathBlock math={String.raw`1.031\,p^2 - (1.290 + 0.031)\,p + 0.645^2 = 1.031\,p^2 - 1.321\,p + 0.416 = 0.`} />
        <p>Its discriminant and roots are</p>
        <MathBlock math={String.raw`\Delta = 1.321^2 - 4(1.031)(0.416) \approx 1.7450 - 1.7157 = 0.0293,\quad \sqrt\Delta\approx 0.171`} />
        <MathBlock math={String.raw`p_{1,2} = \frac{1.321 \mp 0.171}{2\times 1.031} = \frac{1.321\mp 0.171}{2.062} \;\Rightarrow\; p_1\approx 0.558,\ p_2\approx 0.724.`} />
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> all three methods agree to about ±0.01 here, because n is decent and p̂ is not far from 1/2. The
          solve interval is slightly shorter and shifted towards 1/2. Every method says the same thing: right-turners are a clear
          majority, somewhere between roughly 56% and 73%.
        </p>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-medium text-amber-800 dark:text-amber-200">
          A note on rounding: the lecture slide writes this equation as{' '}
          <MathBlock inline math={String.raw`1.03p^2 - 1.32p + 0.41 = 0`} /> and reports{' '}
          <MathBlock inline math={String.raw`\mathcal I_{\text{solve}} = [0.53,\ 0.75]`} />. That is the effect of rounding the
          constant <MathBlock inline math={String.raw`0.645^2 = 0.416`} /> down to 0.41: the discriminant is a small difference of large
          numbers, so a tiny rounding error almost doubles it. Keep three or four digits when you solve, and you get [0.56, 0.72].
          The slide also lists the default interval of the R software (based on the exact distribution{' '}
          <MathBlock inline math={String.raw`n\bar R_n\sim\mathsf{Bin}(n,p)`} />): [0.55, 0.73]. Many other variants exist.
        </p>
      </div>

      <ExpandableReading title="Strange but valid: one-sided and 'too wide' intervals">
        <p>
          The definition only asks for coverage <em>at least</em> 1 − α. This allows some surprising intervals. Suppose 150 people
          take part and 75 turn right, so <MathBlock inline math={String.raw`\bar R_n = 0.5`} />. By the CLT,{' '}
          <MathBlock inline math={String.raw`\mathbb P(\bar R_n - p \ge 0)\to 1/2`} />, so the random interval{' '}
          <MathBlock inline math={String.raw`[0, \bar R_n]`} /> contains p with probability tending to 50%. That makes{' '}
          <MathBlock inline math={String.raw`[0, 0.5]`} /> a perfectly valid 50% asymptotic CI, and by symmetry so is{' '}
          <MathBlock inline math={String.raw`[\bar R_n, 1] = [0.5, 1]`} />.
        </p>
        <p className="mt-2">
          The symmetric 50% interval uses <MathBlock inline math={String.raw`q_{0.25}\approx 0.674`} />: half-width{' '}
          <MathBlock inline math={String.raw`0.674\times 0.5/\sqrt{150}\approx 0.0275`} />, i.e. about [0.472, 0.528]. Any interval of
          the form <MathBlock inline math={String.raw`\bar R_n \pm h/\sqrt n`} /> with a <em>larger</em> h also qualifies, for example
          [0.466, 0.533]. A shorter one like [0.48, 0.52] does not: its coverage tends to less than 50%.
        </p>
        <p className="mt-2">
          Moral: "is a 1 − α CI" does not pin down a unique interval. Among valid intervals we prefer the shortest, and two-sided ones
          centred on a good estimator are the usual choice.
        </p>
      </ExpandableReading>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 5 — THE T EXAMPLE
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Another Example: Waiting for the T</h2>
      <TrackTag tracks={['understand']} />

      <p>
        You stand on the Red Line platform at Kendall and record the times (in minutes) between arrivals of the T:{' '}
        <MathBlock inline math={String.raw`T_1,\dots,T_n`} />. You <strong>assume</strong> these times are
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>mutually independent, and</li>
        <li>exponential random variables with a common parameter λ &gt; 0.</li>
      </ul>
      <p>You want to estimate λ, the arrival rate, and give a confidence interval for it.</p>

      <h3>Are these assumptions reasonable?</h3>
      <ul className="list-disc list-inside space-y-1">
        <li>
          <strong>Independence</strong> of <MathBlock inline math={String.raw`T_1,\dots,T_n`} />: plausible but not completely justified,
          as is often the case with independence (a delayed train can bunch up the next ones).
        </li>
        <li>
          <strong>Exponential distribution</strong>: it encodes the <em>lack of memory</em>,{' '}
          <MathBlock inline math={String.raw`\mathbb P[T_1 > t+s \mid T_1 > t] = \mathbb P[T_1 > s]`} /> for all{' '}
          <MathBlock inline math={String.raw`s,t\ge 0`} />: having waited t minutes already does not change how much longer you expect
          to wait. Also, <MathBlock inline math={String.raw`T_i > 0`} /> almost surely, which a waiting time must satisfy.
        </li>
        <li>
          <strong>Same parameter</strong> for all <MathBlock inline math={String.raw`T_i`} />: on average all inter-arrival times are
          the same. That is only true for a limited period: rush hour is not 11pm.
        </li>
      </ul>

      <h3>The estimator</h3>
      <p>
        The density of <MathBlock inline math={String.raw`T_1`} /> is <MathBlock inline math={String.raw`f(t)=\lambda e^{-\lambda t}`} /> for{' '}
        <MathBlock inline math={String.raw`t\ge 0`} />, with <MathBlock inline math={String.raw`\mathbb E[T_1] = 1/\lambda`} /> and{' '}
        <MathBlock inline math={String.raw`\mathsf{Var}(T_1) = 1/\lambda^2`} />. A natural estimate of 1/λ is the{' '}
        <ConceptLink conceptId="sample-mean">sample mean</ConceptLink>, so a natural estimator of λ is its reciprocal:
      </p>
      <MathBlock math={String.raw`\bar T_n := \frac1n\sum_{i=1}^n T_i, \qquad \hat\lambda := \frac{1}{\bar T_n}.`} />

      <h3>First properties</h3>
      <p>By the LLNs and then the continuous mapping theorem (x ↦ 1/x is continuous on (0, ∞)),</p>
      <MathBlock math={String.raw`\bar T_n \xrightarrow[n\to\infty]{a.s./\mathbb P} \frac1\lambda, \qquad\text{hence}\qquad \hat\lambda \xrightarrow[n\to\infty]{a.s./\mathbb P} \lambda,`} />
      <p>
        so <MathBlock inline math={String.raw`\hat\lambda`} /> is <ConceptLink conceptId="consistency">consistent</ConceptLink>. By the CLT,
      </p>
      <MathBlock math={String.raw`\sqrt n\left(\bar T_n - \frac1\lambda\right) \xrightarrow[n\to\infty]{(d)} \mathcal N(0, \lambda^{-2}).`} />

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-medium text-amber-800 dark:text-amber-200">
          Careful: <MathBlock inline math={String.raw`\hat\lambda`} /> is consistent but <em>biased</em>. Because x ↦ 1/x is convex,
          Jensen's inequality gives <MathBlock inline math={String.raw`\mathbb E[1/\bar T_n] > 1/\mathbb E[\bar T_n] = \lambda`} />.
          Consistency is about the limit; it does not promise an unbiased estimate at finite n.
        </p>
      </div>

      <p>
        The CLT is a statement about <MathBlock inline math={String.raw`\bar T_n`} />, but we care about{' '}
        <MathBlock inline math={String.raw`\hat\lambda = 1/\bar T_n`} />. How does the CLT transfer to a function of the mean? That is
        exactly what the next tool answers.
      </p>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 6 — DELTA METHOD
          ══════════════════════════════════════════════════════════════════ */}
      <h2>The Delta Method</h2>
      <TrackTag tracks={['derive']} />

      <p>
        Let <MathBlock inline math={String.raw`(Z_n)_{n\ge1}`} /> be a sequence of random variables satisfying
      </p>
      <MathBlock math={String.raw`\sqrt n\,(Z_n - \theta) \xrightarrow[n\to\infty]{(d)} \mathcal N(0, \sigma^2)`} />
      <p>
        for some <MathBlock inline math={String.raw`\theta\in\mathbb R`} /> and <MathBlock inline math={String.raw`\sigma^2>0`} />. Such a
        sequence is said to be <ConceptLink conceptId="asymptotic-normality">asymptotically normal</ConceptLink> around θ, and σ² is its
        asymptotic variance.
      </p>

      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="font-medium text-green-800 dark:text-green-200">
          <strong><ConceptLink conceptId="delta-method">Delta method</ConceptLink>.</strong> Let{' '}
          <MathBlock inline math={String.raw`g:\mathbb R\to\mathbb R`} /> be continuously differentiable at θ. Then{' '}
          <MathBlock inline math={String.raw`(g(Z_n))_{n\ge 1}`} /> is also asymptotically normal, around g(θ). More precisely,
        </p>
        <MathBlock math={String.raw`\sqrt n\,\big(g(Z_n) - g(\theta)\big) \xrightarrow[n\to\infty]{(d)} \mathcal N\big(0,\ g'(\theta)^2\,\sigma^2\big).`} />
      </div>

      <p>
        In words: a smooth function of an asymptotically normal quantity is still asymptotically normal. The centre moves from θ to
        g(θ), and the standard deviation gets multiplied by <MathBlock inline math={String.raw`|g'(\theta)|`} />, the local stretch
        factor of g. If g is steep near θ, small fluctuations of <MathBlock inline math={String.raw`Z_n`} /> become large fluctuations
        of <MathBlock inline math={String.raw`g(Z_n)`} />; if g is flat, they shrink.
      </p>

      <CheckUnderstanding question={<>Suppose <MathBlock inline math={String.raw`\sqrt n(Z_n-\theta)\to\mathcal N(0,\sigma^2)`} />. What is the asymptotic standard deviation of (a) 3Zₙ + 1 and (b) Zₙ² when θ = 2?</>}>
        (a) g(x) = 3x + 1 has g′ = 3 everywhere, so the asymptotic SD is 3σ (for a linear g this is exact, not just a first-order
        approximation). (b) g(x) = x² has g′(2) = 4, so the asymptotic SD is 4σ. Had θ been 0, g′(0) = 0 and the Delta method would only say
        the √n-scaled fluctuations vanish — the first-order approximation breaks down.
      </CheckUnderstanding>

      <h3>Applying it to the T</h3>
      <p>
        Take <MathBlock inline math={String.raw`Z_n = \bar T_n`} />, <MathBlock inline math={String.raw`\theta = 1/\lambda`} />,{' '}
        <MathBlock inline math={String.raw`\sigma^2 = 1/\lambda^2`} /> and <MathBlock inline math={String.raw`g(x) = 1/x`} />, which is
        continuously differentiable on (0, ∞) with <MathBlock inline math={String.raw`g'(x) = -1/x^2`} />. Then{' '}
        <MathBlock inline math={String.raw`g(\theta) = \lambda`} /> and
      </p>
      <MathBlock math={String.raw`g'(\theta)^2\sigma^2 = \left(-\frac{1}{(1/\lambda)^2}\right)^2\cdot\frac1{\lambda^2} = \lambda^4\cdot\frac{1}{\lambda^2} = \lambda^2,`} />
      <p>so</p>
      <MathBlock math={String.raw`\sqrt n\,\big(\hat\lambda - \lambda\big) \xrightarrow[n\to\infty]{(d)} \mathcal N(0, \lambda^2).`} />

      <ExpandableReading title="Proof sketch: a first-order Taylor expansion plus Slutsky">
        <p>
          By the mean value theorem, there is a random point <MathBlock inline math={String.raw`\tilde\theta_n`} /> between{' '}
          <MathBlock inline math={String.raw`Z_n`} /> and θ such that
        </p>
        <MathBlock math={String.raw`g(Z_n) - g(\theta) = g'(\tilde\theta_n)\,(Z_n - \theta) \quad\Rightarrow\quad \sqrt n\big(g(Z_n)-g(\theta)\big) = g'(\tilde\theta_n)\cdot\sqrt n(Z_n-\theta).`} />
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>
            Asymptotic normality forces <MathBlock inline math={String.raw`Z_n - \theta = \tfrac{1}{\sqrt n}\cdot\sqrt n(Z_n-\theta)\to 0`} /> in
            probability (a bounded-in-probability term times 1/√n). Since <MathBlock inline math={String.raw`\tilde\theta_n`} /> is
            squeezed between them, <MathBlock inline math={String.raw`\tilde\theta_n\to\theta`} /> in probability as well.
          </li>
          <li>
            Because g′ is continuous at θ, the <ConceptLink conceptId="continuous-mapping-theorem">continuous mapping theorem</ConceptLink> gives{' '}
            <MathBlock inline math={String.raw`g'(\tilde\theta_n)\to g'(\theta)`} /> in probability.
          </li>
          <li>
            Slutsky: (something → constant g′(θ)) × (something → N(0, σ²)) converges to{' '}
            <MathBlock inline math={String.raw`g'(\theta)\,\mathcal N(0,\sigma^2) = \mathcal N(0, g'(\theta)^2\sigma^2)`} />.
          </li>
        </ul>
        <p className="mt-2">
          This also shows where the hypothesis "continuously differentiable" is used: we need g′ evaluated at a nearby random point to
          converge to g′(θ). And if g′(θ) = 0, the limit is degenerate (variance 0); a finer, second-order analysis is then needed.
        </p>
      </ExpandableReading>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 7 — CIs FOR λ
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Confidence Intervals for the Subway Rate λ</h2>
      <TrackTag tracks={['practice']} />

      <p>
        From <MathBlock inline math={String.raw`\sqrt n(\hat\lambda-\lambda)\to\mathcal N(0,\lambda^2)`} />, for α ∈ (0, 1) and n large
        enough,
      </p>
      <MathBlock math={String.raw`|\hat\lambda - \lambda| \le \frac{q_{\alpha/2}\,\lambda}{\sqrt n}\quad\text{with probability approximately } 1-\alpha.`} />
      <p>
        Can <MathBlock inline math={String.raw`\big[\hat\lambda - \tfrac{q_{\alpha/2}\lambda}{\sqrt n},\ \hat\lambda + \tfrac{q_{\alpha/2}\lambda}{\sqrt n}\big]`} /> be
        used as an asymptotic CI for λ? <strong>No</strong>: it depends on λ, the same problem as before. Let us run through the three
        fixes.
      </p>

      <ol className="list-decimal list-inside space-y-3">
        <li>
          <strong>Conservative bound:</strong> not available. The asymptotic standard deviation is λ itself, and we have no a-priori
          bound on λ (it can be any positive number). This is the important limitation of Solution 1: it needs a model in which the
          variance is bounded.
        </li>
        <li>
          <strong>Solve for λ.</strong> The inequality is linear in λ this time, so solving is easy:
          <MathBlock math={String.raw`|\hat\lambda - \lambda| \le \frac{q_{\alpha/2}\lambda}{\sqrt n} \iff \lambda\Big(1-\frac{q_{\alpha/2}}{\sqrt n}\Big) \le \hat\lambda \le \lambda\Big(1+\frac{q_{\alpha/2}}{\sqrt n}\Big) \iff \frac{\hat\lambda}{1+\frac{q_{\alpha/2}}{\sqrt n}} \le \lambda \le \frac{\hat\lambda}{1-\frac{q_{\alpha/2}}{\sqrt n}}.`} />
          It yields (for n large enough that <MathBlock inline math={String.raw`q_{\alpha/2}<\sqrt n`} />)
          <MathBlock math={String.raw`\mathcal I_{\text{solve}} = \left[\hat\lambda\Big(1+\frac{q_{\alpha/2}}{\sqrt n}\Big)^{-1},\ \hat\lambda\Big(1-\frac{q_{\alpha/2}}{\sqrt n}\Big)^{-1}\right].`} />
        </li>
        <li>
          <strong>Plug-in:</strong> replace λ by <MathBlock inline math={String.raw`\hat\lambda`} /> in the width (valid by Slutsky,
          since <MathBlock inline math={String.raw`\hat\lambda\to\lambda`} />):
          <MathBlock math={String.raw`\mathcal I_{\text{plug-in}} = \left[\hat\lambda\Big(1-\frac{q_{\alpha/2}}{\sqrt n}\Big),\ \hat\lambda\Big(1+\frac{q_{\alpha/2}}{\sqrt n}\Big)\right].`} />
        </li>
      </ol>

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: 95% CIs for the T</p>
        <p>
          Data: <MathBlock inline math={String.raw`n = 64`} /> inter-arrival times with average{' '}
          <MathBlock inline math={String.raw`\bar T_n = 6.23`} /> minutes; <MathBlock inline math={String.raw`\alpha = 5\%`} />.
        </p>
        <p className="mt-3"><strong>Step 1 — Estimate.</strong></p>
        <MathBlock math={String.raw`\hat\lambda = \frac{1}{6.23} \approx 0.1605 \text{ arrivals per minute (about one train every 6.2 min).}`} />
        <p className="mt-2"><strong>Step 2 — The key ratio.</strong></p>
        <MathBlock math={String.raw`\frac{q_{\alpha/2}}{\sqrt n} = \frac{1.96}{\sqrt{64}} = \frac{1.96}{8} = 0.245.`} />
        <p className="mt-2"><strong>Step 3 — Solve interval.</strong></p>
        <MathBlock math={String.raw`\Big[\frac{0.1605}{1.245},\ \frac{0.1605}{0.755}\Big] \approx [0.1289,\ 0.2126] \approx [0.13,\ 0.21].`} />
        <p className="mt-2"><strong>Step 4 — Plug-in interval.</strong></p>
        <MathBlock math={String.raw`\big[0.1605\times 0.755,\ 0.1605\times 1.245\big] \approx [0.1212,\ 0.1998] \approx [0.12,\ 0.20].`} />
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> both intervals have width about 0.08 and both have asymptotic level 95%. The plug-in interval is
          symmetric around λ̂; the solve interval is skewed to the right, because uncertainty about a rate is naturally larger on the
          high side (λ̂ = 1/T̄ₙ blows up when T̄ₙ is small). In the time scale, λ between 0.12 and 0.21 means an average wait of
          roughly 4.8 to 8.3 minutes between trains.
        </p>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 8 — MEANING
          ══════════════════════════════════════════════════════════════════ */}
      <h2>What a Confidence Interval Really Means</h2>
      <TrackTag tracks={['understand']} />

      <p>
        Take <MathBlock inline math={String.raw`\mathcal I_{\text{plug-in}} = [0.12,\ 0.20]`} />. What does "<MathBlock inline math={String.raw`\mathcal I_{\text{plug-in}}`} /> is
        a confidence interval of asymptotic level 95%" mean? Does it mean
      </p>
      <MathBlock math={String.raw`\lim_{n\to\infty}\mathbb P\big(\lambda\in[0.12,\ 0.20]\big)\ \ge\ 0.95\ ?`} />
      <p>
        <strong>No.</strong> Once the data are plugged in, [0.12, 0.20] is a pair of fixed numbers, and λ is a fixed (if unknown)
        number. There is nothing random left: λ is either in [0.12, 0.20] or it is not, so this "probability" is 0 or 1.
      </p>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4">
        <p className="font-medium text-blue-800 dark:text-blue-200">
          The <ConceptLink conceptId="frequentist-approach">frequentist</ConceptLink> interpretation: if we were to repeat this
          experiment many times (collect 64 new observations, recompute the interval each time), then λ would be in the resulting
          confidence interval about 95% of the time. The 95% is a property of the <em>procedure</em>, not of any single interval it
          produces. This is exactly the picture in the coverage simulator above: each bar is one repetition, and about 5 in 100 miss.
        </p>
      </div>

      <p>This reading settles the classic exercises from the slides:</p>
      <ul className="list-disc list-inside space-y-1">
        <li>
          If [0.34, 0.57] is a 95% CI for p, the probability that p lies in it is <em>none of</em> 0.025, 0.05 or 0.95: it is a
          statement about the procedure, which covers p at least 95% of the time (asymptotically).
        </li>
        <li>Is it also a 90% CI? <strong>Yes</strong>: coverage ≥ 95% implies coverage ≥ 90%.</li>
        <li>Is it also a 98% CI? <strong>No</strong>, not in general: 95% coverage need not reach 98%.</li>
      </ul>

      <ExpandableReading title="Common pitfalls when reporting an interval">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>"95% of the data fall in the interval."</strong> No: the CI is about the parameter, and its width shrinks like 1/√n.
            With a huge sample the interval is tiny even though individual observations are just as spread out as before.
          </li>
          <li>
            <strong>"A higher level is always better."</strong> A 99% interval is wider than a 95% one built the same way (q grows from
            1.96 to 2.58). Confidence is bought with width.
          </li>
          <li>
            <strong>"Asymptotic level 95% means 95% at my n."</strong> Only approximately, and the approximation can be poor for small n
            or for parameters near the edge of Θ (try p = 0.05, n = 20 in the widget: the plug-in interval's exact coverage is about 64%).
          </li>
          <li>
            <strong>Forgetting the model.</strong> Every interval in this chapter assumes i.i.d. data from the stated family. If trains
            bunch up (dependence) or the rate changes over the day, the 95% guarantee no longer applies.
          </li>
        </ul>
      </ExpandableReading>

      {/* ══════════════════════════════════════════════════════════════════
          APPLY — SOFTWARE
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Apply: Intervals in Statistical Software</h2>
      <TrackTag tracks={['practice']} />
      <p>
        Software rarely says "conservative", "solve" or "plug-in". It uses the statisticians' names, and the defaults differ between
        packages, so always check which interval a function returns. For the kiss data (80 of 124):
      </p>
      <div className="overflow-x-auto my-3">
        <table className="text-sm border-collapse mx-auto">
          <thead><tr className="border-b border-gray-300 dark:border-gray-600"><th className="px-3 py-1 text-left">This chapter</th><th className="px-3 py-1 text-left">Usual name</th><th className="px-3 py-1 text-left">How to get it</th><th className="px-3 py-1">95% interval</th></tr></thead>
          <tbody>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="px-3 py-1">plug-in</td><td className="px-3 py-1">Wald</td><td className="px-3 py-1 font-mono text-xs">statsmodels proportion_confint(…, method="normal")</td><td className="px-3 py-1 text-center">[0.561, 0.729]</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="px-3 py-1">solve</td><td className="px-3 py-1">Wilson score</td><td className="px-3 py-1 font-mono text-xs">scipy binomtest(80, 124).proportion_ci(method="wilson")</td><td className="px-3 py-1 text-center">[0.558, 0.724]</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="px-3 py-1">—</td><td className="px-3 py-1">Clopper–Pearson (exact)</td><td className="px-3 py-1 font-mono text-xs">scipy binomtest(80, 124).proportion_ci(method="exact"); R binom.test(80, 124)</td><td className="px-3 py-1 text-center">[0.554, 0.729]</td></tr>
            <tr><td className="px-3 py-1">—</td><td className="px-3 py-1">Wilson with continuity correction</td><td className="px-3 py-1 font-mono text-xs">R prop.test(80, 124) (default)</td><td className="px-3 py-1 text-center">[0.554, 0.728]</td></tr>
          </tbody>
        </table>
      </div>
      <pre className={pre}>{`from scipy.stats import binomtest
res = binomtest(k=80, n=124)
res.proportion_ci(confidence_level=0.95, method="wilson")   # (0.5577, 0.7239)  = this chapter's 'solve'
res.proportion_ci(confidence_level=0.95, method="exact")    # (0.5542, 0.7290)  Clopper–Pearson

from statsmodels.stats.proportion import proportion_confint
proportion_confint(80, 124, alpha=0.05, method="normal")   # (0.5609, 0.7294)  Wald = 'plug-in'`}</pre>
      <p className="text-sm">
        Map the output back to the mathematics: the Wald endpoints are{' '}
        <MathBlock inline math={String.raw`\hat p\pm 1.96\sqrt{\hat p(1-\hat p)/n}`} />; the Wilson endpoints are the roots of the quadratic we
        solved by hand; Clopper–Pearson endpoints are Beta quantiles. With n = 124 and p̂ near 1/2 they agree to two decimals — the
        differences matter for small n or p near 0 or 1, exactly where the widget showed the coverage curves separating.
      </p>

      {/* ══════════════════════════════════════════════════════════════════
          CHALLENGE — DEPENDENCE
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Challenge: When Observations Are Not Independent</h2>
      <TrackTag tracks={['practice', 'derive']} />
      <p>
        Every interval in this chapter assumed i.i.d. observations. Suppose instead a product team counts conversions among 200 users who
        come from 40 households of 5, and users in the same household tend to behave alike (shared device, shared budget). Within-household
        correlation is measured by the intra-class correlation ρ.
      </p>
      <Predict prompt={<>With ρ = 0.3, the usual Wald 95% interval computed as if the 200 users were independent will cover the true
        conversion probability (a) about 95%, (b) more than 95%, or (c) noticeably less than 95% of the time?</>}>
        (c). Positively correlated users carry overlapping information, so the 200 observations are worth fewer independent ones. The
        variance of p̂ is inflated by the <em>design effect</em> <MathBlock inline math={String.raw`\text{DEFF} = 1 + (m-1)\rho = 1 + 4(0.3) = 2.2`} />{' '}
        (Kish, 1965), so the true standard error is √2.2 ≈ 1.48 times what the naive formula uses. The naive interval's coverage is about{' '}
        <MathBlock inline math={String.raw`2\Phi(1.96/1.48)-1\approx 81\%`} />; a simulation with 20,000 repetitions gives 81.4%.
      </Predict>
      <p>
        A <strong>cluster-aware</strong> interval treats the <em>household</em> as the independent unit. With equal household sizes, compute
        each household's conversion rate, then form <MathBlock inline math={String.raw`\bar y \pm t_{H-1,\,0.975}\,s_h/\sqrt H`} />{' '}
        from the H = 40 household rates. In the same simulation this interval covered 95.3% of the time. Two cautions: the effective sample size
        is closer to 200/2.2 ≈ 91 than to 200, and what matters for this method is the number of <em>independent clusters</em> (here 40), not the
        number of users — with only a handful of households no interval is trustworthy. Unequal household sizes call for a ratio estimator
        with a cluster-robust standard error; the lab works through both.
      </p>

      {/* ══════════════════════════════════════════════════════════════════
          DECIDE — CHOOSING AND REPORTING
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Decide: Choosing and Reporting an Interval</h2>
      <TrackTag tracks={['practice']} />
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Default for a proportion:</strong> Wilson. Good coverage across p, stays within [0, 1], works at p̂ = 0 or 1.</li>
        <li><strong>A guaranteed minimum coverage is required</strong> (regulators, safety): Clopper–Pearson, accepting extra width.</li>
        <li><strong>Avoid Wald</strong> for small n or p near 0 or 1; it collapses to a point when p̂ = 0 or 1. Fine for large n with p̂ away from the edges.</li>
        <li><strong>Check the design first:</strong> clustering, repeated measures on the same user or a non-random sample break every formula here.</li>
      </ul>
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4 text-sm">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Worked write-up: 12 conversions among 20 users</p>
        <p>
          Intervals: Wald [0.385, 0.815], Wilson [0.387, 0.781], Clopper–Pearson [0.361, 0.809]. A note to the product manager:
        </p>
        <blockquote className="border-l-4 border-indigo-300 dark:border-indigo-700 pl-3 my-2 italic">
          "12 of 20 users converted (60%). Allowing for chance, the underlying conversion probability is plausibly anywhere from about 39% to
          78% (95% Wilson interval). Twenty users cannot distinguish a 45% page from a 75% page. To estimate it to within about ±5 percentage
          points we would need roughly 385 independent users. This assumes the 20 users are independent and representative of future traffic;
          the interval describes the probability itself, not the share we will see among the next 20 users, which would vary even more."
        </blockquote>
      </div>

      <LabCard
        title="Which confidence interval should we trust?"
        href={LAB_URL}
        minutes="60 minutes"
        summary={<>A product team saw 12 conversions among 20 users. Compute and compare Wald, Wilson, exact and bootstrap intervals, measure their coverage by exact enumeration and by simulation (with Monte Carlo error), break independence with households, and write the recommendation.</>}
        objectives={['Implement three intervals from first principles and check them against SciPy', 'Compute exact coverage Cₙ(p) and compare it with simulation', 'Diagnose the effect of clustering and fix it', 'Communicate an interval and its limits to a non-statistician']}
      />

      <DecisionScenario
        title="Reporting a defect rate"
        scenario="A quality team inspects n = 40 parts and finds 2 defective (p̂ = 0.05). They must send regulators a 95% confidence interval for the true defect rate p, and the regulator requires that the method's coverage be at least 95% whatever p is. The analyst computes the plug-in interval [−0.018, 0.118], the conservative interval [−0.105, 0.205], the solve (Wilson) interval [0.014, 0.165] and the exact Clopper–Pearson interval [0.006, 0.169]. Which should they report?"
        options={[
          {
            label: 'The plug-in interval [−0.018, 0.118]: it is the standard textbook formula',
            feedback: 'It is the most familiar formula, so this is an understandable pick. But with only 2 defects the estimated variance p̂(1 − p̂) is unreliable, and plug-in intervals near p = 0 undercover badly: at n = 40 and p = 0.05 its exact coverage is only about 87%. The negative lower endpoint is a warning sign. Try p = 0.05, n = 40 in the widget.',
            isCorrect: false,
          },
          {
            label: 'The solve (Wilson) interval [0.014, 0.165]',
            feedback: 'A very good everyday choice: it does not rely on the noisy p̂(1 − p̂), stays within [0, 1], and its coverage at p = 0.05 is about 95.2%. But its coverage guarantee is only asymptotic; at n = 40 it dips to about 92% for some values of p between 0.01 and 0.2. The regulator asked for at least 95% whatever p is, which Wilson cannot promise.',
            isCorrect: false,
          },
          {
            label: 'The exact Clopper–Pearson interval [0.006, 0.169]',
            feedback: 'Right for this requirement. Clopper–Pearson inverts exact binomial tests, so its coverage is at least 95% for every p and every n (at n = 40 it never drops below 95%, and at p = 0.05 it is about 98.6%). The price of the guarantee is a little extra width from the discreteness of the binomial; here it is barely wider than Wilson.',
            isCorrect: true,
          },
          {
            label: 'The conservative interval [−0.105, 0.205]: safest is best',
            feedback: 'Your instinct to protect coverage is a good one, and here it does cover (about 99.99% at p = 0.05). But that is not a guarantee: the conservative interval only promises asymptotic coverage ≥ 95%, and it can fall below 95% at other n and p. It is also about twice as wide as needed and pokes far below 0, so regulators would get a much less informative answer than the data support.',
            isCorrect: false,
          },
        ]}
      />

      {/* ══════════════════════════════════════════════════════════════════
          KEY TAKEAWAYS
          ══════════════════════════════════════════════════════════════════ */}
      <KeyTakeaways
        items={[
          'A confidence interval of level 1 − α is a data-only random interval with P_θ(I ∋ θ) ≥ 1 − α for every θ; an asymptotic CI needs this only as n → ∞.',
          'CLT intervals have the form estimate ± q_{α/2} · σ(θ)/√n; when σ depends on θ you must remove that dependence before you have a real CI.',
          'Three CLT-based fixes: bound the variance (conservative: asymptotic coverage ≥ 1 − α, no finite-n guarantee), solve the inequality for θ (Wilson: asymptotic coverage exactly 1 − α), or plug in a consistent estimate (Wald, justified by LLN + Slutsky). Only the exact Clopper–Pearson interval guarantees ≥ 1 − α at every n.',
          'The Delta method transfers asymptotic normality through a smooth g: the variance becomes g′(θ)²σ². For λ̂ = 1/T̄ₙ it gives asymptotic variance λ².',
          'The 95% describes the procedure under repetition; a realised interval like [0.12, 0.20] either contains λ or it does not.',
          'Next chapter: the same CLT machinery turns into hypothesis tests. Instead of asking "which values of p are plausible?" we ask "is the data consistent with p = 1/2?"',
        ]}
      />

      {/* ══════════════════════════════════════════════════════════════════
          MASTERY EXERCISES
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Mastery Exercises</h2>
      <p className="text-sm">One exercise for each kind of mastery. Try them before opening the model solutions.</p>

      <MasteryExercise kind="conceptual" title="Explain coverage to a colleague"
        hint="Think about a long run of repeated studies, each producing its own interval."
        solution={<>
          <p>Imagine many teams each running the same study and each computing an interval from their own data. The recipe is built so that
            about 95% of those intervals contain the true p. Any one team's interval either does or does not — they cannot tell which — but they
            used a method that is right 95% of the time. Quadrupling the sample size halves the width (width ∝ 1/√n), but does not change the
            95%: precision improves, the coverage target does not.</p>
        </>}>
        <p>Without any formulas, explain what "95%" means in "[0.56, 0.73] is a 95% confidence interval for p", and predict what happens to the
          interval if the sample size is multiplied by four.</p>
      </MasteryExercise>

      <MasteryExercise kind="mathematical" title="The Wilson interval when nobody converts"
        hint="Set R̄ₙ = 0 in (1 + c)p² − (2R̄ₙ + c)p + R̄ₙ² ≤ 0 with c = q²/n."
        solution={<>
          <p>With R̄ₙ = 0 the inequality becomes (1 + c)p² − cp ≤ 0, i.e. p[(1 + c)p − c] ≤ 0, which holds exactly for{' '}
            <MathBlock inline math={String.raw`0\le p\le c/(1+c)`} />. So <MathBlock inline math={String.raw`\mathcal I_{\text{solve}} = [0,\ c/(1+c)]`} />.
            For n = 20 and q = 1.96, c = 3.8416/20 = 0.1921 and the upper end is 0.1921/1.1921 ≈ 0.161.</p>
          <p>The Wald interval is p̂ ± 0 = [0, 0]: it claims certainty that p = 0 after only 20 trials, which is absurd and has coverage 0 for
            every p &gt; 0 at which zero successes are likely. Wilson keeps a sensible upper bound because its width uses p, not p̂.</p>
        </>}>
        <p>Show that if no successes are observed (R̄ₙ = 0) the solve (Wilson) interval is <MathBlock inline math={String.raw`[0,\ c/(1+c)]`} /> with{' '}
          <MathBlock inline math={String.raw`c = q_{\alpha/2}^2/n`} />. Evaluate it for n = 20 at 95%, and compare with the Wald interval.</p>
      </MasteryExercise>

      <MasteryExercise kind="computational" title="Coverage by enumeration"
        hint="Loop over k = 0..n, build the interval for each k, and add binom.pmf(k, n, p) whenever it covers p."
        solution={<>
          <p>Exact coverage at p = 0.1 (95% nominal):</p>
          <table className="text-sm border-collapse"><thead><tr><th className="px-2">n</th><th className="px-2">Wald</th><th className="px-2">Wilson</th><th className="px-2">Clopper–Pearson</th></tr></thead>
            <tbody><tr><td className="px-2">10</td><td className="px-2">65.0%</td><td className="px-2">93.0%</td><td className="px-2">98.7%</td></tr>
              <tr><td className="px-2">30</td><td className="px-2">80.9%</td><td className="px-2">97.4%</td><td className="px-2">99.2%</td></tr>
              <tr><td className="px-2">100</td><td className="px-2">93.2%</td><td className="px-2">93.6%</td><td className="px-2">95.6%</td></tr></tbody></table>
          <p>Wald is badly below 95% until n is large; Wilson is close to nominal but can dip below it; Clopper–Pearson never falls below 95%
            and overcovers. Coverage is not monotone in n because of discreteness. Checking against the widget's exact cards (or SciPy) validates
            the implementation.</p>
        </>}>
        <p>Write a function that returns the exact coverage <MathBlock inline math={String.raw`C_n(p)=\sum_k \mathbf 1\{L(k)\le p\le U(k)\}\,\mathbb P(\mathrm{Bin}(n,p)=k)`} />{' '}
          for the Wald, Wilson and Clopper–Pearson intervals. Report the three coverages at p = 0.1 for n = 10, 30 and 100, and validate one value
          against the widget.</p>
      </MasteryExercise>

      <MasteryExercise kind="judgment" title="A dashboard that says '30%, give or take'"
        hint="Look at n, at where p̂ sits, and at what a 'user' is in this data."
        solution={<>
          <p>With n = 10 the Wald interval [0.016, 0.584] is unreliable (at n = 10 its coverage can be far below 95%), and its symmetric shape
            hides how uncertain the lower end is. Better intervals: Wilson [0.108, 0.603] or, if a guarantee is needed, Clopper–Pearson
            [0.067, 0.652]. The honest message is that 3 of 10 is compatible with conversion rates from about 10% to 60%: the data cannot
            support a decision that hinges on whether the rate is 20% or 40%. Before collecting more data, check that the 10 records are 10
            different users rather than repeated sessions of a few users — otherwise even these intervals are too narrow.</p>
        </>}>
        <p>A dashboard reports "conversion 30% (95% CI 1.6%–58.4%)" from 3 conversions in 10 sessions, and a manager summarises it as "about 30%,
          give or take". What is wrong with the interval and with the summary, and what would you report instead?</p>
      </MasteryExercise>

      {/* ══════════════════════════════════════════════════════════════════
          REVIEW QUESTIONS
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-3">
        <li>
          Let I and J be some 95% and 98% asymptotic confidence intervals for p, respectively. Is it always true that I ⊂ J? That J ⊂ I?
          (Hint: are I and J necessarily built by the same method, from the same data?)
        </li>
        <li>
          Using the kiss data (n = 124, R̄ₙ = 0.645), find a 98% asymptotic confidence interval for p with the conservative method.
          Use <MathBlock inline math={String.raw`q_{1\%}\approx 2.33`} />. (Answer: about [0.54, 0.75].)
        </li>
        <li>
          In a new experiment, 75 of 150 couples turn right. Which of [0, 0.5], [0.5, 1], [0.466, 0.533] and [0.48, 0.52] are 50%
          asymptotic confidence intervals for p? Justify each.
        </li>
        <li>
          In the kiss model, use the Delta method to find the asymptotic variance of the odds estimator{' '}
          <MathBlock inline math={String.raw`\hat p/(1-\hat p)`} />, and build a plug-in 95% CI for the odds p/(1 − p).
        </li>
        <li>
          For the subway example, show that <MathBlock inline math={String.raw`\mathcal I_{\text{solve}}`} /> always contains{' '}
          <MathBlock inline math={String.raw`\hat\lambda`} /> and is never symmetric around it. Which endpoint is farther from{' '}
          <MathBlock inline math={String.raw`\hat\lambda`} />, and why does that make sense?
        </li>
        <li>
          Why does the Delta method require g to be continuously differentiable at θ? What goes wrong in the conclusion if{' '}
          <MathBlock inline math={String.raw`g'(\theta) = 0`} />, for example <MathBlock inline math={String.raw`g(x) = (x - 1/2)^2`} /> with
          p = 1/2?
        </li>
      </ol>

      <h2>References</h2>
      <References items={[
        { text: <>Wilson, E. B. (1927). Probable inference, the law of succession, and statistical inference. <em>Journal of the American Statistical Association</em>, 22(158), 209–212.</>, doi: '10.2307/2276774' },
        { text: <>Clopper, C. J., &amp; Pearson, E. S. (1934). The use of confidence or fiducial limits illustrated in the case of the binomial. <em>Biometrika</em>, 26(4), 404–413.</>, doi: '10.2307/2331986' },
        { text: <>Agresti, A., &amp; Coull, B. A. (1998). Approximate is better than "exact" for interval estimation of binomial proportions. <em>The American Statistician</em>, 52(2), 119–126.</>, doi: '10.1080/00031305.1998.10480550' },
        { text: <>Brown, L. D., Cai, T. T., &amp; DasGupta, A. (2001). Interval estimation for a binomial proportion. <em>Statistical Science</em>, 16(2), 101–133.</>, doi: '10.1214/ss/1009213286' },
        { text: <>Kish, L. (1965). <em>Survey Sampling</em>. New York: Wiley. (Design effect for cluster samples.)</> },
      ]} />

      <QuizSection chapterId="ch3" />

    </ChapterLayout>
  )
}
