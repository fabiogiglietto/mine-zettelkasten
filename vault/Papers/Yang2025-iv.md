---
title: "Coordinated link sharing on Facebook"
aliases: ["Coordinated link sharing on Facebook"]
authors: ["Yunkang Yang", "Ramesh Paudel", "Jordan McShan", "Matthew Hindman", "H. Howie Huang", "David Broniatowski"]
year: 2025
doi: 10.1038/s41598-025-00233-w
bibtex_key: Yang2025-iv
topics: [coordinated-inauthentic-behavior, social-media-methods-and-metrics]
citation_count: 8
open_access: false
source_url: https://doi.org/10.1038/s41598-025-00233-w
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Yang2025-iv.mp3
pdf_available: true
discovery_date: 2025-05-15T00:00:00Z
---

# Coordinated link sharing on Facebook

> Yang, Y., Paudel, R., McShan, J., Hindman, M., Huang, H. H., & Broniatowski, D. (2025). Coordinated link sharing on Facebook. *Scientific Reports*, *15*, 15684. https://doi.org/10.1038/s41598-025-00233-w
>
> [View paper](https://doi.org/10.1038/s41598-025-00233-w)

## Summary

This paper introduces a statistical method for detecting coordinated link sharing on Facebook that moves beyond the fixed time-window thresholds common in prior work. Rather than treating coordination as a matter of near-simultaneous sharing alone, the authors argue it should be defined by both the *speed* (inter-arrival time) and the *frequency* with which pairs of pages share identical links (p. 2). By fitting mixtures of exponential and negative binomial distributions, they derive data-driven, human-interpretable thresholds (27 seconds and 9 shares) that can be recalibrated across contexts. Applied to 11.2 million link posts from 16,169 popular US-politics Facebook pages collected via CrowdTangle between January and April 2021, the method finds that roughly 23% of pages engaged in coordinated sharing, with right-wing domains receiving nearly twice as many coordinated links as left-wing ones (p. 7).

## Key Contributions

- A statistically grounded, recalibratable method for distinguishing coordinated from organic link sharing using both timing and frequency distributions.
- The first near-platform-wide estimate of coordinated link sharing among Facebook pages in the US political context.
- A demonstration that previously used fixed thresholds (e.g., 10 seconds, 5 shares) would miss substantial coordination, underscoring the need for context-specific calibration.
- Documentation of specific overt and covert coordination networks and evidence of right-wing partisan asymmetry.
- Practical guidance for researchers on data access challenges following the shutdown of CrowdTangle and restriction of platform APIs.

## Methods

- Collected 11.24 million link posts from 16,169 top English-language Facebook pages referencing one of eight top US politicians, via the CrowdTangle API, January–April 2021 (p. 2).
- Fit a mixture of exponential distributions to inter-arrival time data using the Python EMM package, selecting the best model via Decomposed Normalized Maximum-likelihood Codelength (DNML) (p. 2).
- Fit a two-component mixture of negative binomial distributions to the frequency data using SciPy, repeated five times to set the repetitive-sharing threshold (p. 3).
- Built a daily co-sharing network where nodes are pages and edges connect pages sharing at least one identical link, using a nightly CrowdTangle parser (p. 9).
- Validated via manual coding of page pairs near the thresholds for evidence of co-management or common ownership (p. 9).
- Classified web domains using Media Bias Fact Check and manual coding following Guess et al. (2021), with high intercoder reliability (p. 6).

## Findings

- The models yielded thresholds of 27 seconds for fast sharing and 9 shares for repetitive sharing (p. 2).
- About 5.5% of links and 23% of pages were involved in coordinated sharing (p. 4).
- Repetitive sharing dominated, involving 20.47% of pages with an average inter-arrival time of roughly two hours — showing that slow sharing can evade timing-based detection (p. 5).
- Right-leaning political domains received over 54% of coordinated links to political news sites, versus only 28% for left-leaning categories (p. 6).
- A substantial share of coordinated links went to non-political domains, accounting for 45.5% of links to top domains (p. 6).
- The method revealed both overt corporate networks (Hearst, Gray TV, Epoch Media) and covert networks of seemingly independent pages under common control (Aurora Media, 100 Percent Fed Up, the Dorr brothers) (p. 7).
- Manual validation confirmed high rates of co-management evidence: 87% of fast-sharing pairs and 93% of fast-and-repetitive pairs showed strong evidence of common ownership (p. 9).

## Limitations

- Analysis captured coordination only within a one-day window; longer horizons were not examined due to exponentially growing computational cost.
- The study focused only on co-sharing of *identical* links, not content similarity such as near-duplicate links or images — which generative AI may make easier to exploit.
- The follower/following network was unavailable from CrowdTangle and thus not used as a detection feature.
- Findings are offered as an upper bound on plausible coordinated sharing and include some sharing that may be harmless, such as promotion across pages owned by the same newspaper chain.

## Connections

This paper advances the strand of coordinated-inauthentic-behavior research focused specifically on Facebook co-link sharing developed by Giglietto and colleagues, making it closely related to [[Giglietto2020-9d8acdd7]], [[Giglietto2022-0e951ac5]], [[Giglietto2023-fa71a001]], and [[Giglietto2024-cbeb3f70]]. Its methodological contribution — deriving data-driven rather than fixed coordination thresholds — speaks to broader debates on how coordination is operationalized in works such as [[Nizzoli2020-cf]] and [[Keller2019-nk]], and its documentation of post-CrowdTangle data-access constraints connects it to the empirical foundations of foundational manipulation studies like [[Freelon2018-ao]] and [[Starbird2019-qv]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Yang2025-iv.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
