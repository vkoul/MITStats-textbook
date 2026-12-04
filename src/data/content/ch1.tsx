import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch1Data: ChapterData = {
  quiz: [
    {
      id: 'ch1-q1',
      question: 'In the Nature (2003) kissing study, 80 of n = 124 couples turned their heads to the right. What is the estimate p̂ of the proportion p of right-turning couples?',
      options: [
        { id: 'a', text: '0.500' },
        { id: 'b', text: '0.645' },
        { id: 'c', text: '0.800' },
        { id: 'd', text: '0.355' },
      ],
      correctId: 'b',
      explanation: 'p̂ is the sample mean of the indicators Rᵢ: p̂ = 80/124 ≈ 0.645. The value 0.355 is the proportion turning LEFT (44/124), and 0.80 confuses the count 80 with a proportion.',
    },
    {
      id: 'ch1-q2',
      question: 'Let Z ∼ N(0, 1). What is P(|Z| > 1.96)?',
      options: [
        { id: 'a', text: '2.5%' },
        { id: 'b', text: '5%' },
        { id: 'c', text: '10%' },
        { id: 'd', text: '1.96%' },
      ],
      correctId: 'b',
      explanation: '1.96 is the quantile q₀.₀₂₅: P(Z > 1.96) = 2.5%. By symmetry the left tail P(Z < −1.96) is another 2.5%, so the two-sided probability is 5%. Answering 2.5% forgets the second tail.',
    },
    {
      id: 'ch1-q3',
      question: 'Which of the following implications between modes of convergence is always true?',
      options: [
        { id: 'a', text: 'Convergence in distribution implies convergence in probability.' },
        { id: 'b', text: 'Almost-sure convergence implies convergence in probability.' },
        { id: 'c', text: 'Convergence in probability implies almost-sure convergence.' },
        { id: 'd', text: 'All three modes of convergence are equivalent.' },
      ],
      correctId: 'b',
      explanation: 'The hierarchy is a.s. ⇒ in probability ⇒ in distribution, and none of the arrows reverses in general. Option c is the tempting one: a sequence can converge in probability without converging a.s. (independent Xₙ ∼ Ber(1/n) is the classic example).',
    },
    {
      id: 'ch1-q4',
      question: 'For the kiss data the CLT gives P(|R̄ₙ − p| ≥ 0.084) ≈ 5%, while Hoeffding’s inequality only guarantees P(|R̄ₙ − p| ≥ 0.084) ≤ 0.35. Why is the Hoeffding number so much larger?',
      options: [
        { id: 'a', text: 'Hoeffding’s inequality does not apply to Bernoulli variables.' },
        { id: 'b', text: 'Hoeffding is a guarantee valid for every n that uses only boundedness in [a, b], so it is conservative; the CLT is a sharper approximation that is only exact as n → ∞.' },
        { id: 'c', text: 'The CLT overestimates tail probabilities, so the true value is closer to 0.35.' },
        { id: 'd', text: 'Hoeffding uses the variance p(1 − p) while the CLT uses 1/4.' },
      ],
      correctId: 'b',
      explanation: 'Hoeffding is a non-asymptotic upper bound: it must hold for every bounded distribution and every n, so it is loose. The CLT approximation is much tighter for n = 124 but carries no finite-n guarantee. Option d has it backwards: Hoeffding never uses the variance at all, only the range b − a.',
    },
    {
      id: 'ch1-q5',
      question: 'Suppose Tₙ → Z ∼ N(0, 1) in distribution and Uₙ → 2 in probability. What is the limit in distribution of TₙUₙ + Uₙ?',
      options: [
        { id: 'a', text: 'N(2, 4)' },
        { id: 'b', text: 'N(2, 2)' },
        { id: 'c', text: 'N(0, 1)' },
        { id: 'd', text: 'It cannot be determined, because sums and products do not preserve convergence in distribution.' },
      ],
      correctId: 'a',
      explanation: 'Because Uₙ has a deterministic limit u = 2, Slutsky’s theorem applies: TₙUₙ → 2Z and adding Uₙ gives 2Z + 2. By affine invariance 2Z + 2 ∼ N(2, 2²) = N(2, 4). Option d would be right if the limit of Uₙ were random; Slutsky is exactly the exception for constant limits. Option b forgets to square the scale factor.',
    },
  ],

  flashcards: [
    { front: 'What three modeling assumptions turn the kiss data R₁, …, Rₙ into something we can analyze?', back: 'Each Rᵢ is a random variable; each Rᵢ ∼ Ber(p) with the same p; and R₁, …, Rₙ are mutually independent. Together: R₁, …, Rₙ are i.i.d. Ber(p).', chapter: 'ch1' },
    { front: 'State the CLT for i.i.d. X₁, …, Xₙ with mean μ and variance σ².', back: '√n (X̄ₙ − μ)/σ converges in distribution to N(0, 1); equivalently √n (X̄ₙ − μ) → N(0, σ²).', chapter: 'ch1' },
    { front: 'Hoeffding’s inequality for i.i.d. Xᵢ ∈ [a, b] a.s.: bound on P(|X̄ₙ − μ| ≥ ε)?', back: 'P(|X̄ₙ − μ| ≥ ε) ≤ 2 exp(−2nε²/(b − a)²) for every ε > 0 and every n — no large-sample approximation needed.', chapter: 'ch1' },
    { front: 'Chebyshev’s inequality and the weak LLN it implies?', back: 'P(|X − μ| ≥ t) ≤ σ²/t². Applied to X̄ₙ (variance σ²/n): P(|X̄ₙ − μ| ≥ ε) ≤ σ²/(nε²) → 0.', chapter: 'ch1' },
    { front: 'If X ∼ N(μ, σ²), what is the distribution of aX + b?', back: 'N(aμ + b, a²σ²). Gaussians are invariant under affine transformations; with a = 1/σ, b = −μ/σ this gives the standardization Z = (X − μ)/σ ∼ N(0, 1).', chapter: 'ch1' },
    { front: 'Define the quantile qα of order 1 − α of a random variable X.', back: 'The number qα with P(X ≤ qα) = 1 − α, i.e. qα = F⁻¹(1 − α) when the CDF F is invertible. For Z ∼ N(0, 1): q₀.₀₂₅ = 1.96, q₀.₀₅ = 1.65, q₀.₁ = 1.28.', chapter: 'ch1' },
    { front: 'Order the three modes of convergence from strongest to weakest.', back: 'Almost surely ⇒ in probability ⇒ in distribution. The reverse implications fail in general (except that convergence in distribution to a constant implies convergence in probability).', chapter: 'ch1' },
    { front: 'Xₙ ∼ Ber(1/n). Does Xₙ converge in probability, and to what? What is lim E[cos(Xₙ)]?', back: 'P(|Xₙ| > ε) = 1/n → 0 for 0 < ε < 1, so Xₙ → 0 in probability (hence in distribution). E[cos Xₙ] → E[cos 0] = 1.', chapter: 'ch1' },
    { front: 'What extra condition does Slutsky’s theorem need to combine Tₙ → T (d) with Uₙ?', back: 'Uₙ must converge in probability to a deterministic constant u. Then Tₙ + Uₙ → T + u, TₙUₙ → Tu, and (if u ≠ 0) Tₙ/Uₙ → T/u, all in distribution.', chapter: 'ch1' },
    { front: 'Continuous mapping: if √n(R̄ₙ − p) → N(0, p(1 − p)), what does it NOT tell you about f(R̄ₙ)?', back: 'It gives f(√n(R̄ₙ − p)) → f(Y), Y ∼ N(0, p(1 − p)). It does not give the limit of √n[f(R̄ₙ) − f(p)]; that needs the Delta method.', chapter: 'ch1' },
  ],

  formulas: [
    { name: 'Sample mean', tex: String.raw`\bar X_n = \frac1n\sum_{i=1}^n X_i`, chapter: 'ch1', note: 'In the kiss example, p̂ = R̄ₙ.' },
    { name: 'Law of large numbers', tex: String.raw`\bar X_n \xrightarrow[n\to\infty]{\mathbb P,\ \text{a.s.}} \mu`, chapter: 'ch1' },
    { name: 'Central limit theorem', tex: String.raw`\sqrt n\,\frac{\bar X_n-\mu}{\sigma}\xrightarrow[n\to\infty]{(d)}\mathcal N(0,1)`, chapter: 'ch1', note: 'Equivalently √n(X̄ₙ − μ) → N(0, σ²).' },
    { name: 'Hoeffding’s inequality', tex: String.raw`\mathbb P\big[|\bar X_n-\mu|\ge\varepsilon\big]\le 2e^{-\frac{2n\varepsilon^2}{(b-a)^2}},\quad X\in[a,b]\text{ a.s.}`, chapter: 'ch1', note: 'Valid for every n ≥ 1.' },
    { name: 'Markov’s inequality', tex: String.raw`\mathbb P(X\ge t)\le\frac{\mathbb E[X]}{t},\quad X\ge 0,\ t>0`, chapter: 'ch1' },
    { name: 'Chebyshev’s inequality', tex: String.raw`\mathbb P(|X-\mu|\ge t)\le\frac{\sigma^2}{t^2}`, chapter: 'ch1' },
    { name: 'Gaussian density', tex: String.raw`f_{\mu,\sigma^2}(x)=\frac{1}{\sigma\sqrt{2\pi}}\exp\Big(-\frac{(x-\mu)^2}{2\sigma^2}\Big)`, chapter: 'ch1' },
    { name: 'Standardization', tex: String.raw`Z=\frac{X-\mu}{\sigma}\sim\mathcal N(0,1),\qquad \mathbb P(u\le X\le v)=\mathbb P\Big(\frac{u-\mu}{\sigma}\le Z\le\frac{v-\mu}{\sigma}\Big)`, chapter: 'ch1' },
    { name: 'Quantile of order 1 − α', tex: String.raw`\mathbb P(X\le q_\alpha)=1-\alpha,\qquad \mathbb P(|Z|>q_{\alpha/2})=\alpha`, chapter: 'ch1' },
    { name: 'Slutsky’s theorem', tex: String.raw`T_n\xrightarrow{(d)}T,\ U_n\xrightarrow{\mathbb P}u\ \Rightarrow\ T_n+U_n\xrightarrow{(d)}T+u,\ \ T_nU_n\xrightarrow{(d)}Tu`, chapter: 'ch1' },
  ],

  concepts: [
    {
      id: 'iid',
      displayName: 'i.i.d. (Independent and Identically Distributed)',
      shortDefinition: 'Random variables are i.i.d. when they are mutually independent and all share the same distribution.',
      content: (
        <div className="space-y-2">
          <p>
            We say <MathBlock math={String.raw`X_1,\dots,X_n`} inline /> are i.i.d. if they are mutually
            independent and every <MathBlock math={String.raw`X_i`} inline /> has the same distribution as a generic
            copy <MathBlock math="X" inline />. It is the default modeling assumption for repeated, unrelated
            measurements of the same phenomenon.
          </p>
          <p>
            In the kiss example the assumption reads <MathBlock math={String.raw`R_1,\dots,R_n \overset{\text{iid}}{\sim}\mathrm{Ber}(p)`} inline />:
            the same right-turn probability for every couple, and couples observed at different places and times do
            not influence each other. Almost every theorem of this chapter (LLN, CLT, Hoeffding) starts from it.
          </p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'sample-mean',
      displayName: 'Sample Mean',
      shortDefinition: 'The average of the observations, X̄ₙ = (1/n)(X₁ + … + Xₙ); itself a random variable that fluctuates around the true mean.',
      content: (
        <div className="space-y-2">
          <p>
            The sample mean is <MathBlock math={String.raw`\bar X_n=\frac1n\sum_{i=1}^n X_i`} inline />. Because the
            data are random, <MathBlock math={String.raw`\bar X_n`} inline /> is random too. For{' '}
            <ConceptLink conceptId="iid">i.i.d.</ConceptLink> data with mean μ and variance σ² it has{' '}
            <MathBlock math={String.raw`\mathbb E[\bar X_n]=\mu`} inline /> and{' '}
            <MathBlock math={String.raw`\mathrm{Var}(\bar X_n)=\sigma^2/n`} inline />.
          </p>
          <p>
            With 0/1 data the sample mean is a proportion: in the kiss study p̂ = R̄ₙ = 80/124 ≈ 0.645.
          </p>
        </div>
      ),
      prerequisites: ['iid'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'convergence-in-probability',
      displayName: 'Convergence in Probability',
      shortDefinition: 'Tₙ converges in probability to T if, for every ε > 0, the chance that Tₙ is at least ε away from T goes to zero.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{\mathbb P}T\iff \mathbb P\big[|T_n-T|\ge\varepsilon\big]\xrightarrow[n\to\infty]{}0\quad\forall\varepsilon>0`} />
          <p>
            Large deviations become ever less likely, although an occasional big one is still allowed for each n. It
            is the mode of the weak law of large numbers and the one behind the word "consistent" for estimators.
          </p>
          <p>
            Example: if <MathBlock math={String.raw`X_n\sim\mathrm{Ber}(1/n)`} inline /> then{' '}
            <MathBlock math={String.raw`\mathbb P(|X_n|>\varepsilon)=1/n\to0`} inline />, so{' '}
            <MathBlock math={String.raw`X_n\to0`} inline /> in probability.
          </p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'convergence-almost-surely',
      displayName: 'Almost-Sure Convergence',
      shortDefinition: 'Tₙ converges almost surely to T if the set of outcomes ω where the numbers Tₙ(ω) converge to T(ω) has probability one.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{\text{a.s.}}T\iff\mathbb P\Big[\big\{\omega: T_n(\omega)\xrightarrow[n\to\infty]{}T(\omega)\big\}\Big]=1`} />
          <p>
            Think of one realized sequence of data: with probability one, the ordinary sequence of numbers{' '}
            <MathBlock math={String.raw`T_n(\omega)`} inline /> converges. This is the strongest of the three modes;
            it implies <ConceptLink conceptId="convergence-in-probability">convergence in probability</ConceptLink> with
            the same limit. The strong law of large numbers is an a.s. statement.
          </p>
        </div>
      ),
      prerequisites: ['convergence-in-probability'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'convergence-in-distribution',
      displayName: 'Convergence in Distribution',
      shortDefinition: 'Tₙ converges in distribution to T if E[f(Tₙ)] → E[f(T)] for every continuous bounded f; only the distributions need to approach each other.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{(d)}T\iff\mathbb E[f(T_n)]\xrightarrow[n\to\infty]{}\mathbb E[f(T)]\ \text{ for all continuous bounded } f`} />
          <p>
            The weakest mode: it says nothing about Tₙ and T being close as random variables, only that their
            distributions are. It is implied by{' '}
            <ConceptLink conceptId="convergence-in-probability">convergence in probability</ConceptLink>. When the limit
            has a density (e.g. Gaussian) it gives{' '}
            <MathBlock math={String.raw`\mathbb P(a\le T_n\le b)\to\mathbb P(a\le T\le b)`} inline />, which is all we
            need to compute approximate probabilities from the CLT.
          </p>
        </div>
      ),
      prerequisites: ['convergence-in-probability'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'markov-inequality',
      displayName: 'Markov’s Inequality',
      shortDefinition: 'For a nonnegative random variable X and any t > 0, P(X ≥ t) ≤ E[X]/t.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\mathbb P(X\ge t)\le\frac{\mathbb E[X]}{t},\qquad X\ge0,\ t>0`} />
          <p>
            A random variable that is never negative cannot put much mass far above its mean. The proof is one line:{' '}
            <MathBlock math={String.raw`X\ge t\,\mathbf 1\{X\ge t\}`} inline />, then take expectations. It is crude, but
            it is the parent of Chebyshev’s and (via exponential moments) Hoeffding’s inequalities.
          </p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'chebyshev-inequality',
      displayName: 'Chebyshev’s Inequality',
      shortDefinition: 'For any X with mean μ and variance σ², P(|X − μ| ≥ t) ≤ σ²/t²; deviations of many standard deviations are rare.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\mathbb P(|X-\mu|\ge t)\le\frac{\sigma^2}{t^2}`} />
          <p>
            Apply <ConceptLink conceptId="markov-inequality">Markov’s inequality</ConceptLink> to the nonnegative variable{' '}
            <MathBlock math={String.raw`(X-\mu)^2`} inline /> at level <MathBlock math="t^2" inline />. Applied to the
            sample mean (variance σ²/n) it gives{' '}
            <MathBlock math={String.raw`\mathbb P(|\bar X_n-\mu|\ge\varepsilon)\le\sigma^2/(n\varepsilon^2)\to0`} inline />,
            a two-line proof of the weak law of large numbers.
          </p>
        </div>
      ),
      prerequisites: ['markov-inequality'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'law-of-large-numbers',
      displayName: 'Law of Large Numbers (LLN)',
      shortDefinition: 'For i.i.d. data with finite mean μ, the sample mean converges to μ, in probability (weak law) and almost surely (strong law).',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\bar X_n=\frac1n\sum_{i=1}^nX_i\xrightarrow[n\to\infty]{\mathbb P,\ \text{a.s.}}\mu=\mathbb E[X]`} />
          <p>
            The <ConceptLink conceptId="sample-mean">sample mean</ConceptLink> of i.i.d. observations settles down on the
            true mean. The weak law is a statement of{' '}
            <ConceptLink conceptId="convergence-in-probability">convergence in probability</ConceptLink>; the strong law
            upgrades it to <ConceptLink conceptId="convergence-almost-surely">almost-sure convergence</ConceptLink>.
          </p>
          <p>
            In statistics it is the reason averages are good ("consistent") estimators: R̄ₙ → p in the kiss example.
            It says nothing about how fast; that is the job of the CLT and of concentration inequalities.
          </p>
        </div>
      ),
      prerequisites: ['sample-mean', 'convergence-in-probability', 'convergence-almost-surely'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'central-limit-theorem',
      displayName: 'Central Limit Theorem (CLT)',
      shortDefinition: 'For i.i.d. data with mean μ and finite variance σ², the standardized sample mean √n(X̄ₙ − μ)/σ converges in distribution to N(0, 1).',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\sqrt n\,\frac{\bar X_n-\mu}{\sigma}\xrightarrow[n\to\infty]{(d)}\mathcal N(0,1)\qquad\Big(\text{equivalently }\sqrt n(\bar X_n-\mu)\xrightarrow{(d)}\mathcal N(0,\sigma^2)\Big)`} />
          <p>
            Whatever the shape of the distribution of X, the fluctuations of the{' '}
            <ConceptLink conceptId="sample-mean">sample mean</ConceptLink> around μ are approximately Gaussian with
            standard deviation σ/√n. It is a statement of{' '}
            <ConceptLink conceptId="convergence-in-distribution">convergence in distribution</ConceptLink>, the weakest
            mode, but strong enough to compute probabilities such as{' '}
            <MathBlock math={String.raw`\mathbb P(|\bar X_n-\mu|\ge\varepsilon)`} inline />. Rule of thumb from lecture:
            n ≥ 30.
          </p>
        </div>
      ),
      prerequisites: ['sample-mean', 'convergence-in-distribution'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'hoeffding-inequality',
      displayName: 'Hoeffding’s Inequality',
      shortDefinition: 'For i.i.d. variables bounded in [a, b], P(|X̄ₙ − μ| ≥ ε) ≤ 2exp(−2nε²/(b − a)²) for every n, not just asymptotically.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`\mathbb P\big[|\bar X_n-\mu|\ge\varepsilon\big]\le2\exp\Big(-\frac{2n\varepsilon^2}{(b-a)^2}\Big)\qquad\forall\varepsilon>0`} />
          <p>
            Hoeffding (1963). It requires <ConceptLink conceptId="iid">i.i.d.</ConceptLink> observations with{' '}
            <MathBlock math={String.raw`X\in[a,b]`} inline /> almost surely, and it holds even for small n, which is its
            selling point over the CLT. The price: it is conservative. In the kiss example it gives ≤ 0.35 where the
            CLT says ≈ 5%.
          </p>
          <p>
            Setting <MathBlock math={String.raw`\varepsilon=c/\sqrt n`} inline /> for Bernoulli data shows the same √n
            scaling as the CLT: <MathBlock math={String.raw`\mathbb P(|\bar X_n-p|\ge c/\sqrt n)\le2e^{-2c^2}`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['sample-mean', 'iid'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'gaussian-quantile',
      displayName: 'Gaussian Quantile',
      shortDefinition: 'The number qα with P(Z ≤ qα) = 1 − α for Z ∼ N(0, 1); for example q₀.₀₂₅ = 1.96, so P(|Z| > 1.96) = 5%.',
      content: (
        <div className="space-y-2">
          <p>
            For α ∈ (0, 1), the quantile of order 1 − α of a random variable X is the number{' '}
            <MathBlock math={String.raw`q_\alpha`} inline /> such that{' '}
            <MathBlock math={String.raw`\mathbb P(X\le q_\alpha)=1-\alpha`} inline />, i.e.{' '}
            <MathBlock math={String.raw`q_\alpha=F^{-1}(1-\alpha)`} inline /> when the CDF F is invertible, so{' '}
            <MathBlock math={String.raw`\mathbb P(X>q_\alpha)=\alpha`} inline />.
          </p>
          <p>
            For Z ∼ N(0, 1), symmetry gives <MathBlock math={String.raw`\mathbb P(|Z|>q_{\alpha/2})=\alpha`} inline />.
            Values to memorize: q₀.₀₂₅ = 1.96, q₀.₀₅ = 1.65, q₀.₁ = 1.28. These numbers turn the CLT into concrete
            error bars.
          </p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'slutsky-theorem',
      displayName: 'Slutsky’s Theorem',
      shortDefinition: 'If Tₙ converges in distribution to T and Uₙ converges in probability to a constant u, then Tₙ + Uₙ, TₙUₙ and Tₙ/Uₙ converge to T + u, Tu and T/u.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`T_n\xrightarrow{(d)}T,\ \ U_n\xrightarrow{\mathbb P}u\ \Longrightarrow\ T_n+U_n\xrightarrow{(d)}T+u,\quad T_nU_n\xrightarrow{(d)}Tu,\quad \frac{T_n}{U_n}\xrightarrow{(d)}\frac Tu\ (u\ne0)`} />
          <p>
            Sums and products do not in general preserve{' '}
            <ConceptLink conceptId="convergence-in-distribution">convergence in distribution</ConceptLink>, but they do
            when one of the two sequences converges{' '}
            <ConceptLink conceptId="convergence-in-probability">in probability</ConceptLink> to a deterministic limit.
            The constant limit u is essential.
          </p>
          <p>
            Typical use: replace an unknown σ in the CLT by a consistent estimate, e.g.{' '}
            <MathBlock math={String.raw`\sqrt n\,(\bar R_n-p)/\sqrt{\bar R_n(1-\bar R_n)}\xrightarrow{(d)}\mathcal N(0,1)`} inline />.
          </p>
        </div>
      ),
      prerequisites: ['convergence-in-distribution', 'convergence-in-probability'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
    {
      id: 'continuous-mapping-theorem',
      displayName: 'Continuous Mapping Theorem',
      shortDefinition: 'If Tₙ converges to T (a.s., in probability or in distribution) and f is continuous, then f(Tₙ) converges to f(T) in the same mode.',
      content: (
        <div className="space-y-2">
          <MathBlock math={String.raw`T_n\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P/(d)}T\ \Longrightarrow\ f(T_n)\xrightarrow[n\to\infty]{\text{a.s.}/\mathbb P/(d)}f(T)`} />
          <p>
            Continuous functions preserve all three modes:{' '}
            <ConceptLink conceptId="convergence-almost-surely">a.s.</ConceptLink>,{' '}
            <ConceptLink conceptId="convergence-in-probability">in probability</ConceptLink> and{' '}
            <ConceptLink conceptId="convergence-in-distribution">in distribution</ConceptLink>. For a constant limit, f
            only needs to be continuous at that point: R̄ₙ → p gives 1/R̄ₙ → 1/p when p &gt; 0.
          </p>
          <p>
            Caution: from √n(R̄ₙ − p) → N(0, p(1 − p)) it gives the limit of f(√n(R̄ₙ − p)), not of
            √n[f(R̄ₙ) − f(p)]. The latter requires the Delta method.
          </p>
        </div>
      ),
      prerequisites: ['convergence-almost-surely', 'convergence-in-probability', 'convergence-in-distribution'],
      chapterOrigin: 'ch1',
      category: 'probability',
    },
  ],

  searchKeywords: [
    'statistics vs probability', 'kiss example', 'head turning', 'iid', 'sample mean', 'law of large numbers',
    'central limit theorem', 'clt', 'hoeffding', 'markov inequality', 'chebyshev inequality', 'gaussian',
    'standardization', 'z-score', 'quantile', 'convergence in probability', 'almost sure convergence',
    'convergence in distribution', 'slutsky', 'continuous mapping theorem',
  ],
}
