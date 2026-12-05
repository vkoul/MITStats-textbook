"""Build the Chapter 3 lab notebooks from one source, so the student and solution versions cannot drift apart.

    python build_notebooks.py            # writes ch03_ci_lab.ipynb and ch03_ci_lab_solutions.ipynb
    python build_notebooks.py --execute  # also runs both top to bottom (needs jupyter); keeps outputs in the solutions only

Each code cell is either shared, or a (student, solution) pair.
"""
import pathlib
import sys

import nbformat as nbf

HERE = pathlib.Path(__file__).resolve().parent

INTRO = r"""# Lab 3 · Which confidence interval should we trust?

*Companion lab for Chapter 3 of the MITStats textbook (unofficial; not MIT/edX material). About 60 minutes.*

**Scenario.** A product team shows a new sign-up page to 20 users and 12 of them convert. They want to know the underlying conversion
probability *p* and how much to trust the estimate.

**You will**
1. predict how different intervals behave, then check;
2. implement the Wald, Wilson and exact (Clopper–Pearson) intervals from first principles and validate them against SciPy;
3. measure coverage two ways — exact enumeration and simulation with Monte Carlo error;
4. break the independence assumption with households and repair the interval;
5. write a recommendation for a product manager.

**Prerequisites:** Chapter 1 (CLT), Chapter 3 (confidence intervals). Python with NumPy, SciPy, Matplotlib (see `requirements.txt`).

**Data:** all data are synthetic, generated below with fixed seeds, so results are reproducible and the truth is known. The 12/20 scenario is
hypothetical.

**How to work:** fill in every cell marked `# TODO`. Check cells print ✅ when your code agrees with the reference and ⏳ while a function is
not implemented yet, so the notebook always runs top to bottom. Solutions are in `ch03_ci_lab_solutions.ipynb` — try first.
"""

SETUP = r"""import numpy as np
import scipy
from scipy import stats
import matplotlib
import matplotlib.pyplot as plt

SEED = 20261205
rng = np.random.default_rng(SEED)
ALPHA = 0.05
Z = stats.norm.ppf(1 - ALPHA / 2)
print(f"numpy {np.__version__} · scipy {scipy.__version__} · matplotlib {matplotlib.__version__} · z = {Z:.6f}")


def check(name, fn):
    '''Run a check; report instead of crashing while a function is still a TODO.'''
    try:
        fn()
        print(f"✅ {name}")
    except NotImplementedError:
        print(f"⏳ {name}: not implemented yet")
    except AssertionError as e:
        print(f"❌ {name}: {e}")
"""

PART_A = r"""## Part A · Predict first

Answer in the cell below **before** computing anything. You will revisit your answers at the end.

1. For 12 conversions out of 20, which 95% interval will be **widest**: Wald (p̂ ± z√(p̂(1−p̂)/n)), Wilson (solve the quadratic), or exact
   Clopper–Pearson?
2. Keep p̂ = 0.6 fixed and increase n to 200 and to 2000. Do the three intervals get closer together or further apart? Roughly how much
   narrower is the n = 2000 interval than the n = 20 one?
3. At n = 5 and p = 0.5, will the *conservative* interval p̂ ± z/(2√n) cover p at least 95% of the time?
"""

PART_A_ANSWER = """*Your predictions:*

1. …
2. …
3. …
"""

PART_B = r"""## Part B · Three intervals from first principles

* **Wald (plug-in):** $\hat p \pm z\sqrt{\hat p(1-\hat p)/n}$.
* **Wilson (solve):** the set of $p$ with $(\hat p-p)^2 \le z^2 p(1-p)/n$; with $c=z^2/n$ its endpoints are
  $\dfrac{\hat p + c/2}{1+c} \pm \dfrac{z}{1+c}\sqrt{\dfrac{\hat p(1-\hat p)}{n}+\dfrac{z^2}{4n^2}}$.
* **Clopper–Pearson (exact):** invert two one-sided binomial tests; the endpoints are Beta quantiles,
  $L=\mathrm{Beta}^{-1}(\alpha/2;\,k,\,n-k+1)$ and $U=\mathrm{Beta}^{-1}(1-\alpha/2;\,k+1,\,n-k)$, with $L=0$ if $k=0$ and $U=1$ if $k=n$.

Return the Wald interval **unclipped** (so that coverage counts are honest); clip only when you display it.
"""

