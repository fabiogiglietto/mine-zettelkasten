---
title: "Multi-Modal Framing Analysis of News"
aliases: ["Multi-Modal Framing Analysis of News"]
authors: ["Arnav Arora", "Srishti Yadav", "Maria Antoniak", "Serge Belongie", "Isabelle Augenstein"]
year: 2025
doi: 
bibtex_key: Arora2025-tx
topics: [llm-assisted-content-analysis, computational-political-media-influence]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2503.20960v3
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Arora2025-tx.mp3
pdf_available: true
discovery_date: 2025-03-15T00:00:00Z
---

# Multi-Modal Framing Analysis of News

> Arora, A., Yadav, S., Antoniak, M., Belongie, S., & Augenstein, I. (2025). Multi-Modal Framing Analysis of News. *arXiv [cs.CL]*.
>
> [View paper](http://arxiv.org/abs/2503.20960v3)

## Summary

This paper introduces a method for conducting multi-modal, multi-label framing analysis of news articles at scale using large language models (LLMs) and vision-language models (VLMs). Grounded in framing theory, the authors analyze both the text and the accompanying images of news articles to compare how frames differ across modalities, topics, and political leanings (p. 1). They argue that prior computational framing work, by ignoring images, discards valuable editorial information, and that pre-trained vision and language models are well suited to perform framing analysis at scale (p. 2). The authors release a dataset of roughly 500k U.S. news articles annotated for generic and issue-specific frames in both text and images, and demonstrate that visual and textual framing differ meaningfully — making the inclusion of images crucial for a complete analysis (p. 8).

## Key Contributions

- The first computational study of multimodal framing in news using LLMs and VLMs (p. 2).
- A large-scale dataset of ~500k U.S. news articles labeled with generic and issue-specific frames for both text and images, validated by human annotation.
- A multi-label (rather than multi-class) approach to framing analysis, closer to qualitative scholarship (p. 4).
- Corpus-level and fine-grained analysis (an immigration case study) revealing differences in framing across modalities, topics, and political leanings.

## Methods

The authors crawled about 500k U.S. news articles with images from 28 agencies across the political spectrum over a 12-month period, using the newsplease library and Common Crawl (p. 3). Text was annotated with Mistral-7B and images with the multi-modal Pixtral-12B, served with vLLM for high-throughput inference (p. 4). Generic framing drew on the 15 frames of the Media Frames Corpus (MFC), applied in a multi-label rather than single-label setting (p. 4). Prompts were iteratively engineered using Entman and Gamson definitions and benchmarked on a validation set, correcting biases such as Pixtral associating professional attire with economic framing (p. 4). Text extraction was evaluated against the MFC benchmark, taking the top 3 most frequent annotator frames as labels; for images, two authors manually annotated 600 images, with agreement measured via Krippendorff's alpha and mean Jaccard Index (p. 5). A lexical analysis using the "Fightin' Words" algorithm identified bigrams most associated with image versus text frames (p. 6).

## Findings

- On the MFC benchmark, 95.7% of articles had at least one overlapping frame between model and human labels, with a micro-averaged F1 of 0.5 (p. 4).
- Image annotation agreement was Krippendorff's alpha 0.393 and mean Jaccard Index 0.614; model predictions matched at least one human frame 84.2% of the time (p. 5).
- Texts express more frames than images, averaging 3.6 predicted frames per text versus 1.3 per image (p. 5).
- Economic and policy frames appear more frequently in text, while capacity & resources and culture are more prevalent in images (p. 5).
- Text and image frames often align (a visible diagonal in the PMI matrix), but with many intuitive deviations (p. 6).
- For immigration, text uses crime, external regulation, and economic framing more, while images use capacity & resources and public opinion framing (p. 7).
- Right-leaning publishers emphasize security & defense and frame immigrants as an economic burden or national security threat, while left and center outlets emphasize humanitarian crisis (p. 8).
- Bigrams associated with image frames tend to be concrete and single-meaning compared to text frames (p. 7).

## Limitations

- The method assumes both text and image contribute meaningfully to framing, but one modality may dominate, and evaluating modality dominance remains an open problem.
- It assumes equal salience across all predicted frames; salience ordering experiments produced noisy outputs with no suitable evaluation dataset.
- Interpretability of automated predictions is limited and does not fully replicate qualitative human analysis.
- Generalizability to other media contexts or platforms needs further study, and models are static while news is dynamic.
- Models are sensitive to prompting, over-rely on surface-level visual features, and may encode societal biases.

## Connections

This paper sits within the broader strand of LLM-assisted content analysis of political media, offering a methodological template that other work using language models to extract latent political signals from media at scale could build on, such as [[Achmann-Denkler2026-lx]] and [[Balluff2026-if]]. Its focus on multimodal (image-plus-text) analysis is relatively distinctive among the computational-political-media-influence papers in this topic set, most of which center on text or network signals.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Arora2025-tx.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
