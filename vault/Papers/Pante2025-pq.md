---
title: "Beyond interaction patterns: Assessing claims of coordinated inter-state information operations on twitter/X"
aliases: ["Beyond interaction patterns: Assessing claims of coordinated inter-state information operations on twitter/X"]
authors: ["Valeria Pantè", "David Axelrod", "Alessandro Flammini", "Filippo Menczer", "Emilio Ferrara", "Luca Luceri"]
year: 2025
doi: 
bibtex_key: Pante2025-pq
topics: [coordinated-behaviour, deceptive-influence-operations]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2502.17344v1
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Pante2025-pq.mp3
pdf_available: true
discovery_date: 2025-02-15T00:00:00Z
---

# Beyond interaction patterns: Assessing claims of coordinated inter-state information operations on twitter/X

> Pantè, V., Axelrod, D., Flammini, A., Menczer, F., Ferrara, E., & Luceri, L. (2025). Beyond interaction patterns: Assessing claims of coordinated inter-state information operations on twitter/X. *arXiv [cs.SI]*.
>
> [View paper](http://arxiv.org/abs/2502.17344v1)

## Summary

This paper is a replication study that scrutinizes the claim that different state actors deliberately coordinate their information operations (IOs) on Twitter/X. Prior work by Wang et al. reported evidence of intentional inter-state coordination among thirteen states, but based that conclusion on aggregated user-interaction networks without state-of-the-art coordination indicators or a control baseline of organic users. By re-examining the question with multiple behavioral traces, network-based detection models, and a control dataset, the authors find no statistical evidence of inter-state coordination and fail to replicate the earlier claims (p. 2). The broader methodological argument is that interaction patterns alone, absent a proper control group, are insufficient to establish online coordination.

## Key Contributions

- Introduces a control dataset of organic users active in the same timeframe and on similar topics, enabling authentic activity to be distinguished from coordinated effort in inter-state IO analysis (p. 2).
- Applies state-of-the-art similarity- and interaction-based coordination detection models together with statistical testing (Mann-Whitney U) to evaluate inter-state coordination claims (p. 3).
- Provides a direct replication attempt of Wang et al.'s inter-state coordination claims and finds no supporting evidence (p. 2).
- Demonstrates methodologically why interaction patterns alone can be misleading without a control baseline.

## Methods

The authors assemble IO and control datasets covering 26 influence campaigns from 16 countries, where the control data captures organic users active in the same timeframe and on similar topics (p. 2). They detect similarity-based coordination across five behavioral traces — co-retweet, co-URL, co-hashtag, fast retweet, and text similarity — representing users as TF-IDF vectors and building cosine-similarity networks (p. 2). Interaction-based coordination is defined via a suspiciousness score on a weighted retweet/reply network that accounts for each user's activity level and opportunities to engage (p. 3). For each state pair they use the Mann-Whitney U test to compare the similarity/suspiciousness distributions of IO users against control users (p. 3), evaluating all pairs across every trace for a total of 197 experiments with a Bonferroni-corrected significance threshold (p. 4).

## Findings

- At the aggregate state-state level, some pairs showed elevated edge weights — e.g., Egypt-UAE and Qatar, and Russia, China, and Iran in the similarity networks (p. 4).
- No state-state edge in any network was statistically significant, even after Bonferroni correction (p. 4).
- The Egypt-UAE and Qatar pair, which appeared suspicious in aggregate, yielded p-values of 0.49 (retweet) and 0.44 (reply), far from significance (p. 4).
- The authors conclude there is no statistical evidence of inter-state coordination (p. 4).

## Limitations

- Control data was available only for a subset of documented information operations, limiting generalizability to unrepresented states.
- The hashtag-based heuristic for sampling control users may yield conversations that are either too broad or too narrow relative to the information operations.

## Connections

This paper sits squarely in the coordinated-inauthentic-behavior literature on detecting state-sponsored influence operations, and its emphasis on control baselines and robust similarity-based coordination indicators connects it to methodological work such as [[Nizzoli2020-cf]], [[Luceri2025-tr]], and [[Keller2019-nk]]. Its focus on network-based coordination detection and the limits of interaction patterns also resonates with [[Starbird2019-qv]] on strategic information operations and with [[Minici2024-tf]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Pante2025-pq.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
