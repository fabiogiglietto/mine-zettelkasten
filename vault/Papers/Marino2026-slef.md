---
title: "Measuring partisan community dynamics: a longitudinal analysis of affective engagement in pro-Bolsonaro Facebook networks"
aliases: ["Measuring partisan community dynamics: a longitudinal analysis of affective engagement in pro-Bolsonaro Facebook networks"]
authors: ["Giada Marino", "Bruna Paroni", "Fabio Giglietto"]
year: 2026
doi: 10.1080/1369118x.2026.2696929
bibtex_key: Marino2026-slef
kind: team
submitted_by: "GiadaM. / Uniurb"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1783526195619319
topics: [political-polarization-partisanship, cross-national-election-studies]
citation_count: 0
open_access: false
source_url: https://doi.org/10.1080/1369118x.2026.2696929
podcast_url: 
pdf_available: true
discovery_date: 2026-07-09T12:08:33.180985Z
---

# Measuring partisan community dynamics: a longitudinal analysis of affective engagement in pro-Bolsonaro Facebook networks

> Marino, G., Paroni, B., & Giglietto, F. (2026). Measuring partisan community dynamics: a longitudinal analysis of affective engagement in pro-Bolsonaro Facebook networks. *Information, Communication & Society*. https://doi.org/10.1080/1369118x.2026.2696929
>
> [View paper](https://doi.org/10.1080/1369118x.2026.2696929)

## Summary

This paper presents a three-year longitudinal study (2021–2023) of affective engagement in a hyperpartisan pro-Bolsonaro Facebook network of 53 groups and 4 pages, analyzing over 12 million posts (PDF p. 2). The authors challenge the dominant conception of hyperpartisan communities as impermeable, stable echo chambers by testing whether engagement patterns persist or shift across major political events. Combining LLM-based political actor classification, two custom behavioral indices, time-series volatility detection, and multinomial regression, they find that engagement was surprisingly unstable, with a pronounced inflection in 2023 around Lula's inauguration and the January coup attempt — marked by declining emotional intensity, more internal debate, and weakening opposition (PDF p. 2). Their central argument is that affective engagement is jointly structured by *which* political actor is mentioned and *when*, rather than by fixed ideological positions (PDF p. 14).

## Key Contributions

- Offers what the authors describe as the first systematic long-term longitudinal analysis of affective engagement in pro-Bolsonaro Facebook communities (PDF p. 14).
- Introduces two replicable behavioral indices: the Emotional Polarization Index (love vs. angry reactions) and the Engagement Balance Index (shares vs. comments) (PDF p. 7).
- Demonstrates a replicable analytical pipeline combining fine-tuned LLM-based political actor classification with longitudinal volatility tracking, adaptable across languages and contexts (PDF p. 16).
- Enriches echo-chamber and affective polarization theory by showing hyperpartisan communities can display fracturing, adaptation, and responsiveness during prolonged crisis cycles (PDF p. 15).
- Addresses the under-studied Global South / Brazilian case in digital political polarization research (PDF p. 2).

## Methods

- Collected all Facebook posts from a pro-Bolsonaro network of 53 groups and 4 pages over January 2021–December 2023 via CrowdTangle, totaling 12,156,409 posts; the network was identified through the VeraAI Alerts monitoring workflow (PDF p. 7).
- Constructed two post-level indices (EPI and EBI), validated via sensitivity analyses showing high correlations (r > 0.89) across alternative formulations (PDF p. 7).
- Applied a 30-day rolling-window volatility detection algorithm, flagging days exceeding the 95th percentile of rolling standard deviation; this yielded 96 volatile days grouped into seven contiguous instability periods, on which subsequent analysis focused (N = 1,161,126 posts) (PDF p. 8).
- Fine-tuned OpenAI's GPT-4o (gpt-4o-2024-08-06) on 2,245 manually coded posts to classify six political actor categories in Brazilian Portuguese; the "Other" category was dropped for weak performance (PDF p. 9).
- Estimated two sets of multinomial logistic regressions (one per time frame) predicting tertile-based emotional and engagement categories from binary actor indicators, controlling for interaction volume (PDF p. 10).

## Findings

- The EPI exhibited extreme boundary clustering, with 94.3% of valid observations at the theoretical extremes (±1), indicating posts rarely drew mixed emotional responses (PDF p. 7).
- 15.6% of volatile days (15 of 96) occurred within 15 days of the January 2023 coup attempt, while three other major political events showed no volatile days in their windows (PDF p. 9).
- The fine-tuned GPT-4o model achieved 67.7% exact-match accuracy and a 0.85 overall F1-score; Bolsonaro-related entities were most frequently mentioned (43.2% of posts) (PDF p. 9).
- Love-dominated responses to Bolsonaro content declined sharply in 2023, from β = 0.638 in early 2023 to just β = 0.220 by December 2023 (PDF p. 11).
- All 2023 time frames showed significant increases in comment-dominated argumentative responses to Bolsonaro content, contrasting with 2021's significant negative effects (PDF p. 11).
- Armed Forces references produced the most extreme temporal variability, tied to discrete events (the September 8 military parade and the coup attempt) rather than predictable partisan responses (PDF p. 12).
- Suppression of love reactions toward Lula remained strong across all time frames but steadily decreased through 2023, alongside declining angry responses — a symmetrical pattern the authors link to possible pro-Lula intervention after the coup attempt (PDF p. 13).
- Preliminary qualitative analysis revealed incursions of pro-Lula users posting oppositional content within pro-Bolsonaro groups, suggesting boundaries became contested territories rather than protected enclaves (PDF p. 16).

## Limitations

- The analysis tracks actor mentions rather than the sentiment or ideological framing expressed toward them, leaving interpretive ambiguity the authors plan to address with content analysis (PDF p. 15).
- GPT-4o may not fully capture culturally specific, politically coded language, rare in-group terminology, or implicit references, only partially mitigated by domain-specific fine-tuning (PDF p. 16).
- The 67.71% exact-match accuracy reflects the stricter demands of multi-label classification rather than poor single-category performance (PDF p. 16).
- The training corpus was coded by a single annotator; multi-coder validation is recommended for future work (PDF p. 16).
- The authors cannot establish definitive causal mechanisms, and methodological, contextual, and temporal differences from prior work caution against direct comparison of effect magnitudes (PDF p. 15).
- Collinearity between actor categories (especially Bolsonaro and Lula) was tested and found not to substantively affect results, but acknowledged as a potential concern (PDF p. 16).

## Connections

This paper extends echo-chamber and affective-polarization debates with a longitudinal, Global South case, and connects to work on the VeraAI/coordinated-behavior detection tradition from the same research group, including [[Giglietto2019-882f1900]] and [[Giglietto2017-4375de2f]]. Its challenge to static echo-chamber assumptions speaks to cross-cutting-exposure and platform-intervention research such as [[Guess2023-ai]], [[Bail2018-fk]], and [[Gonzalez-Bailon2023-uy]], while its focus on Facebook reaction affordances relates to [[Bakshy2015-rn]]. Among Brazilian-context studies in the topic set, [[Inacio-da-Silva2026-zf]] and [[Mota2026-sl59]] are the most directly adjacent.
