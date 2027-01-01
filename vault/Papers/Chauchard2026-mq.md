---
title: "The hype versus the reality of generative AI in elections: The case of the 2024 Indian elections"
aliases: ["The hype versus the reality of generative AI in elections: The case of the 2024 Indian elections"]
authors: ["Simon Chauchard", "Kiran Garimella"]
year: 2026
doi: 10.1177/19401612261494396
bibtex_key: Chauchard2026-mq
topics: [generative-ai-manipulation, elections-political-communication]
citation_count: 0
open_access: false
source_url: https://doi.org/10.1177/19401612261494396
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Chauchard2026-mq.mp3
pdf_available: true
discovery_date: 2026-12-02T02:03:17.948539Z
---

# The hype versus the reality of generative AI in elections: The case of the 2024 Indian elections

> Chauchard, S., & Garimella, K. (2026). The hype versus the reality of generative AI in elections: The case of the 2024 Indian elections. *The International Journal of Press/Politics*. https://doi.org/10.1177/19401612261494396
>
> [View paper](https://doi.org/10.1177/19401612261494396)

## Summary

This paper subjects the widespread pre-election fears of a generative-AI "deepfake tsunami" in the 2024 Indian General Election to empirical scrutiny, and finds the alarm largely unwarranted. Drawing on over 5.5 million messages from 6,500+ WhatsApp groups collected via a privacy-preserving data donation program in Uttar Pradesh, the authors show that AI-generated content constituted only about 1.1 percent of images (a recall-corrected lower bound) and was rarely deceptive. Rather than fueling manipulation, AI was overwhelmingly deployed for "phatic" social-maintenance work—automating "Good Morning" greetings, devotional imagery, and patriotic art. The authors argue that the gap between hype and reality is driven by technological friction, economic incentives favoring cheaper "cheapfakes," and a user skepticism toward glossy synthetic aesthetics, concluding that the constraints on AI electoral disruption are fundamentally sociological and economic, not merely technical.

## Key Contributions

- First large-scale, privacy-preserving empirical assessment of generative AI prevalence on encrypted WhatsApp during the world's largest election.
- Establishes a sociotechnical baseline for 2024-era AI use against which later electoral upticks can be interpreted.
- Develops and validates a reproducible multi-stage AI image detection pipeline (open-weights filtering → VLM verification → expert annotation) with explicit recall bounding.
- Offers a functional taxonomy of AI content distinguishing phatic, artistic, logistical, and political uses.
- Advances policy arguments to target enduring "cheapfake" and rumor threats rather than hypothetical deepfakes, while flagging the liar's dividend risk of alarmist discourse.

## Methods

The authors used the WhatsApp Explorer tool to run a privacy-preserving data donation program with 3,547 participants across nine districts of Uttar Pradesh during the March–July 2024 campaign, stratified by age, gender, caste group, and income quintile, with on-device anonymization (PII removal and face blurring). The resulting corpus spanned ~6,500 groups, 5.5 million messages, and ~2.1 million images, retaining forwarding metadata to measure virality. Detection used a cascading pipeline: a Gemma 3 27B first-pass filter on a 10% sample (~210,000 images), GPT-4o verification, and manual review by three expert annotators using 1–5 AI-likelihood ratings. Recall was validated externally and via an in-corpus audit of 1,000 discarded images, with recall-corrected prevalence estimated using a 95% Wilson interval. Annotation followed a four-dimensional framework (AI confidence, production necessity, thematic function, epistemic integrity/harm) with inter-annotator reliability reported.

## Findings

- Directly detected AI prevalence was 0.7 percent, rising to ~1.1 percent after recall correction (95% Wilson interval 0.9–1.8 percent), treated as a lower bound.
- First-pass recall varied by generator (0.98 for SDXL down to 0.49 for FLUX.1, pooling to 0.70), weakest for the most photorealistic content.
- Phatic content dominated AI images (67 percent), with Art/Entertainment second (23 percent); roughly one-third of all AI images were generic "Good Morning" greetings.
- Only 3.7 percent of AI content was explicitly political and 3.1 percent strictly partisan; 84 percent of partisan AI content favored the ruling BJP.
- AI images concentrated in Religious (~50 percent), Political (31 percent), and Hindutva/BJP (25 percent) groups—roughly twice their baseline share.
- AI images were less likely to be "forwarded many times" and had lower peak forwarding counts, indicating reduced virality (an "authenticity paradox").
- Misinformation and hate speech were nearly absent in the AI subset; rare cases were crude "myth-making" reusing existing tropes rather than novel fabrications.

## Connections

This paper intervenes in debates on generative AI, visual misinformation, and electoral integrity by shifting the unit of analysis from theoretical capability to observed empirical prevalence, offering a skeptical counterpoint to deepfake-alarmism that resonates with other recent empirical tests of AI's limited electoral footprint such as [[DeVerna2025-dl]] and Simpson2025-xp's absence here notwithstanding. Its emphasis on WhatsApp and encrypted messaging in the Global South connects it to broader work on cross-national information disorder and platform-specific disinformation dynamics, while its "cheapfake" and liar's-dividend framing links to ongoing discussions of visual and AI-driven misinformation in works like [[Hameleers2026-mc]]. Readers interested in AI-generated political imagery and campaign content should compare its baseline against studies of later European elections.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Chauchard2026-mq.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-the-ai-election-apocalypse-that/id1866587707?i=1000805432584)
