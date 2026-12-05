import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { DistanceLikelihoodWidget } from '../components/widgets/DistanceLikelihoodWidget'
import { chapters } from '../data/chapters'

const meta = chapters[4]

export default function Ch5() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Lectures 8–9`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Define the total variation distance and compute it for discrete and continuous distributions</li>
          <li>Define the Kullback–Leibler divergence, list its properties, and explain why it is not a distance</li>
          <li>Derive the maximum likelihood principle by estimating KL(ℙθ*, ℙθ) with the law of large numbers</li>
          <li>Write down the likelihood for Bernoulli, Poisson, Gaussian, exponential and uniform models</li>
          <li>Test concavity in one and several dimensions using the second derivative and the Hessian matrix</li>
          <li>Compute the MLE in closed form for Bernoulli, Poisson and Gaussian samples</li>
          <li>Explain why the MLE is consistent and what role identifiability plays</li>
        </ul>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 1 — TOTAL VARIATION
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Measuring How Close Two Distributions Are</h2>

      <p>
        In the kiss example of Unit 2 we never had to think hard about <em>how</em> to estimate the parameter. The
        proportion p of couples who turn their heads to the right is the mean of a Bernoulli variable,
        p = 𝔼[X], so the natural <ConceptLink conceptId="estimator">estimator</ConceptLink> is the{' '}
        <ConceptLink conceptId="sample-mean">sample mean</ConceptLink> <MathBlock math={String.raw`\hat p=\bar X_n`} inline />.
        By the <ConceptLink conceptId="law-of-large-numbers">law of large numbers</ConceptLink>,{' '}
        <MathBlock math={String.raw`\bar X_n\to p`} inline />, so <MathBlock math={String.raw`\hat p\approx p`} inline /> for large n.
      </p>
      <p>
        But what if the parameter θ is <em>not</em> an expectation? What is the "right" estimator for the variance of a
        Gaussian, the rate of an exponential, or the upper end b of a uniform? This unit develops three generic recipes:
      </p>
      <ol className="list-decimal list-inside space-y-1">
        <li><strong>Maximum likelihood estimation</strong>: a generic approach with very good properties (this chapter);</li>
        <li><strong>Method of moments</strong>: a fairly generic and easy approach (next chapter);</li>
        <li><strong>M-estimators</strong>: a flexible approach, close to machine learning (next chapter).</li>
      </ol>

      <h3>What does "a good estimate" mean?</h3>
      <p>
        Let <MathBlock math={String.raw`\bigl(E,(\mathbb P_\theta)_{\theta\in\Theta}\bigr)`} inline /> be a{' '}
        <ConceptLink conceptId="statistical-model">statistical model</ConceptLink> for an{' '}
        <ConceptLink conceptId="iid">i.i.d.</ConceptLink> sample <MathBlock math={String.raw`X_1,\dots,X_n`} inline />, and
        assume there is a <strong>true parameter</strong> <MathBlock math={String.raw`\theta^*\in\Theta`} inline /> with{' '}
        <MathBlock math={String.raw`X_1\sim\mathbb P_{\theta^*}`} inline />. The statistician's goal is to find{' '}
        <MathBlock math={String.raw`\hat\theta=\hat\theta(X_1,\dots,X_n)`} inline /> such that the fitted distribution{' '}
        <MathBlock math={String.raw`\mathbb P_{\hat\theta}`} inline /> is close to <MathBlock math={String.raw`\mathbb P_{\theta^*}`} inline />.
        A demanding way to say "close" is: whatever event A we care about, the two distributions should agree on its
        probability,
      </p>
      <MathBlock display math={String.raw`\bigl|\mathbb P_{\hat\theta}(A)-\mathbb P_{\theta^*}(A)\bigr|\ \text{is small for all } A\subset E.`} />
      <p>Taking the worst case over all events gives our first notion of distance.</p>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Definition — Total variation distance</p>
        <p className="text-blue-700 dark:text-blue-300">
          The <ConceptLink conceptId="total-variation-distance">total variation distance</ConceptLink> between two
          probability measures <MathBlock math={String.raw`\mathbb P_\theta`} inline /> and <MathBlock math={String.raw`\mathbb P_{\theta'}`} inline /> is
        </p>
        <MathBlock display math={String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})=\max_{A\subset E}\bigl|\mathbb P_\theta(A)-\mathbb P_{\theta'}(A)\bigr|.`} />
      </div>
      <p>
        In words: TV is the biggest disagreement the two distributions can have about the probability of a single event.
      </p>

      <h3>Computing TV: the discrete case</h3>
      <p>
        Suppose E is discrete (finite or countable), as for the Bernoulli, binomial and Poisson models. Then X has a
        PMF <MathBlock math={String.raw`\mathbb P_\theta(X=x)=p_\theta(x)`} inline /> for all x ∈ E, with
      </p>
      <MathBlock display math={String.raw`p_\theta(x)\ge 0,\qquad \sum_{x\in E}p_\theta(x)=1.`} />
      <p>Maximising over all events looks daunting, but it collapses to a simple function of the PMFs:</p>
      <MathBlock display math={String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})=\frac12\sum_{x\in E}\bigl|p_\theta(x)-p_{\theta'}(x)\bigr|.`} />
      <p>Half of the total absolute difference between the two bar charts.</p>

      <h3>Computing TV: the continuous case</h3>
      <p>
        If E is continuous (Gaussian, exponential, …) and X has a density,{' '}
        <MathBlock math={String.raw`\mathbb P_\theta(X\in A)=\int_A f_\theta(x)\,dx`} inline /> for all A ⊂ E, with{' '}
        <MathBlock math={String.raw`f_\theta(x)\ge0`} inline /> and <MathBlock math={String.raw`\int_E f_\theta(x)\,dx=1`} inline />. The
        sum becomes an integral:
      </p>
      <MathBlock display math={String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})=\frac12\int\bigl|f_\theta(x)-f_{\theta'}(x)\bigr|\,dx.`} />
      <p>Geometrically: half the area between the two density curves.</p>

      <ExpandableReading title="Why the max over events equals half the L¹ distance">
        <p>
          Let <MathBlock math={String.raw`A^*=\{x: p_\theta(x)>p_{\theta'}(x)\}`} inline />. For any event A, the gap{' '}
          <MathBlock math={String.raw`\mathbb P_\theta(A)-\mathbb P_{\theta'}(A)=\sum_{x\in A}(p_\theta(x)-p_{\theta'}(x))`} inline /> is
          largest when A collects exactly the points where the difference is positive, i.e. A = A*. By symmetry, the most
          negative gap is attained at the complement of A*. Because both PMFs sum to 1, the positive and negative parts
          of <MathBlock math={String.raw`p_\theta-p_{\theta'}`} inline /> have the same total mass, so
        </p>
        <MathBlock display math={String.raw`\max_A|\mathbb P_\theta(A)-\mathbb P_{\theta'}(A)|=\sum_{x\in A^*}(p_\theta-p_{\theta'})(x)=\frac12\sum_{x}|p_\theta(x)-p_{\theta'}(x)|.`} />
        <p>
          The same argument works with densities and integrals. This is also why the shaded region in the widget below
          (where f exceeds f′) has area exactly TV.
        </p>
      </ExpandableReading>

      <h3>Properties: TV is a distance</h3>
      <ul className="list-disc list-inside space-y-1">
        <li><MathBlock math={String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})=\mathrm{TV}(\mathbb P_{\theta'},\mathbb P_\theta)`} inline /> (symmetric)</li>
        <li><MathBlock math={String.raw`0\le\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})\le1`} inline /> (positive, and bounded by 1)</li>
        <li>If <MathBlock math={String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})=0`} inline /> then <MathBlock math={String.raw`\mathbb P_\theta=\mathbb P_{\theta'}`} inline /> (definite)</li>
        <li><MathBlock math={String.raw`\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta'})\le\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta''})+\mathrm{TV}(\mathbb P_{\theta''},\mathbb P_{\theta'})`} inline /> (triangle inequality)</li>
      </ul>
      <p>Together these say that total variation is a genuine <strong>distance</strong> between probability distributions.</p>

      <h3>A few computations</h3>
      <ul className="list-disc list-inside space-y-2">
        <li>
          <MathBlock math={String.raw`\mathrm{TV}(\mathrm{Ber}(0.5),\mathrm{Ber}(0.1))=\tfrac12\bigl(|0.5-0.9|+|0.5-0.1|\bigr)=\tfrac{0.8}{2}=0.4`} inline />,
          and likewise <MathBlock math={String.raw`\mathrm{TV}(\mathrm{Ber}(0.5),\mathrm{Ber}(0.9))=0.4`} inline />. (For two Bernoullis, TV = |p − q|.)
        </li>
        <li>
          <MathBlock math={String.raw`\mathrm{TV}(\mathrm{Exp}(1),\mathrm{Unif}[0,1])=1/e`} inline />: on [0, 1] the uniform density 1 is above{' '}
          <MathBlock math={String.raw`e^{-x}`} inline />, so TV = <MathBlock math={String.raw`\int_0^1(1-e^{-x})\,dx=1-(1-e^{-1})=e^{-1}`} inline />.
        </li>
        <li>
          If X ∼ Ber(0.5) and a ∈ (0, 1), then TV(X, X + a) = 1: take A = {'{'}0, 1{'}'}; then ℙ(X ∈ A) = 1 while ℙ(X + a ∈ A) = 0.
        </li>
        <li>
          If <MathBlock math={String.raw`X_i\overset{iid}{\sim}\mathrm{Ber}(0.5)`} inline /> and Z ∼ N(0, 1), then{' '}
          <MathBlock math={String.raw`\mathrm{TV}\bigl(2\sqrt n(\bar X_n-1/2),Z\bigr)=1`} inline /> for every n.
        </li>
      </ul>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-medium text-amber-800 dark:text-amber-200">
          Pitfall: the last example is surprising. By the{' '}
          <ConceptLink conceptId="central-limit-theorem">central limit theorem</ConceptLink>,{' '}
          <MathBlock math={String.raw`2\sqrt n(\bar X_n-1/2)`} inline /> converges to Z{' '}
          <ConceptLink conceptId="convergence-in-distribution">in distribution</ConceptLink>, yet its TV distance to Z
          stays at 1. A discrete variable lives on a finite or countable set A of points, which has probability 1 for it and
          probability 0 for any distribution with a density. Total variation is a far stronger notion of closeness than
          convergence in distribution — and it treats discrete and continuous distributions as maximally different.
        </p>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 2 — STRATEGY + KL
          ══════════════════════════════════════════════════════════════════ */}
      <h2>An Estimation Strategy and the KL Divergence</h2>

      <p>
        Here is a natural plan. For every θ ∈ Θ, build an estimator{' '}
        <MathBlock math={String.raw`\widehat{\mathrm{TV}}(\mathbb P_\theta,\mathbb P_{\theta^*})`} inline /> of the distance between
        the candidate and the (unknown) truth. Then choose <MathBlock math={String.raw`\hat\theta`} inline /> to{' '}
        <em>minimise</em> the function <MathBlock math={String.raw`\theta\mapsto\widehat{\mathrm{TV}}(\mathbb P_\theta,\mathbb P_{\theta^*})`} inline />.
        The true curve <MathBlock math={String.raw`\theta\mapsto\mathrm{TV}(\mathbb P_\theta,\mathbb P_{\theta^*})`} inline /> is zero
        at θ* and positive elsewhere; the estimated curve is a noisy version of it, so its minimiser should land near θ*.
      </p>
      <p>
        <strong>The problem:</strong> it is unclear how to build <MathBlock math={String.raw`\widehat{\mathrm{TV}}`} inline />.
        The formula ½ Σ |pθ(x) − pθ*(x)| involves pθ* at every point, and an absolute value that does not break into
        anything we can average over the sample. There are many other ways to compare probability measures, so let us
        swap TV for one that is more convenient.
      </p>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Definition — Kullback–Leibler divergence</p>
        <p className="text-blue-700 dark:text-blue-300">
          The <ConceptLink conceptId="kl-divergence">Kullback–Leibler (KL) divergence</ConceptLink> (also called relative
          entropy) between <MathBlock math={String.raw`\mathbb P_\theta`} inline /> and <MathBlock math={String.raw`\mathbb P_{\theta'}`} inline /> is
        </p>
        <MathBlock display math={String.raw`\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta'})=\begin{cases}\displaystyle\sum_{x\in E}p_\theta(x)\log\Bigl(\frac{p_\theta(x)}{p_{\theta'}(x)}\Bigr)&\text{if }E\text{ is discrete},\\[2ex]\displaystyle\int_E f_\theta(x)\log\Bigl(\frac{f_\theta(x)}{f_{\theta'}(x)}\Bigr)dx&\text{if }E\text{ is continuous}.\end{cases}`} />
      </div>
      <p>
        Read it as: "the average, under ℙθ, of the log-ratio of the two PMFs (or densities)". Where ℙθ puts mass but ℙθ′
        puts little, the log-ratio is large and KL grows.
      </p>

      <h3>Properties of KL</h3>
      <ul className="list-disc list-inside space-y-1">
        <li><MathBlock math={String.raw`\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta'})\ne\mathrm{KL}(\mathbb P_{\theta'},\mathbb P_\theta)`} inline /> in general</li>
        <li><MathBlock math={String.raw`\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta'})\ge0`} inline /></li>
        <li>If <MathBlock math={String.raw`\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta'})=0`} inline /> then <MathBlock math={String.raw`\mathbb P_\theta=\mathbb P_{\theta'}`} inline /> (definite)</li>
        <li><MathBlock math={String.raw`\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta'})\not\le\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta''})+\mathrm{KL}(\mathbb P_{\theta''},\mathbb P_{\theta'})`} inline /> in general</li>
      </ul>
      <p>
        So KL is <strong>not a distance</strong>: it is nonnegative and definite but neither symmetric nor subject to the
        triangle inequality. Such an object is called a <strong>divergence</strong>. The second and third properties
        still give us the one thing we need: θ* is the <em>unique</em> minimiser of{' '}
        <MathBlock math={String.raw`\theta\mapsto\mathrm{KL}(\mathbb P_{\theta^*},\mathbb P_\theta)`} inline /> (when different θ give
        different distributions).
      </p>

      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4">
        <p className="font-medium text-green-800 dark:text-green-200">
          Key insight: asymmetry is the key to our ability to estimate KL. Because the first argument is the
          distribution we <em>average over</em>, putting the truth ℙθ* in the first slot turns KL into an expectation
          under the data-generating distribution — exactly the kind of quantity a sample average can estimate.
        </p>
      </div>

      <ExpandableReading title="Why KL is nonnegative (Jensen's inequality)">
        <p>
          Write <MathBlock math={String.raw`-\mathrm{KL}(\mathbb P_\theta,\mathbb P_{\theta'})=\mathbb E_\theta\bigl[\log\tfrac{p_{\theta'}(X)}{p_\theta(X)}\bigr]`} inline />.
          The log is strictly concave, so by Jensen's inequality
        </p>
        <MathBlock display math={String.raw`\mathbb E_\theta\Bigl[\log\frac{p_{\theta'}(X)}{p_\theta(X)}\Bigr]\le\log\mathbb E_\theta\Bigl[\frac{p_{\theta'}(X)}{p_\theta(X)}\Bigr]=\log\sum_{x}p_\theta(x)\frac{p_{\theta'}(x)}{p_\theta(x)}\le\log 1=0.`} />
        <p>
          Hence KL ≥ 0. Equality in Jensen forces the ratio pθ′/pθ to be constant where pθ &gt; 0, and since both sum to
          1 that constant is 1 — so KL = 0 only when the two distributions coincide. (Concavity, which we meet properly
          later in this chapter, is doing the work here.)
        </p>
      </ExpandableReading>

      {/* Worked Example 1 */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: TV vs. KL for Two Bernoullis</p>
        <div className="text-indigo-900 dark:text-indigo-100 space-y-2 text-sm">
          <p>Let ℙ = Ber(0.5) and ℙ′ = Ber(0.1). The PMFs are p(1) = 0.5, p(0) = 0.5 and p′(1) = 0.1, p′(0) = 0.9.</p>
          <p><strong>Step 1 — TV.</strong> <MathBlock math={String.raw`\tfrac12(|0.5-0.1|+|0.5-0.9|)=\tfrac12(0.4+0.4)=0.4`} inline />. Swapping the arguments changes nothing.</p>
          <p><strong>Step 2 — KL(ℙ, ℙ′).</strong> <MathBlock math={String.raw`0.5\log\frac{0.5}{0.1}+0.5\log\frac{0.5}{0.9}=0.5\log 5+0.5\log\tfrac59`} inline /> = 0.5(1.6094) + 0.5(−0.5878) = 0.8047 − 0.2939 = <strong>0.5108</strong> (exactly log(5/3)).</p>
          <p><strong>Step 3 — KL(ℙ′, ℙ).</strong> <MathBlock math={String.raw`0.1\log\frac{0.1}{0.5}+0.9\log\frac{0.9}{0.5}=0.1\log0.2+0.9\log1.8`} inline /> = 0.1(−1.6094) + 0.9(0.5878) = −0.1609 + 0.5290 = <strong>0.3681</strong>.</p>
          <p><strong>Takeaway:</strong> the two KL directions differ (0.511 vs 0.368) while TV is symmetric. Also note that one term of a KL sum can be negative; only the total is guaranteed ≥ 0.</p>
        </div>
      </div>

      <ExpandableReading title="KL between two Gaussians — and the asymmetry in the widget">
        <p>For Gaussians the KL integral has a closed form (a standard computation, not on the slides):</p>
        <MathBlock display math={String.raw`\mathrm{KL}\bigl(\mathcal N(\mu_1,\sigma_1^2),\mathcal N(\mu_2,\sigma_2^2)\bigr)=\log\frac{\sigma_2}{\sigma_1}+\frac{\sigma_1^2+(\mu_1-\mu_2)^2}{2\sigma_2^2}-\frac12.`} />
        <p>
          When σ₁ = σ₂ = σ this is (μ₁ − μ₂)²/(2σ²), which <em>is</em> symmetric. The asymmetry appears when the variances
          differ: the KL from a narrow ℙ to a wide ℙ′ is modest (the wide distribution "covers" the narrow one), but
          from wide to narrow it is large, because ℙ then places mass where ℙ′ has almost none. Try σ₁ = 0.5, σ₂ = 2 in
          the widget below and then swap them.
        </p>
      </ExpandableReading>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 3 — ESTIMATING KL → ML PRINCIPLE
          ══════════════════════════════════════════════════════════════════ */}
      <h2>From KL to the Maximum Likelihood Principle</h2>

      <p>Let us expand KL with the truth in the first slot (discrete notation; the continuous case is identical with densities):</p>
      <MathBlock display math={String.raw`\mathrm{KL}(\mathbb P_{\theta^*},\mathbb P_\theta)=\mathbb E_{\theta^*}\Bigl[\log\Bigl(\frac{p_{\theta^*}(X)}{p_\theta(X)}\Bigr)\Bigr]=\mathbb E_{\theta^*}\bigl[\log p_{\theta^*}(X)\bigr]-\mathbb E_{\theta^*}\bigl[\log p_\theta(X)\bigr].`} />
      <p>
        The first term does not involve θ at all. So, as a function of θ, KL has the form
      </p>
      <MathBlock display math={String.raw`\theta\mapsto\mathrm{KL}(\mathbb P_{\theta^*},\mathbb P_\theta)=\text{"constant"}-\mathbb E_{\theta^*}\bigl[\log p_\theta(X)\bigr].`} />
      <p>
        The remaining term is an expectation of <MathBlock math={String.raw`h(X)=\log p_\theta(X)`} inline /> under the true
        distribution, and by the <ConceptLink conceptId="law-of-large-numbers">law of large numbers</ConceptLink>{' '}
        <MathBlock math={String.raw`\mathbb E_{\theta^*}[h(X)]\rightsquigarrow\frac1n\sum_{i=1}^nh(X_i)`} inline />. This gives a
        computable estimate:
      </p>
      <MathBlock display math={String.raw`\widehat{\mathrm{KL}}(\mathbb P_{\theta^*},\mathbb P_\theta)=\text{"constant"}-\frac1n\sum_{i=1}^n\log p_\theta(X_i).`} />
      <p>
        We do not know the constant, but we do not need it: it does not move the location of the minimum. Minimising the
        estimated KL is therefore equivalent to a chain of simpler problems:
      </p>
      <MathBlock display math={String.raw`\begin{aligned}\min_{\theta\in\Theta}\widehat{\mathrm{KL}}(\mathbb P_{\theta^*},\mathbb P_\theta)&\iff\min_{\theta\in\Theta}-\frac1n\sum_{i=1}^n\log p_\theta(X_i)\\&\iff\max_{\theta\in\Theta}\frac1n\sum_{i=1}^n\log p_\theta(X_i)\\&\iff\max_{\theta\in\Theta}\log\Bigl[\prod_{i=1}^np_\theta(X_i)\Bigr]\\&\iff\max_{\theta\in\Theta}\prod_{i=1}^np_\theta(X_i).\end{aligned}`} />
      <p>
        The last line says: <em>pick the parameter under which the observed data were most probable.</em> This is the{' '}
        <strong>maximum likelihood principle</strong>. The steps use only that dividing by n and taking log are strictly
        increasing operations, which never change where a maximum is.
      </p>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 4 — LIKELIHOOD
          ══════════════════════════════════════════════════════════════════ */}
      <h2>The Likelihood Function</h2>

      <h3>Discrete models</h3>
      <p>
        Let <MathBlock math={String.raw`\bigl(E,(\mathbb P_\theta)_{\theta\in\Theta}\bigr)`} inline /> be a statistical model for an
        i.i.d. sample with E discrete. The <ConceptLink conceptId="likelihood">likelihood</ConceptLink> of the model is the map
      </p>
      <MathBlock display math={String.raw`\begin{aligned}L_n:\ E^n\times\Theta&\to\mathbb R\\(x_1,\dots,x_n,\theta)&\mapsto\mathbb P_\theta[X_1=x_1,\dots,X_n=x_n]=\prod_{i=1}^n\mathbb P_\theta[X_i=x_i].\end{aligned}`} />
      <p>
        The product uses independence. Think of L as the joint PMF, but read it with the data fixed and θ varying: it
        scores each candidate θ by how probable it makes the sample we actually observed.
      </p>

      <h3>Example 1: Bernoulli trials</h3>
      <p>
        If <MathBlock math={String.raw`X_1,\dots,X_n\overset{iid}{\sim}\mathrm{Ber}(p)`} inline /> for some p ∈ (0, 1), then{' '}
        <MathBlock math={String.raw`E=\{0,1\}`} inline />, <MathBlock math={String.raw`\Theta=(0,1)`} inline />, and for all{' '}
        <MathBlock math={String.raw`(x_1,\dots,x_n)\in\{0,1\}^n`} inline /> and p ∈ (0, 1), using{' '}
        <MathBlock math={String.raw`\mathbb P_p[X_i=x_i]=p^{x_i}(1-p)^{1-x_i}`} inline />,
      </p>
      <MathBlock display math={String.raw`L(x_1,\dots,x_n,p)=\prod_{i=1}^n\mathbb P_p[X_i=x_i]=\prod_{i=1}^np^{x_i}(1-p)^{1-x_i}=p^{\sum_{i=1}^nx_i}(1-p)^{\,n-\sum_{i=1}^nx_i}.`} />
      <p>Only the number of successes matters, not their order.</p>

      <h3>Example 2: the Poisson model</h3>
      <p>
        If <MathBlock math={String.raw`X_1,\dots,X_n\overset{iid}{\sim}\mathrm{Poiss}(\lambda)`} inline /> for some λ &gt; 0, then{' '}
        <MathBlock math={String.raw`E=\mathbb N`} inline />, <MathBlock math={String.raw`\Theta=(0,\infty)`} inline />, and since{' '}
        <MathBlock math={String.raw`\mathbb P_\lambda(X_i=x_i)=\frac{\lambda^{x_i}}{x_i!}e^{-\lambda}`} inline />, for all{' '}
        <MathBlock math={String.raw`(x_1,\dots,x_n)\in\mathbb N^n`} inline /> and λ &gt; 0,
      </p>
      <MathBlock display math={String.raw`L(x_1,\dots,x_n,\lambda)=\prod_{i=1}^n\frac{\lambda^{x_i}}{x_i!}e^{-\lambda}=e^{-n\lambda}\frac{\lambda^{\sum_{i=1}^nx_i}}{x_1!\cdots x_n!}.`} />

      <h3>Continuous models</h3>
      <p>
        If instead every <MathBlock math={String.raw`\mathbb P_\theta`} inline /> has a density <MathBlock math={String.raw`f_\theta`} inline />,
        the likelihood is the joint density:
      </p>
      <MathBlock display math={String.raw`\begin{aligned}L:\ E^n\times\Theta&\to\mathbb R\\(x_1,\dots,x_n,\theta)&\mapsto\prod_{i=1}^nf_\theta(x_i).\end{aligned}`} />

      <h3>Example 3: the Gaussian model</h3>
      <p>
        If <MathBlock math={String.raw`X_1,\dots,X_n\overset{iid}{\sim}\mathcal N(\mu,\sigma^2)`} inline /> for some μ ∈ ℝ, σ² &gt; 0,
        then <MathBlock math={String.raw`E=\mathbb R`} inline />, <MathBlock math={String.raw`\Theta=\mathbb R\times(0,\infty)`} inline />, and
        for all <MathBlock math={String.raw`(x_1,\dots,x_n)\in\mathbb R^n`} inline /> and <MathBlock math={String.raw`(\mu,\sigma^2)\in\mathbb R\times(0,\infty)`} inline />,
      </p>
      <MathBlock display math={String.raw`L(x_1,\dots,x_n;\mu,\sigma^2)=\frac{1}{(\sigma\sqrt{2\pi})^n}\exp\Bigl(-\frac1{2\sigma^2}\sum_{i=1}^n(x_i-\mu)^2\Bigr).`} />
      <p>Here θ = (μ, σ²) is two-dimensional, which is why we will need multivariate tools to maximise it.</p>

      <h3>Two exercises with indicator functions</h3>
      <p>
        <strong>Exponential.</strong> For <MathBlock math={String.raw`X_1,\dots,X_n\sim\mathrm{Exp}(\lambda)`} inline />, λ &gt; 0:{' '}
        <MathBlock math={String.raw`E=(0,\infty)`} inline />, <MathBlock math={String.raw`\Theta=(0,\infty)`} inline />, and
      </p>
      <MathBlock display math={String.raw`L(x_1,\dots,x_n;\lambda)=\lambda^ne^{-\lambda\sum_{i=1}^nx_i}\,\mathbb 1\bigl(\min_ix_i>0\bigr).`} />
      <p>
        <strong>Uniform.</strong> For <MathBlock math={String.raw`X_1,\dots,X_n\sim\mathrm{Unif}[0,b]`} inline />, b &gt; 0:{' '}
        <MathBlock math={String.raw`E=[0,\infty)`} inline />, <MathBlock math={String.raw`\Theta=(0,\infty)`} inline />, and
      </p>
      <MathBlock display math={String.raw`L(x_1,\dots,x_n;b)=\frac1{b^n}\,\mathbb 1\bigl(\max_ix_i\le b\bigr).`} />
      <p>
        The indicators matter: they record which parameter values are even <em>compatible</em> with the data. A uniform
        model with b smaller than the largest observation assigns the sample density zero.
      </p>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 5 — THE MLE
          ══════════════════════════════════════════════════════════════════ */}
      <h2>The Maximum Likelihood Estimator</h2>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Definition — Maximum likelihood estimator</p>
        <p className="text-blue-700 dark:text-blue-300">
          Let <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> be an i.i.d. sample from a model{' '}
          <MathBlock math={String.raw`\bigl(E,(\mathbb P_\theta)_{\theta\in\Theta}\bigr)`} inline /> with likelihood L. The{' '}
          <ConceptLink conceptId="maximum-likelihood-estimator">maximum likelihood estimator</ConceptLink> of θ is
        </p>
        <MathBlock display math={String.raw`\hat\theta_n^{MLE}=\operatorname*{argmax}_{\theta\in\Theta}L(X_1,\dots,X_n,\theta),`} />
        <p className="text-blue-700 dark:text-blue-300">provided it exists.</p>
      </div>
      <p>
        <strong>Remark (log-likelihood).</strong> In practice we use the fact that
      </p>
      <MathBlock display math={String.raw`\hat\theta_n^{MLE}=\operatorname*{argmax}_{\theta\in\Theta}\log L(X_1,\dots,X_n,\theta).`} />
      <p>
        The <ConceptLink conceptId="log-likelihood">log-likelihood</ConceptLink>{' '}
        <MathBlock math={String.raw`\ell_n(\theta)=\sum_{i=1}^n\log p_\theta(X_i)`} inline /> turns the product into a sum, which is
        far easier to differentiate, avoids numbers like 10⁻³⁰⁰ that underflow on a computer, and (divided by n) is
        exactly the sample average that estimates −KL up to a constant.
      </p>

      <p>
        The widget below ties the chapter together. The top panel lets you feel how TV and KL respond to two Gaussians;
        the bottom panel shows the Bernoulli log-likelihood of a simulated sample, peaking at the MLE.
      </p>

      <DistanceLikelihoodWidget />

      <p>
        Notice two things in the lower panel. First, the peak is always at the sample proportion p̂ = X̄ₙ, not at p*:
        the MLE only sees the data. Second, as n grows the curve becomes much narrower — values of p far from p* become
        overwhelmingly less likely — and p̂ moves closer to p*. That is consistency, which we prove (in outline) at the
        end of the chapter.
      </p>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 6 — CONCAVITY
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Interlude: Concave Functions and the Hessian</h2>

      <p>
        Computing an MLE is an <strong>optimisation</strong> problem. Note that{' '}
        <MathBlock math={String.raw`\min_{\theta\in\Theta}-h(\theta)\iff\max_{\theta\in\Theta}h(\theta)`} inline />, so minimising and
        maximising are the same task up to a sign; in this class we focus on maximisation.
      </p>
      <p>
        Maximising an arbitrary function can be hard. Take <MathBlock math={String.raw`\theta\mapsto\prod_{i=1}^n(\theta-X_i)`} inline />:
        it is a polynomial that crosses zero at every data point and wiggles up and down between them, with many local
        maxima. An algorithm that climbs uphill can easily get stuck on the wrong hump. We need a class of functions
        whose shape guarantees a single peak.
      </p>

      <h3>Concave and convex functions</h3>
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4">
        <p className="text-blue-700 dark:text-blue-300">
          A twice-differentiable function <MathBlock math={String.raw`h:\Theta\subset\mathbb R\to\mathbb R`} inline /> is{' '}
          <ConceptLink conceptId="concave-function">concave</ConceptLink> if
        </p>
        <MathBlock display math={String.raw`h''(\theta)\le0,\qquad\forall\,\theta\in\Theta.`} />
        <p className="text-blue-700 dark:text-blue-300">
          It is <strong>strictly concave</strong> if <MathBlock math={String.raw`h''(\theta)<0`} inline />. Moreover h is
          (strictly) <strong>convex</strong> if −h is (strictly) concave, i.e. <MathBlock math={String.raw`h''(\theta)\ge0`} inline />{' '}
          (<MathBlock math={String.raw`h''(\theta)>0`} inline />).
        </p>
      </div>
      <p>Concave means "curving downward everywhere", like an upside-down bowl. Examples:</p>
      <ul className="list-disc list-inside space-y-1">
        <li>Θ = ℝ, <MathBlock math={String.raw`h(\theta)=-\theta^2`} inline />: h′ = −2θ, h″ = −2 &lt; 0 — strictly concave.</li>
        <li>Θ = (0, ∞), <MathBlock math={String.raw`h(\theta)=\sqrt\theta`} inline />: <MathBlock math={String.raw`h'=\frac1{2\sqrt\theta},\ h''=-\frac1{4\theta^{3/2}}<0`} inline /> — strictly concave.</li>
        <li>Θ = (0, ∞), <MathBlock math={String.raw`h(\theta)=\log\theta`} inline />: <MathBlock math={String.raw`h'=\frac1\theta,\ h''=-\frac1{\theta^2}<0`} inline /> — strictly concave.</li>
        <li>Θ = [0, π], <MathBlock math={String.raw`h(\theta)=\sin\theta`} inline />: h′ = cos θ, h″ = −sin θ ≤ 0 — concave (not strictly: h″ = 0 at the endpoints).</li>
        <li>Θ = ℝ, <MathBlock math={String.raw`h(\theta)=2\theta-3`} inline />: h″ = 0, which is both ≤ 0 and ≥ 0 — both concave and convex.</li>
      </ul>

      <h3>Multivariate concave functions</h3>
      <p>
        For <MathBlock math={String.raw`h:\Theta\subset\mathbb R^d\to\mathbb R`} inline />, d ≥ 2, the first derivative becomes the{' '}
        <strong>gradient</strong> vector and the second derivative becomes the{' '}
        <ConceptLink conceptId="hessian-matrix">Hessian matrix</ConceptLink>:
      </p>
      <MathBlock display math={String.raw`\nabla h(\theta)=\begin{pmatrix}\frac{\partial h}{\partial\theta_1}(\theta)\\\vdots\\\frac{\partial h}{\partial\theta_d}(\theta)\end{pmatrix}\in\mathbb R^d,\qquad \mathbf Hh(\theta)=\begin{pmatrix}\frac{\partial^2h}{\partial\theta_1\partial\theta_1}(\theta)&\cdots&\frac{\partial^2h}{\partial\theta_1\partial\theta_d}(\theta)\\\vdots&\ddots&\vdots\\\frac{\partial^2h}{\partial\theta_d\partial\theta_1}(\theta)&\cdots&\frac{\partial^2h}{\partial\theta_d\partial\theta_d}(\theta)\end{pmatrix}\in\mathbb R^{d\times d}.`} />
      <p>Concavity is now a statement about the Hessian's quadratic form:</p>
      <MathBlock display math={String.raw`\begin{aligned}h\text{ is concave}&\iff x^\top\mathbf Hh(\theta)\,x\le0\quad\forall x\in\mathbb R^d,\ \theta\in\Theta,\\h\text{ is strictly concave}&\iff x^\top\mathbf Hh(\theta)\,x<0\quad\forall x\in\mathbb R^d\setminus\{0\},\ \theta\in\Theta.\end{aligned}`} />
      <p>
        In plain English: if you walk through θ in <em>any</em> straight-line direction x, the function curves downward.
        Examples:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>
          Θ = ℝ², <MathBlock math={String.raw`h(\theta)=-\theta_1^2-2\theta_2^2`} inline />: <MathBlock math={String.raw`\mathbf Hh=\begin{pmatrix}-2&0\\0&-4\end{pmatrix}`} inline />,
          so <MathBlock math={String.raw`x^\top\mathbf Hh\,x=-2x_1^2-4x_2^2<0`} inline /> for x ≠ 0 — strictly concave.
        </li>
        <li>
          Θ = ℝ², <MathBlock math={String.raw`h(\theta)=-(\theta_1-\theta_2)^2`} inline />: <MathBlock math={String.raw`\mathbf Hh=\begin{pmatrix}-2&2\\2&-2\end{pmatrix}`} inline />,
          so <MathBlock math={String.raw`x^\top\mathbf Hh\,x=-2(x_1-x_2)^2\le0`} inline /> — concave, but not strictly (x = (1, 1) gives 0: h is flat along the diagonal).
        </li>
        <li>
          Θ = (0, ∞)², <MathBlock math={String.raw`h(\theta)=\log(\theta_1+\theta_2)`} inline />: every second partial equals{' '}
          <MathBlock math={String.raw`-1/(\theta_1+\theta_2)^2`} inline />, so <MathBlock math={String.raw`x^\top\mathbf Hh\,x=-\frac{(x_1+x_2)^2}{(\theta_1+\theta_2)^2}\le0`} inline /> — concave.
        </li>
      </ul>

      <h3>Optimality conditions</h3>
      <p>
        Strictly concave functions are easy to maximise: if they have a maximum, it is <strong>unique</strong>, and if it lies in
        the interior of Θ it is the unique solution of
      </p>
      <MathBlock display math={String.raw`h'(\theta)=0\qquad\text{or, in the multivariate case,}\qquad\nabla h(\theta)=0\in\mathbb R^d.`} />
      <p>
        There are many algorithms to find it numerically — this is the theory of "convex optimisation" — but in this
        class we will often have a <strong>closed-form formula</strong> for the maximum.
      </p>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4">
        <p className="font-medium text-amber-800 dark:text-amber-200">
          Warning: negative diagonal entries are not enough. Consider{' '}
          <MathBlock math={String.raw`h(\theta)=-(\theta_1-\theta_2)^2+\theta_1\theta_2`} inline />, whose Hessian has rows (−2, 3) and (3, −2).
          Both diagonal entries are negative, yet x = (1, 1) gives xᵀHx = 2 &gt; 0: along the diagonal h curves
          <em> upward</em>. The converse direction does work, though: a <em>positive</em> diagonal entry{' '}
          <MathBlock math={String.raw`(\mathbf Hh(\theta))_{jj}>0`} inline /> rules out concavity, since x = eⱼ gives{' '}
          <MathBlock math={String.raw`e_j^\top\mathbf Hh(\theta)e_j=(\mathbf Hh(\theta))_{jj}>0`} inline />.
        </p>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 7 — COMPUTING MLES
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Computing MLEs in Practice</h2>

      <p>The recipe is always the same: take logs, check concavity, set the derivative (gradient) to zero.</p>

      <h3>Bernoulli trials</h3>
      <MathBlock display math={String.raw`\ell_n(p)=\Bigl(\sum_{i=1}^nX_i\Bigr)\log p+\Bigl(n-\sum_{i=1}^nX_i\Bigr)\log(1-p),\qquad \ell_n'(p)=\frac{\sum_iX_i}{p}-\frac{n-\sum_iX_i}{1-p}.`} />
      <p>
        Since <MathBlock math={String.raw`\ell_n''(p)=-\frac{\sum_iX_i}{p^2}-\frac{n-\sum_iX_i}{(1-p)^2}<0`} inline />, ℓₙ is strictly
        concave. Setting ℓₙ′(p) = 0 gives <MathBlock math={String.raw`(1-p)\sum_iX_i=p\,(n-\sum_iX_i)`} inline />, i.e.
      </p>
      <MathBlock display math={String.raw`\hat p_n^{MLE}=\bar X_n.`} />
      <p>Reassuringly, the generic recipe recovers the intuitive estimator from the kiss example.</p>

      <h3>Poisson model</h3>
      <MathBlock display math={String.raw`\ell_n(\lambda)=-n\lambda+\Bigl(\sum_{i=1}^nX_i\Bigr)\log\lambda-\sum_{i=1}^n\log(X_i!),\qquad \ell_n'(\lambda)=-n+\frac{\sum_iX_i}{\lambda}.`} />
      <p>
        <MathBlock math={String.raw`\ell_n''(\lambda)=-\sum_iX_i/\lambda^2\le0`} inline />, so ℓₙ is concave, and ℓₙ′(λ) = 0 gives{' '}
        <MathBlock math={String.raw`\hat\lambda_n^{MLE}=\bar X_n`} inline />. The last term, −Σ log Xᵢ!, does not involve λ and
        drops out — a common pattern.
      </p>

      <h3>Gaussian model</h3>
      <p>Now θ = (μ, σ²) and we need the gradient:</p>
      <MathBlock display math={String.raw`\ell_n(\mu,\sigma^2)=-\frac n2\log(2\pi\sigma^2)-\frac1{2\sigma^2}\sum_{i=1}^n(X_i-\mu)^2.`} />
      <MathBlock display math={String.raw`\frac{\partial\ell_n}{\partial\mu}=\frac1{\sigma^2}\sum_{i=1}^n(X_i-\mu)=0\ \Rightarrow\ \hat\mu_n=\bar X_n,\qquad \frac{\partial\ell_n}{\partial\sigma^2}=-\frac n{2\sigma^2}+\frac1{2\sigma^4}\sum_{i=1}^n(X_i-\mu)^2=0\ \Rightarrow\ \hat\sigma_n^2=\frac1n\sum_{i=1}^n(X_i-\hat\mu_n)^2.`} />
      <p>So</p>
      <MathBlock display math={String.raw`(\hat\mu_n,\hat\sigma_n^2)=\bigl(\bar X_n,\hat S_n\bigr),\qquad \hat S_n=\frac1n\sum_{i=1}^n(X_i-\bar X_n)^2.`} />
      <p>
        Note the 1/n, not 1/(n − 1): the Gaussian MLE of the variance has a small downward{' '}
        <ConceptLink conceptId="bias">bias</ConceptLink>. Maximum likelihood optimises fit, not unbiasedness, and the
        bias vanishes as n → ∞.
      </p>

      {/* Worked Example 2 */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4">
        <p className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">Worked Example: An MLE From Five Kisses</p>
        <div className="text-indigo-900 dark:text-indigo-100 space-y-2 text-sm">
          <p>We observe n = 5 couples; Xᵢ = 1 if the couple turns right. Data: 1, 0, 1, 1, 0, so ΣXᵢ = 3.</p>
          <p><strong>Step 1 — Likelihood.</strong> <MathBlock math={String.raw`L(p)=p^3(1-p)^2`} inline />.</p>
          <p><strong>Step 2 — Log-likelihood.</strong> <MathBlock math={String.raw`\ell(p)=3\log p+2\log(1-p)`} inline />.</p>
          <p><strong>Step 3 — Derivative.</strong> <MathBlock math={String.raw`\ell'(p)=\frac3p-\frac2{1-p}=0\iff3(1-p)=2p\iff p=\frac35=0.6`} inline />.</p>
          <p><strong>Step 4 — Check it is a maximum.</strong> <MathBlock math={String.raw`\ell''(p)=-\frac3{p^2}-\frac2{(1-p)^2}<0`} inline /> everywhere, so ℓ is strictly concave and p = 0.6 is the unique maximiser.</p>
          <p><strong>Step 5 — Sanity check.</strong> L(0.6) = 0.216 × 0.16 = 0.03456, while L(0.5) = 0.125 × 0.25 = 0.03125 and L(0.7) = 0.343 × 0.09 = 0.03087. Both neighbours are lower.</p>
          <p><strong>Takeaway:</strong> p̂ = 0.6 = X̄₅. The likelihood values themselves are tiny (≈ 0.03) even at the peak; only their <em>relative</em> sizes matter.</p>
        </div>
      </div>

      <ExpandableReading title="When the derivative trick fails: the uniform model">
        <p>
          For Unif[0, b] the likelihood is <MathBlock math={String.raw`b^{-n}\mathbb 1(\max_iX_i\le b)`} inline />. It is zero for{' '}
          <MathBlock math={String.raw`b<\max_iX_i`} inline />, jumps up at <MathBlock math={String.raw`b=\max_iX_i`} inline />, and then
          decreases like b⁻ⁿ. Setting a derivative to zero finds nothing (the derivative −n b⁻ⁿ⁻¹ is never zero); the
          maximum sits at the edge of the region where L is positive:
        </p>
        <MathBlock display math={String.raw`\hat b_n^{MLE}=\max_{1\le i\le n}X_i.`} />
        <p>
          Lesson: "set the derivative to zero" is a tool for smooth, concave log-likelihoods on open parameter sets. When
          indicators restrict the support, always look at the shape of L directly.
        </p>
      </ExpandableReading>

      {/* ══════════════════════════════════════════════════════════════════
          SECTION 8 — CONSISTENCY
          ══════════════════════════════════════════════════════════════════ */}
      <h2>Consistency of the MLE</h2>

      <p>Under mild regularity conditions, the MLE is <ConceptLink conceptId="consistency">consistent</ConceptLink>:</p>
      <MathBlock display math={String.raw`\hat\theta_n^{MLE}\xrightarrow[n\to\infty]{\mathbb P}\theta^*.`} />
      <p>
        The reason is the very argument that produced the MLE. For every fixed θ ∈ Θ, the law of large numbers gives{' '}
        <ConceptLink conceptId="convergence-in-probability">convergence in probability</ConceptLink> of the averaged
        log-likelihood:
      </p>
      <MathBlock display math={String.raw`\frac1n\log L(X_1,\dots,X_n,\theta)=\frac1n\sum_{i=1}^n\log p_\theta(X_i)\xrightarrow[n\to\infty]{\mathbb P}\text{"constant"}-\mathrm{KL}(\mathbb P_{\theta^*},\mathbb P_\theta).`} />
      <p>
        Moreover, the maximiser of the right-hand side (equivalently the minimiser of KL) is θ* provided the parameter
        is <ConceptLink conceptId="identifiability">identifiable</ConceptLink>: KL(ℙθ*, ℙθ) = 0 forces ℙθ = ℙθ*, and
        identifiability turns that into θ = θ*. Technical conditions then allow us to transfer the convergence of the
        functions to the convergence of their maximisers.
      </p>

      <ExpandableReading title="Why 'convergence of functions' does not automatically give 'convergence of maximisers'">
        <p>
          Pointwise convergence — for each θ separately — is not quite enough. Picture a sequence of curves that converge
          to a nice single-peaked limit at every θ, but each of which also has a thin spike that moves off towards
          infinity. Each curve's maximum is on the spike, so the maximisers run away even though the curves converge
          pointwise. The "mild regularity conditions" (for example, uniform convergence over a compact Θ, or concavity of
          the log-likelihood) rule out such spikes. For the textbook models of this chapter — Bernoulli, Poisson,
          Gaussian — the MLE is a sample mean or variance, and consistency follows directly from the LLN anyway.
        </p>
      </ExpandableReading>

      <DecisionScenario
        title="Decision: Estimating an Arrival Rate"
        scenario="You record the number of trains arriving at a T station in 40 one-minute windows and model the counts as iid Poiss(λ). A teammate proposes three ways to estimate λ. Which do you choose?"
        options={[
          {
            label: 'Evaluate the raw product ∏ P_λ(Xᵢ = xᵢ) on a fine grid of λ values and take the largest.',
            feedback:
              'The idea is right — this is maximum likelihood — and it is a natural first instinct. In practice, though, a product of 40 probabilities can be astronomically small and underflow to 0 on a computer, and a grid only approximates the answer. Taking logs and using concavity gives the exact maximiser with no numerical risk.',
            isCorrect: false,
          },
          {
            label: 'Maximise the log-likelihood: check ℓ″(λ) ≤ 0, solve ℓ′(λ) = −n + Σxᵢ/λ = 0, and report λ̂ = X̄ₙ.',
            feedback:
              'Exactly. The log-likelihood is concave, so its unique stationary point is the maximum, and it gives the closed form λ̂ = X̄ₙ. This is the MLE, which is consistent for λ.',
            isCorrect: true,
          },
          {
            label: 'Build an estimate of TV(P_λ, P_λ*) for each λ and pick the λ that minimises it.',
            feedback:
              'This is the strategy the chapter started from, so the instinct is sound — TV is a perfectly good distance. The trouble is that there is no straightforward way to estimate TV(P_λ, P_λ*) from the sample. Replacing TV by the KL divergence is precisely what makes the strategy workable, and it leads to maximum likelihood.',
            isCorrect: false,
          },
        ]}
      />

      <KeyTakeaways
        items={[
          'Total variation, TV = max over events |ℙθ(A) − ℙθ′(A)| = ½ Σ |pθ − pθ′|, is a true distance between distributions, but it is hard to estimate from a sample.',
          'KL(ℙθ, ℙθ′) is nonnegative and zero only for equal distributions, but asymmetric — and putting the truth first makes it "constant − 𝔼θ*[log pθ(X)]", which the LLN can estimate.',
          'Minimising the estimated KL is the same as maximising the likelihood ∏ pθ(Xᵢ), or more conveniently the log-likelihood Σ log pθ(Xᵢ).',
          'Check concavity (h″ ≤ 0, or xᵀHx ≤ 0 with the Hessian); for a strictly concave log-likelihood an interior MLE is the unique solution of ∇ℓ(θ) = 0. Watch out for maxima on the boundary of Θ (the uniform model, or a Bernoulli sample with all 0s or all 1s), where the derivative need not vanish.',
          'Bernoulli and Poisson MLEs are X̄ₙ; the Gaussian MLE is (X̄ₙ, (1/n) Σ (Xᵢ − X̄ₙ)²); under identifiability and mild conditions the MLE is consistent.',
          'Next chapter: how accurate is the MLE? The curvature of the log-likelihood — the Fisher information — gives its asymptotic variance, and we also meet the method of moments and M-estimators.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>
          Compute TV(Ber(p), Ber(q)) for general p, q ∈ (0, 1) and show it equals |p − q|. Then compute
          KL(Ber(p), Ber(q)) and check numerically that it is not symmetric for p = 0.2, q = 0.6.
        </li>
        <li>
          Let X ∼ Ber(0.5) and a ∈ (0, 1). Explain why TV(X, X + a) = 1, and why TV between any discrete distribution
          and any continuous distribution is 1.
        </li>
        <li>
          Which of the following are concave on ℝ²: (1) −(θ₁ − θ₂)² − θ₁θ₂, (2) −(θ₁ − θ₂)² + θ₁θ₂, (3) (θ₁ − θ₂)² − θ₁θ₂?
          Compute each Hessian and test xᵀHx. (Hint: exactly one is concave.)
        </li>
        <li>
          For X₁, …, Xₙ iid Exp(λ), write the log-likelihood, show it is strictly concave in λ, and derive λ̂ = 1/X̄ₙ.
        </li>
        <li>
          For X₁, …, Xₙ iid Unif[0, b], sketch b ↦ L(X₁, …, Xₙ; b) and explain why the MLE is max Xᵢ rather than a
          solution of L′(b) = 0. Is this MLE ever larger than b*?
        </li>
        <li>
          In the consistency argument, where exactly is identifiability used? Give a non-identifiable model in which
          the KL minimiser is not unique.
        </li>
      </ol>

      <QuizSection chapterId="ch5" />
    </ChapterLayout>
  )
}
