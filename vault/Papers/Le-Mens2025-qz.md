---
title: "Positioning political texts with large language models by asking and averaging"
aliases: ["Positioning political texts with large language models by asking and averaging"]
authors: ["Gaël Le Mens", "Aina Gallego"]
year: 2025
doi: 10.1017/pan.2024.29
bibtex_key: Le-Mens2025-qz
topics: [llm-assisted-content-analysis, computational-political-media-influence]
citation_count: 44
open_access: false
source_url: https://doi.org/10.1017/pan.2024.29
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Le-Mens2025-qz.mp3
pdf_available: true
discovery_date: 2025-01-15T00:00:00Z
---

# Positioning political texts with large language models by asking and averaging

> Mens, G. L., & Gallego, A. (2025). Positioning political texts with large language models by asking and averaging. *Political Analysis*, 1–9. https://doi.org/10.1017/pan.2024.29
>
> [View paper](https://doi.org/10.1017/pan.2024.29)

## Summary

This paper introduces an "ask and average" method for positioning political texts within ideological and policy spaces using instruction-tuned large language models. Rather than training a supervised classifier or asking an LLM to place politicians by name, the authors prompt models such as GPT-4, Llama 3, MiXtral, and Aya to return a numeric score for where an individual tweet or sentence stands on a focal dimension (e.g., 0–100 left-to-right), then average those scores to position actors or longer documents (p. 2). Across four scaling tasks, the best LLMs produce estimates correlating above .90 with benchmarks drawn from expert coding, crowdsourcing, and roll-call votes, often outperforming supervised classifiers (p. 1). The authors emphasize that the method is fast, cheap, and reproducible with open models, while cautioning that case-by-case empirical validation remains essential.

## Key Contributions

- Introduces an "ask and average" method for scaling political texts in ideological and policy spaces with instruction-tuned LLMs.
- Validates the approach across four tasks: congressional tweets, senators, British party manifestos, and multilingual EU Parliament speeches.
- Shows that open LLMs (MiXtral, Llama 3) can match closed models for English scaling, supporting reproducibility and data protection.
- Positions the *texts* actors produce rather than the actors by name, making the method applicable even to actors the LLM knows little about (p. 2).
- Provides cost, speed, and accuracy comparisons against supervised classifiers and human coding, with a public replication package on Code Ocean and Dataverse.

## Methods

The authors submit a user-message prompt instructing the LLM to return a numeric position score for each tweet or sentence, with the temperature parameter set to 0 for near-deterministic, replicable responses (p. 3). For longer documents they score each sentence and average the numeric scores, mimicking the Benoit et al. human-coder approach (p. 3). They compare a set of recent open and closed LLMs available at the end of May 2024. Benchmark tasks include: 900 tweets by US Congress members rated by 597 Prolific crowdworkers, chosen to fall outside GPT-4's training data (p. 3); senators of the 117th Congress positioned from random samples of 100 tweets each, benchmarked against Nokken-Poole DW-NOMINATE scores; 18 British party manifestos scored on economic and social policy dimensions against Benoit et al.'s expert and crowd coding; and 36 EU Parliament speeches delivered in 10 languages on an anti- to pro-subsidy dimension, benchmarked against crowdsourced estimates (p. 4). As baselines they use probabilistic text classifiers including fine-tuned BERT, GloVe embeddings, and a naive Bayes/TF-IDF classifier.

## Findings

- Correlations between the best LLMs' tweet estimates and crowdsourcing are very high and capture both between-party and within-party differences (p. 4).
- No supervised classifier matched the best LLMs, especially for within-party differences (p. 5).
- Senator position estimates from averaged tweet scores are highly correlated with roll-call-based DW-NOMINATE scores, both overall and within party (p. 5).
- Manifesto estimates from the best LLMs are very highly correlated with expert coding — comparable to crowdworker estimates — even without describing the policy dimension.
- For the multilingual EU speeches, GPT-4o and some other top LLMs show high correlation with the benchmark, overall and split by vote.
- LLM querying is dramatically cheaper: about $1.5 versus £1,626 for coding the 900 tweets (p. 8).
- LLM tweet estimates are about as accurate as the average of four or more independent human coders.

## Limitations

- Validity is bounded by the information contained in the submitted texts.
- Some LLMs perform better in certain languages than others, which can bias downstream econometric analyses.
- Single-prompt positioning of long documents yields lower performance than sentence-by-sentence averaging.
- LLMs can generate biased and unreliable results in some settings, so case-by-case empirical validation remains essential.
- Results may differ from expert-survey-based estimates because the inputs used differ.

## Connections

This paper is a methodological anchor for LLM-assisted content analysis, demonstrating that direct-query LLM scoring can replace or supplement expert and crowd coding. It connects to work validating LLM annotation and measurement pipelines against human benchmarks, such as [[Votta2025-xz]] and [[Balluff2026-if]]; beyond these, most other papers under these topics apply LLMs to substantive media-influence questions rather than developing the scaling methodology itself.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Le-Mens2025-qz.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
