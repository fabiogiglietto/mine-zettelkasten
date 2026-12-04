---
title: "Visual Identities in Troll Farms: The Twitter Moderation Research Consortium"
aliases: ["Visual Identities in Troll Farms: The Twitter Moderation Research Consortium"]
authors: ["Marco Bastos"]
year: 2025
doi: 10.1177/20563051251323652
bibtex_key: Bastos2025-ol
topics: [coordinated-inauthentic-behavior, cross-national-election-studies]
citation_count: 1
open_access: false
source_url: https://doi.org/10.1177/20563051251323652
podcast_url: 
pdf_available: true
discovery_date: 2026-12-04T01:50:45.563993Z
---

# Visual Identities in Troll Farms: The Twitter Moderation Research Consortium

> Bastos, M. (2025). Visual Identities in Troll Farms: The Twitter Moderation Research Consortium. *Social Media + Society*, *11*, 20563051251323652. https://doi.org/10.1177/20563051251323652
>
> [View paper](https://doi.org/10.1177/20563051251323652)

## Summary

This paper analyzes the Twitter Moderation Research Consortium (TMRC), a database of 115,474 unique accounts, over 100 million tweets, and more than one terabyte of media removed from Twitter between 2017 and 2022 for breaching the platform's Terms of Service through influence operations (p. 2). Bastos trains custom machine-learning models to test whether foreign influence operations can be identified from the *visual* presentation of fake profiles — their gender, race, camera angle, composition, emotion, and sensuality. The central argument is that these visual identities are predictive of influence operations and that sensuality, in particular, is a recurrent trope replicating the strategies pioneered by the Kremlin-linked Internet Research Agency (IRA). The paper also doubles as an act of preservation: the TMRC was deleted following Twitter's acquisition by Elon Musk (p. 12).

## Key Contributions

- Advances an analytical framework bridging computer vision and propaganda studies, using predefined visual concepts (composition, sensuality, social categorization) measured with customized algorithms.
- Offers one of the first large-scale empirical analyses of the visual identities of fake profiles across 57 influence operations spanning the Global North and Global South.
- Demonstrates that visual profile features can outperform conventional numeric and textual metrics for detecting coordinated inauthentic behavior, with implications for early-warning systems (p. 12).
- Documents and preserves insights from the now-deleted TMRC database.

## Methods

- Probes the 40,407 downloadable profile images (of 115,474 accounts linked to 57 operations); the remaining 75,067 accounts had no profile photo available (p. 4).
- Combines three tools: Google Vision API (built on ImageNet/TensorFlow), Google's Teachable Machine (producing a Keras model via MobileNet transfer learning), and the DeepFace library (p. 6).
- Trains custom classifiers on age, gender, race, camera angle, composition, emotion, and sensuality (p. 2). The sensuality classifier was trained on culturally diverse images using visual identifiers such as makeup, skin exposure, and emotion to address cross-cultural variation (p. 6).
- Tests two hypotheses: H1, that visual parameters predict influence operations (unit: users); and H2, that visual identities predict source and target countries (unit: campaigns) (p. 4).

## Findings

- Google Vision API achieved higher overall accuracy (0.87) than Teachable Machine (0.72), with higher precision and specificity, though Teachable Machine had higher recall (p. 6).
- Women's profiles favored selfies (38%) and big close-ups (22%), while men used more mid-shots (28%); selfies correlated strongly with sensuality and amateur photos (p. 8).
- Sensual images of young women were significantly more likely in IRA operations targeting Americans, Russian domestic propaganda, Venezuelan audiences, and Chinese campaigns (p. 9).
- Profiles targeting the Middle East showed a high incidence of illustrations and cartoons — 77% of profiles targeting Iran consisted of illustrations overlaid with flags, icons, and text (p. 8).
- **H1 accepted**: with `user_reported_location` included, the Vision API model explained over a quarter of the variance; visual data outperformed numeric account metrics (adjusted R² = 0.2421 vs. 0.1963) (p. 12).
- **H2 rejected**: the campaign-level aggregate model had high R² but was not statistically significant (p = 0.136) (p. 12).
- An Indonesian domestic campaign featured unassuming males with K-pop aesthetics, echoing the IRA playbook despite targeting a different ethnic and cultural group (p. 11).

## Limitations

- Camera-angle classification was difficult due to the absence of consistent patterns distinguishing low, high, and neutral angles, compounded by the opacity of Teachable Machine (p. 6).
- Computer vision tools are optimized for Global North data, a shortcoming for the Global South, which features prominently in the TMRC (p. 4).
- H2 was rejected, indicating aggregate campaign-level visual data must be disaggregated to yield significant insights (p. 12).
- Only 40,407 of 115,474 accounts included downloadable profile images; 75,067 had no profile photo available (p. 4).

## Connections

This paper sits within the coordinated-inauthentic-behavior literature on state-sponsored troll farms and the IRA playbook, extending it to the understudied visual dimension of fake profiles. It complements accounts-and-infrastructure approaches such as [[Nizzoli2020-cf]] and [[Luceri2025-tr]] by showing that profile imagery can outperform conventional numeric and textual bot-detection signals. Its emphasis on how operations adapt visual self-presentation to target audiences connects to broader work on influence-operation strategy and detection, including [[Eady2023-xg]] and [[Starbird2019-qv]].
