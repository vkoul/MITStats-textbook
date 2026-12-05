"""Regenerate src/lib/__fixtures__/scipy-reference.json, the trusted reference values
for src/lib/stats.test.ts.

    pip install scipy numpy
    python scripts/gen-reference.py

Every value comes from SciPy (scipy.stats / scipy.special); the interval formulas below
are the textbook definitions, cross-checked against scipy.stats.binomtest().proportion_ci.
"""
import json
import pathlib

import numpy as np
from scipy import special, stats

OUT = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'lib' / '__fixtures__' / 'scipy-reference.json'


def wald(k, n, a):
    z = stats.norm.ppf(1 - a / 2); ph = k / n; h = z * np.sqrt(ph * (1 - ph) / n)
    return [ph - h, ph + h]


def conservative(k, n, a):
    z = stats.norm.ppf(1 - a / 2); ph = k / n; h = z / (2 * np.sqrt(n))
    return [ph - h, ph + h]


def wilson(k, n, a):
    z = stats.norm.ppf(1 - a / 2); ph = k / n; d = 1 + z * z / n
    c = (ph + z * z / (2 * n)) / d; h = z / d * np.sqrt(ph * (1 - ph) / n + z * z / (4 * n * n))
    return [c - h, c + h]


def clopper_pearson(k, n, a):
    lo = 0.0 if k == 0 else stats.beta.ppf(a / 2, k, n - k + 1)
    hi = 1.0 if k == n else stats.beta.ppf(1 - a / 2, k + 1, n - k)
    return [lo, hi]


def coverage(n, p, f, a=0.05):
    return sum(stats.binom.pmf(k, n, p) for k in range(n + 1) if f(k, n, a)[0] <= p <= f(k, n, a)[1])


# Cross-check the formulas against SciPy's own implementations.
for k, n in [(12, 20), (78, 100), (0, 10)]:
    bt = stats.binomtest(k, n)
    assert np.allclose(clopper_pearson(k, n, 0.05), bt.proportion_ci(0.95, method='exact'))
    assert np.allclose(wilson(k, n, 0.05), bt.proportion_ci(0.95, method='wilson'))

r = {
    'normCdf': [[z, stats.norm.cdf(z)] for z in [-6, -3.2, -1.96, -0.5, 0, 0.3, 1, 1.644853626951472, 2.5, 5]],
    'normQuantile': [[p, stats.norm.ppf(p)] for p in [1e-10, 0.001, 0.01, 0.025, 0.05, 0.3, 0.5, 0.8, 0.975, 0.995, 1 - 1e-9]],
    'logGamma': [[x, float(special.gammaln(x))] for x in [0.1, 0.5, 1, 1.5, 2, 7.3, 25, 101]],
    'betaCdf': [[x, a, b, stats.beta.cdf(x, a, b)] for (x, a, b) in [(0.3, 2, 5), (0.5, 0.5, 0.5), (0.9, 12, 3), (0.01, 1, 20), (0.6, 13, 9)]],
    'betaQuantile': [[q, a, b, stats.beta.ppf(q, a, b)] for (q, a, b) in [(0.025, 12, 9), (0.975, 13, 8), (0.025, 1, 5), (0.5, 0.5, 0.5), (0.99, 80, 45)]],
    'binomPmf': [[k, n, p, stats.binom.pmf(k, n, p)] for (k, n, p) in [(0, 5, 0.5), (3, 10, 0.3), (78, 100, 0.78), (12, 20, 0.6), (500, 1000, 0.5)]],
    'intervals': [[k, n, wald(k, n, .05), wilson(k, n, .05), clopper_pearson(k, n, .05)]
                  for k, n in [(78, 100), (12, 20), (0, 10), (10, 10), (80, 124), (1, 5)]],
    # columns: n, p, conservative, wald, wilson, clopper-pearson (exact enumeration, alpha = 0.05)
    'coverage': [[n, p, coverage(n, p, conservative), coverage(n, p, wald), coverage(n, p, wilson), coverage(n, p, clopper_pearson)]
                 for (n, p) in [(5, 0.5), (20, 0.6), (30, 0.1), (100, 0.78), (50, 0.5)]],
}
OUT.write_text(json.dumps(r, indent=1, default=float))
print(f'wrote {OUT}')