B_STUDENT = r"""def wald(k, n, alpha=ALPHA):
    # TODO: return (lower, upper) for the Wald interval (unclipped)
    raise NotImplementedError


def wilson(k, n, alpha=ALPHA):
    # TODO: return (lower, upper) for the Wilson score interval
    raise NotImplementedError


def clopper_pearson(k, n, alpha=ALPHA):
    # TODO: return (lower, upper) using stats.beta.ppf; handle k = 0 and k = n
    raise NotImplementedError


def conservative(k, n, alpha=ALPHA):
    '''Provided: the conservative interval p̂ ± z/(2√n).'''
    z = stats.norm.ppf(1 - alpha / 2)
    return k / n - z / (2 * np.sqrt(n)), k / n + z / (2 * np.sqrt(n))
"""

B_SOLUTION = r"""def wald(k, n, alpha=ALPHA):
    z = stats.norm.ppf(1 - alpha / 2)
    p = k / n
    h = z * np.sqrt(p * (1 - p) / n)
    return p - h, p + h


def wilson(k, n, alpha=ALPHA):
    z = stats.norm.ppf(1 - alpha / 2)
    p = k / n
    c = z * z / n
    centre = (p + c / 2) / (1 + c)
    h = z / (1 + c) * np.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return centre - h, centre + h


def clopper_pearson(k, n, alpha=ALPHA):
    lo = 0.0 if k == 0 else stats.beta.ppf(alpha / 2, k, n - k + 1)
    hi = 1.0 if k == n else stats.beta.ppf(1 - alpha / 2, k + 1, n - k)
    return lo, hi


def conservative(k, n, alpha=ALPHA):
    '''Provided: the conservative interval p̂ ± z/(2√n).'''
    z = stats.norm.ppf(1 - alpha / 2)
    return k / n - z / (2 * np.sqrt(n)), k / n + z / (2 * np.sqrt(n))
"""

B_CHECK = r"""def _against_scipy():
    for k, n in [(12, 20), (0, 20), (20, 20), (80, 124), (3, 10)]:
        res = stats.binomtest(k, n)
        ref_w, ref_cp = res.proportion_ci(1 - ALPHA, method='wilson'), res.proportion_ci(1 - ALPHA, method='exact')
        assert np.allclose(wilson(k, n), (ref_w.low, ref_w.high), atol=1e-10), f'Wilson differs from SciPy at {k}/{n}'
        assert np.allclose(clopper_pearson(k, n), (ref_cp.low, ref_cp.high), atol=1e-10), f'Clopper–Pearson differs from SciPy at {k}/{n}'
    assert np.allclose(wald(78, 100), (0.6988092, 0.8611908), atol=1e-6), 'Wald for 78/100 should be about (0.6988, 0.8612)'
    assert wald(0, 20) == (0.0, 0.0), 'Wald should collapse to [0, 0] when k = 0'

check('Wald, Wilson and Clopper–Pearson agree with SciPy (incl. k = 0 and k = n)', _against_scipy)

def _table():
    print(f"{'n':>6} {'Wald':>18} {'Wilson':>18} {'Clopper–Pearson':>18}")
    for n in [20, 200, 2000]:
        k = int(0.6 * n)
        row = [f'[{max(0, lo):.3f}, {min(1, hi):.3f}]' for lo, hi in (wald(k, n), wilson(k, n), clopper_pearson(k, n))]
        print(f'{n:>6} ' + ' '.join(f'{r:>18}' for r in row))

check('interval table for p̂ = 0.6', _table)
"""

B_BOOT_MD = r"""### Bootstrap, with caveats

The percentile bootstrap resamples the 20 observations with replacement, recomputes p̂ each time, and takes the 2.5% and 97.5% quantiles.
For a single proportion it adds little — and it fails at the boundary: if no one converted, every resample also has p̂ = 0 and the
"interval" is [0, 0]. It is still useful to see, because for complicated estimators it is often the only practical option.
"""

