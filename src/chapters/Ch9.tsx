import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { BetaBinomialWidget } from '../components/widgets/BetaBinomialWidget'
import { chapters } from '../data/chapters'

const meta = chapters[8]

const blueBox = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 text-blue-800 dark:text-blue-200'
const greenBox = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-green-800 dark:text-green-200'
const amberBox = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-amber-800 dark:text-amber-200'
const indigoBox = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'
const indigoTitle = 'font-semibold text-indigo-800 dark:text-indigo-200 mb-3'

export default function Ch9() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Lectures 17–18`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Contrast the frequentist view (fixed unknown θ*) with the Bayesian view (a belief about θ, modelled as if θ were random)</li>
          <li>Write down a prior, a likelihood and the resulting posterior using Bayes’ formula</li>
          <li>Use the Beta–Bernoulli conjugacy to update a prior by hand</li>
          <li>Explain non-informative and improper priors, and compute Jeffreys prior from the Fisher information</li>
          <li>Build a Bayesian confidence region and explain why it is not the same notion as a confidence interval</li>
          <li>Compute the posterior mean and the MAP estimator, and relate them to the MLE</li>
        </ul>
      </div>

      {/* ══════════════ SECTION 1 ══════════════ */}
      <h2>From Frequentist to Bayesian</h2>

      <p>
        Everything we have done so far follows the <ConceptLink conceptId="frequentist-approach">frequentist approach</ConceptLink>.
        Recall its ingredients. We assume a <ConceptLink conceptId="statistical-model">statistical model</ConceptLink>{' '}
        <MathBlock inline math={String.raw`(E, \{\mathbb P_\theta\}_{\theta\in\Theta})`} />, and we assume the data{' '}
        <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> were drawn i.i.d. from <MathBlock inline math={String.raw`\mathbb P_{\theta^*}`} /> for
        some unknown but <strong>fixed</strong> <MathBlock inline math={String.raw`\theta^*`} />. When we computed the{' '}
        <ConceptLink conceptId="maximum-likelihood-estimator">MLE</ConceptLink>, we looked at every <MathBlock inline math={String.raw`\theta\in\Theta`} />{' '}
        on an equal footing: before seeing the data, we did not prefer one value over another.
      </p>

      <p>
        The meaning of a frequentist <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink> makes this explicit. The
        interval is random and θ* is fixed; “95%” describes how often the procedure would cover θ* if we repeated the whole experiment many
        times. It says nothing about how plausible various values of θ are <em>given the data we actually have</em>.
      </p>

      <p>
        The <ConceptLink conceptId="bayesian-approach">Bayesian approach</ConceptLink> starts from a different observation: in many practical
        contexts we already have a <strong>prior belief</strong> about θ*. Using the data, we want to <em>update</em> that belief and turn it into
        a <strong>posterior belief</strong>. In a sense, Bayesian inference amounts to taking the{' '}
        <ConceptLink conceptId="likelihood">likelihood</ConceptLink> <MathBlock inline math={String.raw`L_n(\theta)`} /> and weighting it by prior
        knowledge about what θ might be.
      </p>

      <div className={blueBox}>
        <p>
          New vocabulary for this chapter: prior and posterior distributions, Bayes’ formula, improper and non-informative priors, Bayesian
          estimation (posterior mean and maximum a posteriori), and Bayesian confidence regions.
        </p>
      </div>

      {/* ══════════════ SECTION 2 ══════════════ */}
      <h2>The Kiss Example Revisited: A Prior on p</h2>

      <p>
        Let <MathBlock inline math="p" /> be the proportion of couples that turn their head to the right when kissing, and let{' '}
        <MathBlock inline math={String.raw`X_1,\dots,X_n \overset{\text{i.i.d.}}{\sim} \mathrm{Ber}(p)`} />. In the frequentist approach we estimated
        p with the MLE <MathBlock inline math={String.raw`\bar X_n`} />, built confidence intervals for it, and tested hypotheses such as{' '}
        <MathBlock inline math={String.raw`H_0: p = 0.5`} /> vs <MathBlock inline math={String.raw`H_1: p \ne 0.5`} />.
      </p>

      <p>
        But before analyzing any data, most of us would guess that p is <em>likely to be close to ½</em>. Our prior belief can even be
        quantified: “I am 90% sure that p is between 0.4 and 0.6, 95% sure that it is between 0.3 and 0.8,” and so on. A collection of statements
        like that is exactly what a probability distribution describes. So we model our belief with a distribution for p,{' '}
        <strong>as if p were random</strong>.
      </p>

      <div className={amberBox}>
        <p>
          In reality the true parameter is <strong>not</strong> random — there is one actual proportion of right-turning couples. The Bayesian
          approach is a way of modelling our <em>belief</em> about the parameter by acting <em>as if</em> it were random.
        </p>
      </div>

      <p>
        A convenient family for a quantity in [0, 1] is the <ConceptLink conceptId="beta-distribution">Beta distribution</ConceptLink>.
        We write <MathBlock inline math={String.raw`p \sim \mathrm{Beta}(a, b)`} />, with density
      </p>

      <MathBlock math={String.raw`f(x) = \frac{1}{K}\, x^{a-1}(1-x)^{b-1}\,\mathbb 1\big(x \in [0,1]\big), \qquad K = \int_0^1 t^{a-1}(1-t)^{b-1}\,dt.`} />

      <p>
        In words: the shape is driven by <MathBlock inline math={String.raw`x^{a-1}(1-x)^{b-1}`} />, and <MathBlock inline math="K" /> is just the number
        that makes the total area equal to 1. Taking <MathBlock inline math="a = b" /> centres the distribution at ½; making a = b large
        concentrates it tightly around ½. This distribution, chosen before seeing the data, is called the{' '}
        <ConceptLink conceptId="prior-distribution">prior distribution</ConceptLink>.
      </p>

      <p>
        Next we describe the experiment <em>conditionally on p</em>: given p, the <MathBlock inline math={String.raw`X_i`} /> are i.i.d. Bernoulli(p).
        After observing <MathBlock inline math={String.raw`X_1,\dots,X_n`} />, we update our belief about p by taking its distribution{' '}
        <em>conditionally on the data</em>. That conditional distribution is the{' '}
        <ConceptLink conceptId="posterior-distribution">posterior distribution</ConceptLink>. With a Beta(a, a) prior it turns out to be
      </p>

      <MathBlock math={String.raw`\mathrm{Beta}\Big(a + \sum_{i=1}^n X_i,\; a + n - \sum_{i=1}^n X_i\Big).`} />

      <p>
        We will derive this in a moment. Notice already how natural it is: the first parameter grows with the number of right-turners, the second
        with the number of left-turners.
      </p>

      <h3>A second example: clinical trials</h3>
      <p>
        Recall the clinical trial in which a pharmaceutical company tests whether a drug lowers LDL (“bad cholesterol”) among patients with LDL
        above 200 mg/dL. One group receives the drug (test group), another a placebo (control group). Let{' '}
        <MathBlock inline math={String.raw`\Delta_{\mathrm d} > 0`} /> be the expected decrease of LDL (in mg/dL) for a patient on the drug and{' '}
        <MathBlock inline math={String.raw`\Delta_{\mathrm c} > 0`} /> the expected decrease on the placebo. The quantity of interest is
      </p>
      <MathBlock math={String.raw`\theta := \Delta_{\mathrm d} - \Delta_{\mathrm c}.`} />
      <p>
        Doctors rarely approach such a trial with no opinion about θ. Their prior belief might be expressed as{' '}
        <MathBlock inline math={String.raw`\theta \sim \mathrm{Unif}([100, 200])`} />, or an exponential prior with mean 100 (rate 1/100), or{' '}
        <MathBlock inline math={String.raw`\theta \sim \mathcal N(100, 300)`} />, and so on. Each choice encodes a different belief, and — as we will
        see — leads to a different posterior.
      </p>

      {/* ══════════════ SECTION 3 ══════════════ */}
      <h2>Prior, Posterior and Bayes’ Formula</h2>

      <p>Let us now set up the general framework.</p>
      <ul className="list-disc list-inside space-y-2">
        <li>
          Consider a probability distribution on the <ConceptLink conceptId="parameter-space">parameter space</ConceptLink> Θ with some pdf{' '}
          <MathBlock inline math={String.raw`\pi(\cdot)`} />: the <strong>prior distribution</strong>.
        </li>
        <li>Let <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> be a sample of n random variables.</li>
        <li>
          Denote by <MathBlock inline math={String.raw`L_n(\cdot \mid \theta)`} /> the joint pdf of <MathBlock inline math={String.raw`X_1,\dots,X_n`} />{' '}
          conditionally on θ, where <MathBlock inline math={String.raw`\theta\sim\pi`} />.
        </li>
        <li>
          The conditional distribution of θ given <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> is the <strong>posterior distribution</strong>;
          we denote its pdf by <MathBlock inline math={String.raw`\pi(\cdot \mid X_1,\dots,X_n)`} />.
        </li>
      </ul>

      <div className={greenBox}>
        <p>
          Remark: <MathBlock inline math={String.raw`L_n(X_1,\dots,X_n \mid \theta)`} />, viewed as a function of θ, is exactly the likelihood we
          used in the frequentist approach. The only new object is the prior π.
        </p>
      </div>

      <p>
        How do we get from the prior to the posterior? By <ConceptLink conceptId="bayes-formula">Bayes’ formula</ConceptLink>:
      </p>

      <MathBlock math={String.raw`\pi(\theta \mid X_1,\dots,X_n) \;\propto\; \pi(\theta)\, L_n(X_1,\dots,X_n \mid \theta), \qquad \forall\, \theta\in\Theta.`} />

      <p>
        Read it as <strong>posterior ∝ prior × likelihood</strong>. The symbol ∝ means “proportional, up to a constant that does not depend on θ.”
        That constant is whatever makes the posterior integrate to 1:
      </p>

      <MathBlock math={String.raw`\pi(\theta \mid X_1,\dots,X_n) = \frac{\pi(\theta)\, L_n(X_1,\dots,X_n \mid \theta)}{\displaystyle\int_\Theta \pi(t)\, L_n(X_1,\dots,X_n \mid t)\, dt}, \qquad \forall\, \theta\in\Theta.`} />

      <p>
        The denominator is the marginal density of the data; once the data are observed it is just a number. That is why we can usually ignore it:
        multiply prior by likelihood, keep only the factors involving θ, and recognise a known density.
      </p>

      <ExpandableReading title="Where does Bayes’ formula come from?">
        <p>
          Treat <MathBlock inline math={String.raw`(\theta, X_1,\dots,X_n)`} /> as a pair of random objects. Their joint density is “density of θ” ×
          “density of the data given θ” = <MathBlock inline math={String.raw`\pi(\theta) L_n(X_1,\dots,X_n\mid\theta)`} />. The conditional density of θ
          given the data is the joint density divided by the marginal density of the data, and that marginal is obtained by integrating θ out:
        </p>
        <MathBlock math={String.raw`m(X_1,\dots,X_n) = \int_\Theta \pi(t) L_n(X_1,\dots,X_n\mid t)\,dt.`} />
        <p>
          Dividing gives the normalized formula. This is the same Bayes rule as <MathBlock inline math={String.raw`P(A\mid B) = P(A)P(B\mid A)/P(B)`} />{' '}
          for events, with sums replaced by integrals.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 4 ══════════════ */}
      <h2>Conjugate Priors: Bernoulli Data with a Beta Prior</h2>

      <p>Let us carry out the computation promised in the kiss example. Take <MathBlock inline math={String.raw`p\sim\mathrm{Beta}(a,a)`} />:</p>
      <MathBlock math={String.raw`\pi(p) \propto p^{a-1}(1-p)^{a-1}, \qquad p\in(0,1).`} />
      <p>Given p, <MathBlock inline math={String.raw`X_1,\dots,X_n \overset{\text{i.i.d.}}{\sim}\mathrm{Ber}(p)`} />, so the likelihood is</p>
      <MathBlock math={String.raw`L_n(X_1,\dots,X_n \mid p) = p^{\sum_{i=1}^n X_i}(1-p)^{\,n-\sum_{i=1}^n X_i}.`} />
      <p>Multiplying, the exponents simply add:</p>
      <MathBlock math={String.raw`\pi(p \mid X_1,\dots,X_n) \propto p^{\,a-1+\sum_{i=1}^n X_i}\,(1-p)^{\,a-1+n-\sum_{i=1}^n X_i}.`} />
      <p>
        We recognise the kernel of a Beta density, so the posterior distribution is
      </p>
      <MathBlock math={String.raw`\mathrm{Beta}\Big(a + \sum_{i=1}^n X_i,\; a + n - \sum_{i=1}^n X_i\Big).`} />

      <p>
        The prior was a Beta and the posterior is again a Beta — only the parameters changed. When a family of priors has this property for a
        given model, it is called a <ConceptLink conceptId="conjugate-prior">conjugate prior</ConceptLink>. The same computation with a general
        Beta(a, b) prior gives <MathBlock inline math={String.raw`\mathrm{Beta}(a + \sum X_i,\; b + n - \sum X_i)`} />: add the successes to a and the
        failures to b. This also suggests reading a and b as <em>pseudo-counts</em>: a Beta(a, b) prior behaves like having already seen a
        successes and b failures.
      </p>

      <div className={indigoBox}>
        <p className={indigoTitle}>Worked Example: Updating a Beta Prior</p>
        <p>
          We observe n = 10 kissing couples and 7 turn right, so <MathBlock inline math={String.raw`\sum X_i = 7`} /> and{' '}
          <MathBlock inline math={String.raw`n - \sum X_i = 3`} />. Compare three priors.
        </p>
        <p className="mt-3"><strong>Prior Beta(1, 1) (uniform):</strong></p>
        <MathBlock math={String.raw`\text{posterior} = \mathrm{Beta}(1+7,\; 1+3) = \mathrm{Beta}(8, 4),\qquad \text{mean} = \frac{8}{8+4} = \frac{8}{12} \approx 0.667.`} />
        <p><strong>Prior Beta(2, 2) (mild belief in ½):</strong></p>
        <MathBlock math={String.raw`\text{posterior} = \mathrm{Beta}(2+7,\; 2+3) = \mathrm{Beta}(9, 5),\qquad \text{mean} = \frac{9}{14} \approx 0.643.`} />
        <p><strong>Prior Beta(20, 20) (strong belief in ½):</strong></p>
        <MathBlock math={String.raw`\text{posterior} = \mathrm{Beta}(20+7,\; 20+3) = \mathrm{Beta}(27, 23),\qquad \text{mean} = \frac{27}{50} = 0.54.`} />
        <p className="mt-2 text-sm">
          The MLE is <MathBlock inline math={String.raw`\bar X_n = 7/10 = 0.7`} />. A weak prior barely moves the estimate; the strong prior, worth
          40 pseudo-observations, outweighs our 10 real ones and pulls the posterior mean most of the way to ½. Takeaway: the prior matters a lot
          when n is small compared to a + b.
        </p>
      </div>

      <BetaBinomialWidget />

      <p>
        Try the widget with the actual kiss data from the first chapter (80 right-turners out of n = 124). With a uniform prior the posterior is
        Beta(81, 45), with mean 81/126 ≈ 0.643, very close to the MLE 80/124 ≈ 0.645. Even Beta(20, 20) only pulls the mean down to
        100/164 ≈ 0.610: with enough data, reasonable priors end up telling similar stories.
      </p>

      {/* ══════════════ SECTION 5 ══════════════ */}
      <h2>Non-informative and Improper Priors</h2>

      <p>
        What if we have <em>no</em> prior information about the parameter? We can still use the Bayesian machinery, but we must pick some π. A
        good candidate is the constant density
      </p>
      <MathBlock math={String.raw`\pi(\theta) \propto 1 \quad\text{on } \Theta.`} />
      <p>
        This is the prototypical <ConceptLink conceptId="non-informative-prior">non-informative prior</ConceptLink>: it does not favour any value.
        If Θ is bounded, it is simply the <strong>uniform</strong> prior on Θ. If Θ is unbounded (say <MathBlock inline math={String.raw`\Theta=\mathbb R`} />),
        a constant does not integrate to a finite number, so it does <strong>not</strong> define a proper pdf.
      </p>

      <p>
        We allow it anyway. An <ConceptLink conceptId="improper-prior">improper prior</ConceptLink> on Θ is a measurable, nonnegative function{' '}
        <MathBlock inline math={String.raw`\pi(\cdot)`} /> defined on Θ that is not integrable:
      </p>
      <MathBlock math={String.raw`\pi \text{ is improper} \iff \int_\Theta \pi(\theta)\,d\theta = \infty.`} />
      <p>
        In general one can still define a posterior from an improper prior using Bayes’ formula — as long as prior × likelihood is integrable, so
        that the normalizing denominator is finite.
      </p>

      <h3>Two examples</h3>
      <p>
        <strong>Uniform prior, Bernoulli data.</strong> If <MathBlock inline math={String.raw`p\sim\mathcal U(0,1)`} /> and, given p,{' '}
        <MathBlock inline math={String.raw`X_i \overset{\text{i.i.d.}}{\sim}\mathrm{Ber}(p)`} />, then
      </p>
      <MathBlock math={String.raw`\pi(p\mid X_1,\dots,X_n) \propto p^{\sum_{i=1}^n X_i}(1-p)^{\,n-\sum_{i=1}^n X_i} = L_n(X_1,\dots,X_n\mid p),`} />
      <p>
        so the posterior is just the normalized likelihood: <MathBlock inline math={String.raw`\mathrm{Beta}\big(1+\sum X_i,\; 1+n-\sum X_i\big)`} />. (This is
        the a = 1 case of the conjugate computation, since <MathBlock inline math={String.raw`\mathcal U(0,1) = \mathrm{Beta}(1,1)`} />.)
      </p>

      <p>
        <strong>Flat prior on ℝ, Gaussian data.</strong> If <MathBlock inline math={String.raw`\pi(\theta)=1`} /> for all{' '}
        <MathBlock inline math={String.raw`\theta\in\mathbb R`} /> (improper) and, given θ,{' '}
        <MathBlock inline math={String.raw`X_1,\dots,X_n \overset{\text{i.i.d.}}{\sim}\mathcal N(\theta,1)`} />, then
      </p>
      <MathBlock math={String.raw`\pi(\theta\mid X_1,\dots,X_n) \propto \exp\Big(-\frac12\sum_{i=1}^n (X_i-\theta)^2\Big),`} />
      <p>i.e. the posterior distribution is</p>
      <MathBlock math={String.raw`\mathcal N\Big(\bar X_n,\; \frac1n\Big).`} />
      <p>
        The prior was not a probability distribution, yet the posterior is a perfectly good Gaussian. The data “fixed” the impropriety.
      </p>

      <ExpandableReading title="Completing the square: why the posterior is N(X̄ₙ, 1/n)">
        <p>Expand the sum around the sample mean:</p>
        <MathBlock math={String.raw`\sum_{i=1}^n (X_i-\theta)^2 = \sum_{i=1}^n (X_i-\bar X_n)^2 + n(\bar X_n-\theta)^2.`} />
        <p>
          The cross term vanishes because <MathBlock inline math={String.raw`\sum (X_i-\bar X_n)=0`} />. The first sum does not involve θ, so it is
          absorbed into the proportionality constant:
        </p>
        <MathBlock math={String.raw`\pi(\theta\mid X_1,\dots,X_n) \propto \exp\Big(-\frac{n}{2}(\theta-\bar X_n)^2\Big) = \exp\Big(-\frac{(\theta-\bar X_n)^2}{2\cdot(1/n)}\Big).`} />
        <p>
          This is the kernel of a Gaussian with mean <MathBlock inline math={String.raw`\bar X_n`} /> and variance 1/n, and it integrates to a finite
          value — so the improper prior produced a proper posterior.
        </p>
      </ExpandableReading>

      <div className={amberBox}>
        <p>
          Pitfall: an improper prior does not always yield a proper posterior. Before using one, check that{' '}
          <MathBlock inline math={String.raw`\int_\Theta \pi(\theta)L_n(X_1,\dots,X_n\mid\theta)\,d\theta < \infty`} />. Also, “flat” is not as innocent as
          it looks: a prior that is flat in p is not flat in, say, <MathBlock inline math={String.raw`\log(p/(1-p))`} />. Which parametrization deserves
          to be flat? Jeffreys’ answer follows.
        </p>
      </div>

      {/* ══════════════ SECTION 6 ══════════════ */}
      <h2>Jeffreys Prior</h2>

      <p>The <ConceptLink conceptId="jeffreys-prior">Jeffreys prior</ConceptLink> is defined by</p>
      <MathBlock math={String.raw`\pi_J(\theta) \propto \sqrt{\det I(\theta)},`} />
      <p>
        where <MathBlock inline math={String.raw`I(\theta)`} /> is the <ConceptLink conceptId="fisher-information">Fisher information</ConceptLink> matrix of
        the statistical model associated with <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> in the frequentist approach (provided it exists).
        Intuitively, it puts more prior weight where the data are more informative about θ — where small changes of θ produce distinguishable
        distributions.
      </p>

      <h3>Back to our examples</h3>
      <ul className="list-disc list-inside space-y-2">
        <li>
          <strong>Bernoulli experiment:</strong> <MathBlock inline math={String.raw`I(p) = \frac{1}{p(1-p)}`} />, so
          <MathBlock math={String.raw`\pi_J(p) \propto \frac{1}{\sqrt{p(1-p)}} = p^{1/2 - 1}(1-p)^{1/2-1},\quad p\in(0,1).`} />
          The prior is <MathBlock inline math={String.raw`\mathrm{Beta}(\tfrac12,\tfrac12)`} /> — a proper, U-shaped prior that puts extra weight near 0 and 1.
        </li>
        <li>
          <strong>Gaussian experiment:</strong> for <MathBlock inline math={String.raw`\mathcal N(\theta,1)`} />, <MathBlock inline math={String.raw`I(\theta)=1`} />, so{' '}
          <MathBlock inline math={String.raw`\pi_J(\theta)\propto 1`} /> on <MathBlock inline math={String.raw`\mathbb R`} /> — an <strong>improper</strong> prior.
          Here Jeffreys’ rule recovers the flat prior we used above.
        </li>
      </ul>

      <h3>Reparametrization invariance</h3>
      <p>
        Jeffreys prior satisfies a <strong>reparametrization invariance principle</strong>. If η is a reparametrization of θ — that is,{' '}
        <MathBlock inline math={String.raw`\eta=\phi(\theta)`} /> for some one-to-one map φ — then the pdf <MathBlock inline math={String.raw`\tilde\pi(\cdot)`} /> of
        η induced by <MathBlock inline math={String.raw`\pi_J`} /> satisfies
      </p>
      <MathBlock math={String.raw`\tilde\pi(\eta) \propto \sqrt{\det \tilde I(\eta)},`} />
      <p>
        where <MathBlock inline math={String.raw`\tilde I(\eta)`} /> is the Fisher information of the model parametrized by η instead of θ. In plain
        English: it does not matter whether you apply Jeffreys’ recipe to θ and then change variables, or change variables first and then apply
        the recipe — you get the same prior. The uniform prior does <em>not</em> have this property.
      </p>

      <ExpandableReading title="Proof sketch of the invariance (one dimension)">
        <p>
          Let <MathBlock inline math={String.raw`\theta = \phi^{-1}(\eta)`} />. By the chain rule the score in η is the score in θ times{' '}
          <MathBlock inline math={String.raw`d\theta/d\eta`} />, so the Fisher information transforms as
        </p>
        <MathBlock math={String.raw`\tilde I(\eta) = I(\theta)\Big(\frac{d\theta}{d\eta}\Big)^2.`} />
        <p>On the other hand, the change-of-variables formula for densities gives</p>
        <MathBlock math={String.raw`\tilde\pi(\eta) = \pi_J(\theta)\,\Big|\frac{d\theta}{d\eta}\Big| \propto \sqrt{I(\theta)}\,\Big|\frac{d\theta}{d\eta}\Big| = \sqrt{\tilde I(\eta)}.`} />
        <p>
          The two routes agree. In several dimensions the same argument works with the Jacobian matrix J:{' '}
          <MathBlock inline math={String.raw`\tilde I = J^\top I J`} /> and <MathBlock inline math={String.raw`\sqrt{\det \tilde I} = \sqrt{\det I}\,|\det J|`} />.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 7 ══════════════ */}
      <h2>Bayesian Confidence Regions</h2>

      <p>
        The posterior distribution is a full description of our updated belief, so it is natural to summarize it with a set of plausible values.
        For <MathBlock inline math={String.raw`\alpha\in(0,1)`} />, a <ConceptLink conceptId="bayesian-confidence-region">Bayesian confidence region</ConceptLink>{' '}
        with level α is a random subset <MathBlock inline math={String.raw`\mathcal R`} /> of the parameter space Θ, which depends on the sample{' '}
        <MathBlock inline math={String.raw`X_1,\dots,X_n`} />, such that
      </p>
      <MathBlock math={String.raw`\mathbb P\big[\theta\in\mathcal R \mid X_1,\dots,X_n\big] = 1-\alpha.`} />
      <p>
        The probability here is taken with respect to the posterior: given what we observed, θ lies in <MathBlock inline math={String.raw`\mathcal R`} /> with
        probability 1 − α. Two remarks from the slides deserve emphasis:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li><MathBlock inline math={String.raw`\mathcal R`} /> depends on the prior <MathBlock inline math={String.raw`\pi(\cdot)`} />: change the prior and the region changes.</li>
        <li>“Bayesian confidence region” and “confidence interval” are two <strong>distinct</strong> notions.</li>
      </ul>
      <p>
        Such regions are not unique. A common one-dimensional choice is the <em>equal-tailed</em> interval between the α/2 and 1 − α/2 posterior
        quantiles — this is what the widget above shades. (Bayesians often call these sets <em>credible intervals</em>.)
      </p>

      <div className={indigoBox}>
        <p className={indigoTitle}>Worked Example: A Bayesian Region for a Gaussian Mean</p>
        <p>
          Given θ, we observe four i.i.d. draws from <MathBlock inline math={String.raw`\mathcal N(\theta,1)`} />: 1.2, 0.8, 1.6, 0.4. We use the flat (Jeffreys)
          prior <MathBlock inline math={String.raw`\pi(\theta)=1`} /> and take α = 0.05.
        </p>
        <p className="mt-2"><strong>Step 1 — Sample mean:</strong></p>
        <MathBlock math={String.raw`\bar X_4 = \frac{1.2+0.8+1.6+0.4}{4} = \frac{4.0}{4} = 1.0.`} />
        <p><strong>Step 2 — Posterior:</strong></p>
        <MathBlock math={String.raw`\theta\mid X_{1:4} \sim \mathcal N\big(1.0,\; \tfrac14\big),\qquad \text{posterior s.d.} = \sqrt{1/4} = 0.5.`} />
        <p><strong>Step 3 — Equal-tailed region</strong> (Gaussian quantile <MathBlock inline math={String.raw`q_{0.025}\approx 1.96`} />):</p>
        <MathBlock math={String.raw`\mathcal R = [\,1.0 - 1.96\times 0.5,\; 1.0 + 1.96\times 0.5\,] = [\,0.02,\; 1.98\,].`} />
        <p className="mt-2 text-sm">
          Given these four observations, θ lies in [0.02, 1.98] with posterior probability 95%. Numerically this is the same as the frequentist 95%
          interval <MathBlock inline math={String.raw`\bar X_n \pm 1.96/\sqrt n`} />, but the statement is different: the frequentist interval promises 95%
          coverage over repeated samples with θ fixed, and says nothing about the probability that θ is in this particular interval. With a
          non-flat prior the two would not even coincide numerically.
        </p>
      </div>

      <DecisionScenario
        title="Reporting an interval to a doctor"
        scenario="In the LDL trial, a statistician used an informative prior θ ∼ N(100, 300) and reports a 95% Bayesian confidence region [92, 131] for θ = Δd − Δc. A doctor asks: 'So if we ran this trial again and again, 95% of such intervals would contain the true θ?' What is the best reply?"
        options={[
          {
            label: 'Yes — a 95% Bayesian region and a 95% confidence interval mean the same thing.',
            feedback: 'It is an easy slip to make, since both are written as "95% intervals". But the guarantees are different: the Bayesian region is a statement about θ given the data and the prior, not about repeated-sampling coverage. The slides insist these are two distinct notions.',
            isCorrect: false,
          },
          {
            label: 'Not exactly — it means that, given our prior and the observed data, θ lies in [92, 131] with posterior probability 95%.',
            feedback: 'Exactly. The Bayesian region answers the question most people actually want answered (how plausible values of θ are given these data), at the price of depending on the prior. Repeated-sampling coverage is a frequentist property and is not guaranteed by this construction.',
            isCorrect: true,
          },
          {
            label: 'No — the region is meaningless because θ is not really random.',
            feedback: 'You are right that the true θ is fixed, and it is good to keep that in mind! But the Bayesian approach deliberately models our belief as if θ were random; the region is a meaningful summary of that belief. It is not meaningless, it just answers a different question than a confidence interval.',
            isCorrect: false,
          },
        ]}
      />

      {/* ══════════════ SECTION 8 ══════════════ */}
      <h2>Bayesian Estimation: Posterior Mean and MAP</h2>

      <p>
        The Bayesian framework can also be used simply to <em>estimate</em> the true underlying parameter — that is, in a frequentist spirit. In
        this case the prior does not reflect a genuine belief: it is just an artificial tool used to define a new class of estimators. Concretely,
        we go back to the frequentist setting:
      </p>
      <ol className="list-decimal list-inside space-y-1">
        <li>The sample <MathBlock inline math={String.raw`X_1,\dots,X_n`} /> is associated with a statistical model <MathBlock inline math={String.raw`(E,(\mathbb P_\theta)_{\theta\in\Theta})`} />.</li>
        <li>Define a prior (that can be improper) with pdf π on the parameter space Θ.</li>
        <li>Compute the posterior pdf <MathBlock inline math={String.raw`\pi(\cdot\mid X_1,\dots,X_n)`} /> associated with π.</li>
        <li>Summarize the posterior by a single number.</li>
      </ol>

      <h3>The posterior mean (Bayes estimator)</h3>
      <MathBlock math={String.raw`\hat\theta^{(\pi)} = \int_\Theta \theta\,\pi(\theta\mid X_1,\dots,X_n)\,d\theta.`} />
      <p>
        This is the <ConceptLink conceptId="posterior-mean">posterior mean</ConceptLink>, the centre of mass of the posterior. It depends on the choice of
        the prior π, hence the superscript.
      </p>

      <h3>Maximum a posteriori (MAP)</h3>
      <p>
        Another popular choice is the point that maximizes the posterior density, provided it is unique. It is called the{' '}
        <ConceptLink conceptId="map-estimator">MAP</ConceptLink> (maximum a posteriori) estimator:
      </p>
      <MathBlock math={String.raw`\hat\theta^{\mathrm{MAP}} = \operatorname*{argmax}_{\theta\in\Theta}\pi(\theta\mid X_1,\dots,X_n) = \operatorname*{argmax}_{\theta\in\Theta} L_n(X_1,\dots,X_n\mid\theta)\,\pi(\theta).`} />
      <p>
        The second equality holds because the normalizing constant does not depend on θ, so it does not change where the maximum is. With a flat
        prior, the MAP is exactly the MLE; with a non-flat prior, taking logs shows that <MathBlock inline math={String.raw`\log\pi(\theta)`} /> acts as a
        penalty added to the log-likelihood.
      </p>

      <h3>Back to the examples</h3>
      <p>
        <strong>Kiss example with prior Beta(a, a), a &gt; 0.</strong> The posterior is{' '}
        <MathBlock inline math={String.raw`\mathrm{Beta}(a+\sum X_i,\; a+n-\sum X_i)`} />, and the mean of Beta(α, β) is α/(α + β), so
      </p>
      <MathBlock math={String.raw`\hat p^{(\pi)} = \frac{a + \sum_{i=1}^n X_i}{2a+n} = \frac{a/n + \bar X_n}{2a/n + 1}.`} />
      <p>In particular, for a = ½ (Jeffreys prior),</p>
      <MathBlock math={String.raw`\hat p^{(\pi_J)} = \frac{1/(2n) + \bar X_n}{1/n + 1}.`} />
      <p>
        The MAP, i.e. the mode of Beta(α, β) for α, β &gt; 1, is (α − 1)/(α + β − 2), which gives{' '}
        <MathBlock inline math={String.raw`\hat p^{\mathrm{MAP}} = (a - 1 + \sum X_i)/(2a - 2 + n)`} /> — equal to the MLE <MathBlock inline math={String.raw`\bar X_n`} /> when
        a = 1 (uniform prior).
      </p>
      <p>
        <strong>Gaussian example with Jeffreys prior.</strong> The posterior is <MathBlock inline math={String.raw`\mathcal N(\bar X_n, 1/n)`} />, so
        mean and mode coincide: <MathBlock inline math={String.raw`\hat\theta^{(\pi_J)} = \bar X_n`} />.
      </p>

      <div className={blueBox}>
        <p className="font-semibold mb-2">Back to our 7-out-of-10 data: three estimators side by side</p>
        <p>Reuse n = 10, <MathBlock inline math={String.raw`\sum X_i = 7`} />, so <MathBlock inline math={String.raw`\bar X_{10} = 0.7`} />.</p>
        <p className="mt-2"><strong>MLE:</strong> <MathBlock inline math={String.raw`\hat p = 0.7`} />.</p>
        <p className="mt-2"><strong>Posterior mean, Jeffreys prior (a = ½):</strong></p>
        <MathBlock math={String.raw`\hat p^{(\pi_J)} = \frac{\tfrac12 + 7}{1 + 10} = \frac{7.5}{11} \approx 0.682
          \quad\Big(\text{check: } \frac{1/20 + 0.7}{1/10 + 1} = \frac{0.75}{1.1} \approx 0.682\Big).`} />
        <p><strong>Posterior mean and MAP, prior Beta(2, 2):</strong> posterior Beta(9, 5), so</p>
        <MathBlock math={String.raw`\hat p^{(\pi)} = \frac{9}{14}\approx 0.643, \qquad \hat p^{\mathrm{MAP}} = \frac{9-1}{9+5-2} = \frac{8}{12}\approx 0.667.`} />
        <p className="mt-2 text-sm">
          All three Bayesian answers are shrunk from 0.7 towards ½, the centre of the prior, with the MAP shrinking less than the mean. Takeaway:
          the posterior mean behaves like the MLE computed on data augmented by a pseudo-successes and a pseudo-failures.
        </p>
      </div>

      <div className={greenBox}>
        <p>
          Key insight: in each of these examples the Bayes estimator is <ConceptLink conceptId="consistency">consistent</ConceptLink> and{' '}
          <ConceptLink conceptId="asymptotic-normality">asymptotically normal</ConceptLink>. Look at{' '}
          <MathBlock inline math={String.raw`(a/n + \bar X_n)/(2a/n + 1)`} />: as n → ∞ the terms a/n vanish and we are left with{' '}
          <MathBlock inline math={String.raw`\bar X_n`} />. In general, the asymptotic properties of the Bayes estimator do not depend on the choice of the
          prior — the data eventually swamp any reasonable prior. "Reasonable" matters: the result (the Bernstein–von Mises theorem)
          needs a regular model and a prior with a continuous, positive density around the true θ*. A prior that gives zero
          probability to a neighbourhood of θ* can never recover it, however much data arrive.
        </p>
      </div>

      <ExpandableReading title="Posterior mean as a weighted average of prior mean and MLE">
        <p>For a general Beta(a, b) prior with mean <MathBlock inline math={String.raw`\mu_0 = a/(a+b)`} />, write</p>
        <MathBlock math={String.raw`\hat p^{(\pi)} = \frac{a + \sum X_i}{a + b + n} = \underbrace{\frac{a+b}{a+b+n}}_{w}\,\mu_0 + \underbrace{\frac{n}{a+b+n}}_{1-w}\,\bar X_n.`} />
        <p>
          The weight on the prior, <MathBlock inline math={String.raw`w = (a+b)/(a+b+n)`} />, is the share of “pseudo-observations” in the total. It goes to 0
          as n grows — the clearest picture of why priors stop mattering asymptotically. In the worked example with Beta(20, 20) and n = 10,
          w = 40/50 = 0.8, so the estimate 0.8 × 0.5 + 0.2 × 0.7 = 0.54 sits close to the prior mean.
        </p>
      </ExpandableReading>

      <KeyTakeaways
        items={[
          'Frequentists treat θ* as fixed and unknown; Bayesians encode beliefs about θ with a prior π, acting as if θ were random.',
          'Bayes’ formula: posterior ∝ prior × likelihood. Multiply, keep the θ-dependent factors, and recognise a known density.',
          'Beta is conjugate for Bernoulli: Beta(a, b) → Beta(a + Σ Xᵢ, b + n − Σ Xᵢ); a and b act like pseudo-counts of successes and failures.',
          'Non-informative priors can be improper (π ≡ 1 on ℝ) as long as the posterior integrates; Jeffreys prior π_J ∝ √det I(θ) is the reparametrization-invariant choice (Beta(½, ½) for Bernoulli).',
          'A Bayesian confidence region satisfies P[θ ∈ R | data] = 1 − α; it depends on the prior and is not a confidence interval. Posterior mean and MAP are Bayesian point estimates whose asymptotics do not depend on the prior, provided the prior has a positive, continuous density near the true θ* and the model is regular.',
          'Next, we return to modelling how a response depends on covariates: linear regression, where the MAP view (log-prior as penalty) reappears as ridge regression.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>
          In the kiss example with prior Beta(3, 3), you observe 6 right-turners out of 8 couples. Give the posterior distribution, the posterior
          mean and the MAP. Compare both to the MLE.
        </li>
        <li>
          Show that if <MathBlock inline math={String.raw`X_1,\dots,X_n\mid\lambda \overset{\text{i.i.d.}}{\sim}\mathrm{Exp}(\lambda)`} /> and{' '}
          <MathBlock inline math={String.raw`\pi(\lambda)\propto\lambda^{\alpha-1}e^{-\beta\lambda}`} /> (a Gamma prior), the posterior is again Gamma. What are its
          parameters? Is this prior conjugate?
        </li>
        <li>
          Compute the Jeffreys prior for <MathBlock inline math={String.raw`X_i\overset{\text{i.i.d.}}{\sim}\mathrm{Poiss}(\lambda)`} /> (recall{' '}
          <MathBlock inline math={String.raw`I(\lambda) = 1/\lambda`} />). Is it proper? Is the resulting posterior proper once you have observed at least one data point?
        </li>
        <li>
          Explain in your own words why the flat prior on p is not the same as the flat prior on <MathBlock inline math={String.raw`\eta = \log(p/(1-p))`} />, and why
          Jeffreys prior avoids this problem.
        </li>
        <li>
          With the flat prior and Gaussian data N(θ, 1), the Bayesian 95% region and the frequentist 95% CI coincide. Construct a situation (choose
          a prior) in which they differ, and describe in which direction the Bayesian region moves.
        </li>
      </ol>

      <QuizSection chapterId="ch9" />

    </ChapterLayout>
  )
}
