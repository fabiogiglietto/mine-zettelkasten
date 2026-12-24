---
title: "Scaling open-ended survey responses using LLM-paired comparisons"
aliases: ["Scaling open-ended survey responses using LLM-paired comparisons"]
authors: ["Matthew DiGiuseppe", "Michael E Flynn"]
year: 2025
doi: 10.31235/osf.io/39ajg_v2
bibtex_key: DiGiuseppe2025-es
topics: [llm-assisted-content-analysis, survey-measurement-validity]
citation_count: 1
open_access: false
source_url: https://doi.org/10.31235/osf.io/39ajg_v2
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/DiGiuseppe2025-es.mp3
pdf_available: true
discovery_date: 2025-01-15T00:00:00Z
---

# Scaling open-ended survey responses using LLM-paired comparisons

> DiGiuseppe, M., & Flynn, M. E. (2025). Scaling open-ended survey responses using LLM-paired comparisons. *SocArXiv*. https://doi.org/10.31235/osf.io/39ajg_v2
>
> [View paper](https://doi.org/10.31235/osf.io/39ajg_v2)

## Summary

This paper proposes a method for placing open-ended survey responses on a continuous latent dimension by having large language models make zero-shot pairwise comparisons between pairs of responses, then fitting a Bayesian Bradley-Terry (BT) model to recover a latent score for each respondent. The authors argue that forcing LLMs to pick which of two responses is "more knowledgeable" (or declare a tie), rather than assigning an absolute 0–10 rating, reduces anchoring bias, washes out biases that do not change rank order, and yields scores that are more consistent across models (p. 2). They demonstrate the approach on an open-ended question about how interest rates are determined in the US economy, comparing six LLMs of varying size and validating against near-expert human raters.

## Key Contributions

- Introduces and validates a zero-shot LLM pairwise-comparison (PWC) framework combined with a Bayesian Bradley-Terry model to scale open-ended responses on a continuous latent dimension (p. 4).
- Extends prior LLM pairwise-comparison work (e.g., in sentiment analysis) to open-ended survey responses, using zero-shot prompting validated against a close-to-expert benchmark (p. 5).
- Shows that BT models can be estimated as multimembership mixed-effects logistic regressions in standard software (Stan/brms), without customized BT packages, and provides reproducible code (p. 12).
- Demonstrates how latent-variable uncertainty can be propagated into downstream analyses by sampling from the posterior distribution (p. 10).

## Methods

- Survey data came from a Prolific quota sample (N≈1,400, collected 6 August 2024, quotas on age, gender, partisanship) asking an open-ended question about why interest rates rise or fall (p. 12).
- Each response was randomly paired with 20 others without replacement, yielding roughly 28,000 comparisons across ~1,400 responses (p. 13).
- Six LLMs of varying size — GPT-4o, GPT-4o mini, Llama 3.1 405B, Gemma 3 27B, Gemma 3 4B, Llama 3.1 8B — were prompted zero-shot to choose the more knowledgeable statement or declare a tie (p. 12).
- A Bayesian Bradley-Terry model was fitted as a multimembership mixed-effects logistic regression with varying intercepts per respondent, using Stan and brms (p. 15).
- A human benchmark was built by recontacting 20 top-rated respondents to perform 300 pairwise comparisons, assessed against LLM judgments via F1 scores.
- A hidden HTML instruction asking respondents to mention Alan Greenspan was used to detect AI-generated answers (p. 26).

## Findings

- LLMs produced relatively few ties and high transitivity scores (roughly 95.95 to 99.06), indicating internally consistent judgments.
- The frontier models and mid-sized Gemma 3 27B exceeded an F1 of 0.8 against human raters, while smaller models lagged (p. 17).
- BT estimates aligned with closed-ended measures: respondents with more accurate self-reported and factual knowledge of the Federal Reserve scored higher.
- Correlations among BT estimates across LLMs all exceeded 0.87, and exceeded 0.95 for the two largest models (p. 19).
- Zero-shot 0–10 ratings were less consistent across models than BT estimates (e.g., 0.85 vs. 0.95 between the two largest models), and several models used only a fraction of the scale (p. 22).
- In a downstream regression predicting support for central bank independence, BT coefficients were about 75% the size of rating coefficients with wider confidence intervals, reflecting the incorporated measurement uncertainty (p. 24).
- The hidden-instruction test found that 5 of 20 top respondents had used AI to answer the open-ended question (p. 26).

## Limitations

- Researchers must phrase a question that actually reveals the latent dimension; some concepts are better probed by discrete factual items.
- Some concepts are harder to identify than others — an additional "uncertainty" illustration showed less cross-model agreement, though still more consistent than numeric ratings.
- Accuracy and stability depend on model integrity and training data, which may drift over time.
- The study uses a non-probability Prolific quota sample and covers only one or two domains, limiting generalizability.
- Respondents may use LLMs to complete open-ended items, threatening data authenticity (the authors detected and removed such cases).
- Prolific participation/response rates were not reported.

## Connections

This paper sits at the intersection of LLM-assisted content analysis and survey-measurement validity, sharing with [[Le-Mens2025-qz]] a concern for scaling text on latent dimensions and with much of the LLM-annotation literature (e.g., [[Gilardi2026-hw]], [[Alizadeh2026-es]]) the broader question of whether LLMs can substitute for human expert coders. Its emphasis on propagating measurement uncertainty and validating against human benchmarks connects to work probing the reliability and validity of LLM-based measurement such as [[Fattorini2026-bo]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/DiGiuseppe2025-es.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
