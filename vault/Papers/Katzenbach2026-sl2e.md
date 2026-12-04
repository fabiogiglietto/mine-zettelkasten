---
title: "Fixing election interference, safeguarding election integrity? Developments and dynamics of election-related policies on social media platforms"
aliases: ["Fixing election interference, safeguarding election integrity? Developments and dynamics of election-related policies on social media platforms"]
authors: ["Christian Katzenbach", "Vasilisa Kuznetsova", "Elizabeth Dubois"]
year: 2026
doi: 10.1080/1369118x.2026.2686320
bibtex_key: Katzenbach2026-sl2e
kind: team
submitted_by: "Fabio Giglietto"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1782728446616189
topics: [platform-political-content-policy, platform-data-access-governance]
citation_count: 3
open_access: true
source_url: https://doi.org/10.1080/1369118x.2026.2686320
podcast_url: 
pdf_available: true
discovery_date: 2026-06-29T12:21:11.911103Z
---

# Fixing election interference, safeguarding election integrity? Developments and dynamics of election-related policies on social media platforms

> Katzenbach, C., Kuznetsova, V., & Dubois, E. (2026). Fixing election interference, safeguarding election integrity? Developments and dynamics of election-related policies on social media platforms. *Information, Communication & Society*. https://doi.org/10.1080/1369118x.2026.2686320
>
> [View paper](https://doi.org/10.1080/1369118x.2026.2686320)

## Summary

This paper traces how five major social media platforms — YouTube, Facebook, Instagram, Twitter/X, and TikTok — developed and changed their election-related policies over nearly two decades. Reading Terms of Service and Community Guidelines as the key sites where platforms articulate what is and is not allowed, the authors argue that platforms are "custodians" of public communication who are neither neutral nor stable, adapting their rules in response to public, political, and regulatory pressure while keeping business interests central (PDF p. 17). Despite their individual differences, the five platforms are shown to share a common trajectory across three phases: an early phase protecting concrete election processes and officials (2018–2020), a more political phase affirming responsibility for the integrity of civic processes (2020–2022), and a recent backlash phase of rollbacks (since 2023). The authors contextualize these shifts against both the general "turn to responsibility" in platform governance and the specific aftermaths of the 2016, 2020, and 2024 US elections (PDF p. 3, PDF p. 16).

## Key Contributions

- Provides a systematic, long-term comparative mapping of election-related policy development across five major platforms over nearly two decades.
- Identifies and characterizes three distinct phases of platform election governance, offering a periodization for future research.
- Links platform policy dynamics both to general platform governance trends and to specific election cycles, especially US elections.
- Extends existing Platform Governance Archive work beyond archiving toward understanding the dynamics of policy change.

## Methods

The study analyzes English-language Terms of Service and Community Guidelines from the five platforms, covering 2006–2024 and building a corpus of 411 policy documents drawn from the Platform Governance Archive (v1 and v2), platform websites, and the Internet Archive (PDF p. 6). To identify relevant text, the authors ran a collocation analysis using the log-likelihood ratio in RStudio, selecting *election*, *vote*, *integrity*, and *civic* as proxies (PDF p. 7). They then used the quanteda R package for a frequency-based analysis (relative frequencies per 1,000 tokens) and computed TF-IDF-based cosine similarity for election-related paragraphs per platform and quarter to measure semantic convergence (PDF p. 7). A diachronic context-window comparison (30-word window) and a thematic analysis of 71 documents with notable changes — compared with the Diffchecker tool — grounded the qualitative work (PDF p. 8). Policy shifts were contextualized against key elections and political events from the literature, explicitly without aiming to establish causality (PDF p. 8).

## Findings

- Elections did not substantially appear in platform policies until 2018–2019, when all major platforms began incorporating dedicated election-related policies (PDF p. 8).
- In the first phase (2018–2020), policies focused on concrete protection of officials and voting processes, including bans on voter suppression and violence against officials (PDF p. 11).
- In the second phase (2020–2022), platforms adopted value-laden "civic integrity" language and affirmed responsibility for democratic processes, with Twitter and YouTube roughly doubling their election policy word count in 2020 (PDF p. 13).
- In the third phase (2023–2024), Twitter/X and YouTube substantially rolled back election and misinformation policies, with YouTube in July 2023 again allowing false claims about the 2020 US election while retaining its German and Brazilian clauses (PDF p. 14).
- Facebook did not follow the rollback pattern within the data period, instead escalating enforcement toward an active "we remove" take-down posture by 2024 (PDF p. 15).
- Semantic similarity between platform policies increased over time, with Facebook–YouTube similarity rising from 0.03 in 2019 to 0.22 in 2024 (PDF p. 10).
- YouTube's ban on false election-fraud claims applied only to a limited set of countries (US, Germany, Brazil), reflecting both problem scope and geopolitical power while neglecting countries such as Myanmar and Kenya (PDF p. 14).

## Limitations

- The analysis relied on a limited keyword set (*election*, *vote*, *integrity*, *civic*), potentially missing election-related policies expressed through other terms like harassment or cybersecurity.
- Data collection was restricted to Terms of Service and Community Guidelines, excluding advertising policies that also regulate election-related communication.
- The study does not audit enforcement, which has been inconsistent, nor does it examine algorithmic ranking interventions.
- It does not aim to establish causal relationships between political events and policy changes.
- Data collection ends in 2024, so some developments following Trump's 2024 election win fall partly outside the dataset.

## Connections

This paper sits within platform governance scholarship on the "turn to responsibility," techlash, and the backlash/rollback of trust-and-safety and election-integrity measures; it connects directly to work documenting post-2020 moderation retrenchment such as [[Moran2025-qn]]. Its concern with how election-related content policy is defined and how distributional interventions shape political information links it to broader platform content-governance debates in [[Guess2023-ur]] and [[Gonzalez-Bailon2023-uy]]. Methodologically, its reliance on the Platform Governance Archive and longitudinal policy tracing resonates with other archive- and policy-oriented platform research in this register, though no other paper in the provided list maps election policy change across platforms in the same way.
