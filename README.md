# MITStats — Interactive Fundamentals of Statistics Textbook

An interactive companion textbook designed to follow along with **MITx 18.6501x: Fundamentals of Statistics** on edX. Built with React, TypeScript and Vite. This is an unofficial, community-created resource — not endorsed by MIT, MITx or edX.

Sister project of the MITML textbook (MIT 6.86x), built with the same recipe.

**Live site:** https://vkoul.github.io/MITStats-textbook/

## Features

- **12 chapters** covering the 18.6501x curriculum — probability redux → estimation → confidence intervals → hypothesis testing → MLE → Bayesian statistics → regression → GLMs → PCA
- **Concept tooltips** with a prerequisite DAG; tooltips nest so you can follow a chain of prerequisites
- **KaTeX math** throughout, plus worked numerical examples in every chapter
- **Interactive widgets** (Recharts) — CLT sampler, CI coverage simulator, power explorer, KL/likelihood explorer, KS & QQ plots, Beta–Binomial updater, regression playground, link-function explorer, PCA projection, and more
- **Quizzes** (5 per chapter) with feedback and explanations, **decision scenarios**, **flashcards** (10 per chapter)
- **Resource pages** — Glossary, Formula Sheet, Flashcards, Case Studies, Concept Map
- Ctrl+K search, dark mode, reading progress bar, arrow-key chapter navigation, mobile-friendly sidebar

## Getting Started

```bash
npm install
npm run dev          # http://localhost:5173
npm run typecheck    # tsc -b
npm run lint         # oxlint
npm test             # vitest: numerical regression tests (src/lib/*.test.ts)
npm run build        # production build to dist/
node scripts/check-content.mjs   # concept IDs, prerequisite DAG, quiz/flashcard counts
```

## Project Structure

```
src/
├── chapters/              # Ch1.tsx – Ch12.tsx (chapter pages)
├── components/
│   ├── content/           # MathBlock, ChapterLayout, ExpandableReading, KeyTakeaways,
│   │                      # DecisionScenario, QuizSection, FlashCard
│   ├── layout/            # AppShell, SidebarNav, SearchModal
│   ├── tooltip/           # ConceptLink, NestedTooltip, TooltipProvider
│   └── widgets/           # One or more interactive widgets per chapter
├── lib/                   # Tested numerical code shared by widgets: stats.ts (distributions, proportion CIs,
│                          # exact coverage), glm.ts (IRLS with failure detection); *.test.ts + SciPy fixtures
├── data/
│   ├── chapters.ts        # Single source of truth for the chapter list
│   ├── types.ts           # ChapterData, ConceptDefinition, QuizQuestion, Flashcard, FormulaEntry
│   ├── content/chN.tsx    # Per-chapter data: quiz, flashcards, formulas, concepts, search keywords
│   ├── conceptDefinitions.tsx, conceptGraph.ts, quizData.ts, flashcardData.ts,
│   │   formulaData.ts, searchIndex.ts   # aggregate the per-chapter data
│   └── caseStudyData.ts
├── hooks/                 # useDarkMode, useReadingProgress, useKeyboardNav
├── pages/                 # Home, Glossary, Formulas, Flashcards, CaseStudies, ConceptMap
└── App.tsx                # Lazy routes (HashRouter)
```

Authoring rules (concept-ID ownership, page structure, data format) are in `../AUTHORING_GUIDE.md`; progress is tracked in `../PROJECT_TRACKER.md`.

## Chapters

| # | Title | Course unit |
|---|-------|-------------|
| 1 | What Is Statistics? & Probability Redux | Unit 1 |
| 2 | Parametric Statistical Models & Estimators | Unit 2 |
| 3 | Confidence Intervals & the Delta Method | Unit 2 |
| 4 | Introduction to Hypothesis Testing | Unit 2 |
| 5 | Distances Between Distributions & Maximum Likelihood | Unit 3 |
| 6 | Fisher Information, Method of Moments & M-Estimation | Unit 3 |
| 7 | Parametric Tests — χ², Student's t, Wald & Likelihood Ratio | Unit 4 |
| 8 | Goodness of Fit — χ², Kolmogorov–Smirnov & QQ-plots | Unit 4 |
| 9 | Bayesian Statistics | Unit 5 |
| 10 | Linear Regression | Unit 6 |
| 11 | Generalized Linear Models | Unit 7 |
| 12 | Principal Component Analysis | Unit 8 (optional) |

## Maintaining

- Edit a chapter in `src/chapters/ChN.tsx` and its data in `src/data/content/chN.tsx`; the rules (concept-ID ownership, page structure, math conventions) are in `../AUTHORING_GUIDE.md`, §9 lists pitfalls found during the build.
- Before pushing: `node scripts/check-content.mjs && npm test && npm run typecheck && npm run build`.
- Put new widget maths in `src/lib/` with tests against a trusted library (`scripts/gen-reference.py` regenerates the SciPy reference values).
- `MathBlock` renders display math by default — add `inline` inside sentences. Use ``String.raw`...` `` for LaTeX.

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main` (Node 22, `npm install`, `npm run build`, upload `dist/`). If a run fails at the deploy step with GitHub's transient "Deployment failed, try again later", re-run it from **Actions → Deploy to GitHub Pages → Run workflow**. `package-lock.json` is intentionally not committed: one generated on Windows lacks the Linux native binaries CI needs. `vite.config.ts` uses `base: './'` with a HashRouter, so it works under any repository name.

## Disclaimer

Independent study aid, not affiliated with or endorsed by MIT, MITx or edX. Chapter content is written from the course's public lecture-slide topics and may contain errors or simplifications — the official course materials are the authoritative source.

## License

Educational use.
