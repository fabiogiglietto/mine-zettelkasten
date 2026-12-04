---
title: "CooRTweet: A Generalized R Software for Coordinated Network Detection"
aliases: ["CooRTweet: A Generalized R Software for Coordinated Network Detection"]
authors: ["Nicola Righetti", "Paul Balluff"]
year: 2025
doi: 10.5117/ccr2025.1.7.righ
bibtex_key: Righetti2025-sl2a
kind: team
submitted_by: "Nicola Righetti"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1783507431459259
topics: [coordinated-inauthentic-behavior, platform-data-access-governance]
citation_count: 5
open_access: true
source_url: https://doi.org/10.5117/ccr2025.1.7.righ
podcast_url: 
pdf_available: true
discovery_date: 2026-07-08T13:08:04.166484Z
---

# CooRTweet: A Generalized R Software for Coordinated Network Detection

> Righetti, N., & Balluff, P. (2025). CooRTweet: A Generalized R Software for Coordinated Network Detection. *Computational Communication Research*. https://doi.org/10.5117/ccr2025.1.7.righ
>
> [View paper](https://doi.org/10.5117/ccr2025.1.7.righ)

## Summary

CooRTweet is an R package (available on CRAN) for detecting and analyzing coordinated behavior on and across social media platforms. Its distinctiveness lies in a *generalized* architecture derived from a minimal, abstract definition of coordinated behavior, which lets it apply to mono-modal, multi-modal, and cross-platform networks and to any uniquely identifiable shared content — URLs, hashtags, images, texts, or complex combinations thereof (PDF p. 1). The authors ground the tool in the established synchronicity-and-repetition detection paradigm, describe its two-step R implementation, and validate it against both simulated data and the 86-million-tweet South Korean NIS dataset from Keller et al. (2019) (PDF p. 2). A key conceptual move is treating the shared "object" as any uniquely identifiable content element, imposing no restrictions on what a researcher chooses to track (PDF p. 5).

## Key Contributions

- Presents the first universally applicable R tool for detecting coordinated networks regardless of platform and content type (PDF p. 18).
- Introduces an abstract definition of "object" as uniquely identifiable content, enabling mono-modal, multi-modal, and cross-platform analysis (PDF pp. 5–6).
- Offers flexibility beyond fixed thresholds via binary tagging of sub-threshold accounts, `subgraph` options, and the `flag_speed_share` utility (PDF p. 10).
- Supplies a built-in `simulate_data` function for generating synthetic networks and benchmarking (PDF p. 15).
- Serves as a methodological example of building platform-independent, API-resilient research tools (PDF p. 18).

## Methods

Detection proceeds in two sequential steps via `detect_groups` and `generate_coordinated_network` (PDF p. 8). The approach rests on two criteria: accounts sharing the same object within a predefined time interval τ (the *first criterion*), and *repeated* engagement in such actions (the *second criterion*) (PDF p. 6). From these, the package builds an undirected, weighted `igraph` object where edge weights count co-shares; a percentile-based edge-weight threshold (default: the median) separates likely-coordinated pairs, and an "edge symmetry score" (1 for balanced contributions, approaching 0 for unequal ones) controls for the time-window problem where hyperactive accounts inflate edge weights (PDF p. 7). Validity was tested against the NIS disinformation dataset — over 86 million tweets, 1,385,730 unique accounts, with court-published lists of participating accounts as ground truth (PDF p. 13). Performance was benchmarked over 1000 simulations varying parameters, capturing peak memory and elapsed time (PDF p. 15).

## Findings

- On the NIS dataset, CooRTweet detected 731 (91%) of NIS accounts in the co-retweet network and 139 (17%) in the co-tweet network (PDF p. 14).
- A combined co-tweet and co-retweet network detected 737 (92%) of the known NIS accounts (PDF p. 14).
- The suspect-marking method retrieved 90.8% of NIS accounts from the withheld test set based on adjacency to known NIS accounts (PDF pp. 14–15).
- As in the original study, co-retweeting was the campaign's preferred coordination mode, while co-tweeting was not widely used (PDF p. 14).
- `detect_groups` memory usage increases linearly with dataset size but quadratically with the number of unique objects; `generate_coordinated_network` needs much less memory and scales linearly (PDF p. 15).

## Limitations

- The threshold-based synchronicity-and-repetition method covers only certain forms of coordination and cannot detect all coordination types (PDF p. 18).
- Accounts that deliberately share content only once (e.g., some TikTok networks) can evade detection (PDF p. 18).
- Validation is constrained by the general absence of ground truth; the NIS network is only one of many coordinated network types (PDF p. 19).
- The method is inherently rigid due to its threshold-based design, though CooRTweet adds flexibility through tagging and manual re-inspection (PDF p. 18).

## Connections

CooRTweet operationalizes the "near-simultaneous sharing" paradigm most closely associated with the CooRnet line of work, which it explicitly extends beyond URL networks; see [[Giglietto2020-9d8acdd7]] and related CooRnet-based studies such as [[Giglietto2022-b30e8b4e]] and [[Giglietto2019-0bd8b768]]. Its emphasis on an abstract, generalized definition of coordinated behavior and on cross-platform, multi-modal detection connects it to conceptual and methodological discussions of coordinated inauthentic behavior in works like [[Thiele2025-ol]], [[Righetti2025-slf9]], and [[Rogers2025-sl8f]], and to the Russian pro-Navalny coordination case included as a package dataset ([[Kulichkina2025-sl09]]).
