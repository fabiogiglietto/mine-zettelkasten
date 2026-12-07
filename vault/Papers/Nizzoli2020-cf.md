---
title: "Coordinated Behavior on Social Media in 2019 UK General Election"
aliases: ["Coordinated Behavior on Social Media in 2019 UK General Election"]
authors: ["Nizzoli, L", "Tardelli, S", "Avvenuti, M", "Cresci, S", "Tesconi, M"]
year: 2020
doi: 
bibtex_key: Nizzoli2020-cf
topics: [coordinated-inauthentic-behavior, comparative-cross-national-elections]
citation_count: 0
open_access: false
source_url: https://scholar.google.com/scholar?q=Coordinated%20Behavior%20on%20Social%20Media%20in%202019%20UK%20General%20Election
podcast_url: 
pdf_available: true
discovery_date: 2026-09-26T15:33:05.807372Z
---

# Coordinated Behavior on Social Media in 2019 UK General Election

> Nizzoli, L., Tardelli, S., Avvenuti, M., Cresci, S., & Tesconi, M. (2020). Coordinated Behavior on Social Media in 2019 UK General Election. *ArXiv*.
>
> [View paper](https://scholar.google.com/scholar?q=Coordinated%20Behavior%20on%20Social%20Media%20in%202019%20UK%20General%20Election)

## Summary

This paper advances a network-based framework for detecting and characterizing **coordinated behavior** on social media that explicitly rejects binary coordinated/uncoordinated classifications in favor of measuring coordination along a continuum. The authors argue that each coordinated community has its own characteristic degree of coordination, so applying a single arbitrary similarity threshold across a whole network erases meaningful structure. Applying their method to 11M tweets from 1.2M users gathered during the 2019 UK General Election, they uncover seven distinct coordinated communities and show that coordination and automation are orthogonal concepts. Notably, the most strongly coordinated groups were small activist and political-antagonist communities rather than mainstream party supporters.

## Key Contributions

- A non-binary, network-based framework for detecting and quantifying the *full spectrum* of coordination, generalizing and extending prior coordination-detection approaches.
- Two methodological innovations: **multiscale backbone filtering** (replacing fixed-threshold edge filtering) and an **iterative coordination-aware community detection** procedure.
- Empirical demonstration that coordination and automation (bot behavior) are largely uncorrelated, cautioning against using bot detection as a proxy for coordinated inauthentic behavior.
- Identification and interpretation of concrete coordinated communities in the 2019 UK GE, including small activist groups typically overlooked.
- A publicly released large-scale Twitter dataset (11,264,820 tweets from 1,179,659 users).

## Methods

The authors collected tweets via the Twitter Streaming API (12 Nov–12 Dec 2019) using a curated hashtag list spanning neutral, Labour-leaning, and Conservative-leaning terms, plus activity from official party and leader accounts. They focused on "superspreaders" (top 1% of users by retweets, ~10,782 users), representing each as a TF-IDF-weighted vector of retweeted tweet IDs and computing cosine similarity to build a user-similarity network. Rather than a fixed-threshold filter, they applied the Serrano et al. multiscale backbone method to retain statistically significant edges. Political leaning was inferred through label propagation from 13 seed hashtags. Community detection used Louvain within an iterative procedure that progressively raises an edge-weight threshold, re-initializing from prior results to trace how communities evolve with increasing coordination. Communities were characterized via network measures, TF-IDF hashtag clouds, word-shift graphs, Botometer scores, and Twitter suspension data.

## Findings

- Seven coordinated communities detected: CON (conservatives), LAB (labourists), TVT (tactical voting/anti-Brexit neutrals), SNP, B60 (Backto60 pension activists), ASE (anti-Labour antisemitism-focused conservatives), and LCH (anti-loan-charge activists).
- Network structure mirrored the UK political landscape — a sharply separated conservative cluster and intertwined Labour/neutral clusters, reflecting Brexit polarization and tactical voting.
- Large communities (LAB, CON) held both many weakly-coordinated users and a smaller strongly-coordinated core, while small activist groups (B60, LCH, ASE) were almost entirely strongly coordinated.
- Characteristic coordination values varied (e.g., LCH ~0.9, B60 ~0.8, ASE ~0.55), and network measures revealed divergent structures (B60 a cohesive clique; ASE and LAB hub-and-spoke star structures).
- Strongly-coordinated users embraced much more specific narratives than less-coordinated members.
- Automation was essentially uncorrelated with coordination; conservatives were overall more automated and more suspended, while B60's declining suspensions suggested authentic grassroots coordination.

## Connections

This paper is a foundational methodological reference in the coordinated-inauthentic-behavior literature, closely allied with other work on coordination detection and the orthogonality of coordination and inauthenticity — see [[Luceri2025-tr]], [[Minici2024-tf]], and [[Mannocci2025-ig]]. Its election-context application of coordination-network methods connects to studies of coordinated amplification in other electoral settings such as [[Giglietto2020-9d8acdd7]], [[Giglietto2022-0e951ac5]], and [[Keller2019-nk]], and its framing of coordination detection sits alongside broader influence-operation and cross-national election work including [[Starbird2019-qv]] and [[Eady2023-xg]].
