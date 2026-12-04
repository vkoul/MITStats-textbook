import { ChapterLayout } from '../components/content/ChapterLayout'
import { MathBlock } from '../components/content/MathBlock'
import { ExpandableReading } from '../components/content/ExpandableReading'
import { KeyTakeaways } from '../components/content/KeyTakeaways'
import { DecisionScenario } from '../components/content/DecisionScenario'
import { QuizSection } from '../components/content/QuizSection'
import { ConceptLink } from '../components/tooltip/ConceptLink'
import { PCAProjectionWidget } from '../components/widgets/PCAProjectionWidget'
import { chapters } from '../data/chapters'

const meta = chapters[11]

const blueBox = 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 text-blue-900 dark:text-blue-100'
const greenBox = 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 my-4 text-green-900 dark:text-green-100'
const amberBox = 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 text-amber-900 dark:text-amber-100'
const indigoBox = 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-4'
const indigoTitle = 'font-semibold text-indigo-800 dark:text-indigo-200 mb-3'

export default function Ch12() {
  return (
    <ChapterLayout title={meta.title} subtitle={`Unit ${meta.unit} · Lecture 23 (optional unit)`}>

      {/* ── Learning Objectives ── */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Learning Objectives</h3>
        <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
          <li>Organize a multivariate sample as an n × d data matrix and compute its empirical mean and empirical covariance matrix</li>
          <li>Write the empirical covariance as S = (1/n) 𝕏ᵀH𝕏 and explain what the centering matrix H projects onto</li>
          <li>Interpret uᵀSu as the spread of the cloud in direction u</li>
          <li>Use the spectral theorem to show that the top eigenvector of S is the direction of maximal spread</li>
          <li>Run the PCA algorithm step by step and read off principal components and their variances</li>
          <li>Choose the number of components with a scree plot or an explained-variance threshold</li>
          <li>Recognize when PCA helps with covariance estimation (low rank, n ≪ d) and its pitfalls (scaling, centering)</li>
        </ul>
      </div>

      {/* ══════════════ SECTION 1 ══════════════ */}
      <h2>From One Variable to a Cloud of Points</h2>

      <p>
        Almost everything in this course so far has dealt with one number per observation, or with a response explained by a few covariates. Real data
        sets are often much wider: a patient can be described by thousands of lab values, a customer by hundreds of behaviours, a person (as in the
        example at the end of this chapter) by the expression levels of 500,000 genes. Each observation is then a point in{' '}
        <MathBlock inline math={String.raw`\mathbb R^d`} /> with d large, and the sample is a <em>cloud of points</em>. This last chapter asks a
        simple-sounding question: can we look at such a cloud?
      </p>

      <p>
        Let <MathBlock inline math={String.raw`\mathbf X`} /> be a d-dimensional random vector and let{' '}
        <MathBlock inline math={String.raw`\mathbf X_1,\dots,\mathbf X_n`} /> be n independent copies of it (an{' '}
        <ConceptLink conceptId="iid">i.i.d.</ConceptLink> sample). We write each observation in coordinates as
      </p>
      <MathBlock math={String.raw`\mathbf X_i = \big(X_i^{(1)},\dots,X_i^{(d)}\big)^\top,\qquad i = 1,\dots,n,`} />
      <p>and stack the observations as the rows of the random n × d <strong>data matrix</strong></p>
      <MathBlock math={String.raw`\mathbb X = \begin{pmatrix} \cdots & \mathbf X_1^\top & \cdots \\ & \vdots & \\ \cdots & \mathbf X_n^\top & \cdots \end{pmatrix}.`} />
      <p>
        Row i is subject i; column j collects the j-th measurement across all subjects. This is the same layout as the{' '}
        <ConceptLink conceptId="design-matrix">design matrix</ConceptLink> of linear regression, except that now there is no response: every column is
        on an equal footing, and we only want to understand the shape of the cloud.
      </p>

      <h3>Population mean and covariance</h3>
      <p>
        Assume <MathBlock inline math={String.raw`\mathbb E[\|\mathbf X\|_2^2] < \infty`} /> so that all second moments exist. The mean of{' '}
        <MathBlock inline math={String.raw`\mathbf X`} /> is the vector of coordinate means,
      </p>
      <MathBlock math={String.raw`\mathbb E[\mathbf X] = \Big(\mathbb E[X^{(1)}],\dots,\mathbb E[X^{(d)}]\Big)^\top,`} />
      <p>
        and its <ConceptLink conceptId="covariance-matrix">covariance matrix</ConceptLink> is the d × d matrix{' '}
        <MathBlock inline math={String.raw`\Sigma = (\sigma_{j,k})_{j,k=1,\dots,d}`} /> with entries{' '}
        <MathBlock inline math={String.raw`\sigma_{j,k} = \mathrm{cov}(X^{(j)}, X^{(k)})`} />. Expanding the definition of{' '}
        <ConceptLink conceptId="covariance">covariance</ConceptLink> entry by entry gives two compact formulas:
      </p>
      <MathBlock math={String.raw`\Sigma = \mathbb E[\mathbf X\mathbf X^\top] - \mathbb E[\mathbf X]\,\mathbb E[\mathbf X]^\top = \mathbb E\Big[(\mathbf X - \mathbb E[\mathbf X])(\mathbf X - \mathbb E[\mathbf X])^\top\Big].`} />
      <p>
        In words: Σ is the average outer product of the centered vector with itself. Its diagonal holds the variances of the coordinates; its
        off-diagonal entries say how pairs of coordinates move together.
      </p>

      {/* ══════════════ SECTION 2 ══════════════ */}
      <h2>The Empirical Covariance Matrix</h2>

      <p>
        We never observe Σ, so we estimate it by plugging in the empirical distribution. The empirical mean is the{' '}
        <ConceptLink conceptId="sample-mean">sample mean</ConceptLink> computed coordinate by coordinate:
      </p>
      <MathBlock math={String.raw`\bar{\mathbf X} = \frac1n\sum_{i=1}^n \mathbf X_i = \Big(\bar X^{(1)},\dots,\bar X^{(d)}\Big)^\top.`} />
      <p>
        The <ConceptLink conceptId="empirical-covariance-matrix">empirical covariance matrix</ConceptLink> is the d × d matrix{' '}
        <MathBlock inline math={String.raw`S = (s_{j,k})_{j,k=1,\dots,d}`} /> where <MathBlock inline math="s_{j,k}" /> is the empirical covariance of
        the pairs <MathBlock inline math={String.raw`(X_i^{(j)}, X_i^{(k)})`} />, <MathBlock inline math={String.raw`i=1,\dots,n`} />. Exactly as for Σ,
      </p>
      <MathBlock math={String.raw`S = \frac1n\sum_{i=1}^n \mathbf X_i\mathbf X_i^\top - \bar{\mathbf X}\bar{\mathbf X}^\top = \frac1n\sum_{i=1}^n \big(\mathbf X_i - \bar{\mathbf X}\big)\big(\mathbf X_i - \bar{\mathbf X}\big)^\top.`} />
      <p>
        The first form is handy for hand computation ("mean of squares minus square of the mean"); the second shows at a glance that S is an average of
        outer products, hence symmetric. Note the normalization 1/n, the same convention as the biased{' '}
        <ConceptLink conceptId="sample-variance">sample variance</ConceptLink>; using 1/(n − 1) would change nothing in PCA except a global scale.
      </p>

      <h3>Matrix form and the centering matrix</h3>
      <p>
        It is convenient to write everything in terms of the data matrix. With{' '}
        <MathBlock inline math={String.raw`\mathbb 1 = (1,\dots,1)^\top \in \mathbb R^n`} />, summing the rows of 𝕏 is the same as computing{' '}
        <MathBlock inline math={String.raw`\mathbb X^\top \mathbb 1`} />, so
      </p>
      <MathBlock math={String.raw`\bar{\mathbf X} = \frac1n \mathbb X^\top \mathbb 1,\qquad S = \frac1n \mathbb X^\top\mathbb X - \frac1{n^2}\mathbb X^\top\mathbb 1\mathbb 1^\top \mathbb X = \frac1n \mathbb X^\top H\mathbb X,\qquad H = I_n - \frac1n\mathbb 1\mathbb 1^\top.`} />
      <p>
        The matrix H is the <ConceptLink conceptId="centering-matrix">centering matrix</ConceptLink>. It is an orthogonal projector:{' '}
        <MathBlock inline math="H^2 = H" /> and <MathBlock inline math={String.raw`H^\top = H`} />. The slides leave "on what subspace?" as a question;
        the answer is in the deep dive below.
      </p>

      <div className={blueBox}>
        <p>
          <strong>Notation note.</strong> The original slide writes <MathBlock inline math={String.raw`\mathbb 1 \in \mathbb R^d`} />; since 𝕏ᵀ has n
          columns, the all-ones vector must live in <MathBlock inline math={String.raw`\mathbb R^n`} /> for the product to make sense. We use{' '}
          <MathBlock inline math={String.raw`\mathbb R^n`} /> throughout.
        </p>
      </div>

      <ExpandableReading title="Deep dive: H is the projector that centers the data">
        <p>
          Check the projector property directly. Because <MathBlock inline math={String.raw`\mathbb 1^\top\mathbb 1 = n`} />,
        </p>
        <MathBlock math={String.raw`H^2 = I_n - \frac2n\mathbb 1\mathbb 1^\top + \frac1{n^2}\mathbb 1(\mathbb 1^\top\mathbb 1)\mathbb 1^\top = I_n - \frac2n\mathbb 1\mathbb 1^\top + \frac1n\mathbb 1\mathbb 1^\top = H,`} />
        <p>
          and H is obviously symmetric. For any <MathBlock inline math={String.raw`y\in\mathbb R^n`} />,{' '}
          <MathBlock inline math={String.raw`Hy = y - \bar y\,\mathbb 1`} />: H subtracts the average entry. So <MathBlock inline math={String.raw`H\mathbb 1 = 0`} />,
          and Hy = y whenever the entries of y sum to zero. H is therefore the orthogonal projection onto the (n − 1)-dimensional subspace{' '}
          <MathBlock inline math={String.raw`\{y : \mathbb 1^\top y = 0\} = \mathrm{span}(\mathbb 1)^\perp`} />.
        </p>
        <p>
          Applied to the data matrix, <MathBlock inline math={String.raw`H\mathbb X`} /> is 𝕏 with each column's mean removed, i.e. the matrix whose
          rows are <MathBlock inline math={String.raw`(\mathbf X_i - \bar{\mathbf X})^\top`} />. Using <MathBlock inline math="H = H^\top H" />,
        </p>
        <MathBlock math={String.raw`S = \frac1n \mathbb X^\top H \mathbb X = \frac1n (H\mathbb X)^\top (H\mathbb X),`} />
        <p>
          which is the "average outer product of centered rows" formula again. A useful by-product: H has rank n − 1, so rank(S) ≤ n − 1. We will need
          this when n is much smaller than d. Compare with the <ConceptLink conceptId="projection-matrix">projection (hat) matrix</ConceptLink> of
          regression: H is the residual-maker for the model that contains only an intercept.
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 3 ══════════════ */}
      <h2>Spread in a Direction: Reading uᵀSu</h2>

      <p>
        Here is the observation that makes the whole chapter work. Take any vector <MathBlock inline math={String.raw`\mathbf u\in\mathbb R^d`} /> and
        look at the one-dimensional numbers <MathBlock inline math={String.raw`\mathbf u^\top \mathbf X`} /> or{' '}
        <MathBlock inline math={String.raw`\mathbf u^\top\mathbf X_1,\dots,\mathbf u^\top\mathbf X_n`} />. Then
      </p>
      <MathBlock math={String.raw`\mathbf u^\top \Sigma\mathbf u = \mathrm{var}(\mathbf u^\top\mathbf X),\qquad \mathbf u^\top S\mathbf u = \text{sample variance of } \mathbf u^\top\mathbf X_1,\dots,\mathbf u^\top\mathbf X_n.`} />
      <p>
        The second identity follows from the outer-product form of S:{' '}
        <MathBlock inline math={String.raw`\mathbf u^\top S\mathbf u = \frac1n\sum_i \big(\mathbf u^\top\mathbf X_i - \mathbf u^\top\bar{\mathbf X}\big)^2`} />.
        So a quadratic form in S is just a variance in disguise, and the consequences read naturally:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li><MathBlock inline math={String.raw`\mathbf u^\top S\mathbf u`} /> measures how spread out (how diverse) the points are in direction u.</li>
        <li>
          If <MathBlock inline math={String.raw`\mathbf u^\top S\mathbf u = 0`} />, all the projections are equal, so all the Xᵢ lie in an affine subspace
          orthogonal to u.
        </li>
        <li>
          If <MathBlock inline math={String.raw`\mathbf u^\top\Sigma\mathbf u = 0`} />, then X lies almost surely in an affine subspace orthogonal to u.
        </li>
        <li>
          If <MathBlock inline math={String.raw`\mathbf u^\top S\mathbf u`} /> is large with <MathBlock inline math={String.raw`\|\mathbf u\|_2 = 1`} />,
          the direction u explains the spread of the sample well.
        </li>
      </ul>
      <p>
        The constraint <MathBlock inline math={String.raw`\|\mathbf u\|_2 = 1`} /> matters: doubling u multiplies the quadratic form by four, so we only
        compare directions of unit length. And since a variance is never negative, these formulas already prove that Σ and S are{' '}
        <strong>positive semi-definite</strong>.
      </p>

      <div className={greenBox}>
        <p>
          <strong>Key insight.</strong> Finding "the direction in which the data vary most" is the optimization problem
          maximize <MathBlock inline math={String.raw`\mathbf u^\top S\mathbf u`} /> subject to <MathBlock inline math={String.raw`\|\mathbf u\|_2=1`} />.
          Linear algebra solves it in closed form.
        </p>
      </div>

      <PCAProjectionWidget />

      <p>
        Play with the widget before moving on. With ρ = 0 and equal standard deviations the cloud is round (a spherical{' '}
        <ConceptLink conceptId="multivariate-gaussian">multivariate Gaussian</ConceptLink>) and every direction captures about half of the total variance.
        As |ρ| grows the cloud becomes a thin cigar, one direction captures nearly everything, and the orthogonal direction almost nothing.
      </p>

      {/* ══════════════ SECTION 4 ══════════════ */}
      <h2>The Spectral Theorem and Directions of Maximal Spread</h2>

      <p>
        Because S is real and symmetric we can use the <ConceptLink conceptId="spectral-theorem">spectral theorem</ConceptLink>: any real symmetric{' '}
        <MathBlock inline math={String.raw`A\in\mathbb R^{d\times d}`} /> has a spectral decomposition
      </p>
      <MathBlock math="A = PDP^\top," />
      <p>
        where P is a d × d orthogonal matrix (<MathBlock inline math={String.raw`PP^\top = P^\top P = I_d`} />) and D is diagonal. The diagonal entries of D
        are the eigenvalues of A and the columns of P are the corresponding eigenvectors. Moreover A is positive semi-definite if and only if all its
        eigenvalues are non-negative. Think of it as: every symmetric matrix is, in a well-chosen orthonormal coordinate system, just a stretching along
        the axes.
      </p>

      <h3>Applying it to S</h3>
      <p>Write <MathBlock inline math="S = PDP^\top" /> with</p>
      <MathBlock math={String.raw`P = (\mathbf v_1,\dots,\mathbf v_d),\quad \|\mathbf v_j\|_2 = 1,\ \ \mathbf v_j^\top\mathbf v_k = 0\ (j\ne k),\qquad D = \mathrm{diag}(\lambda_1,\dots,\lambda_d) = \begin{pmatrix}\lambda_1 & & 0\\ & \ddots & \\ 0 & & \lambda_d\end{pmatrix},`} />
      <p>
        ordered so that <MathBlock inline math={String.raw`\lambda_1\ge\lambda_2\ge\dots\ge\lambda_d\ge 0`} /> (non-negative because S is PSD). Two facts
        follow immediately:
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>
          D is the empirical covariance matrix of the rotated points <MathBlock inline math={String.raw`P^\top\mathbf X_1,\dots,P^\top\mathbf X_n`} />,
          because the empirical covariance of <MathBlock inline math={String.raw`P^\top\mathbf X_i`} /> is{' '}
          <MathBlock inline math={String.raw`P^\top S P = D`} />. In the eigenvector coordinates, the coordinates are uncorrelated.
        </li>
        <li>
          In particular, λ₁ is the empirical variance of the <MathBlock inline math={String.raw`\mathbf v_1^\top\mathbf X_i`} />'s, λ₂ that of the{' '}
          <MathBlock inline math={String.raw`\mathbf v_2^\top\mathbf X_i`} />'s, and so on: each λⱼ measures the spread of the cloud in direction{' '}
          <MathBlock inline math={String.raw`\mathbf v_j`} />.
        </li>
      </ul>

      <h3>v₁ is the direction of maximal spread</h3>
      <p>
        The claim is that <MathBlock inline math={String.raw`\mathbf v_1`} /> maximizes the empirical variance of{' '}
        <MathBlock inline math={String.raw`\mathbf a^\top\mathbf X_1,\dots,\mathbf a^\top\mathbf X_n`} /> over all{' '}
        <MathBlock inline math={String.raw`\mathbf a\in\mathbb R^d`} /> with <MathBlock inline math={String.raw`\|\mathbf a\|_2=1`} />. The key identity is
      </p>
      <MathBlock math={String.raw`\mathbf a^\top S\mathbf a = \big(P^\top\mathbf a\big)^\top D\,\big(P^\top \mathbf a\big) \le \lambda_1,\qquad\text{with equality if } \mathbf a = \mathbf v_1.`} />

      <ExpandableReading title="Proof sketch: why aᵀSa ≤ λ₁ (and the whole sequence of principal directions)">
        <p>
          Let <MathBlock inline math={String.raw`\mathbf b = P^\top\mathbf a`} />. Since P is orthogonal,{' '}
          <MathBlock inline math={String.raw`\|\mathbf b\|_2 = \|\mathbf a\|_2 = 1`} />, i.e. <MathBlock inline math={String.raw`\sum_j b_j^2 = 1`} />. Then
        </p>
        <MathBlock math={String.raw`\mathbf a^\top S\mathbf a = \mathbf a^\top P D P^\top \mathbf a = \mathbf b^\top D\mathbf b = \sum_{j=1}^d \lambda_j b_j^2 \le \lambda_1 \sum_{j=1}^d b_j^2 = \lambda_1.`} />
        <p>
          The quadratic form is a weighted average of the eigenvalues, with weights <MathBlock inline math="b_j^2" /> summing to one, and an average
          never exceeds its largest term. Equality holds when all the weight is on j = 1, i.e. <MathBlock inline math={String.raw`\mathbf b = e_1`} />, i.e.{' '}
          <MathBlock inline math={String.raw`\mathbf a = P e_1 = \mathbf v_1`} />.
        </p>
        <p>
          Now add the constraint <MathBlock inline math={String.raw`\mathbf a\perp\mathbf v_1`} />. This forces{' '}
          <MathBlock inline math={String.raw`b_1 = \mathbf v_1^\top\mathbf a = 0`} />, so the weighted average only involves λ₂, …, λ_d and is at most λ₂,
          attained at <MathBlock inline math={String.raw`\mathbf v_2`} />. Repeating the argument gives the theorem below. (If two eigenvalues tie, the
          maximizer is not unique, which is why the theorem says "∈ argmax".)
        </p>
      </ExpandableReading>

      {/* ══════════════ SECTION 5 ══════════════ */}
      <h2>Principal Component Analysis: Principle and Algorithm</h2>

      <p>
        The sample makes a cloud of points in <MathBlock inline math={String.raw`\mathbb R^d`} />. In practice d is large, and once d &gt; 3 we simply
        cannot draw the cloud. The question is: can we project it onto a linear subspace of dimension d′ &lt; d while keeping as much information as
        possible? <ConceptLink conceptId="principal-component-analysis">Principal component analysis</ConceptLink> answers yes, by keeping as much of the
        covariance structure as possible: it keeps orthogonal directions that discriminate the points of the cloud well. This is the prototypical
        method of <ConceptLink conceptId="dimension-reduction">dimension reduction</ConceptLink>.
      </p>

      <div className={greenBox}>
        <p className="font-semibold mb-2">Theorem (principal directions)</p>
        <MathBlock math={String.raw`\begin{aligned}
\mathbf v_1 &\in \operatorname*{argmax}_{\|\mathbf u\|=1} \mathbf u^\top S\mathbf u,\\
\mathbf v_2 &\in \operatorname*{argmax}_{\|\mathbf u\|=1,\ \mathbf u\perp\mathbf v_1} \mathbf u^\top S\mathbf u,\\
&\ \ \vdots\\
\mathbf v_d &\in \operatorname*{argmax}_{\|\mathbf u\|=1,\ \mathbf u\perp\mathbf v_j,\ j=1,\dots,d-1} \mathbf u^\top S\mathbf u.
\end{aligned}`} />
        <p>
          Hence the k orthogonal directions in which the cloud is most spread out are exactly the eigenvectors associated with the k largest eigenvalues
          of S. They are called the <strong>principal directions</strong>.
        </p>
      </div>

      <p>
        A <ConceptLink conceptId="principal-component">principal component</ConceptLink> is one of these directions, or the coordinate of a point along it;
        its empirical variance is the corresponding eigenvalue. The algorithm is now a direct transcription:
      </p>
      <ol className="list-decimal list-inside space-y-1">
        <li><strong>Input:</strong> <MathBlock inline math={String.raw`\mathbf X_1,\dots,\mathbf X_n`} />, a cloud of n points in dimension d.</li>
        <li><strong>Step 1:</strong> compute the empirical covariance matrix S.</li>
        <li>
          <strong>Step 2:</strong> compute the spectral decomposition <MathBlock inline math="S = PDP^\top" />, with{' '}
          <MathBlock inline math={String.raw`D = \mathrm{diag}(\lambda_1,\dots,\lambda_d)`} />,{' '}
          <MathBlock inline math={String.raw`\lambda_1\ge\lambda_2\ge\dots\ge\lambda_d`} /> and{' '}
          <MathBlock inline math={String.raw`P = (\mathbf v_1,\dots,\mathbf v_d)`} /> orthogonal.
        </li>
        <li>
          <strong>Step 3:</strong> choose k &lt; d and set <MathBlock inline math={String.raw`P_k = (\mathbf v_1,\dots,\mathbf v_k)\in\mathbb R^{d\times k}`} />.
        </li>
        <li><strong>Output:</strong> <MathBlock inline math={String.raw`\mathbf Y_i = P_k^\top\mathbf X_i\in\mathbb R^k`} />, for i = 1, …, n.</li>
      </ol>
      <p>
        Each new point <MathBlock inline math={String.raw`\mathbf Y_i`} /> lists the k principal-component scores of observation i. The empirical
        covariance of the Yᵢ's is <MathBlock inline math={String.raw`\mathrm{diag}(\lambda_1,\dots,\lambda_k)`} />: we have kept the k largest variances and
        discarded the rest.
      </p>

      <div className={amberBox}>
        <p>
          <strong>Pitfall: centering.</strong> The slides output <MathBlock inline math={String.raw`P_k^\top\mathbf X_i`} />. Since S is computed from
          centered data, the directions do not depend on where the cloud sits, but the scores do: in practice one usually reports{' '}
          <MathBlock inline math={String.raw`P_k^\top(\mathbf X_i - \bar{\mathbf X})`} /> so that the projected cloud is centered at the origin. The two
          differ only by the constant shift <MathBlock inline math={String.raw`P_k^\top\bar{\mathbf X}`} />, so variances and pictures are identical up
          to translation.
        </p>
      </div>

      <div className={indigoBox}>
        <p className={indigoTitle}>Worked Example 1: PCA by hand on four points</p>
        <p>
          Take n = 4 points in <MathBlock inline math={String.raw`\mathbb R^2`} />: <MathBlock inline math="(5,3),\ (1,-1),\ (4,0),\ (2,2)" />.
        </p>
        <p className="mt-2"><strong>Step 1a — empirical mean:</strong></p>
        <MathBlock math={String.raw`\bar{\mathbf X} = \tfrac14\big(5+1+4+2,\ 3-1+0+2\big) = \tfrac14(12, 4) = (3, 1).`} />
        <p className="mt-2"><strong>Step 1b — empirical covariance</strong> using "mean of products minus product of means":</p>
        <MathBlock math={String.raw`\begin{aligned}
s_{1,1} &= \tfrac14(25+1+16+4) - 3^2 = 11.5 - 9 = 2.5,\\
s_{2,2} &= \tfrac14(9+1+0+4) - 1^2 = 3.5 - 1 = 2.5,\\
s_{1,2} &= \tfrac14(15 - 1 + 0 + 4) - 3\cdot 1 = 4.5 - 3 = 1.5,
\end{aligned}
\qquad S = \begin{pmatrix} 2.5 & 1.5\\ 1.5 & 2.5\end{pmatrix}.`} />
        <p className="mt-2">
          (Check with the centered points <MathBlock inline math="(2,2),(-2,-2),(1,-1),(-1,1)" />:{' '}
          <MathBlock inline math={String.raw`s_{1,2} = \tfrac14(4+4-1-1) = 1.5`} />. ✓)
        </p>
        <p className="mt-2"><strong>Step 2 — spectral decomposition.</strong> Solve the characteristic equation:</p>
        <MathBlock math={String.raw`\det(S-\lambda I) = (2.5-\lambda)^2 - 1.5^2 = 0 \ \Rightarrow\ \lambda = 2.5 \pm 1.5,\quad \lambda_1 = 4,\ \lambda_2 = 1.`} />
        <p>
          For λ₁ = 4: <MathBlock inline math={String.raw`(S - 4I)\mathbf v = 0`} /> gives <MathBlock inline math="-1.5v_1 + 1.5 v_2 = 0" />, so{' '}
          <MathBlock inline math={String.raw`\mathbf v_1 = \tfrac1{\sqrt2}(1,1)`} />; likewise{' '}
          <MathBlock inline math={String.raw`\mathbf v_2 = \tfrac1{\sqrt2}(1,-1)`} />.
        </p>
        <p className="mt-2"><strong>Step 3 — check the variances of the projections</strong> (on the centered points):</p>
        <MathBlock math={String.raw`\mathbf v_1^\top(\mathbf X_i-\bar{\mathbf X}) = \big(2\sqrt2,\ -2\sqrt2,\ 0,\ 0\big) \Rightarrow \tfrac14(8+8+0+0) = 4 = \lambda_1,`} />
        <MathBlock math={String.raw`\mathbf v_2^\top(\mathbf X_i-\bar{\mathbf X}) = \big(0,\ 0,\ \sqrt2,\ -\sqrt2\big) \Rightarrow \tfrac14(0+0+2+2) = 1 = \lambda_2.`} />
        <p className="mt-2">
          Compare with the coordinate axis <MathBlock inline math={String.raw`\mathbf u = (1,0)`} />:{' '}
          <MathBlock inline math={String.raw`\mathbf u^\top S\mathbf u = s_{1,1} = 2.5 < 4`} />. The total variance is{' '}
          <MathBlock inline math={String.raw`\mathrm{tr}(S) = 5 = \lambda_1 + \lambda_2`} />, so keeping k = 1 component retains 4/5 = 80% of it.
        </p>
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> the diagonal direction captures more spread than either original axis because the two coordinates are positively
          correlated; PCA finds it automatically, and the eigenvalues are literally the variances of the projected data.
        </p>
      </div>

      {/* ══════════════ SECTION 6 ══════════════ */}
      <h2>How Many Components? Scree Plots and Explained Variance</h2>

      <p>
        The algorithm leaves one decision open: the number k. The slides give three practical answers.
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>
          <strong>Experimental rule:</strong> plot <MathBlock inline math={String.raw`\lambda_1,\dots,\lambda_d`} /> against their index, the{' '}
          <ConceptLink conceptId="scree-plot">scree plot</ConceptLink>, and take k at the inflection point (the "elbow"), where the eigenvalues stop dropping
          and start forming a flat tail.
        </li>
        <li>
          <strong>A criterion:</strong> take k such that the <ConceptLink conceptId="explained-variance">proportion of explained variance</ConceptLink>{' '}
          exceeds a target,
        </li>
      </ul>
      <MathBlock math={String.raw`\text{proportion of explained variance} = \frac{\lambda_1+\dots+\lambda_k}{\lambda_1+\dots+\lambda_d}\ \ge\ 1-\alpha,`} />
      <p>
        for some <MathBlock inline math={String.raw`\alpha\in(0,1)`} /> that sets the approximation error the practitioner is willing to accept. The
        numerator <MathBlock inline math={String.raw`\lambda_1+\dots+\lambda_k`} /> is called the <em>variance explained by the PCA</em>, and the
        denominator <MathBlock inline math={String.raw`\lambda_1+\dots+\lambda_d = \mathrm{tr}(S)`} /> is the <em>total variance</em>: the sum of the
        variances of the original coordinates, which no rotation can change.
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li><strong>Data visualization:</strong> simply take k = 2 or 3, so the projected cloud can be drawn.</li>
      </ul>

      <div className={indigoBox}>
        <p className={indigoTitle}>Worked Example 2: reading a scree plot and an explained-variance table</p>
        <p>Suppose d = 5 and the eigenvalues of S are 6, 2.5, 0.8, 0.4, 0.3.</p>
        <p className="mt-2"><strong>Step 1 — total variance:</strong> <MathBlock inline math="6 + 2.5 + 0.8 + 0.4 + 0.3 = 10" />.</p>
        <p className="mt-2"><strong>Step 2 — cumulative proportions:</strong></p>
        <MathBlock math={String.raw`k=1: \tfrac{6}{10} = 60\%,\quad k=2: \tfrac{8.5}{10} = 85\%,\quad k=3: \tfrac{9.3}{10} = 93\%,\quad k=4: \tfrac{9.7}{10} = 97\%,\quad k=5: 100\%.`} />
        <p className="mt-2">
          <strong>Step 3 — apply the rules.</strong> With α = 0.1 we need at least 90%: k = 2 gives 85% (not enough), k = 3 gives 93%, so{' '}
          <strong>k = 3</strong>. The scree plot drops 6 → 2.5 → 0.8 and then flattens (0.8 → 0.4 → 0.3), so the elbow suggests k = 2 or 3. For a
          picture, k = 2 already shows 85% of the spread.
        </p>
        <p className="mt-2 text-sm">
          <strong>Takeaway:</strong> five measurements per subject are, to within 7% of the variance, really three. The rules need not agree exactly; the
          threshold rule is reproducible, the elbow rule is a judgment call.
        </p>
      </div>

      <ExpandableReading title="Common pitfalls when choosing k and interpreting components">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Units matter.</strong> PCA maximizes uᵀSu, and S depends on the units of each coordinate. A variable measured in dollars will dominate
            one measured in metres just because its numbers are bigger. When units are not comparable, standardize each column (divide by its standard
            deviation) first, which amounts to running PCA on the correlation matrix.
          </li>
          <li>
            <strong>Signs are arbitrary.</strong> If v is an eigenvector, so is −v. Two software packages may report opposite signs for the same component;
            only the line spanned by v is meaningful.
          </li>
          <li>
            <strong>Variance is not importance.</strong> PCA is unsupervised: a low-variance direction can still be the one that predicts a response
            perfectly. Do not discard components before a regression without checking.
          </li>
          <li>
            <strong>Linear only.</strong> PCA finds flat subspaces. A cloud lying on a curved surface may need many components even though it is
            intrinsically low-dimensional.
          </li>
        </ul>
      </ExpandableReading>

      {/* ══════════════ SECTION 7 ══════════════ */}
      <h2>Example: 500,000 Genes Among 1,400 Europeans</h2>

      <p>
        The slides close the practical part with a striking picture from population genetics. For each of about 1,400 Europeans, researchers measured
        genetic variation at roughly 500,000 positions in the genome: each person is a point in a space of dimension d ≈ 500,000. PCA was run on this
        cloud and each person was plotted by their first two principal component scores (PC1, PC2), coloured by country of origin.
      </p>
      <p>
        The result looks uncannily like a map of Europe. Iberian samples cluster together at one end, Italians extend in another direction, Scandinavians,
        Central and Eastern Europeans fall in between in roughly their geographic positions, and the plot only needs to be rotated slightly to line up
        with a real map. Nobody told the algorithm about geography; the two directions of largest genetic variance simply turn out to be north–south and
        east–west, because people historically mated with their neighbours.
      </p>

      <div className={blueBox}>
        <p>
          This is PCA at its best: k = 2 out of d ≈ 500,000, a reduction by a factor of 250,000, and the picture still reveals real structure. It is also a
          reminder that the components need interpretation: PCA delivered two axes; it took domain knowledge to recognize them as latitude and longitude.
        </p>
      </div>

      {/* ══════════════ SECTION 8 ══════════════ */}
      <h2>Beyond Practice: PCA as an Estimation Tool</h2>

      <p>
        PCA is, first of all, an algorithm: it reduces the dimension of a cloud of points while keeping its covariance structure as much as possible, and
        in practice it is applied to clouds that are not necessarily random at all. But it is also a statistical tool. Suppose{' '}
        <MathBlock inline math={String.raw`\mathbf X_1,\dots,\mathbf X_n`} /> are i.i.d. random vectors in <MathBlock inline math={String.raw`\mathbb R^d`} />.
        How do we <ConceptLink conceptId="estimator">estimate</ConceptLink> their population covariance matrix Σ?
      </p>
      <ul className="list-disc list-inside space-y-1">
        <li>
          If n ≫ d, the empirical covariance matrix S is a <ConceptLink conceptId="consistency">consistent</ConceptLink> estimator: each entry is an average,
          and the <ConceptLink conceptId="law-of-large-numbers">law of large numbers</ConceptLink> takes care of the rest.
        </li>
        <li>
          In many applications, however, n ≪ d (gene expression is the classic case). Then S has rank at most n − 1, most of its eigenvalues are exactly
          zero, and it is a poor estimate of Σ. One remedy is <strong>sparse PCA</strong>, which forces the principal directions to have few non-zero
          entries.
        </li>
      </ul>

      <h3>Low-rank truncation</h3>
      <p>
        Sometimes it is known beforehand that Σ has (almost) low rank: the data are driven by a few hidden factors plus small noise. Then run PCA on S and
        replace it by its truncation <MathBlock inline math="S \approx S'" />, where
      </p>
      <MathBlock math={String.raw`S' = P\begin{pmatrix}\lambda_1 & & & & & \\ & \ddots & & & 0 & \\ & & \lambda_k & & & \\ & & & 0 & & \\ & 0 & & & \ddots & \\ & & & & & 0\end{pmatrix}P^\top.`} />
      <p>
        Under the low-rank assumption S′ is a better estimator of Σ than S itself: the discarded small eigenvalues are mostly noise. A theoretical analysis
        would lead to an optimal choice of the tuning parameter k, playing the same role as the penalty in{' '}
        <ConceptLink conceptId="ridge-regression">ridge regression</ConceptLink>: a little bias in exchange for a large drop in variance.
      </p>

      <ExpandableReading title="Why truncation can beat the unbiased estimator">
        <p>
          S is (up to the factor n/(n − 1)) unbiased for Σ, so why throw information away? Because the quadratic risk of a matrix estimator is bias²
          plus variance, summed over d² entries. When d is large, the variance of S is spread over many directions in which the true Σ has essentially
          nothing; S "sees" noise eigenvalues there. Setting those eigenvalues to zero introduces a small bias (if the true small eigenvalues are not
          exactly zero) but removes a large amount of variance. This is the bias–variance trade-off of Chapter 2, now applied to matrices; choosing k is
          choosing the point on that trade-off.
        </p>
      </ExpandableReading>

      {/* ══════════════ Decision scenario ══════════════ */}
      <DecisionScenario
        title="Decision: a suspicious first component"
        scenario="A marketing analyst has 40 customer features: annual spend in euros (values in the thousands), number of visits per month (0–30), satisfaction scores (1–5), and so on. She runs PCA on the raw empirical covariance matrix. PC1 explains 99.2% of the variance and its loading is almost entirely on annual spend. What should she do next?"
        options={[
          {
            label: 'Conclude that annual spend is the only thing that matters about customers, and keep just PC1.',
            feedback: 'It is tempting to read 99% explained variance as "the data are one-dimensional", but here the number mostly reflects units. Spend in euros has a variance millions of times larger than a 1–5 score, so it swamps uᵀSu whatever the real structure is. Rescale first, then decide.',
            isCorrect: false,
          },
          {
            label: 'Standardize every feature to unit variance (i.e. run PCA on the correlation matrix), rerun PCA, and then read the scree plot.',
            feedback: 'Exactly. PCA maximizes variance, and variance depends on units. With features on incomparable scales, standardizing puts them on an equal footing; the resulting components reflect how features co-vary rather than which one happens to be measured in the biggest numbers.',
            isCorrect: true,
          },
          {
            label: 'Drop PCA entirely; the method is broken because the covariance matrix is not positive semi-definite when features have different units.',
            feedback: 'Good instinct to distrust the output, but the diagnosis is off: S is always symmetric positive semi-definite, whatever the units, because uᵀSu is a sample variance. The method works as designed; it just answers a question about raw variance that is not the one she wants. Standardizing fixes that.',
            isCorrect: false,
          },
        ]}
      />

      <KeyTakeaways
        items={[
          'Stack a multivariate sample as the n × d matrix 𝕏; its empirical covariance S = (1/n) Σ (Xᵢ − X̄)(Xᵢ − X̄)ᵀ = (1/n) 𝕏ᵀH𝕏 is symmetric PSD, and H = Iₙ − (1/n)𝟙𝟙ᵀ is the projector that centers the data.',
          'For a unit vector u, uᵀSu is the sample variance of the projected data; maximizing it is how PCA defines "most informative direction".',
          'By the spectral theorem S = PDPᵀ; the eigenvectors v₁, v₂, … are the successive orthogonal directions of maximal spread, and the eigenvalues λⱼ are exactly the variances along them.',
          'Choose k with a scree-plot elbow or the smallest k with (λ₁ + … + λ_k)/tr(S) ≥ 1 − α; standardize first when units differ, and remember that truncating S to rank k can also be a better covariance estimator when n ≪ d.',
          'Course wrap-up: across twelve chapters the same moves kept returning — model the data, build an estimator by plug-in, likelihood or moments, quantify its uncertainty with LLN/CLT, test hypotheses, and trade bias for variance when data are scarce. PCA closes the loop: it is the sample covariance, an object from the first weeks, read through linear algebra. Take these tools to real data and keep asking what your model assumes.',
        ]}
      />

      <h2>Review Questions</h2>
      <ol className="list-decimal list-inside space-y-2">
        <li>
          Show that <MathBlock inline math={String.raw`H = I_n - \frac1n\mathbb 1\mathbb 1^\top`} /> satisfies H² = H and Hᵀ = H. Onto which subspace of{' '}
          <MathBlock inline math={String.raw`\mathbb R^n`} /> does it project, and what is its rank? Deduce an upper bound on rank(S).
        </li>
        <li>
          Prove that <MathBlock inline math={String.raw`\mathbf u^\top S\mathbf u`} /> equals the sample variance of{' '}
          <MathBlock inline math={String.raw`\mathbf u^\top\mathbf X_1,\dots,\mathbf u^\top\mathbf X_n`} />, and conclude that S is positive semi-definite.
        </li>
        <li>
          Let <MathBlock inline math={String.raw`S = \begin{pmatrix}4 & 2\\ 2 & 1\end{pmatrix}`} />. Find its eigenvalues and principal directions. What is
          the proportion of variance explained by PC1, and what does the zero eigenvalue tell you about the data points?
        </li>
        <li>
          Using the spectral decomposition, prove that <MathBlock inline math={String.raw`\max_{\|\mathbf u\|=1,\ \mathbf u\perp\mathbf v_1}\mathbf u^\top S\mathbf u = \lambda_2`} />.
        </li>
        <li>
          Explain why the total variance tr(S) is the same in the original coordinates and in the principal-component coordinates. Why does multiplying one
          coordinate by 1000 change the principal directions but not the fact that the eigenvalues sum to tr(S)?
        </li>
        <li>
          With n = 30 observations in dimension d = 2000, how many eigenvalues of S are guaranteed to be zero? Describe the low-rank estimator S′ and explain
          in bias–variance terms when it should outperform S.
        </li>
      </ol>

      <QuizSection chapterId="ch12" />
    </ChapterLayout>
  )
}
