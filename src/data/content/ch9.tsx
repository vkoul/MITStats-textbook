import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch9Data: ChapterData = {
  quiz: [
    {
      id: 'ch9-q1',
      question: 'In the Bayesian approach to the kiss example, which quantity is modelled with a probability distribution before any data are seen?',
      options: [
        { id: 'a', text: 'The sample X₁, …, Xₙ only' },
        { id: 'b', text: 'The parameter p, treated as if it were random' },
        { id: 'c', text: 'The MLE p̂ = X̄ₙ' },
        { id: 'd', text: 'The p-value of the test H₀: p = 0.5' },
      ],
      correctId: 'b',
      explanation: 'The Bayesian approach encodes our belief about p with a prior distribution, acting as if p were random. The data are random in both approaches, so (a) misses the new ingredient; the MLE and p-value are frequentist objects computed after seeing the data.',
    },
    {
      id: 'ch9-q2',
      question: 'The prior is p ∼ Beta(2, 2) and, given p, we observe 3 successes in 5 Bernoulli(p) trials. What is the posterior distribution?',
      options: [
        { id: 'a', text: 'Beta(3, 2)' },
        { id: 'b', text: 'Beta(5, 5)' },
        { id: 'c', text: 'Beta(5, 4)' },
        { id: 'd', text: 'Beta(4, 5)' },
      ],
      correctId: 'c',
      explanation: 'With a Beta(a, b) prior the posterior is Beta(a + Σ Xᵢ, b + n − Σ Xᵢ) = Beta(2 + 3, 2 + 2) = Beta(5, 4). Beta(4, 5) swaps successes and failures; Beta(3, 2) ignores the prior entirely.',
    },
    {
      id: 'ch9-q3',
      question: 'For the Bernoulli model the Fisher information is I(p) = 1/(p(1 − p)). What is the Jeffreys prior?',
      options: [
        { id: 'a', text: 'Uniform on (0, 1), i.e. Beta(1, 1)' },
        { id: 'b', text: 'Beta(½, ½), with density proportional to 1/√(p(1 − p))' },
        { id: 'c', text: 'Beta(2, 2), with density proportional to p(1 − p)' },
        { id: 'd', text: 'The improper prior π(p) ∝ 1/(p(1 − p))' },
      ],
      correctId: 'b',
      explanation: 'Jeffreys prior is π_J(p) ∝ √I(p) = p^(−1/2)(1 − p)^(−1/2), which is the kernel of Beta(½, ½). Option (d) forgets the square root; the uniform prior is non-informative too, but it is not Jeffreys prior.',
    },
    {
      id: 'ch9-q4',
      question: 'With prior Beta(a, a), the posterior mean is (a + Σ Xᵢ)/(2a + n). What happens to it as n → ∞ with a fixed?',
      options: [
        { id: 'a', text: 'It converges to ½ whatever the data, because the prior is centred at ½' },
        { id: 'b', text: 'It stays biased by a fixed amount a/(2a) forever' },
        { id: 'c', text: 'It behaves like X̄ₙ: it is consistent and the influence of a vanishes' },
        { id: 'd', text: 'It diverges, because the prior has infinite total weight' },
      ],
      correctId: 'c',
      explanation: 'Dividing by n gives (a/n + X̄ₙ)/(2a/n + 1), and a/n → 0, so the estimator behaves like X̄ₙ, which is consistent and asymptotically normal. The prior acts like 2a pseudo-observations, which are swamped by n real ones; (a) would only hold for a growing with n.',
    },
    {
      id: 'ch9-q5',
      question: 'X₁, …, Xₙ | θ ∼ N(θ, 1) i.i.d. with the improper flat prior π(θ) = 1 on ℝ. The 95% Bayesian confidence region [X̄ₙ − 1.96/√n, X̄ₙ + 1.96/√n] coincides numerically with the frequentist 95% CI. Which statement is correct?',
      options: [
        { id: 'a', text: 'The two intervals are the same notion, so the flat prior is pointless' },
        { id: 'b', text: 'The Bayesian interval is invalid because the prior is improper' },
        { id: 'c', text: 'The frequentist CI also satisfies P(θ ∈ CI | X₁, …, Xₙ) = 0.95' },
        { id: 'd', text: 'Same numbers, different statements: the Bayesian one is a posterior probability given the data; the CI covers a fixed θ in 95% of repeated samples' },
      ],
      correctId: 'd',
      explanation: 'The posterior here is the proper distribution N(X̄ₙ, 1/n), so the region is valid even though the prior is improper (b is wrong). Its 95% is a probability over θ given the observed data, whereas the frequentist 95% is a long-run coverage over samples with θ fixed. Equality of numbers does not make them the same notion — the slides stress they are distinct (a and c are wrong).',
    },
  ],

  flashcards: [
    { front: 'In the frequentist approach, what is assumed about the true parameter θ*?', back: 'It is unknown but fixed. The data X₁, …, Xₙ are i.i.d. from P_θ*, and before seeing data no θ ∈ Θ is preferred over another.', chapter: 'ch9' },
    { front: 'What does the Bayesian approach add on top of a statistical model?', back: 'A prior distribution π on Θ that encodes our belief about the parameter, as if it were random. The data are then used to update it into a posterior belief.', chapter: 'ch9' },
    { front: 'State Bayes’ formula for the posterior density π(θ | X₁, …, Xₙ).', back: 'π(θ | X₁, …, Xₙ) ∝ π(θ) Lₙ(X₁, …, Xₙ | θ); the normalizing constant ∫_Θ π(θ) Lₙ(X₁, …, Xₙ | θ) dθ does not depend on θ.', chapter: 'ch9' },
    { front: 'Prior Beta(a, b), data X₁, …, Xₙ ∼ Ber(p). What is the posterior?', back: 'Beta(a + Σ Xᵢ, b + n − Σ Xᵢ): add the number of successes to a and the number of failures to b.', chapter: 'ch9' },
    { front: 'What makes a family of priors “conjugate” for a model?', back: 'The posterior stays in the same family as the prior (e.g. Beta prior + Bernoulli likelihood → Beta posterior), so updating just changes the parameters.', chapter: 'ch9' },
    { front: 'When is a prior π called improper, and can it still be used?', back: 'When it is nonnegative but ∫_Θ π(θ) dθ = ∞ (e.g. π ≡ 1 on ℝ). It can still be used via Bayes’ formula as long as the resulting posterior integrates to a finite value.', chapter: 'ch9' },
    { front: 'Flat prior π(θ) = 1 on ℝ and Xᵢ | θ ∼ N(θ, 1) i.i.d. What is the posterior?', back: 'N(X̄ₙ, 1/n). The posterior is proper and its mean is X̄ₙ, even though the prior is improper.', chapter: 'ch9' },
    { front: 'Define Jeffreys prior and give its key property.', back: 'π_J(θ) ∝ √det I(θ), with I the Fisher information. It is invariant under reparametrization: computing it in η = φ(θ) gives the same prior as transforming π_J.', chapter: 'ch9' },
    { front: 'What does a Bayesian confidence region R of level α satisfy?', back: 'P[θ ∈ R | X₁, …, Xₙ] = 1 − α: a posterior probability statement about θ given the data. It depends on the prior and is a different notion from a confidence interval.', chapter: 'ch9' },
    { front: 'Posterior mean vs MAP: how is each defined?', back: 'Posterior mean (Bayes estimator) θ̂^(π) = ∫ θ π(θ | X) dθ; MAP θ̂^MAP = argmax_θ π(θ | X) = argmax_θ Lₙ(X | θ) π(θ). With a flat prior the MAP equals the MLE.', chapter: 'ch9' },
  ],

  formulas: [
    { name: 'Beta(a, b) density', tex: String.raw`f(x) = \frac{1}{K} x^{a-1}(1-x)^{b-1}\,\mathbb 1(x \in [0,1]), \quad K = \int_0^1 t^{a-1}(1-t)^{b-1}\,dt`, chapter: 'ch9' },
    { name: 'Bayes’ formula (proportional form)', tex: String.raw`\pi(\theta \mid X_1,\dots,X_n) \propto \pi(\theta)\, L_n(X_1,\dots,X_n \mid \theta)`, chapter: 'ch9' },
    { name: 'Bayes’ formula (normalized)', tex: String.raw`\pi(\theta \mid X_1,\dots,X_n) = \frac{\pi(\theta) L_n(X_1,\dots,X_n\mid\theta)}{\int_\Theta \pi(t) L_n(X_1,\dots,X_n\mid t)\,dt}`, chapter: 'ch9' },
    { name: 'Beta–Bernoulli conjugacy', tex: String.raw`p \sim \mathrm{Beta}(a,b) \;\Rightarrow\; p \mid X_{1:n} \sim \mathrm{Beta}\Big(a + \sum_{i=1}^n X_i,\; b + n - \sum_{i=1}^n X_i\Big)`, chapter: 'ch9' },
    { name: 'Gaussian model, flat prior', tex: String.raw`\pi(\theta)=1,\; X_i\mid\theta \sim \mathcal N(\theta,1) \;\Rightarrow\; \theta \mid X_{1:n} \sim \mathcal N\big(\bar X_n, \tfrac1n\big)`, chapter: 'ch9' },
    { name: 'Jeffreys prior', tex: String.raw`\pi_J(\theta) \propto \sqrt{\det I(\theta)}`, chapter: 'ch9', note: 'Bernoulli: Beta(½, ½); Gaussian mean: improper flat prior.' },
    { name: 'Bayesian confidence region', tex: String.raw`\mathbb P[\theta \in \mathcal R \mid X_1,\dots,X_n] = 1 - \alpha`, chapter: 'ch9' },
    { name: 'Posterior mean (Bayes estimator)', tex: String.raw`\hat\theta^{(\pi)} = \int_\Theta \theta\, \pi(\theta \mid X_1,\dots,X_n)\, d\theta`, chapter: 'ch9' },
    { name: 'MAP estimator', tex: String.raw`\hat\theta^{\mathrm{MAP}} = \operatorname*{argmax}_{\theta\in\Theta} \pi(\theta \mid X_1,\dots,X_n) = \operatorname*{argmax}_{\theta\in\Theta} L_n(X_1,\dots,X_n\mid\theta)\,\pi(\theta)`, chapter: 'ch9' },
    { name: 'Posterior mean, kiss example with Beta(a, a)', tex: String.raw`\hat p^{(\pi)} = \frac{a + \sum_{i=1}^n X_i}{2a+n} = \frac{a/n + \bar X_n}{2a/n + 1}`, chapter: 'ch9', note: 'a = ½ gives the Jeffreys-prior estimator.' },
  ],

  concepts: [
    {
      id: 'frequentist-approach',
      displayName: 'Frequentist Approach',
      shortDefinition: 'The framework where the true parameter is unknown but fixed, and all probability statements refer to the randomness of the data under repeated sampling.',
      content: (
        <div className="space-y-2">
          <p>
            In the frequentist approach we posit a <ConceptLink conceptId="statistical-model">statistical model</ConceptLink>{' '}
            <MathBlock math={String.raw`(E, \{\mathbb P_\theta\}_{\theta\in\Theta})`} inline /> and assume the data were drawn i.i.d. from{' '}
            <MathBlock math={String.raw`\mathbb P_{\theta^*}`} inline /> for some unknown <em>fixed</em> <MathBlock math={String.raw`\theta^*`} inline />.
          </p>
          <p>
            No value of θ is preferred before seeing the data. A 95% <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink> is
            a random interval that covers the fixed θ* in 95% of repeated experiments.
          </p>
        </div>
      ),
      prerequisites: ['statistical-model', 'confidence-interval'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'bayesian-approach',
      displayName: 'Bayesian Approach',
      shortDefinition: 'The framework that models prior beliefs about the parameter with a distribution, as if it were random, and updates them with data into a posterior.',
      content: (
        <div className="space-y-2">
          <p>
            Instead of treating θ only as a fixed unknown, the Bayesian approach describes our uncertainty about it with a{' '}
            <ConceptLink conceptId="prior-distribution">prior distribution</ConceptLink>. The data then update the prior into a{' '}
            <ConceptLink conceptId="posterior-distribution">posterior distribution</ConceptLink>.
          </p>
          <p>
            In a sense, Bayesian inference is a <ConceptLink conceptId="likelihood">likelihood</ConceptLink>{' '}
            <MathBlock math={String.raw`L_n(\theta)`} inline /> weighted by prior knowledge about what θ might be. The true parameter is not really
            random; we only act <em>as if</em> it were, to model belief.
          </p>
        </div>
      ),
      prerequisites: ['frequentist-approach', 'likelihood'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'beta-distribution',
      displayName: 'Beta Distribution',
      shortDefinition: 'A two-parameter family of distributions on [0, 1], the standard prior for an unknown probability or proportion.',
      content: (
        <div className="space-y-2">
          <p>For <MathBlock math="a, b > 0" inline />, Beta(a, b) has density</p>
          <MathBlock math={String.raw`f(x) = \frac{1}{K} x^{a-1}(1-x)^{b-1}\,\mathbb 1(x\in[0,1]),\quad K = \int_0^1 t^{a-1}(1-t)^{b-1}dt.`} />
          <p>
            Its mean is <MathBlock math={String.raw`a/(a+b)`} inline /> and, for a, b &gt; 1, its mode is{' '}
            <MathBlock math={String.raw`(a-1)/(a+b-2)`} inline />. Beta(1, 1) is the uniform distribution; Beta(½, ½) is U-shaped; large equal a = b
            concentrate mass near ½.
          </p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'prior-distribution',
      displayName: 'Prior Distribution',
      shortDefinition: 'A probability distribution π on the parameter space that quantifies what we believe about the parameter before seeing the data.',
      content: (
        <div className="space-y-2">
          <p>
            The prior is a distribution with density <MathBlock math={String.raw`\pi(\cdot)`} inline /> on the{' '}
            <ConceptLink conceptId="parameter-space">parameter space</ConceptLink> Θ. In the kiss example, “90% sure p is in [0.4, 0.6]” can be
            encoded by a <ConceptLink conceptId="beta-distribution">Beta</ConceptLink> prior.
          </p>
          <p>
            In the clinical trial example, possible priors for the drug effect θ include Unif([100, 200]), an exponential with mean 100, or
            N(100, 300). Different priors encode different beliefs and lead to different posteriors.
          </p>
        </div>
      ),
      prerequisites: ['bayesian-approach', 'parameter-space', 'beta-distribution'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'posterior-distribution',
      displayName: 'Posterior Distribution',
      shortDefinition: 'The conditional distribution of the parameter given the observed sample, representing our updated belief after seeing the data.',
      content: (
        <div className="space-y-2">
          <p>
            Given <MathBlock math={String.raw`\theta\sim\pi`} inline /> and the conditional joint density{' '}
            <MathBlock math={String.raw`L_n(\cdot\mid\theta)`} inline /> of the sample, the posterior is the distribution of θ given{' '}
            <MathBlock math={String.raw`X_1,\dots,X_n`} inline />, with density <MathBlock math={String.raw`\pi(\cdot\mid X_1,\dots,X_n)`} inline />.
          </p>
          <p>
            It combines the <ConceptLink conceptId="prior-distribution">prior</ConceptLink> with the{' '}
            <ConceptLink conceptId="likelihood">likelihood</ConceptLink>; every Bayesian conclusion (estimates, credible regions) is read off it.
          </p>
        </div>
      ),
      prerequisites: ['prior-distribution', 'likelihood'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'bayes-formula',
      displayName: 'Bayes’ Formula',
      shortDefinition: 'The rule that the posterior density is proportional to the prior density times the likelihood, with a normalizing constant not depending on θ.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\pi(\theta\mid X_1,\dots,X_n) = \frac{\pi(\theta)L_n(X_1,\dots,X_n\mid\theta)}{\int_\Theta \pi(t)L_n(X_1,\dots,X_n\mid t)\,dt}\;\propto\;\pi(\theta)L_n(X_1,\dots,X_n\mid\theta).`} />
          <p>
            The denominator is a number once the data are fixed, so in practice we compute the product “prior × likelihood”, recognise the shape
            of a known density, and read off the <ConceptLink conceptId="posterior-distribution">posterior</ConceptLink>.
          </p>
        </div>
      ),
      prerequisites: ['posterior-distribution', 'likelihood'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'conjugate-prior',
      displayName: 'Conjugate Prior',
      shortDefinition: 'A family of priors such that, for a given model, the posterior belongs to the same family; Beta priors are conjugate for Bernoulli data.',
      content: (
        <div className="space-y-2">
          <p>
            With <MathBlock math={String.raw`p\sim\mathrm{Beta}(a,b)`} inline /> and Bernoulli data,{' '}
            <ConceptLink conceptId="bayes-formula">Bayes’ formula</ConceptLink> gives a posterior proportional to{' '}
            <MathBlock math={String.raw`p^{a-1+\sum X_i}(1-p)^{b-1+n-\sum X_i}`} inline />, which is again a{' '}
            <ConceptLink conceptId="beta-distribution">Beta</ConceptLink> density.
          </p>
          <p>Conjugacy turns Bayesian updating into simple bookkeeping: add successes to a, failures to b.</p>
        </div>
      ),
      prerequisites: ['bayes-formula', 'beta-distribution'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'improper-prior',
      displayName: 'Improper Prior',
      shortDefinition: 'A nonnegative measurable function on the parameter space that is not integrable, used as a prior even though it is not a probability density.',
      content: (
        <div className="space-y-2">
          <p>
            π is improper iff <MathBlock math={String.raw`\int_\Theta \pi(\theta)\,d\theta = \infty`} inline />. The typical example is{' '}
            <MathBlock math={String.raw`\pi(\theta)=1`} inline /> on <MathBlock math={String.raw`\mathbb R`} inline />.
          </p>
          <p>
            One can still define a posterior through <ConceptLink conceptId="bayes-formula">Bayes’ formula</ConceptLink>, provided the product
            prior × likelihood is integrable. For Gaussian data with a flat prior, the posterior is the proper N(X̄ₙ, 1/n).
          </p>
        </div>
      ),
      prerequisites: ['prior-distribution', 'bayes-formula'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'non-informative-prior',
      displayName: 'Non-informative Prior',
      shortDefinition: 'A prior meant to express no preference among parameter values, such as a constant density; uniform on a bounded space, improper otherwise.',
      content: (
        <div className="space-y-2">
          <p>
            When we have no prior information we still need some π. A natural candidate is{' '}
            <MathBlock math={String.raw`\pi(\theta)\propto 1`} inline />: uniform if Θ is bounded, an{' '}
            <ConceptLink conceptId="improper-prior">improper prior</ConceptLink> if Θ is unbounded.
          </p>
          <p>
            “Flat” depends on the parametrization, though: flat in p is not flat in log p. The{' '}
            <ConceptLink conceptId="jeffreys-prior">Jeffreys prior</ConceptLink> fixes this.
          </p>
        </div>
      ),
      prerequisites: ['prior-distribution', 'improper-prior'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'jeffreys-prior',
      displayName: 'Jeffreys Prior',
      shortDefinition: 'The non-informative prior proportional to the square root of the determinant of the Fisher information; it is invariant under reparametrization.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\pi_J(\theta)\propto\sqrt{\det I(\theta)}`} />
          <p>
            Here <MathBlock math={String.raw`I(\theta)`} inline /> is the <ConceptLink conceptId="fisher-information">Fisher information</ConceptLink>{' '}
            of the model. For Bernoulli data <MathBlock math={String.raw`\pi_J(p)\propto 1/\sqrt{p(1-p)}`} inline />, i.e. Beta(½, ½); for
            N(θ, 1) it is the improper flat prior.
          </p>
          <p>
            If <MathBlock math={String.raw`\eta=\phi(\theta)`} inline /> is a one-to-one reparametrization, the induced density satisfies{' '}
            <MathBlock math={String.raw`\tilde\pi(\eta)\propto\sqrt{\det\tilde I(\eta)}`} inline />: the recipe gives the same answer in any
            parametrization.
          </p>
        </div>
      ),
      prerequisites: ['non-informative-prior', 'fisher-information'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'bayesian-confidence-region',
      displayName: 'Bayesian Confidence Region',
      shortDefinition: 'A data-dependent subset of the parameter space that contains the parameter with posterior probability 1 − α; also called a credible region.',
      content: (
        <div className="space-y-2">
          <p>For α ∈ (0, 1), a Bayesian confidence region of level α is a random set <MathBlock math={String.raw`\mathcal R`} inline /> with</p>
          <MathBlock math={String.raw`\mathbb P[\theta\in\mathcal R\mid X_1,\dots,X_n] = 1-\alpha.`} />
          <p>
            It is computed from the <ConceptLink conceptId="posterior-distribution">posterior</ConceptLink>, so it depends on the prior. It is a
            different notion from a <ConceptLink conceptId="confidence-interval">confidence interval</ConceptLink>, whose guarantee is about
            repeated sampling with θ fixed.
          </p>
        </div>
      ),
      prerequisites: ['posterior-distribution', 'confidence-interval'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'posterior-mean',
      displayName: 'Posterior Mean (Bayes Estimator)',
      shortDefinition: 'The expectation of the parameter under the posterior distribution, used as a point estimate; it depends on the chosen prior.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\hat\theta^{(\pi)} = \int_\Theta \theta\,\pi(\theta\mid X_1,\dots,X_n)\,d\theta`} />
          <p>
            The superscript π reminds us that this <ConceptLink conceptId="estimator">estimator</ConceptLink> depends on the prior. In the kiss
            example with a Beta(a, a) prior it is <MathBlock math={String.raw`(a+\sum X_i)/(2a+n)`} inline />, which is consistent and
            asymptotically normal; asymptotically the prior does not matter, provided it has a positive, continuous density near the true θ* (and the model is regular).
          </p>
        </div>
      ),
      prerequisites: ['posterior-distribution', 'estimator'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
    {
      id: 'map-estimator',
      displayName: 'MAP Estimator',
      shortDefinition: 'The maximum a posteriori estimator: the parameter value that maximizes the posterior density, provided the maximizer is unique.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\hat\theta^{\mathrm{MAP}} = \operatorname*{argmax}_{\theta\in\Theta}\pi(\theta\mid X_1,\dots,X_n) = \operatorname*{argmax}_{\theta\in\Theta} L_n(X_1,\dots,X_n\mid\theta)\pi(\theta)`} />
          <p>
            It is the posterior mode. With a flat prior it coincides with the{' '}
            <ConceptLink conceptId="maximum-likelihood-estimator">MLE</ConceptLink>; with a non-flat prior, log π acts as a penalty added to
            the log-likelihood.
          </p>
        </div>
      ),
      prerequisites: ['posterior-distribution', 'maximum-likelihood-estimator'],
      chapterOrigin: 'ch9',
      category: 'bayesian',
    },
  ],

  searchKeywords: [
    'bayesian', 'bayes formula', 'prior', 'posterior', 'beta distribution', 'conjugate prior', 'improper prior',
    'non-informative prior', 'uniform prior', 'jeffreys prior', 'reparametrization invariance', 'credible interval',
    'bayesian confidence region', 'posterior mean', 'bayes estimator', 'map', 'maximum a posteriori', 'kiss example', 'frequentist',
  ],
}
