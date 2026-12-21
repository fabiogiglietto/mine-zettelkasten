---
title: "Coordinated inauthentic behavior on TikTok: Challenges and opportunities for detection in a video-first ecosystem"
aliases: ["Coordinated inauthentic behavior on TikTok: Challenges and opportunities for detection in a video-first ecosystem"]
authors: ["Luca Luceri", "Tanishq Vijay Salkar", "Ashwin Balasubramanian", "Gabriela Pinto", "Chenning Sun", "Emilio Ferrara"]
year: 2025
doi: 10.1609/icwsm.v20i1.42711
bibtex_key: Luceri2025-tr
topics: [coordinated-inauthentic-behavior, generative-ai-and-synthetic-media-manipulation]
citation_count: 0
open_access: true
source_url: https://doi.org/10.1609/icwsm.v20i1.42711
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Luceri2025-tr.mp3
pdf_available: true
discovery_date: 2025-05-15T00:00:00Z
---

# Coordinated inauthentic behavior on TikTok: Challenges and opportunities for detection in a video-first ecosystem

> Luceri, L., Salkar, T. V., Balasubramanian, A., Pinto, G., Sun, C., & Ferrara, E. (2025). Coordinated inauthentic behavior on TikTok: Challenges and opportunities for detection in a video-first ecosystem. *Proceedings of the International AAAI Conference on Web and Social Media, 20(1), 1533-1550, 2026*. https://doi.org/10.1609/icwsm.v20i1.42711
>
> [View paper](https://doi.org/10.1609/icwsm.v20i1.42711)

## Summary

This paper presents the first large-scale computational framework for detecting coordinated inauthentic behavior (CIB) on TikTok, extending network-based coordination detection methods — previously applied mostly to text-centric platforms like Twitter/X, Facebook, and Telegram — into TikTok's video-first ecosystem (p. 1). Working from roughly 1.35M TikTok videos related to the 2024 U.S. Presidential Election, the authors build user similarity networks from a range of behavioral traces (synchronized posting, shared hashtag sequences, shared domains, and audio/video similarity), then prune these networks to isolate likely coordinated clusters (p. 3). They find clear evidence of coordinated campaigns — including AI-generated voiceovers, audio deepfakes, and manufactured split-screen videos — while showing that TikTok-native interaction features such as Duet, Stitch, and video replies largely reflect organic engagement rather than coordination (p. 1).

## Key Contributions

- First empirical, large-scale computational framework for detecting CIB on TikTok, a video-first platform largely unexamined in prior CIB research (p. 1).
- Adapts and extends established network-based CIB detection methods to TikTok's multimodal content and interaction structures, including novel audio and video similarity traces.
- Introduces TikTok-native coordination signatures such as synthetic voice patterns/audio deepfakes, watermark reuse, and manufactured split-screen formats.
- Demonstrates the role of generative AI in modern coordination campaigns and argues for multimodal detection approaches (p. 11).
- Highlights an enforcement gap between detection and platform moderation, as only a small fraction of suspicious accounts were suspended or removed (p. 2).
- Releases code to support reproducibility and future research on video-first influence operations.

## Methods

The study analyzes about 1.35M TikTok videos posted by 362K users between August 1 and October 31, 2024, drawn from a public election dataset collected via the TikTok Research API (p. 3). The framework runs in three stages: extracting behavioral traces, constructing a similarity network per trace, and pruning those networks to isolate CIB clusters (p. 3). Traces include hashtag sequence, synchronized posting, co-domain, co-duet, co-stitch, co-reply, speech similarity, and video similarity. Bipartite user-entity graphs are weighted with TF-IDF and projected onto user space using cosine similarity to form user-user networks (p. 4). Speech is transcribed with OpenAI Whisper and embedded with a multilingual sentence-transformer; videos are embedded with the ViSiL model, with FAISS enabling scalable nearest-neighbor search. Networks are pruned using eigenvector centrality thresholds and a combined edge-filtering plus node-pruning strategy to prioritize precision. Clusters were validated through a mixed-methods approach pairing automated analysis with independent manual inspection by two annotators (p. 5). AI-generated voiceovers were identified via mel-spectrograms and DBSCAN clustering (p. 6), and audio authenticity was assessed with the ECAPA-TDNN speaker model against verified recordings from the In the Wild dataset.

## Findings

- A fully connected cluster of 68 accounts shared identical hashtag sequences and a candidate-linked username prefix in August, with posts under five minutes apart (p. 5).
- Over one-third of videos in that hashtag cluster used AI-generated voiceovers, with nine distinct synthetic voice clusters emerging from spectrogram analysis.
- A September cluster used manufactured split-screen videos pairing political footage with unrelated visuals, apparently to imitate Duets and evade duplication detection.
- The co-domain trace revealed clusters sharing candidate-linked usernames and URLs redirecting to the same landing page promoting a film, posting without hashtags in synchronized windows (p. 7).
- Synchronous posting analysis uncovered distinct clusters including political news impersonation, merchandise marketing, stock-market impersonation, and Gaza donation campaigns (p. 7).
- Forensic audio analysis showed clear separation (Fisher's ratio ≈ 5.77) between verified and suspect audio, indicating much suspect audio was artificially synthesized (p. 9).
- Coordinated accounts in the video similarity network posted almost exclusively between 6–8pm UTC with a sharp peak at zero-hour posting gaps, unlike organic users (p. 10).
- Duet, Stitch, co-reply, and comment-based co-domain and textual similarity signals did not yield compelling evidence of coordination, reflecting organic engagement norms.
- Detection remained robust under simulated 5% and 10% data loss, recovering nearly all coordinated accounts (p. 10).
- CIB signals were fragmented, with account subgroups in the same campaign using distinct, minimally overlapping coordination tactics (p. 11).

## Limitations

- Some behavioral signals yielded no clusters indicative of inauthentic behavior, and it is unclear whether this reflects method limitations, lower prevalence, or dataset-specific context.
- No single pruning or filtering strategy was consistently effective across all indicators, requiring trace-specific tuning.
- The conservative, precision-focused approach provides only a lower bound on CIB prevalence and may miss weaker or emerging signals.
- Clusters across indicators were not fully overlapping, and fusion strategies integrating multiple signals remain future work.
- TikTok's Research API imposes structural constraints such as rate limits, incomplete metadata, and inconsistent quota fulfillment.

## Connections

This paper extends the network-based coordination-detection tradition exemplified by [[Nizzoli2020-cf]] and the broader Giglietto program on coordinated link sharing ([[Giglietto2020-9d8acdd7]], [[Giglietto2022-0e951ac5]], [[Giglietto2023-fa71a001]]) from text-centric platforms into a video-first setting, and connects to similarity-network and multimodal pipelines such as [[Minici2024-tf]] and [[Mannocci2025-ig]]. Its emphasis on AI-generated voiceovers and audio deepfakes links it to work on generative-AI disinformation, including [[Gerard2025-br]] and [[Di-Marco2025-aa]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Luceri2025-tr.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
