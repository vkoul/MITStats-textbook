import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch4Data: ChapterData = {
  quiz: [
    {
      id: 'ch4-q1',
      question: 'A test of H₀: p = 1/2 vs H₁: p ≠ 1/2 does not reject H₀ at level 5%. What is the correct conclusion?',
      options: [
        { id: 'a', text: 'The coin is fair: H₀ has been proven true.' },
        { id: 'b', text: 'There is a 95% probability that the coin is fair.' },
        { id: 'c', text: 'The data do not provide enough evidence against fairness at level 5%; the coin may or may not be fair.' },
        { id: 'd', text: 'The test has power 95%.' },
      ],
      correctId: 'c',
      explanation: 'Hypotheses are asymmetric: data are only used to try to disprove H₀. Failing to reject is a lack of evidence ("innocent until proven guilty"), not a proof of H₀. Option b is tempting but treats p as random — in the frequentist framework p is fixed and the test makes no probability statement about H₀ itself.',
    },
    {
      id: 'ch4-q2',
      question: 'Which event is a Type II error?',
      options: [
        { id: 'a', text: 'Rejecting H₀ when H₀ is true.' },
        { id: 'b', text: 'Not rejecting H₀ when H₁ is true.' },
        { id: 'c', text: 'Rejecting H₀ when H₁ is true.' },
        { id: 'd', text: 'Choosing a level α that is too small.' },
      ],
      correctId: 'b',
      explanation: 'A Type II error is a missed detection: ψ = 0 although θ ∈ Θ₁, and its probability is β_ψ(θ) = P_θ[ψ = 0]. Option a is the Type I error (a false alarm); option c is a correct decision.',
    },
    {
      id: 'ch4-q3',
      question: 'For a standardized statistic that is approximately N(0,1) under H₀, you switch from a two-sided test of H₁: θ ≠ θ₀ to the one-sided test of H₁: θ > θ₀, both at level 5%. How does the threshold change?',
      options: [
        { id: 'a', text: 'It goes from 1.645 to 1.96, because one-sided tests are stricter.' },
        { id: 'b', text: 'It stays at 1.96; the level is the same.' },
        { id: 'c', text: 'It goes from 1.96 (on |Tₙ|) to 1.645 (on Tₙ), because all 5% of the rejection probability now sits in one tail.' },
        { id: 'd', text: 'It goes from 1.96 to 0.98, half of the two-sided value.' },
      ],
      correctId: 'c',
      explanation: 'Two-sided: reject when |Tₙ| > q(α/2) = 1.96, splitting α into 2.5% per tail. One-sided: reject when Tₙ > q(α) = 1.645, putting the whole 5% in the right tail. Halving the threshold (d) confuses halving the probability with halving the quantile.',
    },
    {
      id: 'ch4-q4',
      question: 'Keeping the level fixed at α = 5%, you quadruple the sample size of a one-sided z-test. Assuming the true effect is positive, what happens to the power at that alternative?',
      options: [
        { id: 'a', text: 'It increases, because the distribution of Tₙ under the alternative shifts further from the threshold (by a factor 2 in √n).' },
        { id: 'b', text: 'It is unchanged, because the level is unchanged.' },
        { id: 'c', text: 'It decreases, because the threshold must grow with n.' },
        { id: 'd', text: 'It becomes exactly 1 − α.' },
      ],
      correctId: 'a',
      explanation: 'Under the alternative Tₙ ≈ N(√n·Δ, 1) with Δ = (μ − μ₀)/σ, so quadrupling n doubles the shift while the threshold q(α) stays put; β = Φ(q(α) − √n·Δ) shrinks. The level controls only the H₀ distribution, which does not move, so b is wrong.',
    },
    {
      id: 'ch4-q5',
      question: 'Testing H₀: p ≥ 0.33 vs H₁: p < 0.33 with ψ = 1{√n(p̂ − 0.33)/√(0.33·0.67) < −1.645}. Why is it enough to compute the Type I error at p = 0.33?',
      options: [
        { id: 'a', text: 'Because the MLE equals 0.33.' },
        { id: 'b', text: 'Because p ↦ P_p[ψ = 1] is decreasing on Θ₀ = [0.33, 1], so its maximum over Θ₀ is at the boundary p = 0.33.' },
        { id: 'c', text: 'Because the Type I error is the same for every p in Θ₀.' },
        { id: 'd', text: 'Because the level only has to hold for one value of p.' },
      ],
      correctId: 'b',
      explanation: 'The level requires α_ψ(p) ≤ α for every p ∈ Θ₀. The larger the true p, the less likely p̂ falls far below 0.33, so the rejection probability is largest at the boundary. Controlling the worst case p = 0.33 controls all of Θ₀. Option d drops the "for all θ ∈ Θ₀" part of the definition.',
    },
  ],

  flashcards: [
    { front: 'In a test ψ ∈ {0, 1}, what do ψ = 0 and ψ = 1 mean?', back: 'ψ = 0: H₀ is not rejected. ψ = 1: H₀ is rejected (in favour of H₁). A test is just a statistic taking values in {0, 1}.', chapter: 'ch4' },
    { front: 'Why are H₀ and H₁ not symmetric?', back: 'The data are only used to try to disprove H₀. A lack of evidence against H₀ does not show H₀ is true — "innocent until proven guilty".', chapter: 'ch4' },
    { front: 'Type I error function α_ψ: what does it map, and to what?', back: 'α_ψ : Θ₀ → [0, 1], θ ↦ P_θ[ψ = 1] — the probability of rejecting H₀ when it is actually true.', chapter: 'ch4' },
    { front: 'Type II error function β_ψ: what does it map, and to what?', back: 'β_ψ : Θ₁ → [0, 1], θ ↦ P_θ[ψ = 0] — the probability of not rejecting H₀ although H₁ is true.', chapter: 'ch4' },
    { front: 'How is the power π_ψ of a test defined on the slides?', back: 'π_ψ = inf over θ ∈ Θ₁ of (1 − β_ψ(θ)): the worst-case probability of correctly rejecting H₀ across the alternative.', chapter: 'ch4' },
    { front: 'When does a test have (asymptotic) level α?', back: 'Level α: α_ψ(θ) ≤ α for all θ ∈ Θ₀. Asymptotic level α: lim as n → ∞ of α_ψₙ(θ) ≤ α for all θ ∈ Θ₀.', chapter: 'ch4' },
    { front: 'Two-sided vs one-sided: thresholds for α = 5% with a statistic that is N(0,1) under H₀?', back: 'Two-sided (H₁: θ ≠ θ₀): reject if |Tₙ| > q(α/2) = 1.96. One-sided (H₁: θ > θ₀): reject if Tₙ > q(α) = 1.645.', chapter: 'ch4' },
    { front: 'Test statistic for H₀: p = 1/2 in a Bernoulli experiment?', back: 'Tₙ = |√n (p̂ₙ − 0.5)/√(0.5·0.5)|, where p̂ₙ = X̄ₙ. By the CLT it is approximately |N(0,1)| under H₀; reject if Tₙ > q(α/2).', chapter: 'ch4' },
    { front: 'Golden rule of p-values?', back: 'p-value ≤ α ⇔ H₀ is rejected by ψ_α at the (asymptotic) level α. The smaller the p-value, the more confidently we reject H₀.', chapter: 'ch4' },
    { front: 'Kiss example: 80 of 124 couples turn right. Test statistic and p-value for H₀: p = 1/2?', back: 'p̂ ≈ 0.645, Tₙ = √124 · 0.145/0.5 ≈ 3.23, two-sided p-value ≈ 2(1 − Φ(3.23)) ≈ 0.0012. Reject H₀ at 5% and even at 1%.', chapter: 'ch4' },
  ],

  formulas: [
    { name: 'Null vs alternative hypotheses', tex: String.raw`H_0:\ \theta\in\Theta_0 \quad\text{vs}\quad H_1:\ \theta\in\Theta_1,\qquad \Theta_0\cap\Theta_1=\emptyset`, chapter: 'ch4' },
    { name: 'Rejection region', tex: String.raw`R_\psi = \{x\in E^n : \psi(x)=1\}`, chapter: 'ch4' },
    { name: 'Type I and Type II error', tex: String.raw`\alpha_\psi(\theta)=\mathbb P_\theta[\psi=1]\ (\theta\in\Theta_0),\qquad \beta_\psi(\theta)=\mathbb P_\theta[\psi=0]\ (\theta\in\Theta_1)`, chapter: 'ch4' },
    { name: 'Power of a test', tex: String.raw`\pi_\psi=\inf_{\theta\in\Theta_1}\bigl(1-\beta_\psi(\theta)\bigr)`, chapter: 'ch4' },
    { name: 'Level and asymptotic level', tex: String.raw`\alpha_\psi(\theta)\le\alpha\ \ \forall\theta\in\Theta_0;\qquad \lim_{n\to\infty}\alpha_{\psi_n}(\theta)\le\alpha\ \ \forall\theta\in\Theta_0`, chapter: 'ch4' },
    { name: 'Generic form of a test', tex: String.raw`\psi=\mathbb 1\{T_n>c\},\qquad R_\psi=\{T_n>c\}`, chapter: 'ch4' },
    { name: 'Two-sided Bernoulli test', tex: String.raw`T_n=\left|\sqrt n\,\frac{\hat p_n-0.5}{\sqrt{0.5(1-0.5)}}\right|,\qquad \psi_\alpha=\mathbb 1\{T_n>q_{\alpha/2}\}`, chapter: 'ch4', note: 'Asymptotic level α by the CLT.' },
    { name: 'p-values for a z-statistic', tex: String.raw`\text{one-sided (}H_1:\theta>\theta_0\text{)}: 1-\Phi(t_{\rm obs});\qquad \text{two-sided}: 2\bigl(1-\Phi(|t_{\rm obs}|)\bigr)`, chapter: 'ch4' },
    { name: 'Golden rule', tex: String.raw`\text{p-value}\le\alpha \iff H_0 \text{ is rejected by } \psi_\alpha \text{ at (asymptotic) level } \alpha`, chapter: 'ch4' },
  ],

  concepts: [
    {
      id: 'hypothesis-test',
      displayName: 'Hypothesis Test',
      shortDefinition: 'A statistic ψ taking values in {0, 1} that decides, from the data, whether to reject the null hypothesis (ψ = 1) or not (ψ = 0).',
      content: (
        <div className="space-y-2">
          <p>Hypothesis testing answers a yes/no question about an unknown parameter of a <ConceptLink conceptId="statistical-model">statistical model</ConceptLink>. We split the parameter space into two disjoint pieces Θ₀ and Θ₁ and ask which one the true θ lies in.</p>
          <p>A test is a <ConceptLink conceptId="statistic">statistic</ConceptLink> <MathBlock math={String.raw`\psi\in\{0,1\}`} inline />: if ψ = 0 we do not reject H₀, if ψ = 1 we reject it. Most tests look like <MathBlock math={String.raw`\psi=\mathbb 1\{T_n>c\}`} inline /> for a test statistic Tₙ and a threshold c.</p>
        </div>
      ),
      prerequisites: ['statistical-model', 'statistic'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'null-hypothesis',
      displayName: 'Null Hypothesis (H₀)',
      shortDefinition: 'The default claim H₀: θ ∈ Θ₀ that a test tries to disprove; the data can reject it but never prove it.',
      content: (
        <div className="space-y-2">
          <p>The null hypothesis is the "status quo" statement, e.g. "the coin is fair" (p = 1/2) or "the ER waiting time is at most 30 minutes" (μ ≤ 30). When H₀ fixes the whole distribution (as p = 1/2 does for a coin), the test statistic's distribution under H₀ can be computed without a plug-in; any parameters H₀ leaves free, such as an unknown σ, must still be estimated.</p>
          <p>Because the data are only used to look for evidence <em>against</em> H₀, not rejecting it does not mean it is true — innocent until proven guilty.</p>
        </div>
      ),
      prerequisites: ['parameter-space'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'alternative-hypothesis',
      displayName: 'Alternative Hypothesis (H₁)',
      shortDefinition: 'The competing claim H₁: θ ∈ Θ₁, disjoint from the null, that we accept when the data provide enough evidence against H₀.',
      content: (
        <div className="space-y-2">
          <p>The alternative is usually the claim the investigator hopes to establish: "WilMA boards faster than R2F", "this hospital has a longer wait", "the new algorithm has fewer false positives".</p>
          <p>Its shape decides the test: <MathBlock math={String.raw`\theta\neq\theta_0`} inline /> gives a two-sided test, while <MathBlock math={String.raw`\theta>\theta_0`} inline /> or <MathBlock math={String.raw`\theta<\theta_0`} inline /> gives a one-sided test.</p>
        </div>
      ),
      prerequisites: ['null-hypothesis'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'test-statistic',
      displayName: 'Test Statistic',
      shortDefinition: 'The statistic Tₙ, computable from the data, whose large values signal evidence against H₀; a test rejects when Tₙ exceeds a threshold c.',
      content: (
        <div className="space-y-2">
          <p>A good test statistic has a known (often asymptotic) distribution under H₀. For a mean or a proportion, the <ConceptLink conceptId="central-limit-theorem">CLT</ConceptLink> gives the standardized statistic</p>
          <MathBlock math={String.raw`T_n=\sqrt n\,\frac{\bar X_n-\mu_0}{\sigma}\ \approx\ \mathcal N(0,1)\ \text{ under } H_0.`} />
          <p>The test then has the form <MathBlock math={String.raw`\psi=\mathbb 1\{T_n>c\}`} inline /> (or <MathBlock math={String.raw`\mathbb 1\{|T_n|>c\}`} inline /> for two-sided problems).</p>
        </div>
      ),
      prerequisites: ['statistic', 'central-limit-theorem', 'hypothesis-test'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'rejection-region',
      displayName: 'Rejection Region',
      shortDefinition: 'The set of samples for which the test rejects H₀: R_ψ = {x ∈ Eⁿ : ψ(x) = 1}, typically {Tₙ > c}.',
      content: (
        <div className="space-y-2">
          <p>The rejection region lives in the space Eⁿ where the whole sample (X₁, …, Xₙ) lives:</p>
          <MathBlock math={String.raw`R_\psi=\{x\in E^n:\ \psi(x)=1\},\qquad \psi(x)=\mathbb 1\{x\in R_\psi\}.`} />
          <p>For a test built from a <ConceptLink conceptId="test-statistic">test statistic</ConceptLink> it is simply <MathBlock math={String.raw`\{T_n>c\}`} inline />. One-sided and two-sided tests have different rejection regions: one tail versus both tails.</p>
        </div>
      ),
      prerequisites: ['hypothesis-test', 'test-statistic'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'type-1-error',
      displayName: 'Type I Error',
      shortDefinition: 'Rejecting H₀ when it is actually true (a false alarm); its probability as a function of θ ∈ Θ₀ is α_ψ(θ) = P_θ[ψ = 1].',
      content: (
        <div className="space-y-2">
          <p>The Type I error function is</p>
          <MathBlock math={String.raw`\alpha_\psi:\Theta_0\to[0,1],\qquad \theta\mapsto\mathbb P_\theta[\psi=1].`} />
          <p>It is the error we control directly by choosing the <ConceptLink conceptId="level-of-test">level</ConceptLink>: in the juror analogy, it is convicting an innocent defendant.</p>
        </div>
      ),
      prerequisites: ['null-hypothesis', 'rejection-region'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'type-2-error',
      displayName: 'Type II Error',
      shortDefinition: 'Failing to reject H₀ although H₁ is true (a missed detection); its probability for θ ∈ Θ₁ is β_ψ(θ) = P_θ[ψ = 0].',
      content: (
        <div className="space-y-2">
          <p>The Type II error function is</p>
          <MathBlock math={String.raw`\beta_\psi:\Theta_1\to[0,1],\qquad \theta\mapsto\mathbb P_\theta[\psi=0].`} />
          <p>It is not fixed by the level; it shrinks as the sample size grows or as the true θ moves further from Θ₀. In the juror analogy it is acquitting a guilty defendant.</p>
        </div>
      ),
      prerequisites: ['alternative-hypothesis', 'type-1-error'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'level-of-test',
      displayName: 'Level of a Test',
      shortDefinition: 'A test has level α if its Type I error is at most α for every θ in Θ₀; asymptotic level α if this holds in the limit n → ∞.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\alpha_\psi(\theta)\le\alpha\ \ \forall\theta\in\Theta_0\qquad\text{or}\qquad\lim_{n\to\infty}\alpha_{\psi_n}(\theta)\le\alpha\ \ \forall\theta\in\Theta_0.`} />
          <p>Think α = 5% or 1%. The level is a <em>worst-case</em> guarantee over the whole null: for a composite null such as p ≥ 0.33, we must find the θ ∈ Θ₀ that maximizes the Type I error (here the boundary p = 0.33). Thresholds come from <ConceptLink conceptId="gaussian-quantile">Gaussian quantiles</ConceptLink> such as <MathBlock math={String.raw`q_\alpha=1.645`} inline /> and <MathBlock math={String.raw`q_{\alpha/2}=1.96`} inline />.</p>
        </div>
      ),
      prerequisites: ['type-1-error', 'gaussian-quantile'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'power-of-test',
      displayName: 'Power of a Test',
      shortDefinition: 'The probability of correctly rejecting H₀ when H₁ holds, 1 − β_ψ(θ); the slides define π_ψ as its infimum over θ ∈ Θ₁.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\pi_\psi=\inf_{\theta\in\Theta_1}\bigl(1-\beta_\psi(\theta)\bigr).`} />
          <p>The pointwise version θ ↦ 1 − β_ψ(θ) (the power function) is what one usually plots. For a one-sided z-test of μ = μ₀ against μ &gt; μ₀,</p>
          <MathBlock math={String.raw`1-\beta_\psi(\mu)\approx 1-\Phi\!\left(q_\alpha-\sqrt n\,\frac{\mu-\mu_0}{\sigma}\right),`} />
          <p>which grows with n and with the effect size, while the <ConceptLink conceptId="level-of-test">level</ConceptLink> stays fixed.</p>
        </div>
      ),
      prerequisites: ['type-2-error', 'level-of-test'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'one-sided-test',
      displayName: 'One-Sided Test',
      shortDefinition: 'A test of H₀: θ = θ₀ (or θ ≤ θ₀) against H₁: θ > θ₀ or θ < θ₀; it rejects in only one tail, e.g. when Tₙ > q(α).',
      content: (
        <div className="space-y-2">
          <p>When only one direction of departure matters — the ER wait is <em>longer</em>, the new boarding method is <em>faster</em>, fewer than a third get their news on YouTube — we put all of α in one tail:</p>
          <MathBlock math={String.raw`\psi_\alpha=\mathbb 1\{T_n>q_\alpha\}\quad(\text{or } \mathbb 1\{T_n<-q_\alpha\}),\qquad q_{5\%}=1.645.`} />
        </div>
      ),
      prerequisites: ['alternative-hypothesis', 'rejection-region'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'two-sided-test',
      displayName: 'Two-Sided Test',
      shortDefinition: 'A test of H₀: θ = θ₀ against H₁: θ ≠ θ₀; it rejects when |Tₙ| is large, splitting α equally between the two tails.',
      content: (
        <div className="space-y-2">
          <p>For the fair-coin or kiss questions, departures in either direction count as evidence. With Tₙ approximately N(0,1) under H₀,</p>
          <MathBlock math={String.raw`\psi_\alpha=\mathbb 1\{|T_n|>q_{\alpha/2}\},\qquad q_{2.5\%}=1.96,`} />
          <p>which has asymptotic level α. Compare with the <ConceptLink conceptId="one-sided-test">one-sided test</ConceptLink>, whose threshold is smaller at the same level.</p>
        </div>
      ),
      prerequisites: ['alternative-hypothesis', 'rejection-region', 'gaussian-quantile'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
    {
      id: 'p-value',
      displayName: 'p-value',
      shortDefinition: 'The smallest (asymptotic) level α at which the test ψ_α rejects H₀ on the observed data; it is random because it depends on the sample.',
      content: (
        <div className="space-y-2">
          <p>Golden rule: <MathBlock math={String.raw`\text{p-value}\le\alpha\iff H_0\text{ is rejected by }\psi_\alpha.`} inline /> The smaller the p-value, the more confidently we reject H₀.</p>
          <p>For a z-statistic it is the H₀-probability of a value at least as extreme as the one observed: <MathBlock math={String.raw`1-\Phi(t_{\rm obs})`} inline /> one-sided, <MathBlock math={String.raw`2(1-\Phi(|t_{\rm obs}|))`} inline /> two-sided. It is <em>not</em> the probability that H₀ is true.</p>
        </div>
      ),
      prerequisites: ['level-of-test', 'test-statistic'],
      chapterOrigin: 'ch4',
      category: 'testing',
    },
  ],

  searchKeywords: [
    'hypothesis testing', 'null hypothesis', 'alternative hypothesis', 'type i error', 'type ii error',
    'level', 'power', 'test statistic', 'rejection region', 'one-sided test', 'two-sided test',
    'p-value', 'plane boarding', 'er waiting time', 'fair coin', 'bernoulli test', 'z-test', 'significance',
  ],
}
