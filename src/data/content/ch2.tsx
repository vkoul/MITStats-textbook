import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch2Data: ChapterData = {
  quiz: [
    {
      id: 'ch2-q1',
      question: 'You observe n iid Bernoulli trials. Which of the following is a valid statistical model for this experiment?',
      options: [
        { id: 'a', text: '({1}, (Ber(p)) for p ∈ (0,1))' },
        { id: 'b', text: '({0,1}, (Ber(p)) for p ∈ (0.2, 0.4))' },
        { id: 'c', text: '([0, p], (Ber(p)) for p ∈ (0,1))' },
        { id: 'd', text: 'None of the above' },
      ],
      correctId: 'b',
      explanation:
        'A model is a sample space E plus a family of probability measures on E. Ber(p) puts mass on both 0 and 1, so E must contain {0,1}; option (b) does, and restricting p to (0.2, 0.4) is allowed (it just encodes a strong assumption). Option (a) fails because Ber(p) is not a distribution on {1}, and (c) fails because the sample space may not depend on the parameter.',
    },
    {
      id: 'ch2-q2',
      question: 'X₁, …, Xₙ iid Ber(p). Which estimator of p is biased?',
      options: [
        { id: 'a', text: 'X̄ₙ' },
        { id: 'b', text: 'X₁' },
        { id: 'c', text: '(X₁ + X₂)/2' },
        { id: 'd', text: '𝟙(X₁ = 1, X₂ = 1)' },
      ],
      correctId: 'd',
      explanation:
        'The indicator equals 1 with probability p², so its expectation is p² and its bias is p² − p ≠ 0 (for p in (0,1)). X̄ₙ, X₁ and (X₁+X₂)/2 all have expectation p and are unbiased — X₁ is a terrible estimator, but being bad is about variance, not bias.',
    },
    {
      id: 'ch2-q3',
      question: 'Y₁, …, Yₙ iid U([0, a]) are unobserved; you only see Xᵢ = 𝟙(Yᵢ ≥ a/2). Is a identifiable?',
      options: [
        { id: 'a', text: 'Yes, because the distribution of Xᵢ depends on a' },
        { id: 'b', text: 'No, because every Xᵢ is Ber(1/2) whatever the value of a' },
        { id: 'c', text: 'Yes, but only for n large enough' },
        { id: 'd', text: 'No, because a uniform model is nonparametric' },
      ],
      correctId: 'b',
      explanation:
        'P(Yᵢ ≥ a/2) = 1/2 for every a > 0, so all values of a produce exactly the same distribution Ber(1/2) for the data: the map a ↦ Pₐ is not injective. Identifiability is a property of the model, not of n — no amount of data helps (ruling out c).',
    },
    {
      id: 'ch2-q4',
      question: 'An estimator θ̂ₙ has bias 1/n and variance 4/n. What is its quadratic risk, and is it consistent?',
      options: [
        { id: 'a', text: '5/n; yes, since the risk tends to 0' },
        { id: 'b', text: '1/n² + 4/n; yes, since the risk tends to 0' },
        { id: 'c', text: '1/n² + 4/n; no, because it is biased' },
        { id: 'd', text: '1/n + 4/n²; yes' },
      ],
      correctId: 'b',
      explanation:
        'Risk = variance + bias² = 4/n + (1/n)² = 4/n + 1/n². Since the risk tends to 0, θ̂ₙ converges to θ in L², which implies convergence in probability, so it is (weakly) consistent. Bias that vanishes as n grows does not prevent consistency; the tempting option (a) forgets to square the bias.',
    },
    {
      id: 'ch2-q5',
      question: 'X₁, …, Xₙ iid Ber(p) with n = 10. Compare X̄ₙ with the shrunk estimator (nX̄ₙ + 1)/(n + 2). Which statement is true?',
      options: [
        { id: 'a', text: 'X̄ₙ always has smaller quadratic risk because it is unbiased' },
        { id: 'b', text: 'The shrunk estimator always has smaller risk because it has smaller variance' },
        { id: 'c', text: 'The shrunk estimator has smaller risk when p = 0.3 but larger risk when p = 0.05' },
        { id: 'd', text: 'Both have the same risk because both are consistent' },
      ],
      correctId: 'c',
      explanation:
        'At p = 0.3: R(X̄ₙ) = 0.21/10 = 0.021 while the shrunk estimator has bias² ≈ 0.0011 and variance ≈ 0.0146, risk ≈ 0.0157. At p = 0.05: R(X̄ₙ) = 0.00475 but the shrunk estimator’s bias² ≈ 0.0056 alone already exceeds that. Risk depends on the unknown θ, so neither estimator dominates; unbiasedness alone does not guarantee lower risk.',
    },
  ],

  flashcards: [
    { front: 'What two ingredients make up a statistical model (E, (P_θ)_{θ∈Θ})?', back: 'A sample space E containing every possible value of one observation, and a family of probability distributions on E indexed by a parameter θ ranging over the parameter set Θ.', chapter: 'ch2' },
    { front: 'What does it mean for a statistical model to be well specified?', back: 'The true distribution P of the data belongs to the family: there is some θ ∈ Θ with P = P_θ. That θ is the (unknown) true parameter.', chapter: 'ch2' },
    { front: 'Parametric vs nonparametric model: what is the dividing line?', back: 'Parametric: Θ ⊆ ℝᵈ for some finite d. Nonparametric: Θ is infinite-dimensional, e.g. the set of all unimodal densities.', chapter: 'ch2' },
    { front: 'In a semiparametric model Θ = Θ₁ × Θ₂, which part do we want and what is the other part called?', back: 'We want the finite-dimensional part Θ₁ (e.g. β in the Cox model); the infinite-dimensional part Θ₂ (e.g. the baseline hazard h) is a nuisance parameter.', chapter: 'ch2' },
    { front: 'State identifiability as an implication.', back: 'θ is identifiable if P_θ = P_θ′ implies θ = θ′ — equivalently θ ↦ P_θ is injective, so different parameters give different data distributions.', chapter: 'ch2' },
    { front: 'If Xᵢ = 𝟙(Yᵢ ≥ 0) with Yᵢ ∼ N(μ, σ²), which parameter is identifiable?', back: 'Only θ = μ/σ, because P(Xᵢ = 1) = Φ(μ/σ). μ and σ² separately are not identifiable.', chapter: 'ch2' },
    { front: 'What is the difference between a statistic and an estimator of θ?', back: 'A statistic is any computable (measurable) function of the sample. An estimator of θ is a statistic whose formula does not involve θ.', chapter: 'ch2' },
    { front: 'Weak vs strong consistency of θ̂ₙ?', back: 'Weak: θ̂ₙ → θ in probability. Strong: θ̂ₙ → θ almost surely. Both are with respect to P_θ, for every θ.', chapter: 'ch2' },
    { front: 'Bias-variance decomposition of the quadratic risk?', back: 'R(θ̂ₙ) = E[(θ̂ₙ − θ)²] = Var(θ̂ₙ) + bias(θ̂ₙ)², where bias = E[θ̂ₙ] − θ. The cross term vanishes.', chapter: 'ch2' },
    { front: 'For X₁,…,Xₙ iid U([a, a+1]), what are the bias, variance and risk of X̄ₙ − 1/2 as an estimator of a?', back: 'Bias 0 (since E[X̄ₙ] = a + 1/2), variance 1/(12n), so the quadratic risk is 1/(12n).', chapter: 'ch2' },
  ],

  formulas: [
    { name: 'Statistical model', tex: String.raw`\bigl(E, (\mathbb P_\theta)_{\theta\in\Theta}\bigr)`, chapter: 'ch2', note: 'Sample space E, family of distributions indexed by Θ' },
    { name: 'Identifiability', tex: String.raw`\mathbb P_\theta = \mathbb P_{\theta'} \;\Rightarrow\; \theta = \theta'`, chapter: 'ch2' },
    { name: 'Consistency', tex: String.raw`\hat\theta_n \xrightarrow[n\to\infty]{\mathbb P \text{ (resp. a.s.)}} \theta \quad \text{w.r.t. } \mathbb P_\theta`, chapter: 'ch2' },
    { name: 'Asymptotic normality', tex: String.raw`\sqrt n\,(\hat\theta_n - \theta) \xrightarrow[n\to\infty]{(d)} \mathcal N(0, \sigma^2)`, chapter: 'ch2', note: 'σ² is the asymptotic variance' },
    { name: 'Bias', tex: String.raw`\operatorname{bias}(\hat\theta_n) = \mathbb E[\hat\theta_n] - \theta`, chapter: 'ch2' },
    { name: 'Variance of an estimator', tex: String.raw`\operatorname{var}(\hat\theta_n) = \mathbb E\bigl[(\hat\theta_n - \mathbb E[\hat\theta_n])^2\bigr]`, chapter: 'ch2' },
    { name: 'Quadratic risk', tex: String.raw`R(\hat\theta_n) = \mathbb E\bigl[|\hat\theta_n - \theta|^2\bigr] = \operatorname{var}(\hat\theta_n) + \operatorname{bias}(\hat\theta_n)^2`, chapter: 'ch2' },
    { name: 'Sample mean for Bernoulli', tex: String.raw`\mathbb E[\bar X_n] = p, \qquad \operatorname{var}(\bar X_n) = \frac{p(1-p)}{n}`, chapter: 'ch2' },
  ],

  concepts: [
    {
      id: 'statistical-model',
      displayName: 'Statistical Model',
      shortDefinition: 'A pair (E, (P_θ) for θ in Θ): a sample space plus a family of candidate distributions for the data, indexed by a parameter.',
      content: (
        <div className="space-y-2">
          <p>
            Given <ConceptLink conceptId="iid">iid</ConceptLink> observations <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> with
            common (unknown) distribution <MathBlock math={String.raw`\mathbb P`} inline />, a statistical model is the pair
          </p>
          <MathBlock math={String.raw`\bigl(E, (\mathbb P_\theta)_{\theta\in\Theta}\bigr)`} />
          <p>
            where <ConceptLink conceptId="sample-space">E</ConceptLink> is the sample space and <ConceptLink conceptId="parameter-space">Θ</ConceptLink> is
            the parameter set. The model encodes our assumptions: it lists every distribution we are willing to believe generated the data.
            It is <em>well specified</em> if the true <MathBlock math={String.raw`\mathbb P`} inline /> equals some <MathBlock math={String.raw`\mathbb P_\theta`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['iid', 'sample-space', 'parameter-space'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'sample-space',
      displayName: 'Sample Space',
      shortDefinition: 'The set E in which a single observation takes its values, for example {0,1} for Bernoulli data or the reals for Gaussian data.',
      content: (
        <div className="space-y-2">
          <p>
            The sample space <MathBlock math="E" inline /> is the set where each observation <MathBlock math="X_i" inline /> lives (usually <MathBlock math={String.raw`E\subseteq\mathbb R`} inline />).
            Every distribution in the model must be a probability measure on <MathBlock math="E" inline />.
          </p>
          <p>
            A key rule: <MathBlock math="E" inline /> must not depend on the unknown parameter. For <MathBlock math={String.raw`\mathcal U([0,a])`} inline /> data
            we take <MathBlock math={String.raw`E=\mathbb R_+`} inline />, not <MathBlock math="[0,a]" inline />.
          </p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'parameter-space',
      displayName: 'Parameter Space',
      shortDefinition: 'The set Θ of parameter values indexing the candidate distributions of a statistical model; the unknown true parameter lives in Θ.',
      content: (
        <div className="space-y-2">
          <p>
            The parameter set <MathBlock math={String.raw`\Theta`} inline /> can be any set. For Bernoulli data <MathBlock math={String.raw`\Theta=(0,1)`} inline />;
            for Gaussian data with unknown mean and variance <MathBlock math={String.raw`\Theta=\mathbb R\times(0,\infty)`} inline />; for a nonparametric model
            it might be the set of all unimodal densities.
          </p>
          <p>Its dimension decides whether the model is parametric (finite) or nonparametric (infinite).</p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'parametric-model',
      displayName: 'Parametric Model',
      shortDefinition: 'A statistical model whose parameter set is a subset of a finite-dimensional space, Θ ⊆ ℝᵈ for some d ≥ 1.',
      content: (
        <div className="space-y-2">
          <p>
            A <ConceptLink conceptId="statistical-model">statistical model</ConceptLink> is parametric when <MathBlock math={String.raw`\Theta\subseteq\mathbb R^d`} inline />.
            Examples: <MathBlock math={String.raw`(\{0,1\},(\mathrm{Ber}(p))_{p\in(0,1)})`} inline />,{' '}
            <MathBlock math={String.raw`(\mathbb N,(\mathrm{Poiss}(\lambda))_{\lambda>0})`} inline />, and the Gaussian and linear-regression models.
          </p>
          <p>Learning a distribution then reduces to learning d numbers, which is what makes this course's tools work.</p>
        </div>
      ),
      prerequisites: ['statistical-model', 'parameter-space'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'nonparametric-model',
      displayName: 'Nonparametric Model',
      shortDefinition: 'A statistical model whose parameter set is infinite-dimensional, such as all unimodal densities or all invertible CDFs on [0,1].',
      content: (
        <div className="space-y-2">
          <p>
            When <MathBlock math={String.raw`\Theta`} inline /> cannot be described by finitely many numbers the <ConceptLink conceptId="statistical-model">model</ConceptLink> is
            nonparametric. Example: <MathBlock math={String.raw`E=\mathbb R`} inline />, <MathBlock math={String.raw`\Theta=\{\text{unimodal pdfs } f\}`} inline />,
            and <MathBlock math={String.raw`\mathbb P_f`} inline /> is the distribution with density <MathBlock math="f" inline />.
          </p>
          <p>Fewer assumptions mean less risk of misspecification, at the price of needing more data.</p>
        </div>
      ),
      prerequisites: ['statistical-model', 'parameter-space'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'nuisance-parameter',
      displayName: 'Nuisance Parameter',
      shortDefinition: 'A part of the parameter that the model needs in order to describe the data but that we do not care to estimate.',
      content: (
        <div className="space-y-2">
          <p>
            In a semiparametric model <MathBlock math={String.raw`\Theta=\Theta_1\times\Theta_2`} inline />, the infinite-dimensional component in{' '}
            <MathBlock math={String.raw`\Theta_2`} inline /> is a nuisance parameter. In the Cox proportional hazards model the baseline hazard{' '}
            <MathBlock math="h" inline /> is a nuisance function while <MathBlock math={String.raw`\beta\in\mathbb R^d`} inline /> is the parameter of interest.
          </p>
        </div>
      ),
      prerequisites: ['statistical-model'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'semiparametric-model',
      displayName: 'Semiparametric Model',
      shortDefinition: 'A model with Θ = Θ₁ × Θ₂, where Θ₁ is finite-dimensional and of interest, and Θ₂ is an infinite-dimensional nuisance part.',
      content: (
        <div className="space-y-2">
          <p>
            Semiparametric models sit between <ConceptLink conceptId="parametric-model">parametric</ConceptLink> and{' '}
            <ConceptLink conceptId="nonparametric-model">nonparametric</ConceptLink> ones: we estimate only the finite-dimensional part and treat the rest as a{' '}
            <ConceptLink conceptId="nuisance-parameter">nuisance parameter</ConceptLink>.
          </p>
          <p>
            Example (Cox model): given <MathBlock math="X=x" inline />, <MathBlock math="Y" inline /> has CDF{' '}
            <MathBlock math={String.raw`F(t)=1-\exp\bigl(-\int_0^t h(u)e^{\beta^\top x}\,du\bigr)`} inline />. These models are not covered further in this course.
          </p>
        </div>
      ),
      prerequisites: ['parametric-model', 'nonparametric-model', 'nuisance-parameter'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'identifiability',
      displayName: 'Identifiability',
      shortDefinition: 'A parameter is identifiable when distinct parameter values always give distinct data distributions, so the map θ ↦ P_θ is injective.',
      content: (
        <div className="space-y-2">
          <p>Formally, θ is identifiable iff</p>
          <MathBlock math={String.raw`\theta\neq\theta' \;\Rightarrow\; \mathbb P_\theta\neq\mathbb P_{\theta'}\quad\Longleftrightarrow\quad \mathbb P_\theta=\mathbb P_{\theta'}\;\Rightarrow\;\theta=\theta'.`} />
          <p>
            If it fails, even infinitely many observations cannot tell some parameter values apart. Example: observing only{' '}
            <MathBlock math={String.raw`X_i=\mathbb 1_{Y_i\ge 0}`} inline /> with <MathBlock math={String.raw`Y_i\sim\mathcal N(\mu,\sigma^2)`} inline /> identifies
            only <MathBlock math={String.raw`\mu/\sigma`} inline />, since <MathBlock math={String.raw`\mathbb P(X_i=1)=\Phi(\mu/\sigma)`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['statistical-model'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'statistic',
      displayName: 'Statistic',
      shortDefinition: 'Any measurable function of the sample, i.e. anything you can compute exactly once the data are in hand, such as the sample mean or maximum.',
      content: (
        <div className="space-y-2">
          <p>
            Examples: <MathBlock math={String.raw`\bar X_n`} inline />, <MathBlock math={String.raw`\max_i X_i`} inline />,{' '}
            <MathBlock math={String.raw`X_1+\log(1+|X_n|)`} inline />, the sample variance. Rule of thumb: if you can compute it exactly from the data, it is measurable.
          </p>
          <p>Because the data are random, a statistic is itself a random variable with its own distribution.</p>
        </div>
      ),
      prerequisites: ['iid'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'estimator',
      displayName: 'Estimator',
      shortDefinition: 'A statistic used to guess the parameter θ, whose formula does not involve θ itself.',
      content: (
        <div className="space-y-2">
          <p>
            An estimator <MathBlock math={String.raw`\hat\theta_n`} inline /> of θ is a <ConceptLink conceptId="statistic">statistic</ConceptLink> whose expression does not depend on θ.
            In the kiss example, <MathBlock math={String.raw`\hat p=\bar R_n`} inline /> is an estimator of the proportion p of couples turning right.
          </p>
          <p>
            Even a constant like 0.645 is technically an estimator; what separates good from bad estimators are properties such as{' '}
            <ConceptLink conceptId="consistency">consistency</ConceptLink> and small <ConceptLink conceptId="quadratic-risk">risk</ConceptLink>.
          </p>
        </div>
      ),
      prerequisites: ['statistic', 'parametric-model'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'consistency',
      displayName: 'Consistency',
      shortDefinition: 'An estimator is consistent if it converges to the true parameter as the sample size grows: in probability (weak) or almost surely (strong).',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\hat\theta_n \xrightarrow[n\to\infty]{\mathbb P\ \text{(resp. a.s.)}} \theta \quad\text{w.r.t. } \mathbb P_\theta`} />
          <p>
            Weak consistency uses <ConceptLink conceptId="convergence-in-probability">convergence in probability</ConceptLink>; strong consistency uses{' '}
            <ConceptLink conceptId="convergence-almost-surely">almost-sure convergence</ConceptLink>. By the{' '}
            <ConceptLink conceptId="law-of-large-numbers">LLN</ConceptLink>, <MathBlock math={String.raw`\bar X_n`} inline /> is strongly consistent for the mean,
            while <MathBlock math="X_1" inline /> alone is not consistent.
          </p>
        </div>
      ),
      prerequisites: ['estimator', 'convergence-in-probability', 'convergence-almost-surely', 'law-of-large-numbers'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'asymptotic-normality',
      displayName: 'Asymptotic Normality',
      shortDefinition: 'An estimator is asymptotically normal if √n times its error converges in distribution to a centered Gaussian N(0, σ²).',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\sqrt n\,(\hat\theta_n-\theta)\xrightarrow[n\to\infty]{(d)}\mathcal N(0,\sigma^2)`} />
          <p>
            The constant σ² is the asymptotic variance of <MathBlock math={String.raw`\hat\theta_n`} inline />. By the{' '}
            <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink>, <MathBlock math={String.raw`\bar X_n`} inline /> for Bernoulli data is asymptotically
            normal with σ² = p(1 − p). The statement uses <ConceptLink conceptId="convergence-in-distribution">convergence in distribution</ConceptLink> and tells us
            the error is of order <MathBlock math={String.raw`\sigma/\sqrt n`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['estimator', 'convergence-in-distribution', 'central-limit-theorem'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'bias',
      displayName: 'Bias of an Estimator',
      shortDefinition: 'The difference between the expected value of an estimator and the true parameter; an estimator with zero bias is called unbiased.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\operatorname{bias}(\hat\theta_n)=\mathbb E[\hat\theta_n]-\theta`} />
          <p>
            Bias measures systematic error: where the <ConceptLink conceptId="estimator">estimator</ConceptLink> lands on average. For Bernoulli data,
            <MathBlock math={String.raw`\bar X_n`} inline />, <MathBlock math="X_1" inline /> and <MathBlock math={String.raw`(X_1+X_2)/2`} inline /> are all unbiased,
            while <MathBlock math={String.raw`\mathbb 1(X_1=1,X_2=1)`} inline /> has bias <MathBlock math={String.raw`p^2-p`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['estimator'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'estimator-variance',
      displayName: 'Variance of an Estimator',
      shortDefinition: 'The variance of an estimator viewed as a random variable: how much it fluctuates from sample to sample around its own mean.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\operatorname{var}(\hat\theta_n)=\mathbb E\bigl[(\hat\theta_n-\mathbb E[\hat\theta_n])^2\bigr]`} />
          <p>
            For Bernoulli data: <MathBlock math={String.raw`\operatorname{var}(\bar X_n)=p(1-p)/n`} inline />,{' '}
            <MathBlock math={String.raw`\operatorname{var}(X_1)=p(1-p)`} inline />, <MathBlock math={String.raw`\operatorname{var}((X_1+X_2)/2)=p(1-p)/2`} inline />.
            Using more data typically shrinks the variance of a sensible <ConceptLink conceptId="estimator">estimator</ConceptLink>.
          </p>
        </div>
      ),
      prerequisites: ['estimator'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
    {
      id: 'quadratic-risk',
      displayName: 'Quadratic Risk',
      shortDefinition: 'The expected squared distance between an estimator and the true parameter; it equals the variance plus the squared bias.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`R(\hat\theta_n)=\mathbb E\bigl[|\hat\theta_n-\theta|^2\bigr]=\operatorname{var}(\hat\theta_n)+\operatorname{bias}(\hat\theta_n)^2`} />
          <p>
            Also called the mean squared error. Low risk requires both small <ConceptLink conceptId="bias">bias</ConceptLink> and small{' '}
            <ConceptLink conceptId="estimator-variance">variance</ConceptLink>. If the risk tends to 0, the estimator is (weakly) consistent.
          </p>
        </div>
      ),
      prerequisites: ['bias', 'estimator-variance'],
      chapterOrigin: 'ch2',
      category: 'estimation',
    },
  ],

  searchKeywords: [
    'statistical model', 'sample space', 'parameter space', 'parametric', 'nonparametric', 'semiparametric',
    'nuisance parameter', 'identifiability', 'well specified', 'true parameter', 'statistic', 'estimator',
    'consistency', 'asymptotic normality', 'bias', 'unbiased', 'variance', 'quadratic risk', 'mean squared error', 'cox model',
  ],
}
