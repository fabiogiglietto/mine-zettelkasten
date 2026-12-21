---
title: "Integrating Large Language Models in Political Discourse Studies on Social Media: Challenges of Validating an LLMs-in-the-loop Pipeline"
aliases: ["Integrating Large Language Models in Political Discourse Studies on Social Media: Challenges of Validating an LLMs-in-the-loop Pipeline"]
authors: ["Giada Marino", "Fabio Giglietto"]
year: 2024
doi: 10.6092/issn.1971-8853/19524
bibtex_key: Marino2024-2fbc690f
kind: own
topics: [llm-assisted-content-analysis, elections-and-political-communication]
citation_count: 17
open_access: true
source_url: https://doi.org/10.6092/issn.1971-8853/19524
podcast_url: 
pdf_available: true
discovery_date: 
---

# Integrating Large Language Models in Political Discourse Studies on Social Media: Challenges of Validating an LLMs-in-the-loop Pipeline

> Marino, G., & Giglietto, F. (2024). Integrating Large Language Models in Political Discourse Studies on Social Media: Challenges of Validating an LLMs-in-the-loop Pipeline. *Sociologica*. https://doi.org/10.6092/issn.1971-8853/19524
>
> [View paper](https://doi.org/10.6092/issn.1971-8853/19524)

## Summary

This methodological essay documents the design and validation of an **LLMs-in-the-loop pipeline** for analyzing political content shared on Facebook during the 2018 and 2022 Italian general elections. Rather than treating LLMs as a single tool, the authors embed OpenAI models at three distinct stages of a five-step workflow — fine-tuning a binary political classifier, generating embeddings for clustering links, and producing descriptive cluster labels — and argue that fully LLM-integrated pipelines demand **novel, task-specific validation protocols** that differ from those designed for conventional fine-tuned transformers. Their central reflective contribution is a three-phase validation framework and a candid account of its challenges: the general-purpose nature of LLMs, the variable granularity of LLM-generated narratives, and the difficulty of recruiting human evaluators competent enough to judge model outputs.

## Key Contributions

- An end-to-end, reproducible LLMs-in-the-loop pipeline for political discourse analysis on social media in a **non-English (Italian)** context.
- A **three-phase, task-specific validation protocol** with publicly shared codebooks for cluster coherence and label accuracy.
- Articulation of three core validation challenges — LLM general-purposeness, narrative granularity, and the limits of human assessment — each paired with a practical response.
- Reusable annotation guidelines and prompt templates for researchers adopting similar workflows.
- Methodological reflection contributing to the emerging literature on repurposing generative AI for social science.

## Methods

The pipeline comprises data gathering, political classification, embedding, clustering, and cluster labeling, applied to **84,874 URLs** from the Meta URL Shares Dataset (using only titles and descriptions). A GPT-3 Curie model was fine-tuned as a binary political/non-political classifier on 3,800 URLs hand-coded by seven Italian political communication scholars (Krippendorff's α = 0.812). The authors compared several embedding models and clustering algorithms, settling on `text-embedding-3-large` (3,072 dimensions) with k-means (Lloyd's algorithm), selecting cluster counts via Bayesian optimization (Silhouette and Hplus metrics) to yield ~199 clusters per election. Cluster labels were generated via GPT-4-turbo with engineered prompts and density-based item sampling. Validation unfolded in three phases: (1) standard precision/recall/F1 for the classifier; (2) pairwise **cluster coherence** judgments by six expert coders on a 0–4 scale; and (3) **cluster-label accuracy** on a three-level scale across four criteria (thematic alignment, implications, content coverage, contextual alignment).

## Findings

- The fine-tuned classifier reached F1 = 0.897 (precision = 0.911, recall = 0.883) on held-out data.
- It identified 54% of 2018 posts (27,487 URLs) and 53% of 2022 posts (8,308 URLs) as political.
- `text-embedding-3-large` outperformed alternative embedding models on internal clustering metrics for Italian political news.
- Cluster granularity varied substantially — from broad policy areas to single journalistic stories — necessitating a multi-level coherence rubric.
- Crowdsourced annotators (e.g., Fiverr) were judged inadequate because LLMs surpass them on nuanced political-context tasks; **expert PhD-level coders** were used instead.
- Labeling 397 clusters across both elections cost roughly $30 in API usage.

## Connections

This paper sits within Giglietto's broader program of Italian electoral and social-media research, extending the Facebook/URL-sharing data traditions seen in [[Giglietto2024-cbeb3f70]], [[Giglietto2025-1765bb4f]], and [[Giglietto2020-9d8acdd7]] toward LLM-assisted content analysis. Its methodological focus on validating generative-AI classification and the inadequacy of crowd workers relative to LLMs connects it to debates on LLM annotation reliability and automated coding in works such as [[Gilardi2026-hw]] and [[Alizadeh2026-es]]. It also speaks to the normative framing that competent, early scholarly adoption of LLMs can counter manipulation and disinformation, a theme shared with research on AI persuasion and political communication like [[Hackenburg2025-dj]].
