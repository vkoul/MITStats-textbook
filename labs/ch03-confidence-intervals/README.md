# Lab 3 · Which confidence interval should we trust?

Companion lab for **Chapter 3 — Confidence Intervals & the Delta Method** of the unofficial MITStats textbook
(<https://vkoul.github.io/MITStats-textbook/#/ch3>). Not MIT or edX material.

| | |
|---|---|
| Time | about 60 minutes (estimate; not yet piloted with students) |
| Prerequisites | Chapter 1 (CLT), Chapter 3; basic NumPy |
| Language | Python 3.10+ with NumPy, SciPy, Matplotlib |
| Data | synthetic, generated in the notebook with fixed seeds (`SEED = 20261205`); the 12/20 scenario is hypothetical |

## Learning objectives

1. Implement the Wald, Wilson and Clopper–Pearson intervals from first principles and validate them against `scipy.stats.binomtest`.
2. Compute exact coverage $C_n(p)=\sum_k \mathbf 1\{L(k)\le p\le U(k)\}\,\mathbb P(\mathrm{Bin}(n,p)=k)$, compare it with simulated coverage, and
   quantify Monte Carlo error.
3. Explain discreteness, edge effects and the n = 5 counter-example to "conservative = guaranteed".
4. Diagnose how within-household correlation breaks a naive interval, and build a cluster-aware one.
5. Write a recommendation that states uncertainty and limitations without treating the interval as a prediction.

## Files

| File | Purpose |
|---|---|
| `ch03_ci_lab.ipynb` | Student version: `# TODO` cells; check cells print ✅ / ⏳ / ❌ so it always runs top to bottom |
| `ch03_ci_lab_solutions.ipynb` | Reference solutions with executed outputs and a model recommendation |
| `build_notebooks.py` | Generates both notebooks from one source (`python build_notebooks.py --execute` re-runs them) |
| `requirements.txt` | Minimal environment |

## Run it

```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
jupyter notebook ch03_ci_lab.ipynb
```

## Structure

- **A · Predict** — commit to predictions about width, sample size and the conservative interval.
- **B · Implement** — three intervals from first principles; a percentile bootstrap and its failure at the boundary.
- **C · Coverage** — exact enumeration vs simulation (R = 4000, MC SE ≈ 0.003); coverage curves for n = 5, 20, 100.
- **D · Dependence** — 40 households × 5 users with intra-class correlation ρ; naive Wald vs household-level t interval.
- **E · Decide** — a short recommendation for a product manager.

A self-assessment rubric is at the end of the notebook.

## Verified results (solutions, executed 2026-12-05 with NumPy 2.4.6, SciPy 1.17.1)

- Implementations agree with SciPy to 1e-10, including k = 0 and k = n.
- Exact coverage of the conservative interval at n = 5, p = 0.5 is 30/32 = 0.9375; Clopper–Pearson never falls below 0.95 on the tested grid.
- n = 20, p = 0.6: exact coverage Wald 0.928, Wilson 0.963, Clopper–Pearson 0.963; simulated values within 2 Monte Carlo SEs.
- Households (ρ = 0.3, design effect 2.2): naive Wald coverage ≈ 0.81, cluster-aware t interval ≈ 0.95.

## References

- Brown, Cai & DasGupta (2001), *Interval estimation for a binomial proportion*, Statistical Science 16(2), 101–133. doi:10.1214/ss/1009213286
- Agresti & Coull (1998), *Approximate is better than "exact" for interval estimation of binomial proportions*, The American Statistician 52(2), 119–126. doi:10.1080/00031305.1998.10480550
- Kish (1965), *Survey Sampling*, Wiley — design effect.