BOOT_STUDENT = r"""def percentile_bootstrap(k, n, B=4000, alpha=ALPHA, seed=SEED):
    '''Percentile bootstrap interval for a proportion from k successes in n trials.'''
    rng_b = np.random.default_rng(seed)
    data = np.r_[np.ones(k), np.zeros(n - k)]
    # TODO: draw B resamples of size n with replacement, compute each resample's mean,
    #       and return the alpha/2 and 1 - alpha/2 quantiles
    raise NotImplementedError


check('bootstrap for 12/20', lambda: print('   ', np.round(percentile_bootstrap(12, 20), 3)))
check('bootstrap for 0/20 (boundary)', lambda: print('   ', np.round(percentile_bootstrap(0, 20), 3)))
"""

BOOT_SOLUTION = r"""def percentile_bootstrap(k, n, B=4000, alpha=ALPHA, seed=SEED):
    '''Percentile bootstrap interval for a proportion from k successes in n trials.'''
    rng_b = np.random.default_rng(seed)
    data = np.r_[np.ones(k), np.zeros(n - k)]
    means = rng_b.choice(data, size=(B, n), replace=True).mean(axis=1)
    return tuple(np.quantile(means, [alpha / 2, 1 - alpha / 2]))


check('bootstrap for 12/20', lambda: print('   ', np.round(percentile_bootstrap(12, 20), 3)))
check('bootstrap for 0/20 (boundary)', lambda: print('   ', np.round(percentile_bootstrap(0, 20), 3)))
"""

PART_C = r"""## Part C · How often does each interval cover p?

**Exact coverage.** For a fixed method, the interval depends only on the count $k$, so

$$C_n(p) = \sum_{k=0}^{n} \mathbf 1\{L(k)\le p\le U(k)\}\;\mathbb P(\mathrm{Bin}(n,p)=k).$$

No simulation is needed. **Simulated coverage** estimates the same number from $R$ random samples; its Monte Carlo standard error is
$\sqrt{C(1-C)/R}$, about 0.003 for $R = 4000$ near 95%.
"""

C_STUDENT = r"""METHODS = {'Wald': wald, 'conservative': conservative, 'Wilson': wilson, 'Clopper–Pearson': clopper_pearson}


def exact_coverage(n, p, method):
    # TODO: sum binomial probabilities of the k whose interval contains p (use stats.binom.pmf)
    raise NotImplementedError


def _coverage_checks():
    assert abs(exact_coverage(5, 0.5, conservative) - 30 / 32) < 1e-12, 'conservative at n = 5, p = 0.5 should be exactly 30/32'
    worst = min(exact_coverage(n, p, clopper_pearson) for n in (5, 12, 30) for p in np.linspace(0.01, 0.99, 50))
    assert worst >= 1 - ALPHA - 1e-9, f'Clopper–Pearson should never undercover (got {worst:.4f})'

check('exact coverage: n = 5 counter-example and Clopper–Pearson guarantee', _coverage_checks)
"""

C_SOLUTION = r"""METHODS = {'Wald': wald, 'conservative': conservative, 'Wilson': wilson, 'Clopper–Pearson': clopper_pearson}


def exact_coverage(n, p, method):
    ks = np.arange(n + 1)
    covers = np.array([method(k, n)[0] <= p <= method(k, n)[1] for k in ks])
    return float(stats.binom.pmf(ks[covers], n, p).sum())


def _coverage_checks():
    assert abs(exact_coverage(5, 0.5, conservative) - 30 / 32) < 1e-12, 'conservative at n = 5, p = 0.5 should be exactly 30/32'
    worst = min(exact_coverage(n, p, clopper_pearson) for n in (5, 12, 30) for p in np.linspace(0.01, 0.99, 50))
    assert worst >= 1 - ALPHA - 1e-9, f'Clopper–Pearson should never undercover (got {worst:.4f})'

check('exact coverage: n = 5 counter-example and Clopper–Pearson guarantee', _coverage_checks)
"""

