---
title: "Coordinated behavior on far-right WhatsApp groups"
aliases: ["Coordinated behavior on far-right WhatsApp groups"]
authors: ["Nascimento, Fernanda", "Monteiro, Jose Maria", "Machado, Javam"]
year: 2026
doi: 
bibtex_key: Nascimento2026-se
topics: [coordinated-behaviour, elections-political-communication]
citation_count: 0
open_access: false
source_url: https://scholar.google.com/scholar?q=Coordinated%20behavior%20on%20far-right%20WhatsApp%20groups
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Nascimento2026-se.mp3
pdf_available: true
discovery_date: 2026-12-02T02:03:17.948574Z
---

# Coordinated behavior on far-right WhatsApp groups

> Nascimento, F., Monteiro, J. M., & Machado, J. (2026). Coordinated behavior on far-right WhatsApp groups. *JIDM*, *17*, 322–339.
>
> [View paper](https://scholar.google.com/scholar?q=Coordinated%20behavior%20on%20far-right%20WhatsApp%20groups)

## Summary

This paper studies coordinated behavior in public WhatsApp groups tied to the Brazilian far-right during and after the 2022 general elections. Using an unsupervised, network-based **Rapid Spread Network (RSN)** method, the authors operationalize coordination as near-identical messages (cosine similarity ≥ 0.70) posted by distinct users within a 60-second window, modeling these interactions as weighted coordination networks. Applied to over 536,000 messages from 568 public groups across pre-election (Aug–Oct 2022) and post-election (Nov 2022–Feb 2023) periods, the analysis shows that far-right coordination does not dissipate after the vote but instead reorganizes into a more persistent, structurally concentrated form. The work extends coordinated inauthentic behavior (CIB) detection — historically concentrated on Twitter/X — to WhatsApp, an encrypted messaging platform that lacks explicit interaction graphs.

## Key Contributions

- An operational, reproducible pipeline for detecting coordination on WhatsApp by combining textual similarity with a short temporal window, calibrated for a platform without explicit interaction graphs.
- Comparative modeling of weighted user coordination networks across pre- and post-election periods.
- A contrast between a broad layer of episodic coordination and a persistent "hard core" of recurrent interactions, surfaced via weight thresholds.
- Empirical evidence of post-election structural *intensification* and geographic *reorganization* of far-right coordination.
- Extension of the CIB detection literature from Twitter/X to the underexamined WhatsApp context.

## Methods

A four-stage pipeline: (1) text preprocessing and TF–IDF vectorization; (2) coordination detection via sliding time windows (τsim = 0.70, τtime = 60s, parameters validated against the CCDF of time intervals and PDF of similarity distributions); (3) complex network modeling; and (4) semantic/content characterization. Data were collected via the BATMAN platform from public far-right groups identified through thematic dictionary matching of invitation links, anonymized by hashing for LGPD compliance, yielding PRE2022 (327 groups, 260,153 messages) and POS2022 (241 groups, 276,748 messages). Weighted undirected coordination networks were built with minimum-weight filtering (w ≥ 2) and robustness thresholds (w ≥ 5, 10, 20), using efficient O(n·k) temporal indexing. Network analysis used k-shell core–periphery decomposition, Louvain community detection, and centrality measures. Content was characterized with BERTopic (UMAP + HDBSCAN), TextBlob sentiment, BATMAN misinformation scores, and geospatial inference from area codes (DDD) and coordinates.

## Findings

- The post-election network is larger (237 vs. 170 users; 176 vs. 129 edges) and more intense, with average edge weight more than doubling (11.82 vs. 5.59) and strong connections (w ≥ 5) rising from 13.2% to 23.3%.
- The innermost coordination core expanded from 2.35% to 10.97% of users; among users active in both periods, strict-core membership rose from 8.3% to 19.4%.
- Louvain detection yields strong modularity (Q = 0.779 pre; 0.745 post), revealing a dual dynamic: proliferation of peripheral dyads alongside consolidation of larger teams (top-3 post-election communities of 30, 29, 7 members vs. 13, 13, 12 pre).
- Strength and eigenvector centrality are highly correlated (~0.9), but influence is near-uncorrelated with betweenness — indicating a division of labor between an internal amplifying core and distinct bridge actors.
- Geospatial inference suggests a strategic geographic shift: the core moves from a multi-regional distribution centered on São Paulo to a marked concentration in Paraíba after the election.
- Misinformation scores remain heterogeneous despite a slight decline in the global weighted average (0.349 → 0.313); post-election communities emphasize link amplification, contestation, and surveillance narratives, with term-frequency shifts toward "intervention," "barracks/HQ," and protest vocabulary.

## Connections

This work sits within the trace-to-graph CIB detection tradition and is a direct companion to [[Kansaon2025-id]], whose RSN formulation it adopts and applies to WhatsApp, and to [[Mota2026-sl59]] and [[Inacio-da-Silva2026-zf]] within Brazilian far-right messaging-platform studies. Its network-based, similarity-plus-time operationalization of coordination connects to the broader coordinated-link-sharing and amplification-network literature exemplified by [[Giglietto2020-9d8acdd7]], [[Nizzoli2020-cf]], and [[Luceri2025-tr]], while extending that body of methods beyond its usual Twitter/X terrain.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Nascimento2026-se.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-inside-the-far-right-whatsapp/id1866587707?i=1000805041889)
