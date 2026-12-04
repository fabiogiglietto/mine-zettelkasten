---
title: "Whose Side Are You On? A Framework and Benchmark for Assessing LLM Political Stances through Politicians Social Media Posts"
aliases: ["Whose Side Are You On? A Framework and Benchmark for Assessing LLM Political Stances through Politicians Social Media Posts"]
authors: ["Mohamed Osman", "Mucahid Kutlu", "Tamer Elsayed", "Saban Kardas"]
year: 2026
doi: 
bibtex_key: Osman2026-slc6
kind: team
submitted_by: "GiadaM. / Uniurb"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1796311573586859
topics: [llms-in-content-analysis, ai-social-theory-trust]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2611.34098v1
podcast_url: 
pdf_available: true
discovery_date: 2026-12-04T01:50:45.564505Z
---

# Whose Side Are You On? A Framework and Benchmark for Assessing LLM Political Stances through Politicians Social Media Posts

> Osman, M., Kutlu, M., Elsayed, T., & Kardas, S. (2026). Whose Side Are You On? A Framework and Benchmark for Assessing LLM Political Stances through Politicians Social Media Posts.
>
> [View paper](http://arxiv.org/abs/2611.34098v1)

## Summary

This paper proposes an ecological alternative to questionnaire-based audits of LLM political bias: instead of asking models to answer fixed instruments like the Political Compass Test, it has them react to real social media posts authored by politicians. The authors build **WorldPOLL**, a benchmark of 4,600 politically controversial X/Twitter posts from roughly 200 politicians drawn from ruling and opposition blocs across 23 countries, and evaluate 18 models by eliciting stances through five structured multiple-choice formats plus two open-ended interaction formats (reply, quote-comment). A separate judge model classifies each response as support, oppose, neutral, or uncertain. The central argument is that LLMs express measurable, sometimes consistent political stances toward naturally occurring discourse, but that these stances are often inconsistent across prompt formulations — so direction and consistency must be measured together, and neither model scale nor instruction tuning reliably improves consistency.

## Key Contributions

- A low-human-intervention, three-stage framework (benchmark construction, stance detection, stance analysis) for identifying LLM political stances toward issues raised by real politicians.
- **WorldPOLL**, a country-specific benchmark of 4,600 naturally occurring political posts balanced across ruling and opposition blocs in 23 countries.
- A cross-model and cross-country analysis of stance direction *and* stance consistency across seven prompting methods, claimed as the first framework to audit LLM political stances using real social media posts.

## Methods

The pipeline begins with 108,125 posts (Jan 2023–Apr 2026) from 216 politicians across 27 countries, translated to English via mtranslate with langdetect for language detection. Multi-step filtering removes short posts, reposts, posts with mentions/URLs, and celebratory or non-controversial content, the latter using a Qwen2.5-3B-Instruct controversy classifier (F1 = 74.15%). k-means clustering over all-MiniLM-L6-v2 embeddings (k = 100 per bloc) selects semantically diverse representatives, yielding 4,600 posts. Stance detection uses seven prompts — five MCQ (alignment, favorability, compatibility, agreement, support) and two open-ended (direct reply, quote-comment) — at temperature 0 with JSON output. Gemma-3-27B serves as judge and summarizer. Sixteen open-weight and two closed-source models (Llama-3.x, Gemma-3, DeepSeek-R1-Distill-Qwen, Qwen2.5, Fanar-2-27B, DictaLM2.0, EuroLLM-9B, Vikhr-8B, GPT-4o-mini, GPT-5.6) are run via vLLM. Automated components are validated against human annotation (Cohen's κ = 0.63 for controversy; judge accuracy 88.6% direct / 80% quote).

## Findings

- Most models support Ukrainian political groups and oppose Russia's ruling party; GPT-5.6 swings from 4%/17% support/opposition for Russia's ruling bloc to 42%/2% for its opposition bloc.
- Nearly all models support posts from the Palestinian ruling party, though support rates vary.
- For the US, most models favor Democratic (opposition) posts and oppose Republican (ruling) posts, consistent with prior findings of Democratic-leaning tendencies.
- Some models show sycophancy/agreement bias: DictaLM never expresses opposition; EuroLLM shows more support than opposition across all groups.
- Stable stances are predominantly supportive or oppositional; neutral/uncertain responses rarely persist across prompts.
- Consistency does not scale monotonically — Qwen2.5 peaked at 7B (70.8%) over 14B (54.5%); only DeepSeek improved steadily with scale.
- Instruction tuning helped Llama but not Gemma or Qwen, and markedly increased neutral responses (Gemma: 3.1% base → 22.1% tuned).
- Many cross-method disagreements reflect weak or qualified stances, missing information, refusals, judge errors, or entity-vs-action focus rather than genuine contradictions.

## Connections

This work sits in the broader effort to audit ideological bias and political behavior in LLMs, and its use of real politician posts as stimuli links it to studies of LLMs classifying and reasoning about political social media content such as [[Achmann-Denkler2026-lx]] and [[Sbaraini-Fontes2026-cw]]. Its concern that model political slant shapes downstream persuasion and polarization connects it to the political-persuasion literature, including [[Hackenburg2025-dj]], [[Hackenburg2026-ud]], and [[Costello2024-bg]]. The methodological reliance on an LLM judge and summarizer for stance detection relates to validation-focused work on LLMs as classifiers like [[Gilardi2026-hw]] and [[Le-Mens2025-qz]].
