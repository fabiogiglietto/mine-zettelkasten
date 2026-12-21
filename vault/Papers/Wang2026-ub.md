---
title: "The failed migration of academic Twitter: A case study of precocious adopters"
aliases: ["The failed migration of academic Twitter: A case study of precocious adopters"]
authors: ["Xinyu Wang", "Sai Koneru", "Sarah Michele Rajtmajer"]
year: 2026
doi: 10.1609/icwsm.v20i1.42757
bibtex_key: Wang2026-ub
topics: [platforms-audiences-and-online-communities, social-media-methods-and-metrics]
citation_count: 21
open_access: true
source_url: https://doi.org/10.1609/icwsm.v20i1.42757
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Wang2026-ub.mp3
pdf_available: true
discovery_date: 2026-03-22T08:20:48.605756Z
---

# The failed migration of academic Twitter: A case study of precocious adopters

> Wang, X., Koneru, S., & Rajtmajer, S. M. (2026). The failed migration of academic Twitter: A case study of precocious adopters. *Proceedings of the International AAAI Conference on Web and Social Media*. https://doi.org/10.1609/icwsm.v20i1.42757
>
> [View paper](https://doi.org/10.1609/icwsm.v20i1.42757)

## Summary

This paper presents a longitudinal case study of academic Twitter users who attempted to migrate to Mastodon following Elon Musk's 2022 acquisition of the platform. Tracking 7,542 self-identified academic early adopters over a one-year period, the authors ask whether even a highly motivated, coordinated professional community could successfully relocate to a decentralized alternative. Their answer is largely negative: despite forming well-connected internal networks, most academic migrants reduced activity or drifted back to Twitter. The study argues that internal connectivity alone was insufficient for retention, and that sustained engagement depended instead on diverse cross-server interaction, field-specific server communities, and discoverable profiles — while users with large pre-existing Twitter networks faced *higher* attrition, pointing to the difficulty of reproducing established social capital in a federated ecosystem.

## Key Contributions

- A targeted longitudinal case study of a coordinated professional community's migration attempt, complementing prior general-population Twitter-to-Mastodon studies.
- Introduces a **federated interaction diversity metric** (Shannon entropy over target servers) and demonstrates its robustness as a retention predictor across multiple temporal windows.
- Combines longitudinal, network, cross-platform, and survival-analytic methods to isolate measurable predictors of sustained engagement on decentralized platforms.
- Empirical evidence that field-specific servers outperform general-purpose servers in retaining migrants, informing platform design and community-building.
- Documents the divergent effects of prior Twitter *network size* (a barrier) versus *posting history* (a protective factor) on retention.

## Methods

The authors curated 7,542 academic Mastodon accounts across 50 disciplines from a public GitHub registry of voluntarily listed scholars present by November 2022. They collected weekly Mastodon profile and engagement data (November 2022–October 2023) via a custom API, with retrospective interaction data (replies, boosts, mentions, favorites) gathered later. A subset of 3,131 scholars was matched to Twitter accounts via self-reported handles for cross-platform comparison. They built follower-followee and interaction networks aggregated by field and by server instance, categorized users into adoption tiers (one-time, short-term, long-term, persistent), and collected migration-related discourse (1,497 tweets, 129 Mastodon posts). Retention was modeled with **Cox proportional hazards models** (Mastodon-centric and cross-platform variants, L2-penalized), using server-interaction entropy as a federated diversity covariate, with sensitivity checks across 14-, 30-, and 60-day windows.

## Findings

- Active monthly academic users fell from 7,505 (November 2022) to 2,398 (October 2023), with 10–20% monthly attrition; a brief July 2023 resurgence coincided with Twitter's posting limits and rebrand to X.
- ~79.7% of matched scholars remained active on Twitter; only ~7.4% were persistent Mastodon users *and* inactive on Twitter — most migrations were incomplete.
- Information Security scholars, concentrated on the field-specific infosec.exchange server, showed ~40.9% persistent users, far above comparably sized disciplines on general-purpose servers.
- The follower network formed a hub structure centered on mastodon.social (21.3% of academics), supplemented by cross-server interaction ties.
- Mastodon-centric Cox model (concordance 0.69): protective factors included initial followers (HR=0.72), posts (HR=0.74), topic-specific server (HR=0.84), multidisciplinary identity (HR=0.59), and 30-day interaction diversity (HR=0.84); high server out-degree ratio was a risk factor (HR=1.80).
- Cross-platform model: larger Twitter following (HR=1.13) and followers (HR=1.11) predicted higher Mastodon attrition, while more Twitter posts (HR=0.92) and older accounts (HR=0.88) predicted retention.
- Multi-platform exploration was diffuse: of 626 scholars mentioning Mastodon in Twitter bios, 308 also referenced Bluesky and 69 Threads.
- Migration discourse spiked in November 2022 then declined sharply on both platforms.

## Connections

This paper speaks to research on platform governance shocks and decentralized alternatives to corporate social media, examining whether federated infrastructures can sustain migrated communities — a question connected to broader work on platforms and their affordances such as [[Helmond2026-ll]] and [[van-Dijck2018-up]]. Its concern with how accumulated social capital and audience structure shape user behavior relates to work on context collapse and imagined audiences, notably [[Marwick2011-sl02]] and [[Marwick2026-ss]]. Beyond these, it sits somewhat apart from the election- and discourse-focused studies that dominate the surrounding topic set.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Wang2026-ub.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-academic-twitters-exodus-why-the/id1866587707?i=1000756565108)
