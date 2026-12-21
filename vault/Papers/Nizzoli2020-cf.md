---
title: "Coordinated Behavior on Social Media in 2019 UK General Election"
aliases: ["Coordinated Behavior on Social Media in 2019 UK General Election"]
authors: ["Leonardo Nizzoli", "Serena Tardelli", "Marco Avvenuti", "Stefano Cresci", "Maurizio Tesconi"]
year: 2020
doi: 
bibtex_key: Nizzoli2020-cf
topics: [coordinated-inauthentic-behavior, elections-and-political-communication]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2008.08370v2
podcast_url: 
pdf_available: true
discovery_date: 2026-09-26T15:33:05.807372Z
---

# Coordinated Behavior on Social Media in 2019 UK General Election

> Nizzoli, L., Tardelli, S., Avvenuti, M., Cresci, S., & Tesconi, M. (2020). Coordinated Behavior on Social Media in 2019 UK General Election. *Proc. AAAI Intl. Conference on Web and Social Media (ICWSM) 2021*.
>
> [View paper](http://arxiv.org/abs/2008.08370v2)

## Summary

This paper proposes a network-based framework for detecting and characterizing coordinated behavior on social media that moves beyond binary coordinated/uncoordinated classifications toward estimating the full spectrum of coordination. The authors argue that coordination is a complex, continuous phenomenon: each online community has its own characteristic degree of coordination, so applying a single arbitrary similarity threshold to a whole network erases meaningful distinctions. Applying their method to 11M tweets from 1.2M users collected during the 2019 UK General Election, they uncover seven distinct coordinated communities and show that coordination and automation are largely orthogonal concepts — the most strongly coordinated groups were small activist and antagonist communities rather than mainstream party supporters.

## Key Contributions

- A nuanced, non-binary, network-based framework for detecting and quantifying the full extent of coordination, generalizing and extending prior approaches (notably Pacheco et al.).
- Two methodological innovations: multiscale backbone filtering to avoid fixed similarity thresholds, and an iterative "coordination-aware" community detection process.
- An empirical demonstration that coordination and automation are orthogonal, cautioning against relying on bot detection alone to study coordinated inauthentic behavior.
- Identification and interpretation of concrete coordinated communities in the 2019 UK GE, including small activist groups often overlooked.
- A publicly shared large-scale Twitter dataset of the 2019 UK General Election (11M tweets, 1.2M users).

## Methods

The authors structure their approach as a six-step framework: select starting users, choose a similarity measure, build a user-similarity network, filter it, perform coordination-aware community detection, and study the resulting communities.

- Data were collected via the Twitter Streaming API (12 Nov – 12 Dec 2019) using a curated hashtag list (neutral, Labour-leaning, Conservative-leaning) plus content from official party and leader accounts, yielding a final dataset of 11,264,820 tweets from 1,179,659 users.
- Analysis focused on "superspreaders" — the top 1% of users by retweets (10,782 users) — each modeled with a TF-IDF-weighted vector of retweeted tweet IDs, with cosine similarity computed between users.
- Rather than a fixed-threshold filter, they applied the Serrano et al. (2009) multiscale backbone method to retain statistically significant edges, producing a filtered network of 276,775 edges.
- Political leaning was inferred via label propagation seeded with 13 polarized hashtags, aggregated per user.
- An iterative coordination-aware procedure (Algorithm 1) raised an edge-weight threshold step by step, re-running Louvain community detection initialized from prior results to trace how communities evolve with coordination.
- Communities were characterized with network measures (size, density, clustering, assortativity) as a function of coordination percentile, TF-IDF hashtag clouds, word shift graphs for narrative analysis, and Botometer scores plus Twitter suspensions for automation.

## Findings

- Seven coordinated communities were detected: CON (conservatives), LAB (labourists), TVT (tactical voting / Lib Dem / anti-Brexit neutrals), SNP (Scottish National Party), B60 (Backto60 pension activists), ASE (anti-Labour antisemitism-focused conservatives), and LCH (anti-loan-charge activists).
- Network structure mirrored the UK political landscape: a sharply separated conservative cluster and intertwined Labour/neutral clusters, reflecting Brexit polarization and tactical voting.
- Large communities (LAB, CON) mixed many weakly-coordinated users with a smaller strongly-coordinated core, while small activist groups (B60, LCH, ASE) were almost entirely strongly coordinated.
- Community-specific characteristic coordination values were estimated (e.g., LCH ~0.9, B60 ~0.8, ASE ~0.55) via the elbow method and network measures.
- Network measures diverged across communities: SNP showed a negative density–coordination correlation, B60 a density spike and strong assortativity (a cohesive clique), while ASE and LAB were moderately disassortative hub-and-spoke structures.
- Word shift graphs showed strongly-coordinated users embracing far more specific narratives (50s women's pension rights for B60, anti-loan-charge for LCH) than less-coordinated members.
- Automation (Botometer) was essentially uncorrelated with coordination; LCH had somewhat higher automation, conservative clusters (CON, ASE) had more suspensions, and B60's decreasing suspensions suggested authentic grassroots coordination.

## Connections

This paper is a foundational contribution to the network-based detection of coordinated inauthentic behavior, extending the similarity-network approach of Pacheco et al. and arguing — alongside work such as [[Giglietto2020-9d8acdd7]] and [[Keller2019-nk]] — that coordination does not imply inauthenticity. Its multiscale-backbone and coordination-aware community-detection methods inform later coordination-detection studies such as [[Luceri2025-tr]], [[Minici2024-tf]] and [[Mannocci2025-ig]], while its focus on activist and antagonist communities in a national election connects it to comparative election work like [[Giglietto2022-0e951ac5]] and [[Righetti2025-sl2a]].
