---
title: "Dark personality traits and online toxicity: Linking self-reports to Reddit activity"
aliases: ["Dark personality traits and online toxicity: Linking self-reports to Reddit activity"]
authors: ["Aldo Cerulli", "Benedetta Tessa", "Giuseppe La Selva", "Oronzo Mazzeo", "Lorenzo Cima", "Lucia Monacis", "Stefano Cresci"]
year: 2026
doi: 10.1016/j.chb.2026.109085
bibtex_key: Cerulli2026-sl75
kind: team
submitted_by: "GiadaM. / Uniurb"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1782984077356849
topics: [llms-in-content-analysis, platforms-audiences-and-online-communities]
citation_count: 2
open_access: true
source_url: https://doi.org/10.1016/j.chb.2026.109085
podcast_url: 
pdf_available: true
discovery_date: 2026-07-02T11:09:15.304480Z
---

# Dark personality traits and online toxicity: Linking self-reports to Reddit activity

> Cerulli, A., Tessa, B., Selva, G. L., Mazzeo, O., Cima, L., Monacis, L., & Cresci, S. (2026). Dark personality traits and online toxicity: Linking self-reports to Reddit activity. *Computers in Human Behavior*. https://doi.org/10.1016/j.chb.2026.109085
>
> [View paper](https://doi.org/10.1016/j.chb.2026.109085)

## Summary

This paper tests a long-assumed but rarely directly verified link: whether validated dark personality traits manifest in people's observable online behavior. The authors built a Web application that securely connects psychological questionnaires (administered via Amazon Mechanical Turk) with participants' consented Reddit activity, yielding nearly 57K comments (2.2M tokens) from 114 users, represented through 219 linguistic and behavioral features (PDF p. 1). Their central argument is that dark traits reliably track *self-reported* uncivil engagement but do not robustly predict text-derived toxicity or linguistic markers, whereas self-reported experiences of producing or being targeted by toxicity *are* strongly reflected in language. The result exposes a gap between stable personality dispositions and surface-level linguistic signals, cautioning against treating computational text features as proxies for psychological constructs.

## Key Contributions

- Introduces a platform-agnostic Web application for securely linking validated psychometric questionnaires with real-world, consented Reddit activity data (PDF p. 3).
- Provides empirical evidence distinguishing *self-reported* from *observed* behavior in the dark-traits-to-toxicity relationship.
- Bridges personality psychology and computational social science through an interdisciplinary analysis grounded in validated psychometric measures.
- Delineates the current limits of text-based personality inference and hand-crafted linguistic proxies for dark traits (PDF p. 15).
- Offers a large textual dataset exceeding comparable studies in available comment data despite a modest participant count (PDF p. 7).

## Methods

Participants were recruited via Amazon Mechanical Turk (US-based), with eligibility requiring a Reddit account at least 30 days old, 50+ comments, and 1500+ cumulative tokens (PDF p. 3). They completed a 66-item questionnaire combining the Dark Side of Humanity Scale (DSHS, four factors: Successful Psychopathy, Grandiose Entitlement, Sadistic Cruelty, Entitlement Rage), the Cyberbully/Troll Deviancy Scale (CTDS), and five single-item social media use measures (SM01–SM05) (PDF p. 4). From participants' comments the authors computed 219 features: Perspective API toxicity scores, LIWC-22 categories, NRC-EIL and NRC-VAD lexicons, EmoAtlas emotions, FrameAxis moral foundations, BERT-based irony scores, and re-implemented text-derived Dark Triad formulas (PDF p. 5). Feature selection used pairwise Spearman correlations converted to distances with hierarchical clustering (average linkage, threshold grouping features at |ρ| ≥ 0.8), retaining cluster medoids and reducing the set to 154 features (PDF p. 7). Confirmatory analyses used Bonferroni correction and exploratory analyses Benjamini–Hochberg, both with Spearman correlations, supplemented by sensitivity and bootstrap robustness checks (PDF p. 7).

## Findings

- All dark trait dimensions showed significant positive correlations with self-reported production of uncivil comments (SM05), strongest for Trolling and Successful Psychopathy (PDF p. 10).
- No dark personality dimension correlated significantly with text-derived median toxicity after Bonferroni correction (PDF p. 10).
- Self-reported being targeted by (SM04) and producing (SM05) toxic content showed moderate significant correlations with median toxicity even after correction, suggesting a perpetrator–victim reciprocity (PDF p. 11).
- Hand-crafted text-derived Dark Triad formulas showed no significant correlations with questionnaire-based dimensions after correction; only weak uncorrected associations involving Machiavellianism estimates emerged (PDF p. 11).
- In exploratory analyses, no LIWC, emotion, affect, or moral foundation feature was significantly associated with any dark personality dimension after correction; surviving associations involved only self-reported behaviors (e.g., certitude, negative tone, moral language) (PDF p. 12).
- Socio-demographic factors (gender, education, political affiliation) showed limited, non-robust associations, none significant after Bonferroni correction (PDF p. 9).
- The final dataset comprised 2.2M tokens, 152,741 sentences, and 56,892 comments from 114 valid participants (PDF p. 7).

## Limitations

- Modest sample size (N=114) constrains statistical power and generalizability, limiting detection to moderate or larger effect sizes.
- Recruitment via Amazon Mechanical Turk and restriction to Reddit may introduce sample biases and limit applicability to other populations or platforms.
- Dark traits and trolling were measured via self-reports susceptible to self-presentation bias.
- Automated toxicity and linguistic feature tools can be error-prone and introduce systematic biases.
- Text-derived Dark Triad formulas and DSHS dimensions are not directly equivalent constructs, constraining interpretability of their comparison.
- Social media use items (SM01–SM05) were single-item rather than validated multi-item scales, reducing content validity.
- The feature set, though extensive, omitted aspects such as persuasion strategies, subreddit participation, and interaction dynamics.
- The threshold used to classify participants on each dimension was heuristic rather than clinically normative.
- Residual correlations among selected features may affect the assumptions of multiple-comparison correction procedures.

## Connections

This paper sits at the intersection of computational text analysis and online community behavior, and its concern with the limits of inferring latent constructs from surface linguistic signals speaks to broader debates about what text-based methods can and cannot measure. Its discussion of the "post-API" era and the scarcity of openly accessible platform data for linking self-reports to behavior resonates with methodological critiques in platform research. None of the papers in the provided topic lists address dark personality traits or psychometric-behavioral linkage directly, so the connections here are methodological rather than substantive.
