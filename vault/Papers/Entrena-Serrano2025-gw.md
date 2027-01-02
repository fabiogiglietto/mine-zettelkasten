---
title: "TikTok's Research API: Problems Without Explanations"
aliases: ["TikTok's Research API: Problems Without Explanations"]
authors: ["Carlos Entrena-Serrano", "Martin Degeling", "Salvatore Romano", "Raziye Buse Çetin"]
year: 2025
doi: 
bibtex_key: Entrena-Serrano2025-gw
topics: [platform-data-access, platform-algorithms-governance]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2506.09746v2
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Entrena-Serrano2025-gw.mp3
pdf_available: true
discovery_date: 2025-06-15T00:00:00Z
---

# TikTok's Research API: Problems Without Explanations

> Entrena-Serrano, C., Degeling, M., Romano, S., & Çetin, R. B. (2025). TikTok's Research API: Problems Without Explanations. *arXiv [cs.CY]*.
>
> [View paper](http://arxiv.org/abs/2506.09746v2)

## Summary

This AI Forensics report empirically tests the completeness and consistency of TikTok's Research API, which the platform expanded in Europe in July 2023 to comply with the EU Digital Services Act (DSA). Combining a large data-donation dataset with scraping experiments, the authors find that a substantial share of publicly available videos — including TikTok's own company videos, advertisements, and entire accounts — cannot be retrieved through the API, and that error messages offer no explanation for these gaps. They conclude that the API is unreliable for independent research on platform accountability and algorithm audits, and argue that data scraping should be recognized as a legitimate transparency tool while the European Commission enforces DSA Article 40 compliance.

## Key Contributions

- Quantifies the incompleteness and inconsistency of TikTok's DSA-mandated Research API across both data-donation and scraping use cases.
- Identifies and categorizes specific classes of publicly available but non-retrievable content: TikTok company videos, excluded accounts, and advertisements (p. 8).
- Introduces a public dashboard that performs daily availability checks on selected high-view videos to provide ongoing transparency about API functionality (p. 15).
- Argues for the legitimacy of data scraping as a transparency tool and for stronger Commission enforcement of DSA Article 40.

## Methods

The report assesses the Research API against data-quality criteria (accuracy, completeness, timeliness, consistency, validity) drawn from Daikeler et al. (2024). In Experiment 1, the authors began with roughly 260,000 TikTok URLs from donated data and made API requests to populate video metadata (p. 6), then scraped TikTok to check whether non-retrievable posts remained publicly available (p. 7). They reverse-engineered the API's behavior by varying batch sizes — including requesting IDs individually to work around corrupted batches and the 1,000-call daily limit (p. 8). In Experiment 2, they collected the first 100 videos on the German For You Page daily for one week (May 14–20, 2025) and tested the availability of 10 videos per featured creator (p. 14), and built a dashboard performing daily checks on 10 selected high-view videos that had been non-retrievable over the prior month (p. 15).

## Findings

- From an initial sample of about 260,000 TikToks, metadata for 70,239 could not initially be retrieved (p. 7).
- Of those 70,239 posts, roughly 36% were not public, while 62.7% were publicly available but not retrievable via the API (p. 7).
- The API returned no informative error codes explaining why metadata was unavailable (p. 7).
- Batches containing IDs for unavailable posts became corrupted, causing still-public posts in the same batch to also fail to return (p. 8).
- 163 accounts had none of their listed videos retrievable; 73 could not be explained by the known Canada restriction, including creators who were in fact Canadian despite differing listed regions (p. 10).
- Advertisements — including those with faked usernames or promoted/restricted music — are publicly accessible but not returned by the API (p. 12).
- Overall, roughly 1 in 8 posts (12.46%) from the 260k-video donation could not be analyzed (p. 13).
- In the FYP experiment, all 10 videos were retrievable for 69.3% of creators, while 1.5% had none available, including major profiles like @thesun and @barstoolsports (p. 14).
- Dashboard monitoring over one month found the majority of tested videos consistently unavailable, with some functionality broken since December 2024 (p. 16).

## Limitations

- The report draws no legal conclusions and is not intended to accuse the platform, but to test the API in a real-case scenario.
- Testing of the remaining posts was interrupted on May 16, 2025, to write the report and was still ongoing.
- For about 21% of videos the authors could not determine why the API returned no information; a random check did not confirm minors as the sole reason.

## Connections

This report sits within a growing body of empirical audits of platform research APIs and the DSA Article 40 access regime; it connects closely to work scrutinizing TikTok's API and data-access infrastructure such as [[Rieder2025-ju]] and [[Votta2025-xz]], and to broader critiques of platform-provided data for independent research exemplified by [[Freelon2018-ao]]. Its defense of scraping as a legitimate transparency tool complements debates over governance and data access in [[Rieder2026-pp]] and [[Bruns2019-nr]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Entrena-Serrano2025-gw.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-when-platforms-give-researchers/id1866587707?i=1000810442140)
