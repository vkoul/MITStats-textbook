export interface CaseStudy {
  title: string
  chapter: string
  year: string
  summary: string
  takeaway: string
}

export const caseStudies: CaseStudy[] = [
  {
    title: 'Sally Clark and the “1 in 73 million” Statistic',
    chapter: 'ch1',
    year: '1999',
    summary:
      'A British solicitor was convicted of murdering her two infant sons. An expert witness told the jury the chance of two cot deaths in one family was about 1 in 73 million — obtained by squaring a single-death rate of roughly 1 in 8,500, i.e. assuming the two deaths were independent. Shared genetic and environmental factors make that assumption implausible, and the figure was also misread as the probability of innocence (the prosecutor’s fallacy). The Royal Statistical Society publicly criticised the evidence and the conviction was quashed on appeal in 2003.',
    takeaway: 'Multiplying probabilities is only valid under independence. Before writing “i.i.d.”, ask whether the observations really are independent.',
  },
  {
    title: 'The Literary Digest Poll',
    chapter: 'ch2',
    year: '1936',
    summary:
      'The Literary Digest mailed about ten million straw-poll ballots and received roughly 2.4 million back, predicting a comfortable win for Alf Landon. Franklin D. Roosevelt won in a landslide. The mailing list leaned on sources such as telephone directories and car registrations, which over-represented wealthier voters in the Depression, and those who chose to reply differed from those who did not. George Gallup’s far smaller but better-designed sample called the result correctly.',
    takeaway: 'A huge sample does not fix a biased one: bias does not shrink with n, only variance does. Quadratic risk = bias² + variance.',
  },
  {
    title: 'The Lady Tasting Tea',
    chapter: 'ch4',
    year: '1935',
    summary:
      'In The Design of Experiments, R. A. Fisher described a colleague who claimed she could tell whether milk or tea was poured first. His proposed experiment: eight cups, four of each kind, in random order. Under the null hypothesis that she is guessing, the chance of labelling all eight correctly is 1/70 ≈ 1.4%. Fisher used the example to lay out the logic of a null hypothesis, a test statistic and its distribution under H₀, and a pre-set significance level.',
    takeaway: 'A test is designed before the data arrive: fix H₀, the statistic and the rejection region first, then compute how surprising the result would be if H₀ were true.',
  },
  {
    title: 'The Replication Crisis and p < 0.05',
    chapter: 'ch4',
    year: '2015',
    summary:
      'The Open Science Collaboration repeated 100 published psychology experiments. Almost all originals reported statistically significant results, but only about a third of the replications did, and effect sizes were on average roughly half as large. Contributing factors include publication bias, flexible analysis choices (“p-hacking”), low power and treating p < 0.05 as proof of an effect.',
    takeaway: 'A p-value is the probability of data at least this extreme under H₀ — not the probability that H₀ is true. Low power plus selective reporting inflates false discoveries.',
  },
  {
    title: '“Student” and the Guinness Brewery',
    chapter: 'ch7',
    year: '1908',
    summary:
      'William Sealy Gosset worked as a brewer for Guinness in Dublin, where experiments on barley and yeast came with very small samples. Plugging the sample standard deviation into a Gaussian approximation gave over-confident conclusions for small n. He derived the distribution of the studentised mean and published it in “The Probable Error of a Mean” under the pseudonym “Student”, as Guinness restricted employees from publishing under their own names.',
    takeaway: 'With small Gaussian samples and unknown variance, use the t distribution: its heavier tails widen intervals and raise the bar for rejection when n is small.',
  },
  {
    title: 'Were Mendel’s Peas Too Good to Be True?',
    chapter: 'ch8',
    year: '1936',
    summary:
      'R. A. Fisher re-analysed Gregor Mendel’s pea-breeding data with χ² goodness-of-fit tests. The observed ratios agreed with Mendel’s predicted 3:1 and 9:3:3:1 ratios so closely that, pooled across experiments, a fit at least that good would be very unlikely by chance. How this happened is still debated — unconscious bias in classification, selective reporting, or an assistant — but the analysis is a classic example of a fit that is suspiciously good.',
    takeaway: 'Goodness-of-fit tests look at both tails: a χ² statistic that is far too small is as informative as one that is too large.',
  },
  {
    title: 'Bayesian Search for USS Scorpion and Air France 447',
    chapter: 'ch9',
    year: '1968 / 2011',
    summary:
      'When the submarine USS Scorpion was lost in 1968, the U.S. Navy combined expert scenarios into a prior probability map of the wreck’s location and updated it as areas were searched without success; the wreck was found later that year. After Air France flight 447 vanished over the Atlantic in 2009, several search phases failed. A 2011 Bayesian reanalysis that combined prior information with the (imperfect) results of earlier searches pointed to an area near the last known position, where the wreckage was found within about a week of resuming the search.',
    takeaway: 'Bayes’ formula turns “we looked here and found nothing” into information: the posterior moves probability away from searched cells in proportion to how good the search was.',
  },
  {
    title: 'Galton and “Regression Towards Mediocrity”',
    chapter: 'ch10',
    year: '1886',
    summary:
      'Francis Galton compared the heights of parents and their adult children and found that children of unusually tall (or short) parents tended to be closer to the average than their parents. He called this “regression towards mediocrity”; the word “regression” for fitting a line of E[Y | X] comes from this study. The effect is not a biological force but a consequence of imperfect correlation.',
    takeaway: 'Whenever the correlation is less than 1, the best linear predictor of Y is pulled towards the mean — regression to the mean is built into the least-squares line.',
  },
  {
    title: 'The Challenger O-Rings',
    chapter: 'ch11',
    year: '1986',
    summary:
      'The night before the Challenger launch, engineers debated whether cold temperatures harmed the solid-rocket-booster O-rings; forecasts put launch temperatures far below any previous flight. Looking only at flights that had O-ring incidents showed no clear pattern. Later analyses that modelled the probability of O-ring distress for all flights as a function of temperature — a logistic-type GLM — found a strong temperature effect and a high predicted risk at the launch temperature.',
    takeaway: 'Use all the data, including the “uneventful” cases, and model the response on the right scale: a logit link maps a linear predictor to a probability.',
  },
  {
    title: 'Eigenfaces',
    chapter: 'ch12',
    year: '1991',
    summary:
      'Turk and Pentland represented face images as long pixel vectors and computed the principal components of a training set. A few dozen leading eigenvectors (“eigenfaces”) captured most of the variation between faces, so each face could be summarised by its coordinates on those components and recognised by comparing these low-dimensional codes.',
    takeaway: 'PCA finds orthogonal directions of maximal variance; keeping the top k components is the best rank-k approximation in squared error and a powerful form of dimension reduction.',
  },
]