C_SIM = r"""R = 4000
P_GRID = np.round(np.arange(0.02, 0.99, 0.02), 2)


def simulated_coverage(n, p, method, R=R, rng=rng):
    ks = rng.binomial(n, p, size=R)
    table = {k: method(k, n) for k in np.unique(ks)}
    return float(np.mean([table[k][0] <= p <= table[k][1] for k in ks]))


def _compare():
    print(f'n = 20, p = 0.6, R = {R} (Monte Carlo SE ≈ {np.sqrt(0.95 * 0.05 / R):.4f})')
    for name, m in METHODS.items():
        ex, sim = exact_coverage(20, 0.6, m), simulated_coverage(20, 0.6, m)
        print(f'  {name:<16} exact {ex:.4f}   simulated {sim:.4f}   difference {sim - ex:+.4f}')

check('exact vs simulated coverage', _compare)


def _plot():
    curves = {n: {name: [exact_coverage(n, p, m) for p in P_GRID] for name, m in METHODS.items()} for n in (5, 20, 100)}
    fig, axes = plt.subplots(1, 3, figsize=(14, 3.8), sharey=True)
    for ax, n in zip(axes, (5, 20, 100)):
        for name, ys in curves[n].items():
            ax.plot(P_GRID, ys, label=name, lw=1.4)
        ax.axhline(1 - ALPHA, color='k', ls='--', lw=1)
        ax.set_title(f'exact coverage, n = {n}')
        ax.set_xlabel('true p')
        ax.set_ylim(0.5, 1.01)
    axes[0].set_ylabel('coverage')
    axes[0].legend(fontsize=8, loc='lower center')
    plt.tight_layout()
    plt.show()

check('coverage curves', _plot)
"""

C_REFLECT = r"""**Look at the curves.** Why are they jagged? Which method is closest to 95% on average, which never falls below it, and which is worst near
the edges? Where does the conservative interval stop being conservative?
"""

PART_D = r"""## Part D · Break independence: users within households

Now the 200 users come from $H = 40$ households of $m = 5$. Each household has its own conversion probability $p_h \sim \mathrm{Beta}$ with
mean $p = 0.6$ and intra-class correlation $\rho$; users in a household convert independently given $p_h$. Theory says the variance of
$\hat p$ is inflated by the design effect $1 + (m-1)\rho$.

**Cluster-aware interval.** Treat the household as the unit: with equal sizes, compute each household's rate $\bar y_h$ and use
$\bar y \pm t_{H-1,\,0.975}\, s_h/\sqrt H$.
"""

D_STUDENT = r"""def households(H=40, m=5, p=0.6, rho=0.3, rng=rng):
    '''Provided: conversions per household from a beta-binomial model.'''
    a, b = p * (1 - rho) / rho, (1 - p) * (1 - rho) / rho
    return rng.binomial(m, rng.beta(a, b, size=H))


def cluster_interval(y, m, alpha=ALPHA):
    # TODO: y holds the number of conversions in each household of size m.
    #       Return the household-level t interval described above.
    raise NotImplementedError


def _clustering(R=4000, H=40, m=5, p=0.6):
    print(f'{"rho":>5} {"DEFF":>6} {"naive Wald":>11} {"cluster t":>10}')
    for rho in (0.0001, 0.1, 0.3, 0.5):
        naive = clus = 0
        for _ in range(R):
            y = households(H, m, p, rho)
            lo, hi = wald(y.sum(), H * m); naive += lo <= p <= hi
            lo, hi = cluster_interval(y, m); clus += lo <= p <= hi
        print(f'{rho:>5.2f} {1 + (m - 1) * rho:>6.2f} {naive / R:>11.3f} {clus / R:>10.3f}')

check('naive vs cluster-aware coverage', _clustering)
"""

D_SOLUTION = r"""def households(H=40, m=5, p=0.6, rho=0.3, rng=rng):
    '''Provided: conversions per household from a beta-binomial model.'''
    a, b = p * (1 - rho) / rho, (1 - p) * (1 - rho) / rho
    return rng.binomial(m, rng.beta(a, b, size=H))


def cluster_interval(y, m, alpha=ALPHA):
    rates = y / m
    H = len(rates)
    t = stats.t.ppf(1 - alpha / 2, H - 1)
    se = rates.std(ddof=1) / np.sqrt(H)
    return rates.mean() - t * se, rates.mean() + t * se


def _clustering(R=4000, H=40, m=5, p=0.6):
    print(f'{"rho":>5} {"DEFF":>6} {"naive Wald":>11} {"cluster t":>10}')
    for rho in (0.0001, 0.1, 0.3, 0.5):
        naive = clus = 0
        for _ in range(R):
            y = households(H, m, p, rho)
            lo, hi = wald(y.sum(), H * m); naive += lo <= p <= hi
            lo, hi = cluster_interval(y, m); clus += lo <= p <= hi
        print(f'{rho:>5.2f} {1 + (m - 1) * rho:>6.2f} {naive / R:>11.3f} {clus / R:>10.3f}')

check('naive vs cluster-aware coverage', _clustering)
"""

