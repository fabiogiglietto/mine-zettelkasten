---
title: "A political cartography of news sharing: Capturing story, outlet and content level of news circulation on Twitter"
aliases: ["A political cartography of news sharing: Capturing story, outlet and content level of news circulation on Twitter"]
authors: ["Felix Gaisbauer", "Armin Pournaki", "Jakob Ohme"]
year: 2025
doi: 
bibtex_key: Gaisbauer2025-by
topics: [computational-political-media-influence, comparative-cross-national-elections]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2505.08359v1
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Gaisbauer2025-by.mp3
pdf_available: true
discovery_date: 2025-05-15T00:00:00Z
---

# A political cartography of news sharing: Capturing story, outlet and content level of news circulation on Twitter

> Gaisbauer, F., Pournaki, A., & Ohme, J. (2025). A political cartography of news sharing: Capturing story, outlet and content level of news circulation on Twitter. *arXiv [cs.SI]*.
>
> [View paper](http://arxiv.org/abs/2505.08359v1)

## Summary

This methodological paper introduces a research pipeline for mapping how news circulates on Twitter, arguing that prevailing approaches are too coarse in three ways: they rely on a single left–right dimension of political leaning, they analyse only the outlet level, and they often impose ex-ante distinctions between partisan and non-partisan news (p. 1). The authors propose instead a multi-dimensional political space combined with analysis at the story, outlet and content levels and a bottom-up, inductive classification of news content. Using data from the German Twittersphere in March 2023 as a proof of concept, they show that this richer design surfaces patterns — news diversification along a second political dimension, topic-dependent outlet sharing, and outlets serving different content to different audiences — that remain invisible in simpler designs (p. 20).

## Key Contributions

- A holistic pipeline that maps news sharing in a multi-dimensional political space simultaneously at the story, outlet and topic levels.
- Combines network embeddings (Correspondence Analysis) with CHES-based interpretation of the political axes and multi-scale content/outlet analysis.
- Demonstrates a bottom-up, inductive content classification via topic models aggregated into metatopics, rather than ex-ante binary categories.
- Provides empirical proof-of-concept findings from Germany that one-dimensional, outlet-only or top-down designs would overlook.
- Openly shares code for the Correspondence Analysis and the space rotation.

## Methods

- A political space is inferred from the Twitter follower network of 433 German MPs using Correspondence Analysis, restricted to the ~1.2 million users following at least three MPs.
- The axes are interpreted by rotating the embedding and correlating dimensions with party positions from the Chapel Hill Expert Survey (CHES) (p. 7).
- Link-sharing data comprises roughly 500,000 unique tweets from March 2023 containing links to 26 German news outlets, collected via the Twitter Research API (p. 6).
- Full article texts (~60,000 unique articles, about 75% of shares) were crawled with the `newspaper3k` library (p. 9).
- A Structural Topic Model inferred 220 topics, which two authors hand-coded into 12 coarser metatopics using a codebook grounded in prior news-classification research (p. 11).

## Findings

- The embedding shows a triangular structure in which the AfD and its followers sit far from other parties along a second dimension capturing elite-, EU-skeptical and protectionist positions (p. 11).
- Outlets that appear only gradually different in one dimension are fundamentally separated in two: welt.de circulates across the EESP fault line, while sueddeutsche.de and faz.net are more similar (p. 12).
- focus.de's articles are shared mostly on one side or the other of the EESP cleavage, whereas nachdenkseiten.de produces content shared by both left- and right-wing users simultaneously (p. 15).
- The same outlet is shared differently by topic: focus.de's environmental coverage skews left, while welt.de's climate coverage is shared disproportionately by right-wing EESP users (p. 15).
- Within the climate/environment metatopic, extreme-weather content is shared left of center, while climate institutions and research are shared more by right-wing EESP users (p. 17).

## Limitations

- The method is tailored to Twitter/X data, where API access has become increasingly difficult.
- It covers a single country (Germany), though it is applicable wherever CHES data exist.
- Only about 60% of sharing events could be embedded, since the embedding requires users to follow at least three MPs.
- Varying paywall policies made full-text retrieval uneven, which can skew topic-level analyses.
- The paper introduces the pipeline rather than offering a comprehensive account of systemic sharing patterns.

## Connections

This paper extends the tradition of estimating ideology from social-media follower networks — the embedding approach associated with [[Barbera2015-fw]] and [[Barbera2015-je]] — by adding a second, EU-skeptical/protectionist dimension and content-level analysis. Its focus on who shares which news links speaks directly to work on partisan news circulation and exposure on platforms such as [[Gonzalez-Bailon2023-uy]], [[Gonzalez-Bailon2024-rq]] and [[Bakshy2015-rn]], while its critique of binary partisan/non-partisan classifications relates to debates over measuring low-quality or fringe news in sharing datasets like [[Nizzoli2020-cf]] and [[Grinberg2019-ua]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Gaisbauer2025-by.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
