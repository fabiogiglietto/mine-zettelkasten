---
title: "Untangling the furball: A practice mapping approach to the analysis of multimodal interactions in social networks"
aliases: ["Untangling the furball: A practice mapping approach to the analysis of multimodal interactions in social networks"]
authors: ["Axel Bruns", "Kateryna Kasianenko", "Vish Padinjaredath Suresh", "Ehsan Dehghan", "Laura Vodden"]
year: 2025
doi: 10.1177/20563051251331748
bibtex_key: Bruns2025-fz
topics: [computational-text-methods-llms, platforms-audiences-and-online-communities]
citation_count: 8
open_access: false
source_url: https://doi.org/10.1177/20563051251331748
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Bruns2025-fz.mp3
pdf_available: true
discovery_date: 2025-04-15T00:00:00Z
---

# Untangling the furball: A practice mapping approach to the analysis of multimodal interactions in social networks

> Bruns, A., Kasianenko, K., Suresh, V. P., Dehghan, E., & Vodden, L. (2025). Untangling the furball: A practice mapping approach to the analysis of multimodal interactions in social networks. *Social Media + Society*, *11*, 20563051251331748. https://doi.org/10.1177/20563051251331748
>
> [View paper](https://doi.org/10.1177/20563051251331748)

## Summary

This article introduces **practice mapping**, an analytical framework that uses vector embeddings of social media users' actions and interactions to map similarities and differences in their communicative practices (p. 3). Rather than directly mapping connections between accounts — the basis of conventional social network analysis — the method treats each account's sum of actions as a *practice vector*, computes pairwise similarities between those vectors (e.g. via cosine similarity), and analyzes the resulting undirected similarity network to surface distinct clusters of practice. The authors argue that conventional network visualizations frequently collapse multimodal, directional interaction data into an uninterpretable "furball" (p. 1), and they demonstrate practice mapping on Twitter data from the Australian **Robodebt** debate, where the conventional approach yielded an amorphous graph but practice mapping revealed four distinct, temporally differentiated clusters.

## Key Contributions

- Introduces practice mapping as a novel framework that overcomes limitations of conventional network analysis — loss of multimodality, directionality, and binary cluster membership — by inserting an intermediary vector embedding stage between interaction data and network representation.
- Provides a concrete workflow: vector construction, normalization, cosine similarity computation, filtering, and network analysis, with sample BigQuery SQL in an appendix.
- Shows how account-level attributes (hashtags, URLs, images, topics, profile data, external information) can be combined into multi-feature practice vectors with optional weighting.
- Demonstrates generalization beyond Twitter to Mastodon, Reddit, and Facebook, and to collective spaces such as pages, groups, and subreddits.
- Bridges practice theory from sociology and media studies with large-scale computational network analysis to enable identification of **communities of practice** at scale.

## Methods

Each account's actions and interactions are represented as multi-dimensional practice vectors, where each combination of account and interaction type is a unique dimension (p. 6). Vectors are normalized by dividing each dimension by its sum, removing the influence of differing activity volumes between accounts (p. 7), and pairwise similarity is computed with cosine similarity, which measures the angle between vectors and is robust to differences in vector length (p. 6). Low-activity accounts are filtered out and a minimum similarity threshold (e.g. the cosine of 45°, ~0.707) is applied before analyzing the similarity network (p. 7). The demonstration uses a #robodebt dataset of retweets and @mentions from late 2016 to mid-2023, including only accounts with at least 100 combined interactions, visualized with Force Atlas 2 and clustered with the Louvain algorithm in Gephi. Weighted degree within each cluster identifies archetypal accounts, and the **E-I Index** assesses whether clusters constitute genuine communities with internal mutual awareness (p. 11).

## Findings

- Conventional network visualization of the #robodebt data produced an amorphous furball because there were no distinct internal structures in the interaction data (p. 8).
- The practice map of the same data revealed considerably more defined clusters of accounts than the conventional interaction map (p. 8).
- Four practice clusters emerged that were distinct both in interaction practices and in when they were prominent across the six-year period (p. 10).
- Cluster A (early activists) showed a strong inward communicative focus with E-I Index values near −0.5, suggesting a genuine online community (p. 11).
- Later clusters (C and D) were progressively more outward-focussed, scoring E-I Index values near or above +0.5 (p. 11).
- The most central accounts in a cluster are the most *representative* of its practices, not necessarily the most prominent or influential participants (p. 10).

## Limitations

- Determining whether practice clusters are genuine communities (with shared beliefs and self-identification) typically requires further data such as interviews or ethnographic work beyond the dataset.
- The Robodebt demonstration uses only @mention and retweet data without other available attributes, and is presented as preliminary.
- Combining incoming and outgoing interaction practices into a single vector may water down distinctions where practices do not overlap.
- There is no universal solution for selecting activity thresholds or similarity cutoffs; these depend on the dataset.
- Pairwise comparison is computationally demanding, growing at roughly n²/2, though mitigable via filtering, sparse matrices, or dimensionality reduction.
- The dramatic furball-to-structure transformation in the Robodebt case is acknowledged as an extreme, if not uncommon, case.

## Connections

This paper's practice-mapping approach to the Robodebt controversy is closely allied with work on coordinated behavior and network structure in Australian social media, notably [[Dehghan2026-sy]] and [[Graham2026-fb]], which share authors and the same empirical terrain, as well as the broader methodological program of [[Bruns2026-yv]]. Its reconception of network analysis as the mapping of communicative practices rather than direct connections speaks to computational community-detection and interaction-network work such as [[Giglietto2024-cbeb3f70]] and [[Minici2024-tf]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Bruns2025-fz.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
