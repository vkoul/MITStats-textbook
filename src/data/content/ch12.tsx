import type { ChapterData } from '../types'
import { MathBlock } from '../../components/content/MathBlock'
import { ConceptLink } from '../../components/tooltip/ConceptLink'

export const ch12Data: ChapterData = {
  quiz: [
    {
      id: 'ch12-q1',
      question: 'After computing the spectral decomposition S = PDPᵀ of the empirical covariance matrix, what does the largest eigenvalue λ₁ represent?',
      options: [
        { id: 'a', text: 'The average of the d coordinates of the sample mean X̄' },
        { id: 'b', text: 'The empirical variance of the projected values v₁ᵀX₁, …, v₁ᵀXₙ, which is the largest variance achievable by any unit direction' },
        { id: 'c', text: 'The largest entry on the diagonal of S, i.e. the variance of the most variable original coordinate' },
        { id: 'd', text: 'The number of principal components needed to explain 90% of the variance' },
      ],
      correctId: 'b',
      explanation: 'λ₁ = v₁ᵀSv₁ is the sample variance of the data projected on v₁, and v₁ maximizes uᵀSu over all unit vectors u. Option c is tempting, but the largest diagonal entry is only the variance along a coordinate axis; λ₁ is at least that large, and strictly larger whenever the most variable coordinate j is correlated with some other coordinate (s_jk ≠ 0 for some k ≠ j).',
    },
    {
      id: 'ch12-q2',
      question: 'For a unit vector u you find uᵀSu = 0. What can you conclude about the data X₁, …, Xₙ?',
      options: [
        { id: 'a', text: 'All the points lie in an affine hyperplane orthogonal to u' },
        { id: 'b', text: 'The coordinates of the points are uncorrelated' },
        { id: 'c', text: 'S must be the zero matrix' },
        { id: 'd', text: 'Nothing: uᵀSu can be zero by chance even if the points are spread in direction u' },
      ],
      correctId: 'a',
      explanation: 'uᵀSu is the sample variance of uᵀX₁, …, uᵀXₙ. A sample variance of zero means every uᵀXᵢ equals the same constant c, i.e. all points lie on the hyperplane {x : uᵀx = c}, which is orthogonal to u. S itself need not vanish: the points can still be spread along other directions.',
    },
    {
      id: 'ch12-q3',
      question: 'The eigenvalues of S are 5, 3, 1, 1. What is the smallest k whose proportion of explained variance is at least 1 − α = 0.9?',
      options: [
        { id: 'a', text: 'k = 1' },
        { id: 'b', text: 'k = 2' },
        { id: 'c', text: 'k = 3' },
        { id: 'd', text: 'k = 4' },
      ],
      correctId: 'c',
      explanation: 'tr(S) = 10. The cumulative proportions are 5/10 = 50%, 8/10 = 80%, 9/10 = 90%, 10/10 = 100%. The first time we reach 90% is k = 3. k = 2 is the tempting answer because it is where the drop flattens, but 80% falls short of the 90% target.',
    },
    {
      id: 'ch12-q4',
      question: 'A data set records height in metres and income in dollars. You run PCA on the raw empirical covariance matrix. What is most likely to happen?',
      options: [
        { id: 'a', text: 'The result is unaffected by units, because eigenvectors are unit vectors' },
        { id: 'b', text: 'PC1 points almost exactly along the income axis simply because income has a huge numerical variance' },
        { id: 'c', text: 'PC1 points along the height axis because heights are less noisy' },
        { id: 'd', text: 'PCA fails because S is not positive semi-definite when units differ' },
      ],
      correctId: 'b',
      explanation: 'PCA maximizes uᵀSu, and S depends on the units: income in dollars has a variance millions of times larger than height in metres, so it dominates. Normalizing u does not remove this, which is why one usually standardizes each coordinate first when units are not comparable. S is positive semi-definite regardless of units.',
    },
    {
      id: 'ch12-q5',
      question: 'In a gene-expression study you have n = 50 subjects and d = 10,000 genes. Which statement about the empirical covariance matrix S is correct?',
      options: [
        { id: 'a', text: 'S is a consistent estimator of Σ, so it can be used as is' },
        { id: 'b', text: 'S is invertible because it is positive semi-definite' },
        { id: 'c', text: 'S has rank at most 49, so at least 9,951 of its eigenvalues are exactly 0 and it is a poor estimate of Σ unless extra structure (low rank, sparsity) is assumed' },
        { id: 'd', text: 'S has rank exactly 10,000 because each gene is measured on every subject' },
      ],
      correctId: 'c',
      explanation: 'S = (1/n) 𝕏ᵀH𝕏 and H is a projector of rank n − 1, so rank(S) ≤ n − 1 = 49. Consistency of S needs n ≫ d; here n ≪ d, which is exactly the regime where the slides suggest low-rank truncation or sparse PCA. Positive semi-definite does not imply invertible: zero eigenvalues are allowed.',
    },
  ],

  flashcards: [
    { front: 'Write the empirical covariance matrix S of X₁, …, Xₙ in two equivalent ways.', back: 'S = (1/n) Σ XᵢXᵢᵀ − X̄X̄ᵀ = (1/n) Σ (Xᵢ − X̄)(Xᵢ − X̄)ᵀ. Its (j,k) entry is the empirical covariance of the j-th and k-th coordinates.', chapter: 'ch12' },
    { front: 'What is the centering matrix H, and why does S = (1/n) 𝕏ᵀH𝕏?', back: 'H = Iₙ − (1/n)𝟙𝟙ᵀ. It is an orthogonal projector (H² = H, Hᵀ = H) onto the vectors in ℝⁿ orthogonal to 𝟙, so H𝕏 subtracts the column means from the data matrix.', chapter: 'ch12' },
    { front: 'For a unit vector u, what is the meaning of uᵀSu?', back: 'It is the sample variance of the projections uᵀX₁, …, uᵀXₙ: how spread out the cloud is in direction u. Its population analogue is uᵀΣu = var(uᵀX).', chapter: 'ch12' },
    { front: 'State the spectral theorem for a real symmetric matrix A.', back: 'A = PDPᵀ with P orthogonal (PPᵀ = PᵀP = I) and D diagonal. The diagonal of D holds the eigenvalues, the columns of P the matching orthonormal eigenvectors; A is PSD iff all eigenvalues are ≥ 0.', chapter: 'ch12' },
    { front: 'Why is v₁ (top eigenvector of S) the direction of maximal spread?', back: 'For unit a, set b = Pᵀa (also unit). Then aᵀSa = bᵀDb = Σ λⱼbⱼ² ≤ λ₁ Σ bⱼ² = λ₁, with equality at a = v₁.', chapter: 'ch12' },
    { front: 'How is the second principal direction v₂ characterized as an optimization problem?', back: 'v₂ maximizes uᵀSu over unit vectors u orthogonal to v₁. Its maximal value is λ₂, the second largest eigenvalue of S.', chapter: 'ch12' },
    { front: 'List the steps of the PCA algorithm.', back: 'Compute S; compute S = PDPᵀ with λ₁ ≥ … ≥ λ_d; choose k < d and set P_k = (v₁, …, v_k); output Yᵢ = P_kᵀXᵢ ∈ ℝᵏ.', chapter: 'ch12' },
    { front: 'What is the proportion of explained variance of the first k principal components?', back: '(λ₁ + … + λ_k)/(λ₁ + … + λ_d). The denominator equals tr(S), the total variance. Choose the smallest k making it ≥ 1 − α.', chapter: 'ch12' },
    { front: 'What is a scree plot used for?', back: 'It plots λ₁ ≥ λ₂ ≥ … ≥ λ_d against their index. One picks k at the elbow (inflection point), where the eigenvalues stop dropping sharply.', chapter: 'ch12' },
    { front: 'How can PCA improve covariance estimation when Σ is (nearly) low rank?', back: 'Replace S by S′ = P diag(λ₁, …, λ_k, 0, …, 0) Pᵀ, keeping only the top k eigenvalues. Under a low-rank assumption S′ is a better estimator of Σ; k acts as a tuning parameter.', chapter: 'ch12' },
  ],

  formulas: [
    { name: 'Population covariance matrix', tex: String.raw`\Sigma = \mathbb E[\mathbf X\mathbf X^\top] - \mathbb E[\mathbf X]\mathbb E[\mathbf X]^\top = \mathbb E\big[(\mathbf X - \mathbb E[\mathbf X])(\mathbf X - \mathbb E[\mathbf X])^\top\big]`, chapter: 'ch12' },
    { name: 'Empirical covariance matrix', tex: String.raw`S = \frac1n\sum_{i=1}^n \mathbf X_i\mathbf X_i^\top - \bar{\mathbf X}\bar{\mathbf X}^\top = \frac1n\sum_{i=1}^n (\mathbf X_i - \bar{\mathbf X})(\mathbf X_i - \bar{\mathbf X})^\top`, chapter: 'ch12' },
    { name: 'Matrix form with the centering matrix', tex: String.raw`S = \frac1n \mathbb X^\top H \mathbb X,\qquad H = I_n - \tfrac1n \mathbb 1\mathbb 1^\top`, chapter: 'ch12', note: 'H is an orthogonal projector onto the orthogonal complement of 𝟙 in ℝⁿ.' },
    { name: 'Variance in a direction', tex: String.raw`\mathbf u^\top S\mathbf u = \widehat{\mathrm{var}}(\mathbf u^\top \mathbf X_1,\dots,\mathbf u^\top \mathbf X_n),\qquad \mathbf u^\top\Sigma\mathbf u = \mathrm{var}(\mathbf u^\top \mathbf X)`, chapter: 'ch12' },
    { name: 'Spectral decomposition', tex: String.raw`S = PDP^\top,\quad P^\top P = PP^\top = I_d,\quad D = \mathrm{diag}(\lambda_1,\dots,\lambda_d),\ \lambda_1\ge\dots\ge\lambda_d\ge 0`, chapter: 'ch12' },
    { name: 'Principal directions (variational form)', tex: String.raw`\mathbf v_1 \in \operatorname*{argmax}_{\|\mathbf u\|=1} \mathbf u^\top S\mathbf u,\qquad \mathbf v_j \in \operatorname*{argmax}_{\|\mathbf u\|=1,\ \mathbf u\perp \mathbf v_1,\dots,\mathbf v_{j-1}} \mathbf u^\top S\mathbf u`, chapter: 'ch12' },
    { name: 'PCA output', tex: String.raw`\mathbf Y_i = P_k^\top \mathbf X_i \in \mathbb R^k,\qquad P_k = (\mathbf v_1,\dots,\mathbf v_k)\in\mathbb R^{d\times k}`, chapter: 'ch12', note: 'In practice one usually projects the centered points Xᵢ − X̄.' },
    { name: 'Proportion of explained variance', tex: String.raw`\frac{\lambda_1+\dots+\lambda_k}{\lambda_1+\dots+\lambda_d} = \frac{\lambda_1+\dots+\lambda_k}{\mathrm{tr}(S)} \ \ge\ 1-\alpha`, chapter: 'ch12' },
    { name: 'Low-rank covariance estimator', tex: String.raw`S' = P\,\mathrm{diag}(\lambda_1,\dots,\lambda_k,0,\dots,0)\,P^\top`, chapter: 'ch12' },
  ],

  concepts: [
    {
      id: 'centering-matrix',
      displayName: 'Centering Matrix',
      shortDefinition: 'The n × n matrix H = I − (1/n)𝟙𝟙ᵀ; multiplying a data matrix by H subtracts each column mean, and H is an orthogonal projector.',
      content: (
        <div className="space-y-2">
          <p>
            The centering matrix is <MathBlock math={String.raw`H = I_n - \tfrac1n \mathbb 1\mathbb 1^\top`} inline />, where{' '}
            <MathBlock math={String.raw`\mathbb 1 = (1,\dots,1)^\top \in \mathbb R^n`} inline />. For any vector{' '}
            <MathBlock math="y \in \mathbb R^n" inline />, <MathBlock math={String.raw`Hy = y - \bar y\,\mathbb 1`} inline /> subtracts the
            average of the entries: it implements the <ConceptLink conceptId="sample-mean">sample mean</ConceptLink> removal in matrix form.
          </p>
          <p>
            It satisfies <MathBlock math="H^2 = H" inline /> and <MathBlock math="H^\top = H" inline />, so it is the orthogonal projector onto the
            (n − 1)-dimensional subspace of vectors orthogonal to 𝟙 (those whose entries sum to zero).
          </p>
        </div>
      ),
      prerequisites: ['sample-mean'],
      chapterOrigin: 'ch12',
      category: 'multivariate',
    },
    {
      id: 'empirical-covariance-matrix',
      displayName: 'Empirical Covariance Matrix',
      shortDefinition: 'The d × d matrix S of sample covariances between every pair of coordinates of the data; the plug-in estimator of the covariance matrix Σ.',
      content: (
        <div className="space-y-2">
          <p>
            Given points <MathBlock math={String.raw`\mathbf X_1,\dots,\mathbf X_n \in \mathbb R^d`} inline />, the empirical covariance matrix is
          </p>
          <MathBlock math={String.raw`S = \frac1n\sum_{i=1}^n (\mathbf X_i - \bar{\mathbf X})(\mathbf X_i - \bar{\mathbf X})^\top = \frac1n \mathbb X^\top H\mathbb X.`} />
          <p>
            It is the sample analogue of the <ConceptLink conceptId="covariance-matrix">covariance matrix</ConceptLink> Σ, with the{' '}
            <ConceptLink conceptId="centering-matrix">centering matrix</ConceptLink> H doing the mean subtraction. S is symmetric and positive
            semi-definite, and for a unit vector u the number uᵀSu is the sample variance of the data projected on u.
          </p>
        </div>
      ),
      prerequisites: ['covariance-matrix', 'sample-mean', 'centering-matrix'],
      chapterOrigin: 'ch12',
      category: 'multivariate',
    },
    {
      id: 'spectral-theorem',
      displayName: 'Spectral Theorem',
      shortDefinition: 'Every real symmetric matrix can be written A = PDPᵀ with P orthogonal and D diagonal, the eigenvalues on the diagonal and eigenvectors as columns of P.',
      content: (
        <div className="space-y-2">
          <p>
            For any real symmetric <MathBlock math={String.raw`A \in \mathbb R^{d\times d}`} inline /> there is an orthogonal matrix P
            (<MathBlock math="PP^\top = P^\top P = I_d" inline />) and a diagonal matrix D with <MathBlock math="A = PDP^\top" inline />.
            The diagonal entries of D are the eigenvalues of A and the columns of P form an orthonormal basis of eigenvectors.
          </p>
          <p>
            A is positive semi-definite if and only if all its eigenvalues are non-negative. Covariance matrices, population or empirical, are
            symmetric PSD, so they decompose with real, non-negative eigenvalues: this is the engine of PCA.
          </p>
        </div>
      ),
      prerequisites: [],
      chapterOrigin: 'ch12',
      category: 'multivariate',
    },
    {
      id: 'dimension-reduction',
      displayName: 'Dimension Reduction',
      shortDefinition: 'Replacing high-dimensional data points by lower-dimensional summaries that keep as much of the relevant structure (e.g. spread) as possible.',
      content: (
        <div className="space-y-2">
          <p>
            When each observation lives in <MathBlock math={String.raw`\mathbb R^d`} inline /> with d large, we cannot look at the cloud and many
            procedures become unstable. Dimension reduction maps each point to <MathBlock math={String.raw`\mathbb R^{k}`} inline /> with k &lt; d
            while losing as little information as possible.
          </p>
          <p>
            Linear dimension reduction projects onto a k-dimensional subspace. Which subspace is best depends on what we want to keep; PCA keeps as much
            of the <ConceptLink conceptId="covariance-matrix">covariance</ConceptLink> structure (variance) as possible.
          </p>
        </div>
      ),
      prerequisites: ['covariance-matrix'],
      chapterOrigin: 'ch12',
      category: 'multivariate',
    },
    {
      id: 'principal-component-analysis',
      displayName: 'Principal Component Analysis (PCA)',
      shortDefinition: 'A linear dimension-reduction method that projects data onto the top eigenvectors of the empirical covariance matrix, the orthogonal directions of maximal spread.',
      content: (
        <div className="space-y-2">
          <p>
            PCA computes the <ConceptLink conceptId="empirical-covariance-matrix">empirical covariance matrix</ConceptLink> S, takes its{' '}
            <ConceptLink conceptId="spectral-theorem">spectral decomposition</ConceptLink> <MathBlock math="S = PDP^\top" inline /> with
            eigenvalues sorted <MathBlock math={String.raw`\lambda_1\ge\dots\ge\lambda_d`} inline />, and maps each point to{' '}
            <MathBlock math={String.raw`\mathbf Y_i = P_k^\top \mathbf X_i`} inline /> using the first k eigenvectors.
          </p>
          <p>
            The eigenvectors are exactly the solutions of the successive problems "maximize uᵀSu over unit u orthogonal to the previous directions", so
            PCA performs <ConceptLink conceptId="dimension-reduction">dimension reduction</ConceptLink> that keeps as much variance as any k-dimensional
            linear projection can.
          </p>
        </div>
      ),
      prerequisites: ['empirical-covariance-matrix', 'spectral-theorem', 'dimension-reduction'],
      chapterOrigin: 'ch12',
      category: 'multivariate',
    },
    {
      id: 'principal-component',
      displayName: 'Principal Component',
      shortDefinition: 'An eigenvector vⱼ of the empirical covariance matrix (a principal direction), or the coordinate vⱼᵀXᵢ of a point along it; its variance is the eigenvalue λⱼ.',
      content: (
        <div className="space-y-2">
          <p>
            The j-th principal direction <MathBlock math={String.raw`\mathbf v_j`} inline /> is the eigenvector of S for the j-th largest eigenvalue
            λⱼ. The j-th principal component score of point i is <MathBlock math={String.raw`\mathbf v_j^\top \mathbf X_i`} inline />.
          </p>
          <p>
            Principal directions are orthonormal, and the empirical variance of the scores along <MathBlock math={String.raw`\mathbf v_j`} inline /> is
            exactly λⱼ. In <ConceptLink conceptId="principal-component-analysis">PCA</ConceptLink> we keep the first k of them.
          </p>
        </div>
      ),
      prerequisites: ['principal-component-analysis'],
      chapterOrigin: 'ch12',
      category: 'multivariate',
    },
    {
      id: 'explained-variance',
      displayName: 'Explained Variance',
      shortDefinition: 'The variance λ₁ + … + λ_k captured by the first k principal components; divided by the total variance tr(S) it gives the proportion of explained variance.',
      content: (
        <div className="space-y-2">
          <p>
            The total variance of the cloud is <MathBlock math={String.raw`\mathrm{tr}(S) = \lambda_1+\dots+\lambda_d`} inline />. Keeping the first k{' '}
            <ConceptLink conceptId="principal-component">principal components</ConceptLink> retains{' '}
            <MathBlock math={String.raw`\lambda_1+\dots+\lambda_k`} inline />, the variance explained by the PCA.
          </p>
          <MathBlock math={String.raw`\text{proportion of explained variance} = \frac{\lambda_1+\dots+\lambda_k}{\lambda_1+\dots+\lambda_d}`} />
          <p>A common rule chooses the smallest k making this at least 1 − α, for an approximation error α you are willing to accept.</p>
        </div>
      ),
      prerequisites: ['principal-component'],
      chapterOrigin: 'ch12',
      category: 'multivariate',
    },
    {
      id: 'scree-plot',
      displayName: 'Scree Plot',
      shortDefinition: 'A plot of the sorted eigenvalues λ₁ ≥ … ≥ λ_d against their index, used to choose the number k of principal components at the elbow.',
      content: (
        <div className="space-y-2">
          <p>
            A scree plot draws λⱼ against j. Typically the first few eigenvalues are large and the rest form a flat tail of small values (the "scree", rubble at
            the foot of a cliff). The experimental rule picks k at the elbow, the inflection point where the curve flattens.
          </p>
          <p>
            It is a visual complement to the <ConceptLink conceptId="explained-variance">explained-variance</ConceptLink> threshold; the two rules do not
            always agree.
          </p>
        </div>
      ),
      prerequisites: ['explained-variance'],
      chapterOrigin: 'ch12',
      category: 'multivariate',
    },
  ],

  searchKeywords: [
    'pca', 'principal component analysis', 'principal component', 'principal direction', 'empirical covariance matrix',
    'sample covariance', 'centering matrix', 'spectral theorem', 'spectral decomposition', 'eigenvalue', 'eigenvector',
    'explained variance', 'scree plot', 'elbow', 'dimension reduction', 'total variance', 'trace', 'low rank', 'sparse pca',
  ],
}
