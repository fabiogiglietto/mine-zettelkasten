---
title: "Visual Identities in Troll Farms: The Twitter Moderation Research Consortium"
aliases: ["Visual Identities in Troll Farms: The Twitter Moderation Research Consortium"]
authors: ["Marco Bastos"]
year: 2025
doi: 10.1177/20563051251323652
bibtex_key: Bastos2025-ol
topics: [deceptive-influence-operations, coordinated-behaviour]
citation_count: 1
open_access: false
source_url: https://doi.org/10.1177/20563051251323652
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Bastos2025-ol.mp3
pdf_available: true
discovery_date: 2026-12-04T01:50:45.563993Z
---

# Visual Identities in Troll Farms: The Twitter Moderation Research Consortium

> Bastos, M. (2025). Visual Identities in Troll Farms: The Twitter Moderation Research Consortium. *Social Media + Society*, *11*, 20563051251323652. https://doi.org/10.1177/20563051251323652
>
> [View paper](https://doi.org/10.1177/20563051251323652)

## Summary

This paper analyzes the Twitter Moderation Research Consortium (TMRC), a now-deleted database of 115,474 unique Twitter accounts, millions of tweets, and over a terabyte of media that Twitter removed between 2017 and 2022 for involvement in influence operations. Bastos asks whether foreign influence operations can be identified from the *visual presentation* of their fake profiles — dimensions such as gender, race, camera angle, composition, emotion, and sensuality — rather than from the numeric and textual signals usually used to detect bots and trolls. Using a combination of computer-vision tools and custom machine-learning classifiers, the paper argues that sensuality and a handful of other visual tropes are predictive of influence operations, and that these tropes reflect strategies pioneered by the Kremlin-linked Internet Research Agency (IRA) (p. 12).

## Key Contributions

- Provides an analytical framework bridging computer vision and propaganda studies, using predefined visual concepts measured with customized algorithms to detect visual propaganda at scale.
- Offers one of the first large-scale empirical analyses of the visual identities of fake profiles across 57 influence operations spanning both the Global North and Global South.
- Demonstrates that visual profile features can outperform conventional numeric and textual metrics for identifying coordinated inauthentic behavior, with implications for early-warning systems (p. 12).
- Documents and preserves insights from the TMRC database, which was deleted following Twitter's acquisition by Elon Musk.

## Methods

The study probes the TMRC's 40,407 downloadable profile images drawn from the 115,474 accounts linked to 57 influence operations (p. 4). Custom machine-learning models were trained on visual attributes including age, gender, race, camera angle, composition, emotion, and sensuality (p. 2). The analysis combines the Google Vision API, Google's Teachable Machine (a Keras model built via MobileNet transfer learning), and the DeepFace library (p. 6). The sensuality classifier was trained on culturally diverse images using visual identifiers such as makeup, skin exposure, and emotion to mitigate cultural variation (p. 6). Two hypotheses were tested: H1, that visual parameters predict influence operations (unit: users), and H2, that visual identities predict source and target countries (unit: campaigns) (p. 4).

## Findings

- The Google Vision API achieved higher overall accuracy (0.87) than Teachable Machine (0.72), with higher precision and specificity, though Teachable Machine had higher recall (p. 6).
- Women's profiles used more selfies and big close-ups while men used more mid-shots; selfies correlated strongly with sensuality and amateur photos (p. 8).
- Sensual images of young women were significantly more likely in IRA operations targeting Americans, Russian domestic propaganda, Venezuelan audiences, and Chinese campaigns (p. 9).
- Middle East–targeting profiles featured a high incidence of illustrations and cartoons; 77% of profiles targeting Iran consisted of illustrations overlaid with flags, icons, and text (p. 8).
- An Indonesian domestic campaign featured unassuming males with K-pop aesthetics, echoing the IRA playbook despite targeting different ethnic groups (p. 11).
- H1 was accepted: with `user_reported_location`, the Vision API model explained over a quarter of the variance and visual data outperformed numeric account metrics (p. 12).
- H2 was rejected: the campaign-level aggregate model, though high in R-squared, was not statistically significant (p = 0.136) (p. 12).

## Limitations

- Camera angle classification was difficult because of the absence of consistent patterns distinguishing low, high, and neutral angles, compounded by the opacity of Teachable Machine's system (p. 6).
- Computer vision and object-recognition tools are optimized for data from the Global North, a shortcoming for studying the Global South, which figures prominently in the TMRC (p. 4).
- The rejection of H2 indicates that aggregate campaign-level visual data must be disaggregated to lower levels to yield significant insights (p. 12).
- Only 40,407 of the 115,474 accounts included downloadable profile images; 75,067 were archived with no profile photo (p. 4).

## Connections

This paper sits within the coordinated-inauthentic-behavior and cross-national-election-studies strands of research on state-sponsored influence operations, extending detection work beyond network and textual signals into the visual domain. It connects to the broader IRA and troll-farm literature on identifying coordinated campaigns [[Starbird2019-qv]], [[Keller2019-nk]], [[Nizzoli2020-cf]], and complements comparative frameworks for cross-national disinformation resilience [[Humprecht2020-gd]], [[Heft2021-ky]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Bastos2025-ol.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-the-face-of-the-fake-why-troll/id1866587707?i=1000806347058)
