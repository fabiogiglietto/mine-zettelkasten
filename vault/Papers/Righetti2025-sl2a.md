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
topics: [coordinated-inauthentic-behavior, social-media-methods-and-metrics]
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

CooRTweet is an R package (available on CRAN) for detecting and analyzing coordinated behavior on and across social media platforms. Its central argument is that a *minimal, abstract* conceptualization of coordinated behavior — distilled from the synchronicity-and-repetition tradition in computational communication research — yields a tool that is platform- and content-agnostic. By treating any uniquely identifiable content as an "object," the software handles mono-modal, multi-modal, mono-platform, and cross-platform networks alike (p. 1). The authors demonstrate the package on cross-platform coordination during the 2021 German elections and validate it against the Keller et al. (2019) South Korean NIS disinformation dataset of 86 million tweets (p. 2). They present this generalized, API-change-resilient design as a model for how social-media research tools should be built (p. 18).

## Key Contributions

- Introduces CooRTweet, the first R package claimed to be universally applicable for coordinated network detection regardless of platform or content type (p. 18).
- Provides an abstract, minimal definition of coordinated behavior built on the notion of an "object" as "uniquely identifiable content," imposing no restriction on the empirical nature of what is tracked (p. 6).
- Offers a flexible threshold approach that preserves sub-threshold accounts, enabling study of organic amplification alongside explicit coordination (p. 10).
- Includes a built-in `simulate_data` function for generating synthetic networks for benchmarking and performance testing (p. 15).
- Serves as a methodological example of generalized, API-change-resilient research software (p. 18).

## Methods

Detection follows the established two-criterion logic: **synchronicity** (two accounts share the same object within a time window τ) and **repetition** (the same account pairs co-share repeatedly) (p. 6). The workflow runs through two sequential functions — `detect_groups` and `generate_coordinated_network` — operating on a four-column dataset (`object_id`, `account_id`, `content_id`, `timestamp_share`) (p. 8). From the first-stage output, an undirected weighted graph is built where account pairs are linked by edges weighted by the number of shared objects, with a percentile-based edge-weight threshold (default = median) (p. 7). An **edge symmetry score** is computed to counter the "time window problem," where hyperactive accounts inflate edge weights by sharing the same object many times within τ (p. 7). Validation used the Keller et al. (2019) NIS dataset (86M+ tweets; 801 court-recorded campaign accounts as ground truth), and performance was benchmarked over 1000 simulations with varied parameters using `simulate_data` (p. 13).

## Findings

- The co-retweet network detected 731 (91%) of NIS accounts and the co-tweet network 139 (17%); a combined network detected 737 (92%) (p. 14).
- For suspect marking, the combined network retrieved 90.8% of NIS accounts from the withheld test set (p. 15).
- Co-retweeting was the campaign's preferred coordination mode; co-tweeting was not widely used — consistent with Keller et al.'s original conclusion (p. 14).
- `detect_groups` memory usage scales linearly with dataset size but quadratically with the number of unique objects; `generate_coordinated_network` scales linearly and uses much less memory (p. 15).
- The `flag_speed_share` utility and `subgraph` options let researchers apply secondary, narrower time windows and retain sub-threshold accounts for manual inspection (p. 10).

## Limitations

- The method only captures coordination detectable through synchronized co-sharing and does not cover all coordination types (p. 18).
- It cannot detect evasive strategies such as accounts that deliberately share content only once (e.g., reported TikTok networks) (p. 18).
- The threshold-based approach is inherently rigid, though CooRTweet adds flexibility to mitigate this (p. 18).
- Validating coordination detection is difficult given the typical absence of ground-truth data (p. 19).
- The NIS network is just one of many coordinated-network types, and detection methods require ongoing development (p. 19).

## Connections

This paper sits squarely in the synchronicity-and-repetition tradition of coordinated-behavior detection associated with Fabio Giglietto's work — see [[Giglietto2020-9d8acdd7]], [[Giglietto2022-b30e8b4e]], and [[Giglietto2019-0bd8b768]] — and extends the CooRnet lineage beyond URL-sharing to arbitrary objects. Its generalized, platform-agnostic design is directly relevant to concerns about API-dependent methods and coordination measurement raised in [[Righetti2025-slf9]], [[Kulichkina2025-sl09]], and [[Kuznetsova2025-nu]], and to broader methodological debates on detecting coordinated inauthentic behavior in [[Mannocci2025-ig]], [[Minici2024-tf]], and [[Luceri2025-tr]].
