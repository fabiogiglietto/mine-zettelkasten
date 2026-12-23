---
title: "Unsupervised framing analysis for social media discourse in polarizing events"
aliases: ["Unsupervised framing analysis for social media discourse in polarizing events"]
authors: ["Hernan Sarmiento", "Ricardo Córdova", "Jorge Ortiz", "Felipe Bravo-Marquez", "Marcelo Santos", "Sebastián Valenzuela"]
year: 2025
doi: 10.1145/3711912
bibtex_key: Sarmiento2025-as
topics: [elections-and-political-communication, political-polarization-and-partisanship]
citation_count: 3
open_access: false
source_url: https://doi.org/10.1145/3711912
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Sarmiento2025-as.mp3
pdf_available: true
discovery_date: 2025-01-15T00:00:00Z
---

# Unsupervised framing analysis for social media discourse in polarizing events

> Sarmiento, H., Córdova, R., Ortiz, J., Bravo-Marquez, F., Santos, M., & Valenzuela, S. (2025). Unsupervised framing analysis for social media discourse in polarizing events. *ACM Transactions on the Web*, *19*, 1–42. https://doi.org/10.1145/3711912
>
> [View paper](https://doi.org/10.1145/3711912)

## Summary

This paper proposes an unsupervised methodology for identifying and characterizing frames in polarized online discourse, combining machine learning, network analysis, and natural language processing. The core move is to operationalize frames as multi-word expressions (collocations) that are salient within topic models across distinct user communities, rather than as isolated words or supervised, seed-dependent categories (p. 3). The authors introduce two novel evaluation metrics—homogeneity and relevancy—to assess the quality of identified frames, and validate the pipeline on the 2021 Chilean presidential run-off using data from X (formerly Twitter) and WhatsApp. By comparing a platform with implicit community engagement (X) against one with explicit group membership (WhatsApp), the paper illustrates how framing dynamics differ with the structure of community participation. It situates itself within the Network-Activated Frames framework, which treats framing as a community-driven, locally homogeneous process, advancing beyond echo-chamber and filter-bubble explanations.

## Key Contributions

- A generalizable unsupervised methodology for identifying and characterizing frames across multiple social media platforms, integrating machine learning, network analysis, and NLP.
- Two novel evaluation metrics—**homogeneity** (semantic diversity of frame candidates) and **relevancy** (significance against a ground truth)—for rigorously assessing frame candidates (p. 3).
- A representation of frames as multi-word expressions (collocations) rather than isolated words, grounded in the Network-Activated Frames framework (p. 3).
- An empirical case study of the 2021 Chilean presidential election across X and WhatsApp, highlighting platform-specific polarization dynamics.
- Explicit accounting for platform-specific engagement types (implicit vs. explicit community membership).

## Methods

- Users are assigned to non-overlapping communities—implicitly via interaction-graph community detection, or explicitly via group membership (p. 11). For X, communities were derived from the retweet network using the Stochastic Block Model algorithm (p. 19).
- Two frame identification approaches are defined: a probabilistic-based approach using inter-topic and inter-community probabilities, and a rank-based approach using topic rankings (p. 13).
- Three topic modeling algorithms (HDP, LDA, NMF) are tuned over 2 to 50 topics to maximize coherence, with documents represented either as single messages or as concatenated user content (p. 15).
- Homogeneity is computed via cosine similarity of frame candidate vectors in a trained word2vec model; relevancy is computed against a manually labeled ground-truth collection (p. 16).
- The ground-truth collection was built by five annotators labeling the top 30 collocations of each topic model as relevant or not, yielding a Fleiss' kappa of 0.4879 (p. 17).
- X data was collected via the platform API using candidate mentions and election hashtags (6.2 million messages); WhatsApp data was collected via a snowball approach from seed political groups (p. 18).

## Findings

- On X, the SBM algorithm identified two separate user clusters of 26,438 and 22,858 users.
- The WhatsApp dataset comprised 705,413 messages from 28,048 unique users across 492 groups, with pro-Boric groups outnumbering pro-Kast.
- NMF achieved the best coherence scores on both platforms but tended to produce the worst homogeneity values—showing coherence alone is insufficient for model selection (p. 22, p. 36).
- For X, representing documents as single messages with HDP generally performed best for frame identification (p. 24); for WhatsApp, aggregating messages by user with HDP and the probabilistic-based approach maximized results (p. 26).
- On X, frames with the highest probabilities also had the highest cosine similarity across communities, while less probable frames were more semantically divergent (p. 27).
- Word embeddings struggled to discriminate between different meanings of candidate-name frames, producing unexpected sentiment polarities (p. 31).
- WhatsApp content appeared more fragmented across communities than X, indicated by a much larger standard deviation in frame cosine similarity (p. 36).

## Limitations

- Frames are restricted to multi-word textual expressions, excluding images, audio, or video.
- Communities are assumed to be non-overlapping and non-hierarchical.
- The method is designed for polarized settings and may overlook frames salient in only one community.
- Ties in collocation rankings or probabilities are not resolved, causing potential ambiguity.
- Static word embeddings suffer from meaning conflation when frames contain polysemous words.
- The approach does not account for how frames evolve over time within communities.

## Connections

This paper contributes to computational framing and polarization research by advancing beyond the echo-chamber and filter-bubble accounts debated in work such as [[Bakshy2015-rn]] and [[Gonzalez-Bailon2024-rq]]. Its unsupervised, collocation-based detection pipeline and cross-platform (X and WhatsApp) design relate to other computational discourse-analysis efforts in this topic set, including [[Kansaon2025-id]] and [[Jurg2025-ur]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Sarmiento2025-as.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
