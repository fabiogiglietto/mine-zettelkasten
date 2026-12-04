---
title: "Durably reducing conspiracy beliefs through dialogues with AI"
aliases: ["Durably reducing conspiracy beliefs through dialogues with AI"]
authors: ["Thomas H Costello", "Gordon Pennycook", "David Gertler Rand"]
year: 2024
doi: 10.31234/osf.io/xcwdn
bibtex_key: Costello2024-bg
topics: [llms-in-content-analysis, information-disorder-disinformation]
citation_count: 12
open_access: false
source_url: https://doi.org/10.31234/osf.io/xcwdn
podcast_url: 
pdf_available: true
discovery_date: 2024-09-15T00:00:00Z
---

# Durably reducing conspiracy beliefs through dialogues with AI

> Costello, T. H., Pennycook, G., & Rand, D. G. (2024). Durably reducing conspiracy beliefs through dialogues with AI. *Science*, *385*, eadq1814. https://doi.org/10.31234/osf.io/xcwdn
>
> [View paper](https://doi.org/10.31234/osf.io/xcwdn)

## Summary

This paper tests whether personalized, evidence-based dialogues with a large language model can dislodge conspiracy beliefs long thought to be impervious to counterevidence. Across two experiments with 2190 American conspiracy believers, participants articulated a conspiracy theory they endorsed and the evidence they found compelling, then engaged in a brief three-round conversation with GPT-4 Turbo prompted to persuasively refute their specific claims (or, in control, to discuss an unrelated topic). The treatment reduced belief in participants' own focal conspiracy by roughly 20%, an effect that persisted undiminished for at least two months, generalized to unrelated conspiracies, and held even among deeply committed believers (PDF p. 2). The authors argue these results challenge social-psychological accounts that cast conspiracy belief as a product of unmet psychological needs, and instead support perspectives emphasizing analytic reasoning and belief updating in response to compelling evidence (PDF p. 8).

## Key Contributions

- Empirical evidence that conspiracy beliefs, widely treated as evidence-resistant, can be durably reduced through compelling, personalized counterevidence (PDF p. 2).
- A demonstration of generative AI as a scalable, accurate tool for delivering tailored debunking information (PDF p. 8).
- A methodological paradigm embedding real-time LLM dialogues within survey experiments, enabling open-ended elicitation of belief and generation of rich textual data (PDF p. 9).
- A contribution to debates on the dual-use risks and benefits of generative AI for large-scale persuasion (PDF p. 8).

## Methods

In two experiments, 2190 American participants described a conspiracy theory they believed and its supporting evidence in their own words; GPT-4 Turbo generated a one-sentence summary that participants rated on a 0–100 belief scale (0 = definitely false, 50 = uncertain, 100 = definitely true), yielding the pretreatment measure (PDF p. 10). Participants were then randomized (60/40) into a three-round AI conversation that either argued against their conspiracy (treatment) or discussed a neutral topic such as the medical system, cats-vs-dogs, or firefighters (control), after which they re-rated belief (PDF p. 3). Study 1 included the 15-item Belief in Conspiracy Theories Inventory (BCTI) and recontacted participants at 10 days and 2 months, analyzed with mixed-effects models (fixed effects for condition and time, random intercepts for participants). Study 2 dropped the BCTI, reworded the elicitation prompt, disabled copy-paste, and replicated the design, including in a less attentive Lucid sample. Conspiracies were classified via an NLP clustering pipeline; heterogeneity was examined with generalized additive models and a causal forest. A professional fact-checker evaluated 128 AI claims across major conspiracy clusters (PDF p. 8).

## Findings

- Study 1: treatment reduced focal-conspiracy belief by 16.8 points more than control (d = 1.15), a 21.43% decrease, with 27.4% of treated participants falling below the uncertainty midpoint versus 2.4% in control (PDF p. 3).
- The reduction persisted virtually undiminished at both 10-day and 2-month follow-ups (PDF p. 3).
- Study 2 replicated the effect without the BCTI (12.3-point greater reduction, 19.41% decrease), and the effect also held in the inattentive Lucid sample (PDF p. 3).
- The treatment worked across nearly all 12 conspiracy types, including politically entrenched ones about the 2020 US election (d = 0.82) and COVID-19 (d = 0.73) (PDF p. 5).
- The effect remained significant among participants rating the conspiracy as extremely important to their worldview and those highest in general conspiratorial ideation (90th+ percentile BCTI) (PDF p. 6).
- The intervention spilled over to reduce belief in unrelated BCTI conspiracies and increased intentions to ignore or argue against conspiracy espousers (PDF p. 6–8).
- Of 128 AI claims, 99.2% were rated true, 0.8% misleading, none false; the AI did not reduce belief in genuinely true conspiracies such as MK Ultra (PDF p. 8).

## Limitations

- The sample relied on American online survey respondents participating for compensation, raising questions about generalizability to other populations and to more entrenched believers in conspiracy-related groups (PDF p. 9).
- Use of the closed-source GPT-4 Turbo complicates interpretability and replicability, and it is unknown whether other models would match its accuracy or persuasiveness (PDF p. 9).
- The causal mechanisms underlying belief change remain unformalized, since each conversation mixed rational argument and social cues (PDF p. 9).
- Several behavioral outcome items (collective action and petitions) had wording problems and were not analyzed (PDF p. 11).

## Connections

This paper sits at the intersection of debunking/correction research and the emerging literature on LLMs as persuasive agents; it is closely related to work on inoculation and conspiracy-belief interventions such as [[van-der-Linden2026-jt]] and [[Spampatti2026-kx]], and to studies of LLM persuasion and political messaging like [[Hackenburg2025-dj]]. It also speaks to broader debates on the real-world prevalence and dynamics of misinformation exposure addressed in [[Budak2024-ef]] and [[Gonzalez-Bailon2024-rq]], and to fact-checking and correction-effectiveness work represented by [[Cazzamatta2026-lo]] and [[DeVerna2025-dl]].