D_REFLECT = r"""**Questions.** How does the naive coverage change with ρ? Compare it with $2\Phi(z/\sqrt{\mathrm{DEFF}})-1$. What would happen to the
cluster-aware interval with only 5 households? Why does the number of *households*, not users, control its reliability?
"""

PART_E = r"""## Part E · Recommendation for the product manager

In 6–8 sentences: which interval you report for the 12/20 data and why; what it says about p; what the data **cannot** tell us;
how many users would be needed for a ±5-point interval; and which assumptions (independence, representativeness) the conclusion
rests on. Do not describe the interval as a prediction of the next sample's conversion rate.
"""

E_STUDENT = """*Your recommendation:*

…
"""

E_SOLUTION = """*Model answer (one of many good ones):*

> Twelve of 20 users converted (60%). I recommend the Wilson 95% interval, which behaves well for small samples: it puts the underlying
> conversion probability between about 39% and 78%. (The exact Clopper–Pearson interval, 36%–81%, is the choice if we need a guaranteed
> minimum coverage.) The data cannot distinguish a page that converts 45% of users from one that converts 75%, so any decision that depends
> on that difference should wait. A ±5-point interval needs roughly 1.96² × 0.25 / 0.05² ≈ 385 independent users. These numbers assume the 20
> users are independent and representative of future traffic; if several came from the same household or account, the interval is too narrow.
> The interval is about the conversion probability itself — the share among the next 20 users would vary more than this.
"""

RUBRIC = r"""## Self-assessment rubric

| Criterion | Developing | Proficient | Excellent |
|---|---|---|---|
| Implementation (B, C) | some functions wrong or unchecked | all checks ✅ | also explains each discrepancy with SciPy or simulation |
| Coverage reasoning (C) | reads values off the plot | explains discreteness and the edge behaviour of Wald | connects the n = 5 counter-example to the normal approximation |
| Dependence (D) | notices lower naive coverage | links it to the design effect | explains why the number of clusters limits the fix |
| Communication (E) | reports an interval only | interval + plain-language meaning + limits | also sample-size guidance and assumptions, no prediction language |

**Revisit Part A:** were your predictions right? What surprised you?
"""


def cells(solution):
    md, code = nbf.v4.new_markdown_cell, nbf.v4.new_code_cell
    pick = (lambda s, t: t) if solution else (lambda s, t: s)
    return [
        md(INTRO), code(SETUP),
        md(PART_A), md(pick(PART_A_ANSWER, PART_A_ANSWER)),
        md(PART_B), code(pick(B_STUDENT, B_SOLUTION)), code(B_CHECK),
        md(B_BOOT_MD), code(pick(BOOT_STUDENT, BOOT_SOLUTION)),
        md(PART_C), code(pick(C_STUDENT, C_SOLUTION)), code(C_SIM), md(C_REFLECT),
        md(PART_D), code(pick(D_STUDENT, D_SOLUTION)), md(D_REFLECT),
        md(PART_E), md(pick(E_STUDENT, E_SOLUTION)),
        md(RUBRIC),
    ]


def build(solution):
    nb = nbf.v4.new_notebook()
    nb.cells = cells(solution)
    nb.metadata['kernelspec'] = {'name': 'python3', 'display_name': 'Python 3', 'language': 'python'}
    return nb


def main():
    out = {False: HERE / 'ch03_ci_lab.ipynb', True: HERE / 'ch03_ci_lab_solutions.ipynb'}
    for sol, path in out.items():
        nb = build(sol)
        if '--execute' in sys.argv:
            from nbconvert.preprocessors import ExecutePreprocessor
            ExecutePreprocessor(timeout=600, kernel_name='python3').preprocess(nb, {'metadata': {'path': str(HERE)}})
            if not sol:  # ship the student notebook clean, but only after proving it runs
                for c in nb.cells:
                    if c.cell_type == 'code':
                        c.outputs, c.execution_count = [], None
        nbf.write(nb, path)
        print(f'wrote {path.name}')


if __name__ == '__main__':
    main()
