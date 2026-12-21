---
title: "Algorithmic amplification of politics on Twitter"
aliases: ["Algorithmic amplification of politics on Twitter"]
authors: ["Ferenc Huszár", "Sofia Ira Ktena", "Conor O’Brien", "Luca Belli", "Andrew Schlaikjer", "Moritz Hardt"]
year: 2022
doi: 10.1073/pnas.2025334119
bibtex_key: Huszr2022-sl94
kind: team
submitted_by: "GiadaM. / Uniurb"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1797248196230519
topics: [computational-political-media-influence, platform-governance-and-data-access]
citation_count: 338
open_access: false
source_url: https://doi.org/10.1073/pnas.2025334119
podcast_url: 
pdf_available: true
discovery_date: 2026-12-16T02:32:38.174588Z
---

# Algorithmic amplification of politics on Twitter

> Huszár, F., Ktena, S. I., O’Brien, C., Belli, L., Schlaikjer, A., & Hardt, M. (2022). Algorithmic amplification of politics on Twitter. *Proceedings of the National Academy of Sciences*. https://doi.org/10.1073/pnas.2025334119
>
> [View paper](https://doi.org/10.1073/pnas.2025334119)

## Summary

This paper audits how Twitter's home timeline personalization algorithms amplify political content, exploiting a long-running randomized experiment that kept a control group of roughly 1% of global users on a reverse-chronological feed free of algorithmic ranking. Comparing reach in the algorithmic treatment group against the chronological control group, the authors define an "amplification ratio" and apply it to tweets from elected legislators in seven countries and to 6.2 million news articles shared in the United States (p. 1). Their headline finding is remarkably consistent: in six of seven countries the mainstream political right enjoys higher algorithmic amplification than the mainstream left, and right-leaning US news sources are amplified more than left-leaning ones. At the same time, they find no evidence that algorithms privilege far-left or far-right extremes over moderates (p. 1).

## Key Contributions

- Provides large-scale quantitative evidence from a randomized experiment on algorithmic amplification of political content on Twitter.
- Delivers what the authors describe as the most comprehensive audit of an algorithmic recommender system's effects on political content, spanning seven countries and 6.2 million news articles (p. 1).
- Introduces an amplification-ratio measure contrasting ranked and chronological timelines, grounded in "linger impression" events (p. 5).
- Distinguishes group-level from individual-level amplification, showing the two can yield seemingly different conclusions (p. 2).

## Methods

The study draws on the Timelines Quality Holdback Experiment, maintained since June 2016, which assigned a control group to a reverse-chronological feed while the treatment group experienced the personalized timeline; as of June 2020 it covered 58 million unique user IDs (p. 5). Amplification is measured by counting "linger impression" events — registered when at least 50% of a tweet is visible for at least 500 ms — and the amplification ratio is normalized so that 0% means equal proportional reach in treatment and control (p. 5). The authors identified 3,634 Twitter accounts of currently serving legislators across seven countries using Wikidata, public Twitter lists, and government websites, and positioned parties ideologically via the 2019 Chapel Hill Expert Survey (p. 2). For news, they used two independently curated media bias datasets, AllSides and Ad Fontes Media, which rate US sources on a five-point Left-to-Right scale, and applied a leave-one-out procedure to detect outlier sources within each category (p. 3, p. 4).

## Findings

- Pairwise comparison of the largest mainstream left and right parties showed a statistically significant advantage favoring the right in all countries except Germany (p. 2).
- The amplification gap was strongest in Canada (Liberals 43% vs Conservatives 167%) and the UK (Labor 112% vs Conservatives 176%) (p. 2).
- Amplification varies substantially within each party — some politicians are amplified up to 400%, others below 0% — and a permutation test found no significant association between an individual's party affiliation and their amplification (p. 2).
- Far-left and far-right parties were generally amplified less than moderate or centrist parties in the same country (p. 3).
- Using AllSides ratings, more partisan sources were amplified more than Center sources, with the partisan Right marginally ahead of the partisan Left; Ad Fontes ratings instead showed a notably low 10.5% amplification for the partisan Left (p. 4).
- BuzzFeed News, LA Times, and Breitbart were negative outliers, while Fox News and New York Post were positive outliers within their bias categories (p. 4).
- No consistent cross-country pattern emerged for whether personalization favors the governing coalition or the opposition (p. 3).

## Limitations

- Indirect peer effects mean the control group cannot be isolated from treatment-group content, violating the Stable Unit Treatment Value Assumption; the experiment therefore cannot provide unbiased estimates of causal quantities such as the average treatment effect (p. 1).
- Peer effects likely cause reported statistics to underestimate the true causal effects of personalization (p. 2).
- The ranking treatment changed over time, and those changes depended on the experiment itself (p. 2).
- Findings depend critically on the choice of media bias dataset; AllSides and Ad Fontes disagree, especially on left-leaning publications (p. 4).
- The analysis covers only the home timeline, not other forms of algorithmic curation on the platform (p. 5).
- Turkey was excluded because only about 18% of current legislators had valid Twitter accounts (p. 5).

## Connections

As an industry-led, large-scale platform audit built on privileged access to internal experiment data, this paper is a touchstone for debates about platform governance and independent researcher access to data, connecting to work like [[Rieder2025-ju]] and [[Rossi2023-847d5a9f]]. Its amplification-ratio methodology and attention to how ranking shapes exposure resonate with other recommender-system and exposure audits such as [[Bouchaud2026-lr]] and Bandy-style work, while its findings sit alongside the earlier Facebook exposure study [[Bakshy2015-rn]] on whether algorithmic curation systematically favors particular political leanings.
