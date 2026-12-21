---
title: "Statistical Detectability of Coordination"
aliases: ["Statistical Detectability of Coordination"]
authors: ["Letizia Iannucci", "Antonis Matakos", "Mikko Kivelä"]
year: 2026
doi: 
bibtex_key: Iannucci2026-my
supersedes: noauthor_undated-yy
topics: [coordinated-inauthentic-behavior, social-media-methods-and-metrics]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2610.37970v1
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Iannucci2026-my.mp3
pdf_available: true
discovery_date: 2026-11-06T14:30:31.959712Z
---

# Statistical Detectability of Coordination

> Iannucci, L., Matakos, A., & Kivelä, M. (2026). Statistical Detectability of Coordination. *arXiv [cs.SI]*.
>
> [View paper](http://arxiv.org/abs/2610.37970v1)

## Summary

This paper reframes coordinated inauthentic behaviour (CIB) detection as a two-level statistical hypothesis-testing problem rather than a network-clustering exercise. The authors map pairwise account comparisons — each tested for temporal synchronisation against an explicit null model — onto the well-studied *planted-submatrix detection* problem, importing its known statistical and computational limits. This yields principled detection boundaries (impossible, hard, and easy regimes) as functions of coordinated-group size *k*, population *n*, and signal strength *μ*. A central polemical point is that a statistically dense cluster is *not* evidence of coordination: because clustering always returns a partition even on noise, density discovery is a poor proxy for recovering a real information operation. The authors evaluate four null models across 26 labelled operations and 7 coordination modalities.

## Key Contributions

- First application of planted-submatrix statistical/computational detection theory to coordination detection, deriving information-theoretic and polynomial-time boundaries for symmetric shifted-exponential score matrices.
- A hypothesis-testing methodology that makes implicit assumptions (chance co-activity, expected activity) explicit, achieving higher agreement with labelled ground truth than prior methods.
- Systematic comparison of four null models over 26 operations, showing how the definition of "chance synchrony" determines predicted detectability.
- A theoretical justification for multi-modal detection: combining *M* independent equal-signal modalities lowers every detection threshold by 1/√M.
- A demonstration that permutation tests on returned-set density do not indicate recovery — structural density is an insufficient proxy for coordination.

## Methods

Account–item interactions per modality (hashtags, URLs, mentions, replies to post/account, reposts of post/account) are modelled as layered co-action graphs, with each co-acting pair tested for temporal synchronisation. Pairwise p-values use a timestamp statistic (mean inter-action interval, no fixed window) with 100 Monte Carlo item-level replicates combined via Fisher's method. Four null models — uniform-modality, uniform-account, account-activity, and item-virality — preserve actions but randomise timestamps with increasing temporal structure. P-values are transformed to centred scores (*Y* = −log *p* − 1), coordinated pairs modelled as Beta(λ,1), and detection framed as a symmetric planted-submatrix problem. Scan, information-theoretic, sum, and spectral boundaries are derived via Chernoff/union bounds, the second-moment method, and random-matrix analysis, with a planted-clique reduction establishing the computational hardness gap. Recovery uses greedy peeling, fixed-size swap, and spectral methods, evaluated by F1 against labelled accounts.

## Findings

- Predicted regime depends strongly on the null model: the fraction of layers in the easy regime ranges from 36% (item-virality) to 84% (uniform-modality).
- Less-calibrated null models (control p-values deviating from uniform) nonetheless separate coordinated from organic pairs more strongly — a tension between calibration and separability.
- The spectral method, given layer group size, exceeds all 20 methods from the prior benchmark; best single-modality median F1 is 0.62 (repost-of-post, uniform-account) vs 0.39 for synchronised hashtags.
- Easy-regime layers yield median F1 ~0.39–0.48; hard/impossible layers yield at most ~0.04, validating the boundary theory empirically.
- Combining modalities moves operations toward the easy regime but by less than the theoretical 1/√M, because pairs co-occur in only ~1.34 layers on average.
- Greedy heuristics return denser-than-chance sets even when wrong, and high-density spectral sets can have very low precision (median 0.04–0.22) — density does not imply recovery.
- The strongest recovery under the *least*-calibrated null models hints at a sampling artefact: operation accounts are not hidden in organic timing, suggesting platform detection bias or data-collection effects in benchmarks.

## Connections

This paper's critique of similarity-network-and-dense-subgraph pipelines and its emphasis on explicit null models connects directly to [[Iannucci2025-eg]], whose 20-method benchmark it outperforms, and to the broader methodological literature on coordinated-behaviour detection via co-action networks such as [[Nizzoli2020-cf]] and [[Keller2019-nk]]. Its framing of coordination as a statistical anomaly against a baseline of expected co-activity speaks to ongoing debates about what distinguishes genuine coordination from organic virality addressed in [[Giglietto2020-9d8acdd7]] and [[Giglietto2022-0e951ac5]], and its warning that dense clusters are not evidence of inauthenticity is a sharp caveat for the operational-detection work surveyed across much of this topic.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Iannucci2026-my.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-dense-clusters-arent-evidence-rethinking/id1866587707?i=1000800566620)
