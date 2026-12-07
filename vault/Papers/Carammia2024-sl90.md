---
title: "Rethinking Scale: The Efficacy of Fine-Tuned Open-Source LLMs in Large-Scale Reproducible Social Science Research"
aliases: ["Rethinking Scale: The Efficacy of Fine-Tuned Open-Source LLMs in Large-Scale Reproducible Social Science Research"]
authors: ["Marcello Carammia", "Stefano Maria Iacus", "Giuseppe Porro"]
year: 2024
doi: 
bibtex_key: Carammia2024-sl90
kind: team
submitted_by: "Nicola Righetti"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1791529563092019
topics: [computational-text-methods-llms, meta-science-of-misinformation-research]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2411.00890v1
podcast_url: 
pdf_available: true
discovery_date: 2026-10-09T07:50:03.554454Z
---

# Rethinking Scale: The Efficacy of Fine-Tuned Open-Source LLMs in Large-Scale Reproducible Social Science Research

> Carammia, M., Iacus, S. M., & Porro, G. (2024). Rethinking Scale: The Efficacy of Fine-Tuned Open-Source LLMs in Large-Scale Reproducible Social Science Research.
>
> [View paper](http://arxiv.org/abs/2411.00890v1)

## Summary

This methodological paper challenges the assumption that open-source LLMs are merely a "last resort" chosen for reproducibility at the cost of performance. The authors argue that small, fine-tuned open-source models can match or exceed the text-classification accuracy of large closed-source models such as ChatGPT-4, while offering decisive advantages in transparency, data privacy, cost, and reproducibility (p. 1). They position themselves within the computational social science debate over closed versus open foundation models, noting that only open models permit "deterministic code and data" replication because they can run locally, be fine-tuned, and be shared within the research community (p. 1). The core motivation is practical: applying commercial LLMs to Harvard's 10B Geo-Tweets archive would cost hundreds of thousands of dollars, making open-source alternatives the only feasible path (p. 2).

## Key Contributions

- Empirical demonstration that fine-tuned small open-source LLMs (e.g., LLAMA2-7B) rival or beat large proprietary models across three classification tasks of differing difficulty.
- A reusable five-step hybrid workflow combining LLM-generated labels with human *rejection*-based verification to accelerate labeled-dataset creation (p. 4).
- Evidence on the relationship between a base model's pre-training token scale and its susceptibility to effective fine-tuning (p. 9).
- A cost-effective, privacy-conscious, reproducible framework for large-scale computational social science.

## Methods

The authors fine-tuned Meta's LLAMA family (versions 2, 3, 3.1, 3.2, from 7B to 70B parameters) using Low-Rank Adaptation (LoRA) (p. 2). Their proposed workflow has five steps: data normalization, "AI-crowd" classification by one or more LLMs, human approval by rejecting wrong labels, fine-tuning a single LLM on the filtered set, and scaling to unseen documents (p. 4). The rejection-based human step is justified on cognitive grounds — error salience and negativity bias make it easier to spot wrong labels than to assign correct ones among many categories (p. 3). Performance is reported with Accuracy, Precision, Recall, Specificity, Balanced Accuracy, F1, Hamming Loss, and the Jaccard Index (p. 4). The three tasks were: 10,000 random English tweets coded into 46 Human Flourishing dimensions by four models (LLAMA-2 7B/13B/70B and ChatGPT4), verified by trained graduate students (p. 6); CAP European Parliamentary questions over 19 policy areas, comparing three ChatGPT4 prompting strategies (direct, zero-shot, iterative) against base and fine-tuned LLAMA2-7B (p. 7); and Harvard Dataverse records over 15 subject categories, comparing two fine-tuned LLAMA2-7B models (trained on 5,000 vs. 76,110 records) against base LLAMA2 7B/13B/70B on a 32,619-record test set (p. 8).

## Findings

- In the Human Flourishing tweet task, larger models performed better, fine-tuning markedly improved performance, and fine-tuning was *less* effective on base models trained on more tokens — LLAMA-2 (1.5T tokens) adapts more readily than LLAMA-3 (15T) (p. 8–9).
- For CAP, fine-tuning LLAMA2-7B raised zero-shot accuracy from about 37% to about 75%, roughly matching ChatGPT4's iterative method at 75.8% (p. 9).
- The fine-tuned LLAMA2-7B reached Macro Balanced Accuracy of ~86.5% (train) and ~86.4% (test), exceeding ChatGPT4's 83.4% (p. 9).
- On Harvard Dataverse, a fine-tuned 7B model trained on only 5,000 labels matched the 70B base model at ~84% accuracy; training on all 76,110 records raised accuracy to 94.6% (p. 9–10).
- The large fine-tuned Dataverse model predicted exactly the correct categories 90.3% of the time (p. 10).
- Zero-shot ChatGPT4 performed poorly on CAP (36.6%), reaching usable accuracy only via the expensive 20-call iterative method (p. 9).

## Limitations

- Human coders verified only a portion of the AI-classified tweets; the remainder (of the 10,000) is left for future validation (p. 7).
- Only the LLAMA family was evaluated; other open-source models such as Mistral/Mixtral, BLOOM, and Falcon were not tested (p. 2).
- Some additional category predictions in the Dataverse task could not be extensively human-checked, so their correctness remains to be verified (p. 10).
- Certain policy categories (Law and Crime, Regional issues, Banking/finance) showed low sensitivity; improving them is left to future work (p. 9).

## Connections

This paper is a methodological anchor for the use of LLMs in large-scale text annotation and classification, directly relevant to work employing open or fine-tuned models for social-science coding such as [[Le-Mens2025-qz]], [[Balluff2026-if]], and [[Rohrbach2026-rc]]. Its concern with reproducibility, cost, and the closed-versus-open model debate connects it to broader validation and transparency discussions in Pangle2026-style annotation research — though among the listed keys the clearest intellectual neighbours are those applying LLM-based classification to political and social text.
