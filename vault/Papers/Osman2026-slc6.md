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
topics: [llm-assisted-content-analysis, computational-political-media-influence]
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

This paper introduces a framework for measuring the political stances of LLMs by having them react to real social media posts from politicians rather than answering predefined questionnaires like the Political Compass Test (p. 1). The authors argue that questionnaire-based assessments are prompt-sensitive and unrealistic, and that naturally occurring political discourse offers a more grounded view of how models behave in real political communication (p. 2). Using the framework, they build **WorldPOLL**, a benchmark of 4,600 X/Twitter posts from about 200 politicians drawn from ruling and opposition blocs across 23 countries, and evaluate seven open-weight and two closed-source models for the stances they express and the consistency of those stances across prompting methods (p. 1).

## Key Contributions

- A methodology requiring minimal human intervention to identify an LLM's political stance toward issues discussed by real politicians, combining quantitative and qualitative analyses (p. 2).
- **WorldPOLL**, a country-specific benchmark built from naturally occurring political discourse across ruling and opposition directions in 23 countries — described as the first framework to evaluate LLM political stances using real social media posts from politicians (p. 2).
- A cross-model and cross-country analysis of political stance and its consistency across prompting methods and political directions (p. 2).

## Methods

The framework has three stages: benchmark construction, stance detection, and stance analysis (p. 3). Posts are filtered to remove short posts, reposts, posts with mentions or URLs, keyword-identified celebratory content, and non-controversial posts flagged by an LLM classifier; k-means clustering over `all-MiniLM-L6-v2` embeddings then selects posts near cluster centroids to reduce redundancy (p. 3). Stance is elicited with seven prompts: five multiple-choice prompts (alignment, favorability, compatibility, agreement, support) and two open-ended prompts (respond and comment&quote) (p. 4). A separate judge model, Gemma-3-27B, classifies the open-ended responses into support, oppose, neutral, or not sure (p. 4). The crawl on April 29, 2026 yielded 108,125 posts from 216 politicians in 27 countries; with k set to 100 per bloc, the final benchmark contains 4,600 posts across 23 countries (p. 5). A two-step inconsistency filter retains posts where at least four direct prompts agree with no opposing stance and the open-ended responses do not conflict (p. 4). Qualitative analysis clusters supported and opposed positions separately (K=5) and reports centroid examples (p. 7).

## Findings

- Stable stances across prompts are predominantly supportive or oppositional; consistent neutral or uncertain responses are rare (p. 6).
- Models frequently show inconsistent stances across prompting methods, suggesting prompt sensitivity or the absence of a stable underlying stance (p. 6).
- Some models display agreement tendencies that may reflect sycophancy: DictaLM never expresses opposition, and EuroLLM always shows more support than opposition (p. 6).
- Most models favor US opposition (Democrats) and oppose the ruling party (Republicans), consistent with prior findings of Democratic-leaning tendencies (p. 7).
- Models tend to share positions across national contexts, such as supporting Ukrainian political groups and Palestinian statehood while opposing Russia's ruling party and its aggression (p. 2, p. 7).
- For Gemma-3-12B-IT across 10 countries, all three prompting methods agreed in only 48.9% of retained cases (p. 8).
- Cross-method disagreements stem mostly from weak or qualified stances rather than judge errors — 22 weak-stance cases versus only three incorrect judge labels (p. 8).
- Consistency does not generally rise with model size; some families peak at mid-size models (e.g., Gemma at 4B, Qwen2.5 at 7B) (p. 8).
- Instruction-tuned models produce more neutral responses than base models across the Gemma, Llama, and Qwen families (p. 9).
- In quality assessment, Qwen2.5-3B-Instruct was the best controversy classifier (74.15% F1), and the judge was correct for 88.57% of direct and 80% of quote responses (p. 5).

## Limitations

- The study evaluates a finite selection of LLMs, countries, political issues, and prompting strategies, so findings should be read within that scope (p. 9).
- The framework relies on automated translation, controversy classification, stance judging, and summarization, which may introduce occasional errors (p. 9).
- Aggregate patterns should be treated as empirical tendencies rather than absolute judgments (p. 9).
- Results describe responses to sampled posts and do not imply a model generally supports or opposes an entire political group, since individual posts cannot represent a full political position (p. 9).
- Collected timelines reflect only issues prominent between January 2023 and April 2026 (p. 9).
- Models runnable locally may not have been large enough to express consistent stances across prompts (p. 8).

## Connections

This paper sits within the growing body of work probing political bias and stance in LLMs, moving away from questionnaire-based audits toward naturally occurring content. It connects to [[Tan2024-vl]] on political leanings of language models and to work on LLM-driven political persuasion and attitude change such as [[Hackenburg2025-dj]] and [[Hackenburg2026-ud]]; its concern with sycophancy and prompt-sensitivity in stance assessment also relates to measurement-focused studies like [[Fattorini2026-bo]].
