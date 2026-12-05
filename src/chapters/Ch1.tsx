import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { CLTSamplerWidget } from '../components/widgets/CLTSamplerWidget'
import { chapters } from '../data/chapters'

const meta = chapters[0]

/** Inline math shorthand */
function I({ m }: { m: string }) {
  return <MathBlock math={m} inline />
}

const blueBox = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4'
const amberBox = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4'
const greenBox = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4'
const indigoBox = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'

export default function Ch1() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Lectures 1–2`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Explain the difference between probability (truth → data) and statistics (data → truth)</li>
          <li>Turn the kiss experiment into a statistical model and state its i.i.d. Bernoulli assumptions</li>
          <li>State the law of large numbers and the central limit theorem and use them to quantify the error of a sample mean</li>
          <li>Apply Hoeffding’s (and Chebyshev’s) inequality when n is too small to trust the CLT</li>
          <li>Standardize Gaussians, read the Gaussian table, and compute quantiles such as 1.96</li>
          <li>Distinguish almost-sure convergence, convergence in probability and convergence in distribution</li>
          <li>Combine limits with Slutsky’s theorem and the continuous mapping theorem, and know when they fail</li>
        </ul>
      </div>

      {/* ══════════════ SECTION 1 ══════════════ */}
      <h2>What Is Statistics?</h2>

      <p>
        Statistics is everywhere: in news stories about running shoes that make marathoners faster, in retailers
        mining customer data, in Nobel-prize-winning microscopy, and in late-night TV segments poking fun at
        "scientific studies". Statistics, data science, machine learning and artificial intelligence all use data to
        gather insight and ultimately make decisions. What sets statistics apart is that it sits at the core of the
        <em> data processing</em> step, and nowadays computational aspects play a growing role as data sets get larger.
      </p>

      <p>
        There are two complementary ways to look at data. In the <strong>computational view</strong>, data is a
        (large) sequence of numbers to be processed by a fast algorithm: nearest neighbours, low-dimensional
        embeddings, spectral methods, distributed optimization. In the <strong>statistical view</strong>, data comes
        from a <em>random process</em>, and the goal is to learn how that process works in order to make predictions
        or to understand what plays a role in it. To understand randomness, we need probability.
      </p>

      <h3>Probability: when the process is known</h3>
      <p>
        Sometimes the physical process is completely known: dice, cards, roulette, fair coins. Take one fair die.
        Alice gets $1 if the number of dots is at most 3; Bob gets $2 if it is at most 2. Who would you rather be?
        No data is needed. Each face has probability 1/6, so
      </p>
      <MathBlock math={String.raw`\mathbb E[A]=\tfrac12\cdot\$1=\$0.50,\qquad \mathbb E[B]=\tfrac13\cdot\$2\approx\$0.67,`} />
      <p>
        and Bob is the better bet on average. Rolling two dice and winning $100 if you guess their sum, you should
        pick 7, the sum that can be made in the most ways (6 out of 36). This is <strong>probability</strong>: from a
        known model, deduce the chances of outcomes and the expected dollar amounts.
      </p>

      <h3>Statistics: when the process must be learned</h3>
      <p>
        For more complicated processes we need to <em>estimate parameters from data</em>. That is{' '}
        <strong>statistics</strong>. Sometimes the randomness is real (a randomly chosen student, a biased coin,
        measurement error); sometimes the phenomenon is deterministic but far too complex to describe, and we use{' '}
        <strong>statistical modeling</strong>:
      </p>
      <MathBlock math={String.raw`\text{Complicated process}\ \text{“}{=}\text{”}\ \text{Simple process}+\text{random noise}.`} />
      <p>
        Good modeling consists in choosing a plausible simple process <em>and</em> a plausible noise distribution.
      </p>

      <div className={blueBox}>
        <p className="font-medium text-blue-800 dark:text-blue-200 mb-2">Probability and statistics go in opposite directions</p>
        <p className="text-blue-700 dark:text-blue-300">
          <strong>Probability</strong> goes from the truth to the observations: previous studies showed that a drug is
          80% effective, so in a study of 100 patients we anticipate 80 cures on average, and at least 65 cures with
          99.99% chance. <strong>Statistics</strong> goes from the observations back to the truth: we observe 78 cures
          out of 100 and (as we will learn to do in Chapter 3) compute a 95% confidence interval for the drug's
          true cure probability <I m="p" />: [69.88%, 86.11%], using the plug-in (Wald) method{' '}
          <I m={String.raw`\hat p \pm 1.96\sqrt{\hat p(1-\hat p)/n}`} /> with <I m={String.raw`\hat p = 0.78`} />.
        </p>
      </div>

      <div className={amberBox}>
        <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">What that interval does <em>not</em> say</p>
        <p className="text-amber-700 dark:text-amber-300">
          The interval is about the <strong>fixed, unknown</strong> number <I m="p" />, not about what the next study
          will see. “95%” describes the <em>procedure</em>: if we repeated the whole 100-patient study many times and
          built an interval each time, about 95% of those intervals would contain <I m="p" /> (approximately, since
          this method relies on the CLT). It is <strong>not</strong> a range for the cure rate observed in a future
          study. A future study of 100 patients has its own sampling noise on top of our uncertainty about{' '}
          <I m="p" />, so an approximate 95% <em>prediction</em> interval for its observed cure rate is wider:{' '}
          <I m={String.raw`0.78 \pm 1.96\sqrt{0.78\cdot 0.22\,(\tfrac1{100}+\tfrac1{100})} \approx [66.5\%,\ 89.5\%]`} />.
        </p>
      </div>

      <p>
        This course is about the <em>mathematics</em> behind statistical methods: justifying quantitative statements
        given modeling assumptions, describing the interesting mathematics that arises in statistics, and providing a
        toolbox to extend to new models. It is not a course on statistical thinking, on implementation, or a laundry
        list of methods. By the end you should be able to formulate a real-life situation as a statistical problem,
        select appropriate methods, and understand their implications and limitations.
      </p>

      {/* ══════════════ SECTION 2 ══════════════ */}
      <h2>The Kiss: A First Statistical Experiment</h2>

      <p>
        Let’s do some statistics. Rodin’s sculpture <em>Le Baiser</em> (1882) shows a couple kissing with their heads
        turned to the right. A 2003 study in <em>Nature</em>, “Human behaviour: Adult persistence of head-turning
        asymmetry”, argued that a neonatal right-side preference makes a surprising romantic reappearance later in
        life. Let <I m="p" /> denote the <em>proportion</em> of couples that turn their heads to the right when kissing.
      </p>

      <p>
        Here is the experiment: observe <I m="n" /> kissing couples, record 1 for RIGHT and 0 for LEFT, and estimate{' '}
        <I m="p" /> by the proportion <I m={String.raw`\hat p`} /> of RIGHT. The study observed <I m="n=124" /> couples
        (at airports, train stations, beaches and parks), of whom 80 turned right:
      </p>
      <MathBlock math={String.raw`\hat p=\frac{80}{124}\approx 64.5\%.`} />

      <h3>Random intuition</h3>
      <p>
        64.5% is much larger than 50%, so there seems to be a preference for turning right. But what if our data were
        RIGHT, RIGHT, LEFT (n = 3)? That is 66.7% to the right. Is that even better evidence? Surely not: intuitively we
        need a large enough sample size to make a call. How large? Put differently: with n = 124, what is the minimum
        number of right-turning couples you would need to see to be convinced that p &gt; 50%? 63? 72? 75? 80? To answer
        we need <strong>mathematical modeling</strong> of the accuracy of this procedure.
      </p>

      <h3>A first estimator</h3>
      <p>
        Formally: for <I m={String.raw`i=1,\dots,n`} />, let <I m="R_i=1" /> if the i-th couple turns RIGHT and{' '}
        <I m="R_i=0" /> otherwise. The estimator of p is the <ConceptLink conceptId="sample-mean">sample average</ConceptLink>
      </p>
      <MathBlock math={String.raw`\hat p=\bar R_n=\frac1n\sum_{i=1}^nR_i,\qquad\text{where}\quad\sum_{i=1}^nR_i=\#\{i:R_i=1\}.`} />
      <p>
        What is the accuracy of this estimator? To answer, we propose a statistical model that describes (or
        approximates) the experiment well. We think of the <I m="R_i" />’s as random variables, so{' '}
        <I m={String.raw`\hat p`} /> is a random variable too, and we must understand its fluctuations.
      </p>

      <h3>Modeling assumptions</h3>
      <p>Coming up with a model means making assumptions on the observations. Here are ours:</p>
      <ol className="list-decimal list-inside space-y-1">
        <li>Each <I m="R_i" /> is a random variable.</li>
        <li>
          Each <I m="R_i" /> is Bernoulli with parameter <I m="p" />:{' '}
          <I m={String.raw`R_i\sim\mathrm{Ber}(p)`} />, i.e. <I m={String.raw`\mathbb P(R_i=1)=p`} /> and{' '}
          <I m={String.raw`\mathbb P(R_i=0)=1-p`} />.
        </li>
        <li><I m={String.raw`R_1,\dots,R_n`} /> are mutually independent.</li>
      </ol>
      <p>
        Assumptions 2 and 3 together say that the <I m="R_i" /> are{' '}
        <ConceptLink conceptId="iid">i.i.d.</ConceptLink> (independent and identically distributed):{' '}
        <I m={String.raw`R_1,\dots,R_n\overset{\text{iid}}{\sim}\mathrm{Ber}(p)`} />.
      </p>

      <ExpandableReading title="Discussion: are these assumptions reasonable?">
        <p>
          <strong>1. Randomness.</strong> Randomness is a way of modeling lack of information. With perfect information
          about the conditions of kissing (including what goes on in the kissers’ minds), physics or sociology would
          let us predict the outcome. We do not have that, so we model the outcome as random.
        </p>
        <p className="mt-2">
          <strong>2. Bernoulli with a common p.</strong> Since <I m={String.raw`R_i\in\{0,1\}`} />, each{' '}
          <I m="R_i" /> is necessarily Bernoulli. Each couple could still have its own parameter,{' '}
          <I m={String.raw`R_i\sim\mathrm{Ber}(p_i)`} />, but with one observation per couple we cannot hope to
          estimate 124 different <I m="p_i" />’s accurately. So we simply assume the observations come from the same
          process: <I m="p_i=p" /> for all i.
        </p>
        <p className="mt-2">
          <strong>3. Independence.</strong> Reasonable here, because the couples were observed at different locations
          and different times. It would be much more doubtful if, say, we filmed the same couple 124 times.
        </p>
      </ExpandableReading>

      <h3>Population vs. samples</h3>
      <p>
        Imagine a total <strong>population</strong> of 5,000 "airport-kissing" couples, and suppose for the sake of
        argument that <I m="p=35\%" /> or that <I m="p=65\%" />. What do <strong>samples</strong> of size 124 look
        like? If we repeatedly draw 124 couples and compute <I m={String.raw`\hat p`} />, its histogram is a bell-shaped
        cloud centred at the true p in each case. The two clouds do not overlap at all, which already suggests that
        64.5% is strong evidence against p = 35%. The rest of this chapter makes that picture precise.
      </p>

      <p>
        Concretely, we need probabilistic answers to three questions about{' '}
        <I m={String.raw`\hat p=\bar R_n`} />: Is its expected value close to the unknown p? Does it take values close to
        p with high probability, e.g. what is <I m={String.raw`\mathbb P(|\bar R_n-p|>0.1)`} />? Is its variance large,
        i.e. does it fluctuate a lot? Most of the tools we need are about <strong>averages of independent random
        variables</strong>.
      </p>

      {/* ══════════════ SECTION 3 ══════════════ */}
      <h2>Averages of Random Variables: LLN and CLT</h2>

      <p>
        Probability redux. Let <I m={String.raw`X,X_1,X_2,\dots,X_n`} /> be{' '}
        <ConceptLink conceptId="iid">i.i.d.</ConceptLink> random variables with{' '}
        <I m={String.raw`\mu=\mathbb E[X]`} /> and <I m={String.raw`\sigma^2=\mathbb V[X]`} />.
      </p>

      <h3>Laws of large numbers</h3>
      <p>
        The weak and strong <ConceptLink conceptId="law-of-large-numbers">laws of large numbers</ConceptLink> say that the
        sample mean converges to the true mean:
      </p>
      <MathBlock math={String.raw`\bar X_n:=\frac1n\sum_{i=1}^nX_i\ \xrightarrow[n\to\infty]{\mathbb P,\ \text{a.s.}}\ \mu.`} />
      <p>
        In words: average enough independent copies and you get (essentially) the expectation. The labels{' '}
        <I m={String.raw`\mathbb P`} /> and a.s. above the arrow are two different notions of convergence, which we
        make precise later in this chapter.
      </p>

      <h3>The central limit theorem</h3>
      <p>
        The LLN says <I m={String.raw`\bar X_n-\mu\to0`} />, but not how fast. The{' '}
        <ConceptLink conceptId="central-limit-theorem">central limit theorem</ConceptLink> zooms in by a factor √n:
      </p>
      <MathBlock math={String.raw`\sqrt n\,\frac{\bar X_n-\mu}{\sigma}\ \xrightarrow[n\to\infty]{(d)}\ \mathcal N(0,1)\qquad\Big(\text{equivalently, }\sqrt n\,(\bar X_n-\mu)\xrightarrow[n\to\infty]{(d)}\mathcal N(0,\sigma^2)\Big).`} />
      <p>
        Read it as: for large n, <I m={String.raw`\bar X_n`} /> is approximately Gaussian with mean μ and standard
        deviation <I m={String.raw`\sigma/\sqrt n`} />, <em>whatever the distribution of X</em>, as long as it has a finite variance <I m={String.raw`\sigma^2`} />. The (d) means{' '}
        <ConceptLink conceptId="convergence-in-distribution">convergence in distribution</ConceptLink>. A common rule
        of thumb is that the approximation is usable once n ≥ 30, though skewed or very unbalanced distributions need
        more.
      </p>

      <CLTSamplerWidget />

      <h3>Consequences for the kiss</h3>
      <p>
        By the LLN, <I m={String.raw`\bar R_n\xrightarrow[n\to\infty]{\mathbb P,\ \text{a.s.}}p`} />. Which modeling
        assumptions did we use? Exactly the i.i.d. ones: independence, and <I m="p_i=p" /> for all i. Hence, when the
        size n of the experiment becomes large, <I m={String.raw`\bar R_n`} /> is a <em>good</em> (we will say
        "consistent") estimator of p.
      </p>
      <p>
        The CLT refines this by quantifying <em>how good</em> the estimate is. Since{' '}
        <I m={String.raw`\mathbb V[R_i]=p(1-p)`} />, for n large enough the distribution of{' '}
        <I m={String.raw`\hat p-p`} /> is approximately <I m={String.raw`\mathcal N\big(0,\,p(1-p)/n\big)`} />, so
      </p>
      <MathBlock math={String.raw`\mathbb P\big(|\bar R_n-p|\ge\varepsilon\big)\simeq\mathbb P\Big(\Big|\mathcal N\Big(0,\frac{p(1-p)}{n}\Big)\Big|>\varepsilon\Big).`} />
      <p>
        In the kiss example this gives <I m={String.raw`\mathbb P(|\bar R_n-p|\ge0.084)\simeq5\%`} /> (we verify the
        number in the worked example below).
      </p>

      <ExpandableReading title="Deep dive: Markov, Chebyshev and a two-line proof of the weak LLN">
        <p>
          Two classical inequalities from probability make the LLN almost obvious. The first is{' '}
          <ConceptLink conceptId="markov-inequality">Markov’s inequality</ConceptLink>: for any nonnegative random
          variable X and any t &gt; 0,
        </p>
        <MathBlock math={String.raw`\mathbb P(X\ge t)\le\frac{\mathbb E[X]}{t}.`} />
        <p>
          Proof: <I m={String.raw`X\ge t\,\mathbf 1\{X\ge t\}`} /> pointwise, so taking expectations{' '}
          <I m={String.raw`\mathbb E[X]\ge t\,\mathbb P(X\ge t)`} />. Applying Markov to the nonnegative variable{' '}
          <I m={String.raw`(X-\mu)^2`} /> at level <I m="t^2" /> gives{' '}
          <ConceptLink conceptId="chebyshev-inequality">Chebyshev’s inequality</ConceptLink>:
        </p>
        <MathBlock math={String.raw`\mathbb P(|X-\mu|\ge t)\le\frac{\sigma^2}{t^2}.`} />
        <p>
          Now apply Chebyshev to <I m={String.raw`\bar X_n`} />, which has mean μ and variance{' '}
          <I m={String.raw`\sigma^2/n`} /> (independence makes variances add, and dividing by n divides the variance by{' '}
          <I m="n^2" />):
        </p>
        <MathBlock math={String.raw`\mathbb P\big(|\bar X_n-\mu|\ge\varepsilon\big)\le\frac{\sigma^2}{n\varepsilon^2}\xrightarrow[n\to\infty]{}0\qquad\forall\varepsilon>0.`} />
        <p>
          That is precisely the weak LLN, i.e. convergence in probability. The strong law (a.s.) needs a more delicate
          argument, which we will not need. Notice that Chebyshev, like Hoeffding below, holds for <em>every</em> n.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 4 ══════════════ */}
      <h2>Hoeffding’s Inequality: Guarantees for Small n</h2>

      <p>
        What if n is not large enough to apply the CLT? The CLT is a limit statement, so it gives an approximation
        with no explicit error. For <em>bounded</em> random variables there is a remarkable bound that holds for
        every sample size.
      </p>

      <div className={blueBox}>
        <p className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Theorem (Hoeffding, 1963)</p>
        <p className="text-blue-700 dark:text-blue-300">
          Let n be a positive integer and <I m={String.raw`X,X_1,\dots,X_n`} /> be i.i.d. random variables with{' '}
          <I m={String.raw`\mu=\mathbb E[X]`} /> and <I m={String.raw`X\in[a,b]`} /> almost surely, where a &lt; b are
          given numbers. Then
        </p>
        <MathBlock math={String.raw`\mathbb P\big[|\bar X_n-\mu|\ge\varepsilon\big]\le2e^{-\frac{2n\varepsilon^2}{(b-a)^2}}\qquad\forall\varepsilon>0.`} />
      </div>

      <p>
        <ConceptLink conceptId="hoeffding-inequality">Hoeffding’s inequality</ConceptLink> says that the probability of
        a deviation of size ε decays <em>exponentially</em> in <I m={String.raw`n\varepsilon^2`} />, and it holds even
        for small sample sizes n. For Bernoulli data (a = 0, b = 1) taking <I m={String.raw`\varepsilon=c/\sqrt n`} />{' '}
        gives
      </p>
      <MathBlock math={String.raw`\mathbb P\Big(|\bar X_n-p|\ge\frac{c}{\sqrt n}\Big)\le2e^{-2c^2},`} />
      <p>
        the same √n scale as the CLT, but now as a guaranteed bound rather than an approximation.
      </p>

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: How accurate is p̂ = 64.5% in the kiss study?</p>
        <p>
          Data: n = 124, 80 right turns, <I m={String.raw`\hat p=80/124\approx0.645`} />. We ask how likely a deviation
          of at least 0.084 is.
        </p>
        <p className="mt-2"><strong>Step 1: CLT standard deviation</strong> (plugging p̂ in for the unknown p):</p>
        <MathBlock math={String.raw`\sqrt{\frac{\hat p(1-\hat p)}{n}}=\sqrt{\frac{0.645\times0.355}{124}}=\sqrt{\frac{0.2290}{124}}=\sqrt{0.001847}\approx0.0430.`} />
        <p className="mt-2"><strong>Step 2: CLT tail.</strong> A deviation of 0.084 is 0.084/0.0430 ≈ 1.96 standard deviations, so</p>
        <MathBlock math={String.raw`\mathbb P(|\bar R_n-p|\ge0.084)\simeq\mathbb P(|Z|\ge1.96)=5\%.`} />
        <p className="mt-2"><strong>Step 3: Hoeffding</strong> with a = 0, b = 1 (no approximation, no p needed):</p>
        <MathBlock math={String.raw`2\exp\Big(-\frac{2\cdot124\cdot(0.084)^2}{(1-0)^2}\Big)=2\exp(-248\times0.007056)=2e^{-1.750}=2\times0.174\approx0.35.`} />
        <p className="mt-2"><strong>Step 4: Chebyshev</strong> for comparison, using the worst case <I m={String.raw`p(1-p)\le1/4`} />:</p>
        <MathBlock math={String.raw`\frac{1/4}{n\varepsilon^2}=\frac{0.25}{124\times0.007056}=\frac{0.25}{0.8749}\approx0.29.`} />
        <p className="mt-2"><strong>Step 5: Back to “how many right turns would convince us?”</strong> If p were 0.5,{' '}
          <I m={String.raw`\bar R_n`} /> would have standard deviation <I m={String.raw`\sqrt{0.25/124}\approx0.0449`} />.
          Seeing more than <I m={String.raw`0.5+1.65\times0.0449\approx0.574`} /> happens with only about 5% chance, and{' '}
          <I m="0.574\times124\approx71.2" />. So, by this (one-sided) yardstick, 72 or more right turns would already be
          convincing; the observed 80 is well beyond it.
        </p>
        <p className="mt-3 text-sm">
          <strong>Takeaway:</strong> the CLT says the error is below 0.084 with about 95% probability; Hoeffding only
          guarantees 65%, and Chebyshev about 71%. The guarantees are honest for every n but conservative; the CLT is
          sharp but only asymptotic. We will turn exactly this computation into confidence intervals and tests in the
          coming chapters.
        </p>
      </div>

      <div className={amberBox}>
        <p className="font-medium text-amber-800 dark:text-amber-200">
          Pitfall: Hoeffding needs <em>bounded</em> variables (<I m={String.raw`X\in[a,b]`} /> almost surely) and uses
          only the range b − a, never the variance. For unbounded data, such as exponential waiting times, it does not
          apply at all, whereas Chebyshev and the CLT still do (given a finite variance).
        </p>
      </div>

      {/* ══════════════ SECTION 5 ══════════════ */}
      <h2>The Gaussian Distribution</h2>

      <p>
        Because of the CLT, the Gaussian (a.k.a. normal) distribution is ubiquitous in statistics. It is named after
        the German mathematician Carl Friedrich Gauss (1777–1855), who used it in the context of the method of least
        squares (regression); for years his portrait and the bell curve decorated the German 10-mark note. We write{' '}
        <I m={String.raw`X\sim\mathcal N(\mu,\sigma^2)`} />, with <I m={String.raw`\mathbb E[X]=\mu`} /> and{' '}
        <I m={String.raw`\mathrm{var}(X)=\sigma^2>0`} />. Its density is
      </p>
      <MathBlock math={String.raw`f_{\mu,\sigma^2}(x)=\frac{1}{\sigma\sqrt{2\pi}}\exp\Big(-\frac{(x-\mu)^2}{2\sigma^2}\Big).`} />
      <p>
        Compare <I m={String.raw`\mathcal N(0,1)`} /> (tall, narrow, centred at 0) with{' '}
        <I m={String.raw`\mathcal N(10,4)`} /> (centred at 10, standard deviation 2, so flatter and wider). The tails
        decay very fast, like <I m={String.raw`e^{-x^2/(2\sigma^2)}`} />, so a Gaussian lives "almost" in a finite
        interval. There is no closed form for its cumulative distribution function; we use tables (or computers):
      </p>
      <MathBlock math={String.raw`\mathbb P(X\le x)=F_{\mu,\sigma^2}(x)=\frac{1}{\sigma\sqrt{2\pi}}\int_{-\infty}^{x}\exp\Big(-\frac{(t-\mu)^2}{2\sigma^2}\Big)\,dt.`} />

      <h3>Useful properties</h3>
      <p>
        Perhaps the most useful property of the Gaussian family is that it is <em>invariant under affine
        transformation</em>: if <I m={String.raw`X\sim\mathcal N(\mu,\sigma^2)`} />, then for any{' '}
        <I m={String.raw`a,b\in\mathbb R`} />,
      </p>
      <MathBlock math={String.raw`a\cdot X+b\sim\mathcal N(a\mu+b,\ a^2\sigma^2).`} />
      <p>
        <strong>Standardization</strong> (a.k.a. normalization or Z-score) is the special case that maps any Gaussian to
        the standard one:
      </p>
      <MathBlock math={String.raw`Z=\frac{X-\mu}{\sigma}\sim\mathcal N(0,1),\qquad \mathbb P(u\le X\le v)=\mathbb P\Big(\frac{u-\mu}{\sigma}\le Z\le\frac{v-\mu}{\sigma}\Big).`} />
      <p>
        So a single table, of <I m={String.raw`F(u)=\mathbb P(Z\le u)`} /> for Z ∼ N(0, 1), answers every Gaussian
        question. Finally, <strong>symmetry</strong>: if <I m={String.raw`X\sim\mathcal N(0,\sigma^2)`} /> then{' '}
        <I m={String.raw`-X\sim\mathcal N(0,\sigma^2)`} />, so for x &gt; 0,
      </p>
      <MathBlock math={String.raw`\mathbb P(|X|>x)=\mathbb P(X>x)+\mathbb P(-X>x)=2\,\mathbb P(X>x).`} />

      <h3>Reading the Gaussian table</h3>
      <p>
        The standard table lists <I m={String.raw`\mathbb P(Z\le u)`} /> for u ≥ 0: the row gives the first decimal, the
        column the second. For instance row 0.7, column 0.06 gives <I m={String.raw`\mathbb P(Z\le0.76)=0.7764`} />.
        Negative values follow by symmetry. A few lookups:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li><I m={String.raw`\mathbb P(Z\le1)=0.8413`} /></li>
        <li><I m={String.raw`\mathbb P(Z\ge-1)=\mathbb P(-Z\le1)=\mathbb P(Z\le1)=0.8413`} /></li>
        <li><I m={String.raw`\mathbb P(|Z|>1)=2\,\mathbb P(Z>1)=2(1-0.8413)=0.3174\approx0.31`} /></li>
      </ul>

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: Final-exam scores X ∼ N(85, 4)</p>
        <p>
          Here the variance is 4, so <strong>σ = 2</strong> (a classic slip is to divide by 4).
        </p>
        <p className="mt-2"><strong>(a) P(X &gt; 90).</strong> Standardize:</p>
        <MathBlock math={String.raw`\mathbb P(X>90)=\mathbb P\Big(\frac{X-85}{2}>\frac{90-85}{2}\Big)=\mathbb P(Z>2.5)=1-0.9938=0.0062\approx0.62\%.`} />
        <p className="mt-2"><strong>(b) P(80 &lt; X &lt; 90).</strong> Both endpoints are 2.5 standard deviations from 85:</p>
        <MathBlock math={String.raw`\mathbb P(80<X<90)=\mathbb P(-2.5<Z<2.5)=1-2\,\mathbb P(Z>2.5)=1-2(0.0062)=0.9876.`} />
        <p className="mt-2"><strong>(c) The 90th percentile</strong>, i.e. x with P(X &lt; x) = 90%. Read the table backwards: P(Z ≤ 1.28) ≈ 0.90, so</p>
        <MathBlock math={String.raw`x=85+2\times1.28=87.56.`} />
        <p className="mt-3 text-sm">
          <strong>Takeaway:</strong> every Gaussian question becomes a question about Z ∼ N(0, 1) after subtracting the mean
          and dividing by the standard deviation (not the variance). Part (c), reading the table backwards, is what
          quantiles are for.
        </p>
      </div>

      <h3>Quantiles</h3>
      <p>
        <strong>Definition.</strong> Let <I m={String.raw`\alpha\in(0,1)`} />. The quantile of order <I m={String.raw`1-\alpha`} /> of
        a random variable X is the number <I m={String.raw`q_\alpha`} /> such that
      </p>
      <MathBlock math={String.raw`\mathbb P(X\le q_\alpha)=1-\alpha.`} />
      <p>Writing F for the CDF of X:</p>
      <ul className="list-disc list-inside space-y-1">
        <li><I m={String.raw`F(q_\alpha)=1-\alpha`} />;</li>
        <li>if F is invertible, <I m={String.raw`q_\alpha=F^{-1}(1-\alpha)`} />;</li>
        <li><I m={String.raw`\mathbb P(X>q_\alpha)=\alpha`} />;</li>
        <li>if X = Z ∼ N(0, 1), splitting α equally between the two tails gives <I m={String.raw`\mathbb P(|X|>q_{\alpha/2})=\alpha`} />.</li>
      </ul>
      <p>
        For example α = 0.1 makes <I m={String.raw`q_\alpha`} /> the 90th percentile. The{' '}
        <ConceptLink conceptId="gaussian-quantile">Gaussian quantiles</ConceptLink> you will use constantly:
      </p>
      <div className="overflow-x-auto my-4">
        <table className="min-w-[16rem] mx-auto text-sm border border-gray-200 dark:border-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr><th className="px-4 py-2">α</th><th className="px-4 py-2">2.5%</th><th className="px-4 py-2">5%</th><th className="px-4 py-2">10%</th></tr>
          </thead>
          <tbody>
            <tr><td className="px-4 py-2 text-center"><I m={String.raw`q_\alpha`} /></td><td className="px-4 py-2 text-center font-mono">1.96</td><td className="px-4 py-2 text-center font-mono">1.65</td><td className="px-4 py-2 text-center font-mono">1.28</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        In particular <I m={String.raw`\mathbb P(|Z|>1.96)=5\%`} />, the number behind the 5% in the kiss example and
        behind every "95%" you will meet in this course.
      </p>

      {/* ══════════════ SECTION 6 ══════════════ */}
      <h2>Three Types of Convergence</h2>

      <p>
        The LLN and the CLT used different arrows. Let’s make them precise. Let <I m={String.raw`(T_n)_{n\ge1}`} /> be
        a sequence of random variables and T a random variable (T may be deterministic).
      </p>

      <p>
        <strong><ConceptLink conceptId="convergence-almost-surely">Almost-sure (a.s.) convergence</ConceptLink>:</strong>
      </p>
      <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{\text{a.s.}}T\quad\text{iff}\quad\mathbb P\Big[\Big\{\omega:T_n(\omega)\xrightarrow[n\to\infty]{}T(\omega)\Big\}\Big]=1.`} />
      <p>
        Fix the randomness ω (one complete run of the experiment, forever). Then <I m={String.raw`T_n(\omega)`} /> is an
        ordinary sequence of numbers, and we ask that it converge for all ω except a set of probability zero.
      </p>

      <p>
        <strong><ConceptLink conceptId="convergence-in-probability">Convergence in probability</ConceptLink>:</strong>
      </p>
      <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{\mathbb P}T\quad\text{iff}\quad\mathbb P\big[|T_n-T|\ge\varepsilon\big]\xrightarrow[n\to\infty]{}0,\quad\forall\varepsilon>0.`} />
      <p>For each fixed n we only ask that a deviation of size ε be unlikely, and less and less likely as n grows.</p>

      <p>
        <strong><ConceptLink conceptId="convergence-in-distribution">Convergence in distribution</ConceptLink>:</strong>
      </p>
      <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{(d)}T\quad\text{iff}\quad\mathbb E[f(T_n)]\xrightarrow[n\to\infty]{}\mathbb E[f(T)]`} />
      <p>
        for all continuous and bounded functions f. Only the <em>distributions</em> are compared; <I m="T_n" /> and T
        need not even live on the same probability space.
      </p>

      <h3>Properties</h3>
      <ul className="list-disc list-inside space-y-2">
        <li>If <I m={String.raw`(T_n)_{n\ge1}`} /> converges a.s., then it also converges in probability, and the two limits are equal a.s.</li>
        <li>If <I m={String.raw`(T_n)_{n\ge1}`} /> converges in probability, then it also converges in distribution.</li>
        <li>
          <strong>Convergence in distribution implies convergence of probabilities</strong> if the limit has a density
          (e.g. Gaussian):
          <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{(d)}T\quad\Rightarrow\quad\mathbb P(a\le T_n\le b)\xrightarrow[n\to\infty]{}\mathbb P(a\le T\le b).`} />
        </li>
      </ul>

      <div className={greenBox}>
        <p className="font-medium text-green-800 dark:text-green-200">
          Key insight: a.s. ⇒ in probability ⇒ in distribution. The CLT only gives the weakest of the three, convergence
          in distribution, but thanks to the last property that is exactly enough to compute probabilities like{' '}
          <I m={String.raw`\mathbb P(|\bar R_n-p|\ge0.084)`} />.
        </p>
      </div>

      <ExpandableReading title="Exercises worked out: the sequence Xₙ ∼ Ber(1/n)">
        <p>
          <strong>a) Does convergence in probability imply a.s. convergence?</strong> No. The implication only goes the
          other way.
        </p>
        <p className="mt-2">
          Now let <I m={String.raw`X_n\sim\mathrm{Ber}(1/n)`} />.
        </p>
        <p className="mt-2">
          <strong>b)</strong> For <I m={String.raw`0<\varepsilon<1`} />, <I m={String.raw`|X_n|>\varepsilon`} /> happens
          exactly when <I m="X_n=1" />, so <I m={String.raw`\mathbb P(|X_n|>\varepsilon)=\mathbb P(X_n=1)=1/n`} />.
        </p>
        <p className="mt-2">
          <strong>c), d)</strong> Since <I m={String.raw`1/n\to0`} />, <I m={String.raw`X_n\xrightarrow{\mathbb P}0`} />:
          the sequence converges in probability and the limit is X = 0.
        </p>
        <p className="mt-2">
          <strong>e)</strong> Yes, it converges in distribution (to the constant 0), since convergence in probability
          implies it.
        </p>
        <p className="mt-2">
          <strong>f)</strong> cos is continuous and bounded, so by the definition of convergence in distribution{' '}
          <I m={String.raw`\mathbb E[\cos X_n]\to\mathbb E[\cos 0]=1`} />. Directly:{' '}
          <I m={String.raw`\mathbb E[\cos X_n]=(1-\tfrac1n)\cos0+\tfrac1n\cos1\to1`} />.
        </p>
        <p className="mt-2">
          Why exercise a)’s "No" matters: if the <I m="X_n" /> are independent, the events{' '}
          <I m={String.raw`\{X_n=1\}`} /> have probabilities summing to <I m={String.raw`\sum 1/n=\infty`} />, and a
          classical result (the second Borel–Cantelli lemma) says that infinitely many of them occur with probability
          one. Then <I m={String.raw`X_n(\omega)`} /> keeps jumping back to 1 and does not converge to 0 a.s., even though
          it converges in probability.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 7 ══════════════ */}
      <h2>Combining Limits: Slutsky and Continuous Mapping</h2>

      <h3>Addition, multiplication, division (a.s. and in probability only)</h3>
      <p>Assume</p>
      <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P}T\qquad\text{and}\qquad U_n\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P}U.`} />
      <p>Then</p>
      <MathBlock math={String.raw`T_n+U_n\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P}T+U,\qquad T_nU_n\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P}TU,\qquad\frac{T_n}{U_n}\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P}\frac TU\ \ (\text{if }U\ne0\text{ a.s.}).`} />

      <div className={amberBox}>
        <p className="font-medium text-amber-800 dark:text-amber-200">
          Warning: in general these rules do <strong>not</strong> apply to convergence in distribution. Knowing the
          distribution of <I m="T_n" /> and of <I m="U_n" /> separately tells you nothing about the distribution of their
          sum, which depends on how they are coupled.
        </p>
      </div>

      <h3>Slutsky’s theorem</h3>
      <p>
        Some partial results exist for convergence in distribution, in the form of{' '}
        <ConceptLink conceptId="slutsky-theorem">Slutsky’s theorem</ConceptLink>. Let <I m="(T_n)" />,{' '}
        <I m="(U_n)" /> be two sequences of random variables such that
      </p>
      <MathBlock math={String.raw`\text{(i)}\ \ T_n\xrightarrow[n\to\infty]{(d)}T\qquad\text{and}\qquad\text{(ii)}\ \ U_n\xrightarrow[n\to\infty]{\mathbb P}u,`} />
      <p>
        where T is a random variable and u is a given real number (a deterministic limit:{' '}
        <I m={String.raw`\mathbb P(U=u)=1`} />). Then
      </p>
      <MathBlock math={String.raw`T_n+U_n\xrightarrow[n\to\infty]{(d)}T+u,\qquad T_nU_n\xrightarrow[n\to\infty]{(d)}Tu,\qquad\frac{T_n}{U_n}\xrightarrow[n\to\infty]{(d)}\frac Tu\ \ (\text{if }u\ne0).`} />
      <p>
        In plain English: a sequence that settles on a <em>constant</em> behaves like that constant, even inside a
        convergence-in-distribution statement. The typical use is to replace an unknown quantity by a consistent
        estimate. For the kiss, the CLT gives{' '}
        <I m={String.raw`\sqrt n\,(\bar R_n-p)/\sqrt{p(1-p)}\xrightarrow{(d)}\mathcal N(0,1)`} />, but p is unknown. The LLN
        and continuous mapping give <I m={String.raw`\sqrt{\bar R_n(1-\bar R_n)}\xrightarrow{\mathbb P}\sqrt{p(1-p)}`} />,
        and Slutsky (division) then yields
      </p>
      <MathBlock math={String.raw`\sqrt n\,\frac{\bar R_n-p}{\sqrt{\bar R_n(1-\bar R_n)}}\xrightarrow[n\to\infty]{(d)}\mathcal N(0,1),`} />
      <p>which is exactly the plug-in step we used in the kiss worked example.</p>

      <h3>Taking functions: the continuous mapping theorem</h3>
      <p>
        Continuous functions preserve all three types of convergence. This is the{' '}
        <ConceptLink conceptId="continuous-mapping-theorem">continuous mapping theorem</ConceptLink>: if f is continuous,
      </p>
      <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P/(d)}T\quad\Rightarrow\quad f(T_n)\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P/(d)}f(T).`} />
      <p>
        <strong>Example.</strong> By the LLN, <I m={String.raw`\bar R_n\xrightarrow{\mathbb P,\ \text{a.s.}}p`} />.
        Therefore
      </p>
      <MathBlock math={String.raw`f(\bar R_n)\xrightarrow[n\to\infty]{\mathbb P,\ \text{a.s.}}f(p)\quad\text{for any continuous }f.`} />
      <p>
        (We only need f to be continuous around p: <I m="f(x)=1/x" /> works if p &gt; 0.) We also have by the CLT{' '}
        <I m={String.raw`\sqrt n\,\frac{\bar R_n-p}{\sqrt{p(1-p)}}\xrightarrow{(d)}Z`} />, Z ∼ N(0, 1). So
      </p>
      <MathBlock math={String.raw`f\big(\sqrt n\,(\bar R_n-p)\big)\xrightarrow[n\to\infty]{(d)}f(Y),\qquad Y\sim\mathcal N\big(0,p(1-p)\big).`} />

      <div className={amberBox}>
        <p className="font-medium text-amber-800 dark:text-amber-200">
          Pitfall: this is <strong>not</strong> the limit of <I m={String.raw`\sqrt n\,[f(\bar R_n)-f(p)]`} />! Applying f
          to the rescaled error is very different from rescaling the error of <I m={String.raw`f(\bar R_n)`} />. The
          latter needs a Taylor expansion of f around p and is the subject of the Delta method, coming up in Chapter 3.
        </p>
      </div>

      <ExpandableReading title="Why does Slutsky need a constant limit? A counterexample">
        <p>
          Let Z ∼ N(0, 1) and set <I m="T_n=Z" /> for every n and <I m="U_n=-Z" /> for every n. Since −Z ∼ N(0, 1)
          too, <I m="U_n" /> converges in distribution to a N(0, 1) variable, as does <I m="T_n" />. But{' '}
          <I m="T_n+U_n=0" /> for all n. If instead <I m="U_n=Z" />, then <I m="T_n+U_n=2Z\sim\mathcal N(0,4)" />. Both
          scenarios have identical marginal limits, yet the sums converge to completely different things. Convergence
          in distribution simply does not carry information about the joint behaviour.
        </p>
        <p className="mt-2">
          When <I m="U_n" /> converges in probability to a constant u, there is no joint behaviour to worry about: in
          the limit <I m="U_n" /> carries no randomness, so <I m="(T_n,U_n)" /> behaves like <I m="(T,u)" />. That is
          the intuition behind Slutsky’s theorem.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 8 ══════════════ */}
      <h2>Choosing the Right Tool</h2>

      <p>
        We now have three ways to control the error of an average: the CLT (sharp, asymptotic), Hoeffding (bounded data,
        valid for all n) and Chebyshev (finite variance, valid for all n). Here is a situation where the choice matters.
      </p>

      <DecisionScenario
        title="A tiny pilot study"
        scenario="A product team runs a pilot with only n = 15 users. Each user's outcome is a satisfaction score rescaled to lie in [0, 1]. Your manager does not want an approximation: she wants a number that is guaranteed to bound the probability that the average is off from the true mean by 0.4 or more. Which tool do you use?"
        options={[
          {
            label: 'Use the CLT: compute P(|N(0, σ²/15)| ≥ 0.4) with an estimated σ.',
            feedback: 'A very natural instinct, since the CLT is the workhorse of this chapter. But with n = 15 (below even the n ≥ 30 rule of thumb) the CLT is only an approximation with no explicit error, and you would also be plugging in an estimated σ. It cannot deliver the guarantee your manager asked for.',
            isCorrect: false,
          },
          {
            label: 'Use Hoeffding’s inequality with a = 0, b = 1.',
            feedback: 'Exactly. The scores are bounded in [0, 1] and i.i.d., so Hoeffding holds for every n with no approximation: P(|X̄₁₅ − μ| ≥ 0.4) ≤ 2exp(−2 · 15 · 0.16) = 2e^(−4.8) ≈ 0.016. The guarantee is conservative, but it is a guarantee.',
            isCorrect: true,
          },
          {
            label: 'Use Slutsky’s theorem to replace σ by its estimate, then read the Gaussian table.',
            feedback: 'Slutsky is the right tool for justifying plug-in estimates, so this is an understandable idea. But Slutsky, like the CLT it builds on, is a statement about the limit n → ∞; at a fixed n = 15 it gives no bound at all.',
            isCorrect: false,
          },
        ]}
      />

      {/* ══════════════ KEY TAKEAWAYS ══════════════ */}
      <KeyTakeaways
        items={[
          'Probability goes from a known model to data; statistics goes from data back to the unknown model. Modeling assumptions (here: R₁, …, Rₙ i.i.d. Ber(p)) are what connect the two.',
          'The sample mean X̄ₙ is random. The LLN says X̄ₙ → μ (in probability and a.s.); the CLT says √n(X̄ₙ − μ)/σ → N(0, 1), so the typical error is σ/√n.',
          'When n is small and the data are bounded in [a, b], use Hoeffding: P(|X̄ₙ − μ| ≥ ε) ≤ 2exp(−2nε²/(b − a)²) for every n. It is honest but conservative (≤ 0.35 vs ≈ 5% for the kiss).',
          'Standardize, Z = (X − μ)/σ, to answer any Gaussian question with one table; remember q₀.₀₂₅ = 1.96, q₀.₀₅ = 1.65, q₀.₁ = 1.28.',
          'a.s. ⇒ in probability ⇒ in distribution. Sums and products of limits work for a.s. and in probability; for (d) use Slutsky (constant limit needed) and the continuous mapping theorem.',
          'Next chapter: we formalize "statistical model" and "estimator", and use exactly these tools to define consistency, bias, variance and quadratic risk.',
        ]}
      />

      {/* ══════════════ REVIEW QUESTIONS ══════════════ */}
      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-3">
        <li>
          Is the following statement correct? "If <I m={String.raw`(T_n)_{n\ge1}`} /> converges in probability, then it
          also converges a.s." Justify with an example.
        </li>
        <li>
          Let <I m={String.raw`X_n\sim\mathrm{Ber}(1/n)`} />. For <I m={String.raw`0<\varepsilon<1`} />, compute{' '}
          <I m={String.raw`\mathbb P(|X_n|>\varepsilon)`} />. Does <I m="X_n" /> converge in probability, and to what?
          Does it converge in distribution? What is <I m={String.raw`\lim_{n\to\infty}\mathbb E[\cos(X_n)]`} />?
        </li>
        <li>
          In the kiss study (n = 124), which modeling assumptions are needed for the LLN to give{' '}
          <I m={String.raw`\bar R_n\to p`} />? Give a realistic data-collection scheme under which one of them would fail.
        </li>
        <li>
          Exam scores follow <I m={String.raw`X\sim\mathcal N(85,4)`} />. Compute <I m={String.raw`\mathbb P(X>90)`} />,{' '}
          <I m={String.raw`\mathbb P(80<X<90)`} /> and the 85th percentile of X (use <I m={String.raw`\mathbb P(Z\le1.04)\approx0.85`} />).
        </li>
        <li>
          Using Hoeffding’s inequality for Bernoulli data, how large must n be to guarantee{' '}
          <I m={String.raw`\mathbb P(|\bar R_n-p|\ge0.05)\le5\%`} />? Compare with the n suggested by the CLT
          (worst case p = 1/2).
        </li>
        <li>
          Suppose <I m={String.raw`\sqrt n(\bar R_n-p)\xrightarrow{(d)}\mathcal N(0,p(1-p))`} />. What does the continuous
          mapping theorem say about <I m={String.raw`n(\bar R_n-p)^2`} />? Why does it not tell you the limit of{' '}
          <I m={String.raw`\sqrt n\,(\bar R_n^2-p^2)`} />?
        </li>
      </ol>

      {/* ══════════════ QUIZ ══════════════ */}
      <QuizSection chapterId="ch1" />

    </ChapterLayout>
  )
}
