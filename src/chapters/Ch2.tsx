import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { EstimatorRiskWidget } from '../components/widgets/EstimatorRiskWidget'
import { chapters } from '../data/chapters'

const meta = chapters[1]

const blueBox = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 text-blue-900 dark:text-blue-100'
const amberBox = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-amber-900 dark:text-amber-100'
const greenBox = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-green-900 dark:text-green-100'
const indigoBox = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'

export default function Ch2() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Foundations of Inference, Part 1`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Write down a statistical model (E, (P_θ)_θ∈Θ) for a concrete experiment and spot invalid ones</li>
          <li>Classify models as parametric, nonparametric or semiparametric</li>
          <li>Decide whether a parameter is identifiable, and explain why it matters</li>
          <li>Distinguish a statistic from an estimator, and define weak/strong consistency and asymptotic normality</li>
          <li>Compute the bias, variance and quadratic risk of simple estimators</li>
          <li>Use the decomposition risk = variance + bias² to compare estimators, including biased ones</li>
        </ul>
      </div>

      {/* ══════════════ SECTION 1 ══════════════ */}
      <h2>Why We Need Statistical Models</h2>

      <p>
        In Chapter 1 we saw that 80 of 124 kissing couples turned their heads to the right, and we used the{' '}
        <ConceptLink conceptId="sample-mean">sample mean</ConceptLink> together with the{' '}
        <ConceptLink conceptId="law-of-large-numbers">law of large numbers</ConceptLink> and the{' '}
        <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink> to reason about it. This unit builds the formal language
        behind that reasoning — the <strong>trinity of statistical inference</strong>. We want to be able to make sense of three kinds of statements:
      </p>
      <ol className="list-decimal list-inside space-y-1">
        <li><strong>Estimation:</strong> "<MathBlock math={String.raw`\hat p = \bar R_n`} inline /> is an estimator for the proportion p of couples that turn their head to the right." (Side question: is the number 64.5% also an estimator of p? Keep it in mind.)</li>
        <li><strong>Confidence intervals:</strong> "[0.56, 0.73] is a 95% confidence interval for p."</li>
        <li><strong>Hypothesis testing:</strong> "We find statistical evidence that more couples turn their head to the right when kissing."</li>
      </ol>
      <p>
        This chapter handles the first item; Chapters 3 and 4 handle the other two. Everything starts from the same picture: let{' '}
        <MathBlock math={String.raw`X_1, \dots, X_n`} inline /> be n independent copies of a random variable X. <em>The goal of statistics is to learn the distribution of X.</em>
      </p>
      <p>
        If <MathBlock math={String.raw`X \in \{0,1\}`} inline />, this is easy: X must be Bernoulli, and we only have to learn one number, the parameter p.
        But things can be more complicated. Here is a (partial) dataset of the number of siblings, including oneself, reported by college students:
      </p>
      <p className="font-mono text-sm text-center">2, 3, 2, 4, 1, 3, 1, 1, 1, 1, 1, 2, 2, 3, 2, 2, 2, 3, 2, 1, 3, 1, 2, 3, …</p>
      <p>We could make no assumption at all and try to learn the whole PMF:</p>
      <MathBlock math={String.raw`\begin{array}{c|ccccccc} x & 1 & 2 & 3 & 4 & 5 & 6 & \ge 7 \\ \hline \mathbb P(X=x) & p_1 & p_2 & p_3 & p_4 & p_5 & p_6 & \sum_{i\ge 7} p_i \end{array}`} />
      <p>
        That is 7 parameters to learn. Or we could assume that <MathBlock math={String.raw`X - 1 \sim \mathrm{Poiss}(\lambda)`} inline />, i.e.
      </p>
      <MathBlock math={String.raw`\mathbb P(X - 1 = x) = \frac{\lambda^x}{x!}e^{-\lambda}, \qquad x = 0, 1, 2, \dots`} />
      <p>
        — just 1 parameter to learn! (For the 24 values shown, the total is 48, so the average is 2 and a natural guess is{' '}
        <MathBlock math={String.raw`\hat\lambda = 2 - 1 = 1`} inline />.)
      </p>

      <div className={blueBox}>
        <p>
          <strong>The modeling trade-off.</strong> Assumptions are a currency. The Poisson assumption buys us a problem with one unknown instead of seven,
          so each observation is "worth more". The price is that the assumption may be wrong. A statistical model is the precise, written-down form of the
          assumptions we decide to pay for.
        </p>
      </div>

      {/* ══════════════ SECTION 2 ══════════════ */}
      <h2>Statistical Models: The Formal Definition</h2>

      <p>
        Let the observed outcome of a statistical experiment be a sample <MathBlock math={String.raw`X_1, \dots, X_n`} inline /> of n{' '}
        <ConceptLink conceptId="iid">i.i.d.</ConceptLink> random variables in some measurable space E (usually{' '}
        <MathBlock math={String.raw`E \subseteq \mathbb R`} inline />), and denote by <MathBlock math={String.raw`\mathbb P`} inline /> their common distribution.
        A <ConceptLink conceptId="statistical-model">statistical model</ConceptLink> associated to that experiment is a <em>pair</em>
      </p>
      <MathBlock math={String.raw`\bigl(E, (\mathbb P_\theta)_{\theta \in \Theta}\bigr),`} />
      <p>where:</p>
      <ul className="list-disc list-inside space-y-1">
        <li>E is called the <ConceptLink conceptId="sample-space">sample space</ConceptLink> — where a single observation lives;</li>
        <li><MathBlock math={String.raw`(\mathbb P_\theta)_{\theta\in\Theta}`} inline /> is a family of probability measures on E — the candidate distributions;</li>
        <li><MathBlock math={String.raw`\Theta`} inline /> is any set, called the <ConceptLink conceptId="parameter-space">parameter set</ConceptLink>.</li>
      </ul>
      <p>
        In words: a model is a <em>menu</em> of distributions, each labelled by a value of θ, from which we believe nature picked the one that generated our data.
      </p>

      <h3>Well-specified models and the true parameter</h3>
      <p>
        Usually we assume the model is <strong>well specified</strong>, meaning the true distribution really is on the menu:
      </p>
      <MathBlock math={String.raw`\exists\, \theta \in \Theta \ \text{ such that } \ \mathbb P = \mathbb P_\theta .`} />
      <p>
        This particular θ is called the <strong>true parameter</strong>, and it is unknown. The aim of the statistical experiment is to estimate θ, or to check
        properties of it that have a special meaning (is θ &gt; 2? is θ ≠ 1/2? …).
      </p>

      <h3>Examples of parametric models</h3>
      <ol className="list-decimal list-inside space-y-3">
        <li>
          For n Bernoulli trials: <MathBlock math={String.raw`\bigl(\{0,1\}, (\mathrm{Ber}(p))_{p\in(0,1)}\bigr).`} inline />
        </li>
        <li>
          If <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim} \mathrm{Poiss}(\lambda)`} inline /> for some unknown λ &gt; 0:{' '}
          <MathBlock math={String.raw`\bigl(\mathbb N, (\mathrm{Poiss}(\lambda))_{\lambda > 0}\bigr).`} inline />
        </li>
        <li>
          If <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim} \mathcal N(\mu,\sigma^2)`} inline /> for some unknown μ ∈ ℝ and σ² &gt; 0:{' '}
          <MathBlock math={String.raw`\bigl(\mathbb R, (\mathcal N(\mu,\sigma^2))_{(\mu,\sigma^2)\in\mathbb R\times(0,\infty)}\bigr).`} inline />
        </li>
        <li>
          If <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim} \mathcal N_d(\mu, I_d)`} inline /> for some unknown μ ∈ ℝᵈ:{' '}
          <MathBlock math={String.raw`\bigl(\mathbb R^d, (\mathcal N_d(\mu,I_d))_{\mu\in\mathbb R^d}\bigr).`} inline />
        </li>
      </ol>

      <ExpandableReading title="Spotting an invalid model (slide exercises a and b)">
        <p>
          <strong>a)</strong> Which of these is a statistical model: (1) <MathBlock math={String.raw`(\{1\}, (\mathrm{Ber}(p))_{p\in(0,1)})`} inline />,
          (2) <MathBlock math={String.raw`(\{0,1\}, (\mathrm{Ber}(p))_{p\in(0.2,0.4)})`} inline />? Only (2). In (1), Ber(p) gives probability 1 − p &gt; 0 to the value 0,
          which is not in E = {'{1}'}, so Ber(p) is not a probability measure on E. In (2) the parameter set (0.2, 0.4) is unusually narrow — a strong assumption — but nothing
          in the definition forbids it.
        </p>
        <p>
          <strong>b)</strong> For <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim}\mathcal U([0,a])`} inline /> with unknown a &gt; 0, the associated model is{' '}
          <MathBlock math={String.raw`(\mathbb R_+, (\mathcal U([0,a]))_{a>0})`} inline />. The tempting{' '}
          <MathBlock math={String.raw`([0,a], (\mathcal U([0,a]))_{a>0})`} inline /> is not valid: the sample space has to be fixed <em>before</em> we know the parameter, so
          it cannot depend on a. It must contain every value the data could take under <em>every</em> θ ∈ Θ.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 3 ══════════════ */}
      <h2>Parametric, Nonparametric and Semiparametric Models</h2>

      <p>
        How "big" is Θ? The answer sorts models into three families.
      </p>
      <ul className="list-disc list-inside space-y-2">
        <li>
          We often assume <MathBlock math={String.raw`\Theta \subseteq \mathbb R^d`} inline /> for some d ≥ 1. The model is then called{' '}
          <ConceptLink conceptId="parametric-model">parametric</ConceptLink>. All four examples above are parametric.
        </li>
        <li>
          Sometimes Θ is infinite dimensional, in which case the model is called{' '}
          <ConceptLink conceptId="nonparametric-model">nonparametric</ConceptLink>.
        </li>
        <li>
          If <MathBlock math={String.raw`\Theta = \Theta_1 \times \Theta_2`} inline />, where Θ₁ is finite dimensional and Θ₂ is infinite dimensional, the model is{' '}
          <ConceptLink conceptId="semiparametric-model">semiparametric</ConceptLink>. In these models we only care to estimate the finite-dimensional parameter, and the
          infinite-dimensional one is called a <ConceptLink conceptId="nuisance-parameter">nuisance parameter</ConceptLink>. (Think of θ as a pair (β, f): a vector we want and a
          function we are stuck with.) We will not cover such models further in this class.
        </li>
      </ul>

      <h3>Examples of nonparametric models</h3>
      <ol className="list-decimal list-inside space-y-2">
        <li>
          <MathBlock math={String.raw`X_1,\dots,X_n \in \mathbb R`} inline /> are i.i.d. with an unknown <em>unimodal</em> pdf f — one that increases on (−∞, a) and then decreases
          on (a, ∞) for some a. Here <MathBlock math={String.raw`E = \mathbb R`} inline />,{' '}
          <MathBlock math={String.raw`\Theta = \{\text{unimodal pdfs } f\}`} inline />, and{' '}
          <MathBlock math={String.raw`\mathbb P_\theta = \mathbb P_f`} inline /> is the distribution with pdf f. No finite list of numbers can describe every unimodal shape.
        </li>
        <li>
          <MathBlock math={String.raw`X_1,\dots,X_n \in [0,1]`} inline /> are i.i.d. with an unknown invertible CDF F: <MathBlock math="E = [0,1]" inline />, and Θ is the set of all
          invertible CDFs on [0, 1].
        </li>
      </ol>

      <h3>Further examples</h3>
      <p>
        Sometimes there is no compact notation like <MathBlock math={String.raw`(\mathrm{Ber}(p))_{p\in(0,1)}`} inline /> for the family, and we must be more explicit.
      </p>
      <p>
        <strong>1. Linear regression model.</strong> Pairs <MathBlock math={String.raw`(X_1,Y_1),\dots,(X_n,Y_n) \in \mathbb R^d\times\mathbb R`} inline /> are i.i.d. from
      </p>
      <MathBlock math={String.raw`Y_i = \beta^\top X_i + \varepsilon_i, \qquad \varepsilon_i \overset{iid}{\sim} \mathcal N(0,1),`} />
      <p>
        for an unknown <MathBlock math={String.raw`\beta\in\mathbb R^d`} inline />, with <MathBlock math={String.raw`X_i \sim \mathcal N_d(0, I_d)`} inline /> independent of{' '}
        <MathBlock math={String.raw`\varepsilon_i`} inline />. Here <MathBlock math={String.raw`E = \mathbb R^d \times \mathbb R`} inline /> and{' '}
        <MathBlock math={String.raw`\Theta = \mathbb R^d`} inline /> — a parametric model, even though one observation is a whole (d + 1)-vector.
      </p>
      <p>
        <strong>2. Cox proportional hazards model.</strong> Again <MathBlock math={String.raw`(X_i, Y_i) \in \mathbb R^d\times\mathbb R`} inline />, but now we only specify that the
        conditional distribution of Y given X = x has CDF
      </p>
      <MathBlock math={String.raw`F(t) = 1 - \exp\left(-\int_0^t h(u)\, e^{(\beta^\top x)}\, du\right),`} />
      <p>
        where h is an unknown non-negative nuisance function and <MathBlock math={String.raw`\beta\in\mathbb R^d`} inline /> is the parameter of interest. This is the textbook
        semiparametric model: Θ₁ = ℝᵈ for β, and Θ₂ is a space of functions for h.
      </p>

      <div className={greenBox}>
        <p>
          <strong>Key insight.</strong> "Parametric" refers to the dimension of the <em>parameter set</em>, not of the data. The linear regression model with d = 1000
          covariates is still parametric; the model "X has some unimodal density" on the real line is nonparametric.
        </p>
      </div>

      {/* ══════════════ SECTION 4 ══════════════ */}
      <h2>Identifiability</h2>

      <p>
        Suppose two different parameter values produced exactly the same distribution of the data. Then no amount of data could ever tell them apart. Identifiability rules
        this out. The parameter θ is called <ConceptLink conceptId="identifiability">identifiable</ConceptLink> iff the map{' '}
        <MathBlock math={String.raw`\theta \in \Theta \mapsto \mathbb P_\theta`} inline /> is injective, i.e.,
      </p>
      <MathBlock math={String.raw`\theta \neq \theta' \;\Rightarrow\; \mathbb P_\theta \neq \mathbb P_{\theta'},`} />
      <p>or equivalently (the contrapositive):</p>
      <MathBlock math={String.raw`\mathbb P_\theta = \mathbb P_{\theta'} \;\Rightarrow\; \theta = \theta'.`} />
      <p>Reading: "if two parameters give the same data distribution, they were the same parameter."</p>

      <h3>Examples</h3>
      <ol className="list-decimal list-inside space-y-2">
        <li>In all the previous examples (Bernoulli, Poisson, Gaussian, linear regression), the parameter is identifiable.</li>
        <li>
          Let <MathBlock math={String.raw`X_i = \mathbb 1_{\{Y_i \ge 0\}}`} inline />, where{' '}
          <MathBlock math={String.raw`Y_1,\dots,Y_n \overset{iid}{\sim}\mathcal N(\mu,\sigma^2)`} inline /> for some unknown μ ∈ ℝ and σ² &gt; 0 are <em>unobserved</em>.
          Each <MathBlock math="X_i" inline /> is Bernoulli with
          <MathBlock math={String.raw`\mathbb P(X_i = 1) = \mathbb P(Y_i \ge 0) = \mathbb P\left(\frac{Y_i-\mu}{\sigma} \ge -\frac{\mu}{\sigma}\right) = \Phi\!\left(\frac{\mu}{\sigma}\right).`} />
          The data distribution depends on (μ, σ²) only through μ/σ. So (μ, σ²) = (1, 1) and (2, 4) give the same data: μ and σ² are <strong>not identifiable</strong>,
          but <MathBlock math={String.raw`\theta = \mu/\sigma`} inline /> is (Φ is strictly increasing, so different μ/σ give different Bernoulli parameters).
        </li>
      </ol>

      <ExpandableReading title="Two more checks (slide exercises c and d)">
        <p>
          <strong>c)</strong> Let <MathBlock math={String.raw`X_i = Y_i^2`} inline /> with <MathBlock math={String.raw`Y_i\overset{iid}{\sim}\mathcal U([0,a])`} inline /> unobserved.
          Is a identifiable? <strong>Yes.</strong> For instance <MathBlock math={String.raw`X_i`} inline /> takes values in <MathBlock math={String.raw`[0, a^2]`} inline /> and
          <MathBlock math={String.raw`\mathbb E[X_i] = \mathbb E[Y_i^2] = a^2/3`} inline />, which is different for different a &gt; 0. Squaring loses no information here because
          Y ≥ 0.
        </p>
        <p>
          <strong>d)</strong> Let <MathBlock math={String.raw`X_i = \mathbb 1_{\{Y_i \ge a/2\}}`} inline /> with the same unobserved Yᵢ. Is a identifiable? <strong>No.</strong>{' '}
          Whatever a is, <MathBlock math={String.raw`\mathbb P(Y_i \ge a/2) = 1/2`} inline />, so every Xᵢ is Ber(1/2). All values of a lead to the same distribution.
        </p>
        <p>
          The pattern: whenever you only observe a transformation of latent data, ask "which functions of θ does the data distribution actually depend on?" Only those are identifiable.
        </p>
      </ExpandableReading>

      <div className={amberBox}>
        <p>
          <strong>Pitfall.</strong> Non-identifiability is not a small-sample problem. If θ is not identifiable, no estimator can be{' '}
          <ConceptLink conceptId="consistency">consistent</ConceptLink> for θ: with θ ≠ θ′ but <MathBlock math={String.raw`\mathbb P_\theta = \mathbb P_{\theta'}`} inline />,
          any estimator has exactly the same distribution under both, so it cannot converge to θ under one and to θ′ under the other. Fix the model (or re-parametrize, e.g. to μ/σ) first.
        </p>
      </div>

      {/* ══════════════ SECTION 5 ══════════════ */}
      <h2>Statistics and Estimators</h2>

      <p>Now that we know what we are estimating, we can define what an estimate is.</p>
      <ul className="list-disc list-inside space-y-2">
        <li>
          A <ConceptLink conceptId="statistic">statistic</ConceptLink> is any measurable function of the sample, e.g.{' '}
          <MathBlock math={String.raw`\bar X_n,\ \max_i X_i,\ X_1 + \log(1 + |X_n|)`} inline />, the sample variance, etc. Rule of thumb for "measurable": if you can compute it
          exactly once given the data, it is measurable (you may run into issues with things that are only implicitly defined).
        </li>
        <li>
          An <ConceptLink conceptId="estimator">estimator</ConceptLink> of θ is any statistic whose expression does not depend on θ.
        </li>
      </ul>
      <p>
        The second condition is what keeps us honest: "<MathBlock math={String.raw`\hat\theta = \theta`} inline />" would be a perfect estimator, but you cannot compute it, because
        θ is unknown. Back to the side question from the start: is <strong>64.5%</strong> an estimator of p? Formally, yes — a constant is a (trivial) statistic and it does not involve p.
        What makes it a poor estimator is not the definition but its properties: it ignores the data, so it is right only if p happens to equal 0.645. We need language to say what
        "good" means. That is the rest of this chapter.
      </p>

      <div className={blueBox}>
        <p>
          <strong>Context.</strong> Notice the shift in perspective: an estimator is a <em>random variable</em>. Before the data are collected,{' '}
          <MathBlock math={String.raw`\hat\theta_n`} inline /> is a function of random <MathBlock math={String.raw`X_1,\dots,X_n`} inline />, so it has a distribution, a mean
          and a variance — all of which depend on the true θ. Every property below is a statement about that distribution.
        </p>
      </div>

      {/* ══════════════ SECTION 6 ══════════════ */}
      <h2>Consistency and Asymptotic Normality</h2>

      <p>The first two properties describe what happens as we collect more and more data.</p>

      <h3>Consistency</h3>
      <p>
        An estimator <MathBlock math={String.raw`\hat\theta_n`} inline /> of θ is <strong>weakly</strong> (resp. <strong>strongly</strong>){' '}
        <ConceptLink conceptId="consistency">consistent</ConceptLink> if
      </p>
      <MathBlock math={String.raw`\hat\theta_n \xrightarrow[n\to\infty]{\mathbb P\ \text{(resp. a.s.)}} \theta \qquad (\text{w.r.t. } \mathbb P_\theta).`} />
      <p>
        Weak consistency uses <ConceptLink conceptId="convergence-in-probability">convergence in probability</ConceptLink>; strong consistency uses{' '}
        <ConceptLink conceptId="convergence-almost-surely">almost-sure convergence</ConceptLink>. "W.r.t. P_θ" means: whatever the true θ is, if the data really come from P_θ,
        the estimator homes in on that θ. For Bernoulli data, the LLN gives <MathBlock math={String.raw`\bar X_n \xrightarrow{a.s.} p`} inline />, so the sample mean is strongly
        consistent. The estimator <MathBlock math="X_1" inline /> is not: it ignores <MathBlock math={String.raw`X_2, X_3, \dots`} inline /> and stays a coin flip forever.
      </p>

      <h3>Asymptotic normality</h3>
      <p>
        An estimator <MathBlock math={String.raw`\hat\theta_n`} inline /> of θ is <ConceptLink conceptId="asymptotic-normality">asymptotically normal</ConceptLink> if
      </p>
      <MathBlock math={String.raw`\sqrt n\,(\hat\theta_n - \theta) \xrightarrow[n\to\infty]{(d)} \mathcal N(0, \sigma^2).`} />
      <p>
        The quantity σ² is then called the <strong>asymptotic variance</strong> of <MathBlock math={String.raw`\hat\theta_n`} inline />. The statement uses{' '}
        <ConceptLink conceptId="convergence-in-distribution">convergence in distribution</ConceptLink> and says two things at once: the error{' '}
        <MathBlock math={String.raw`\hat\theta_n - \theta`} inline /> shrinks like <MathBlock math={String.raw`1/\sqrt n`} inline />, and for large n it is approximately Gaussian
        with standard deviation <MathBlock math={String.raw`\sigma/\sqrt n`} inline />. By the CLT, <MathBlock math={String.raw`\bar X_n`} inline /> for Bernoulli data is
        asymptotically normal with σ² = p(1 − p). Chapter 3 turns exactly this statement into confidence intervals.
      </p>

      {/* ══════════════ SECTION 7 ══════════════ */}
      <h2>Bias and Variance of an Estimator</h2>

      <p>
        Consistency and asymptotic normality are about the limit n → ∞. For a fixed n, we look at the first two moments of the estimator.
      </p>

      <h3>Bias</h3>
      <p>The <ConceptLink conceptId="bias">bias</ConceptLink> of an estimator <MathBlock math={String.raw`\hat\theta_n`} inline /> of θ is</p>
      <MathBlock math={String.raw`\operatorname{bias}(\hat\theta_n) = \mathbb E[\hat\theta_n] - \theta .`} />
      <p>
        If <MathBlock math={String.raw`\operatorname{bias}(\hat\theta) = 0`} inline />, we say <MathBlock math={String.raw`\hat\theta`} inline /> is <strong>unbiased</strong>: on average,
        it is right on target. Example: let <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim}\mathrm{Ber}(p)`} inline /> and consider four estimators of p:
      </p>
      <ul className="list-disc list-inside space-y-2">
        <li><MathBlock math={String.raw`\hat p_n = \bar X_n`} inline />: <MathBlock math={String.raw`\mathbb E[\bar X_n] = p`} inline />, so bias = 0.</li>
        <li><MathBlock math={String.raw`\hat p_n = X_1`} inline />: <MathBlock math={String.raw`\mathbb E[X_1] = p`} inline />, so bias = 0.</li>
        <li><MathBlock math={String.raw`\hat p_n = \frac{X_1 + X_2}{2}`} inline />: expectation (p + p)/2 = p, so bias = 0.</li>
        <li>
          <MathBlock math={String.raw`\hat p_n = \sqrt{\mathbb 1(X_1 = 1, X_2 = 1)}`} inline />: the indicator is 0 or 1, so its square root equals itself, and it equals 1 with
          probability <MathBlock math={String.raw`\mathbb P(X_1=1)\,\mathbb P(X_2=1) = p^2`} inline />. Hence <MathBlock math={String.raw`\hat p_n \sim \mathrm{Ber}(p^2)`} inline /> and{' '}
          <MathBlock math={String.raw`\operatorname{bias}(\hat p_n) = p^2 - p`} inline />.
        </li>
      </ul>

      <div className={amberBox}>
        <p>
          <strong>Note on the slide.</strong> The printed slide reads <MathBlock math={String.raw`\mathbb 1(X_1 = 1, X_2 = 2)`} inline />; since Bernoulli variables never equal 2, the
          intended (and hand-corrected) event is <MathBlock math={String.raw`X_1 = 1, X_2 = 1`} inline />, which is what we use throughout.
        </p>
      </div>

      <p>
        Three unbiased estimators, and yet <MathBlock math="X_1" inline /> is obviously worse than <MathBlock math={String.raw`\bar X_n`} inline />. Bias alone cannot see the difference.
      </p>

      <h3>Variance</h3>
      <p>
        An estimator is a random variable, so we can compute its <ConceptLink conceptId="estimator-variance">variance</ConceptLink>, recalling{' '}
        <MathBlock math={String.raw`\operatorname{var}(X) = \mathbb E[(X - \mathbb E X)^2] = \mathbb E[X^2] - (\mathbb E X)^2`} inline /> and, for{' '}
        <MathBlock math={String.raw`X \sim \mathrm{Ber}(p)`} inline />, <MathBlock math={String.raw`\operatorname{var}(X) = p(1-p)`} inline />. In the previous examples:
      </p>
      <ul className="list-disc list-inside space-y-2">
        <li><MathBlock math={String.raw`\hat p_n = \bar X_n`} inline />: <MathBlock math={String.raw`\operatorname{var}(\hat p_n) = \frac{p(1-p)}{n}`} inline /></li>
        <li><MathBlock math={String.raw`\hat p_n = X_1`} inline />: <MathBlock math={String.raw`\operatorname{var}(\hat p_n) = p(1-p)`} inline /></li>
        <li><MathBlock math={String.raw`\hat p_n = \frac{X_1+X_2}{2}`} inline />: <MathBlock math={String.raw`\operatorname{var}(\hat p_n) = \frac{p(1-p)}{2}`} inline /></li>
        <li><MathBlock math={String.raw`\hat p_n = \sqrt{\mathbb 1(X_1=1, X_2=1)} \sim \mathrm{Ber}(p^2)`} inline />: <MathBlock math={String.raw`\operatorname{var}(\hat p_n) = p^2(1-p^2)`} inline /></li>
      </ul>
      <p>
        Now the ranking appears: averaging n observations divides the variance by n. Note also that p(1 − p) is a downward parabola, maximal at p = 1/2 (value 1/4) and zero at p = 0 and
        p = 1 — Bernoulli data are hardest to pin down when the coin is fair.
      </p>

      {/* ══════════════ SECTION 8 ══════════════ */}
      <h2>Quadratic Risk: Combining Bias and Variance</h2>

      <p>
        We want estimators to have low bias <em>and</em> low variance at the same time. One number captures both. The <strong>risk</strong> (or{' '}
        <ConceptLink conceptId="quadratic-risk">quadratic risk</ConceptLink>) of an estimator <MathBlock math={String.raw`\hat\theta_n \in \mathbb R`} inline /> is
      </p>
      <MathBlock math={String.raw`R(\hat\theta_n) = \mathbb E\bigl[|\hat\theta_n - \theta|^2\bigr].`} />
      <p>
        It is the average squared distance to the truth (also known as the mean squared error). Adding and subtracting <MathBlock math={String.raw`\mathbb E[\hat\theta_n]`} inline /> splits it:
      </p>
      <MathBlock math={String.raw`\mathbb E\Bigl[\bigl(\hat\theta_n - \mathbb E[\hat\theta_n] + \mathbb E[\hat\theta_n] - \theta\bigr)^2\Bigr] = \underbrace{\mathbb E\bigl[(\hat\theta_n - \mathbb E[\hat\theta_n])^2\bigr]}_{\operatorname{var}(\hat\theta_n)} + \underbrace{\bigl(\mathbb E[\hat\theta_n] - \theta\bigr)^2}_{\operatorname{bias}(\hat\theta_n)^2} + \underbrace{2\,\mathbb E\bigl[\hat\theta_n - \mathbb E[\hat\theta_n]\bigr]\bigl(\mathbb E[\hat\theta_n] - \theta\bigr)}_{=\,0}`} />
      <p>So low quadratic risk means that both bias and variance are small:</p>
      <MathBlock math={String.raw`\boxed{\text{quadratic risk} = \text{variance} + \text{bias}^2}`} />

      <ExpandableReading title="Why the cross term vanishes, and why risk → 0 implies consistency">
        <p>
          In the cross term, <MathBlock math={String.raw`\mathbb E[\hat\theta_n] - \theta`} inline /> is a <em>constant</em> (no randomness left), so it comes out of the expectation,
          leaving <MathBlock math={String.raw`\mathbb E[\hat\theta_n - \mathbb E[\hat\theta_n]] = \mathbb E[\hat\theta_n] - \mathbb E[\hat\theta_n] = 0`} inline />. The squared-bias term
          is also a constant, which is why the slide crosses out its expectation sign.
        </p>
        <p>
          A useful consequence: if <MathBlock math={String.raw`R(\hat\theta_n) \to 0`} inline /> then, by <ConceptLink conceptId="markov-inequality">Markov's inequality</ConceptLink> applied
          to <MathBlock math={String.raw`|\hat\theta_n - \theta|^2`} inline />, for every ε &gt; 0
        </p>
        <MathBlock math={String.raw`\mathbb P\bigl(|\hat\theta_n - \theta| > \varepsilon\bigr) \le \frac{\mathbb E[|\hat\theta_n - \theta|^2]}{\varepsilon^2} = \frac{R(\hat\theta_n)}{\varepsilon^2} \longrightarrow 0,`} />
        <p>
          so <MathBlock math={String.raw`\hat\theta_n`} inline /> is weakly consistent. In particular, it is enough that both the bias and the variance go to 0. For{' '}
          <MathBlock math={String.raw`\bar X_n`} inline /> with Bernoulli data, R = p(1 − p)/n → 0, while for <MathBlock math="X_1" inline /> the risk stays at p(1 − p) forever.
        </p>
      </ExpandableReading>

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example 1: Estimating the left end of U([a, a + 1])</p>
        <p className="text-sm mb-2">
          <strong>Given:</strong> <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> a random sample from <MathBlock math={String.raw`\mathcal U([a, a+1])`} inline /> (slide exercises a–d).
          Concretely, n = 4 observations: 2.3, 2.9, 2.6, 2.4.
        </p>
        <p className="text-sm mb-2"><strong>Step 1 — Mean of X̄ₙ.</strong> Each Xᵢ has mean equal to the midpoint of [a, a + 1]:</p>
        <MathBlock math={String.raw`\mathbb E[\bar X_n] = \mathbb E[X_1] = a + \tfrac12 .`} />
        <p className="text-sm mb-2"><strong>Step 2 — Bias.</strong> Hence <MathBlock math={String.raw`\mathbb E[\bar X_n - \tfrac12] = a`} inline />: the estimator <MathBlock math={String.raw`\hat a = \bar X_n - \tfrac12`} inline /> is unbiased.</p>
        <p className="text-sm mb-2"><strong>Step 3 — Variance.</strong> A uniform on an interval of length 1 has variance 1²/12 = 1/12, and subtracting a constant does not change variance:</p>
        <MathBlock math={String.raw`\operatorname{var}\bigl(\bar X_n - \tfrac12\bigr) = \operatorname{var}(\bar X_n) = \frac{1/12}{n} = \frac{1}{12n}.`} />
        <p className="text-sm mb-2"><strong>Step 4 — Risk.</strong> Variance plus bias squared:</p>
        <MathBlock math={String.raw`R\bigl(\bar X_n - \tfrac12\bigr) = \frac{1}{12n} + 0^2 = \frac{1}{12n} \;\overset{n=4}{=}\; \frac{1}{48} \approx 0.0208 .`} />
        <p className="text-sm mb-2"><strong>Step 5 — The estimate.</strong> The data sum to 2.3 + 2.9 + 2.6 + 2.4 = 10.2, so</p>
        <MathBlock math={String.raw`\bar X_4 = \frac{10.2}{4} = 2.55, \qquad \hat a = 2.55 - 0.5 = 2.05 .`} />
        <p className="text-sm mt-3 text-indigo-700 dark:text-indigo-300">
          <strong>Takeaway:</strong> the typical error is about <MathBlock math={String.raw`\sqrt{1/48} \approx 0.14`} inline />, so â = 2.05 should be read as "a is roughly 2.05 ± 0.14".
          The risk 1/(12n) does not depend on a at all, and it goes to 0, so the estimator is consistent.
        </p>
      </div>

      <h3>Explore: who has the smallest risk?</h3>
      <p>
        Bias and variance can trade off against each other. Besides the four estimators above, the widget includes a <em>shrunk</em> estimator{' '}
        <MathBlock math={String.raw`\tilde p_n = \frac{n\bar X_n + 1}{n + 2}`} inline />, which pulls <MathBlock math={String.raw`\bar X_n`} inline /> slightly towards 1/2. A short computation gives
      </p>
      <MathBlock math={String.raw`\operatorname{bias}(\tilde p_n) = \frac{np + 1}{n+2} - p = \frac{1 - 2p}{n+2}, \qquad \operatorname{var}(\tilde p_n) = \frac{n\,p(1-p)}{(n+2)^2}.`} />

      <EstimatorRiskWidget />

      <div className={indigoBox}>
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example 2: Comparing estimators at p = 0.3, n = 10</p>
        <p className="text-sm mb-2"><strong>Given:</strong> p = 0.3, so p(1 − p) = 0.21 and p² = 0.09; n = 10.</p>
        <p className="text-sm mb-2"><strong>Step 1 — Sample mean:</strong> unbiased, so</p>
        <MathBlock math={String.raw`R(\bar X_{10}) = \frac{0.21}{10} = 0.0210 .`} />
        <p className="text-sm mb-2"><strong>Step 2 — First observation only:</strong></p>
        <MathBlock math={String.raw`R(X_1) = 0.21 .`} />
        <p className="text-sm mb-2"><strong>Step 3 — Indicator estimator:</strong> bias = 0.09 − 0.3 = −0.21, variance = 0.09 × 0.91 = 0.0819:</p>
        <MathBlock math={String.raw`R = 0.0819 + (-0.21)^2 = 0.0819 + 0.0441 = 0.1260 .`} />
        <p className="text-sm mb-2"><strong>Step 4 — Shrunk estimator:</strong> bias = (1 − 0.6)/12 = 0.4/12 ≈ 0.0333, variance = 10 × 0.21/144 = 2.1/144 ≈ 0.01458:</p>
        <MathBlock math={String.raw`R(\tilde p_{10}) \approx 0.01458 + 0.0333^2 \approx 0.01458 + 0.00111 = 0.01569 .`} />
        <p className="text-sm mt-3 text-indigo-700 dark:text-indigo-300">
          <strong>Takeaway:</strong> the <em>biased</em> shrunk estimator beats the unbiased sample mean here (0.0157 &lt; 0.0210): accepting a little bias bought a bigger cut in variance.
          But redo it at p = 0.05: R(X̄₁₀) = 0.0475/10 = 0.00475, while the shrunk estimator's bias² alone is (0.9/12)² ≈ 0.0056. Risk is a function of the unknown θ, so
          one estimator rarely wins everywhere.
        </p>
      </div>

      <ExpandableReading title="Common pitfalls with bias and risk">
        <ul className="list-disc list-inside space-y-2">
          <li><strong>"Unbiased means good."</strong> X₁ is unbiased and useless. Always look at the variance (or the risk) too.</li>
          <li><strong>"Biased means bad."</strong> The shrunk estimator above is biased and can have lower risk. A sufficient condition for (weak) consistency is that bias and variance both vanish as n → ∞, so a bias that vanishes is no obstacle.</li>
          <li><strong>Forgetting to square the bias.</strong> Risk = var + bias², not var + bias. A bias of 1/n contributes only 1/n² to the risk.</li>
          <li><strong>Treating risk as a single number.</strong> R depends on θ. Comparing estimators means comparing two functions of θ, and their curves can cross.</li>
        </ul>
      </ExpandableReading>

      {/* ── Decision Scenario ── */}
      <DecisionScenario
        scenario="A product team runs a small pilot with n = 8 users to estimate p, the fraction who will adopt a new feature. Past launches suggest p is usually somewhere between 0.3 and 0.7. An analyst proposes reporting (number of adopters + 1)/(n + 2) instead of the raw proportion X̄ₙ, and a colleague objects: 'That estimator is biased, so we can't use it.' What is the best response?"
        options={[
          {
            label: 'Compare quadratic risks over the plausible range of p: the shrunk estimator trades a small bias for lower variance and may well have lower risk there.',
            feedback:
              'Exactly. Risk = variance + bias². With n = 8 the bias (1 − 2p)/10 is at most 0.04 in absolute value on [0.3, 0.7], while the variance drops from p(1−p)/8 to 8p(1−p)/100. Over that range the shrunk estimator has smaller risk, and both estimators are consistent as n grows.',
            isCorrect: true,
          },
          {
            label: 'Agree with the colleague: only unbiased estimators should be reported.',
            feedback:
              'It is a natural instinct — "unbiased" sounds like "correct". But unbiasedness alone says nothing about how far a single estimate typically lands from p; X₁ is unbiased too. The quadratic risk is the fairer yardstick, and here it favours the shrunk estimator for p in the plausible range.',
            isCorrect: false,
          },
          {
            label: 'Use the shrunk estimator for every possible p, because a smaller variance always means a smaller error.',
            feedback:
              'Close, but this overshoots. Smaller variance helps only if the extra bias² does not outweigh it. Near p = 0 or p = 1 the bias (1 − 2p)/(n + 2) is largest and the raw proportion wins. The comparison depends on where p plausibly lies.',
            isCorrect: false,
          },
        ]}
      />

      <KeyTakeaways
        items={[
          'A statistical model (E, (P_θ)_θ∈Θ) is a menu of candidate distributions; the sample space E must contain all possible values and must not depend on θ.',
          'Classify models by the dimension of Θ: finite (parametric), infinite (nonparametric), or a finite part of interest plus an infinite nuisance part (semiparametric).',
          'Check identifiability first: if two values of θ give the same P_θ, no estimator can be consistent — re-parametrize (e.g. to μ/σ) or change the experiment.',
          'An estimator is a statistic that does not use θ; judge it by consistency, asymptotic normality, bias, variance and above all quadratic risk = variance + bias².',
          'Biased estimators can beat unbiased ones in risk, and risk depends on the unknown θ, so compare risk curves rather than single labels.',
          'Asymptotic normality, √n(θ̂ₙ − θ) → N(0, σ²), is the bridge to Chapter 3, where it becomes confidence intervals.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>
          Write a statistical model for n i.i.d. observations from an exponential distribution with unknown rate λ &gt; 0. Is it parametric? Is λ identifiable?
        </li>
        <li>
          Why is <MathBlock math={String.raw`([0,a], (\mathcal U([0,a]))_{a>0})`} inline /> not a valid statistical model, while{' '}
          <MathBlock math={String.raw`(\mathbb R_+, (\mathcal U([0,a]))_{a>0})`} inline /> is?
        </li>
        <li>
          Let <MathBlock math={String.raw`Y_i \sim \mathcal N(\mu, 1)`} inline /> be unobserved and observe <MathBlock math={String.raw`X_i = |Y_i|`} inline />. Is μ identifiable on
          Θ = ℝ? What about on Θ = [0, ∞)?
        </li>
        <li>
          For <MathBlock math={String.raw`X_1,\dots,X_n \overset{iid}{\sim}\mathrm{Ber}(p)`} inline />, compute the quadratic risk of <MathBlock math={String.raw`(X_1 + X_2)/2`} inline />{' '}
          and of the indicator estimator <MathBlock math={String.raw`\mathbb 1(X_1 = 1, X_2 = 1)`} inline />. Which is consistent?
        </li>
        <li>
          For a sample from <MathBlock math={String.raw`\mathcal U([a, a+1])`} inline />, propose an estimator of a based on <MathBlock math={String.raw`\min_i X_i`} inline />. Is it a valid
          estimator? Without computing, would you expect it to be biased?
        </li>
        <li>
          Show that if <MathBlock math={String.raw`\operatorname{bias}(\hat\theta_n) \to 0`} inline /> and <MathBlock math={String.raw`\operatorname{var}(\hat\theta_n) \to 0`} inline />,
          then <MathBlock math={String.raw`\hat\theta_n`} inline /> is weakly consistent.
        </li>
      </ol>

      <QuizSection chapterId="ch2" />
    </ChapterLayout>
  )
}
