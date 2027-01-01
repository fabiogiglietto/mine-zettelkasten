---
title: "Connective action and digital repression during China’s COVID-19 protests: a computational analysis of multilingual coordinated activity on Twitter"
aliases: ["Connective action and digital repression during China’s COVID-19 protests: a computational analysis of multilingual coordinated activity on Twitter"]
authors: ["Aytalina Kulichkina", "Paul Balluff", "Nicola Righetti", "Annie Waldherr"]
year: 2026
doi: 10.1140/epjds/s13688-026-00637-2
bibtex_key: Kulichkina2026-zk
topics: [coordinated-behaviour, deceptive-influence-operations]
citation_count: 3
open_access: false
source_url: https://doi.org/10.1140/epjds/s13688-026-00637-2
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Kulichkina2026-zk.mp3
pdf_available: true
discovery_date: 2026-03-14T09:23:35.278524Z
---

# Connective action and digital repression during China’s COVID-19 protests: a computational analysis of multilingual coordinated activity on Twitter

> Kulichkina, A., Balluff, P., Righetti, N., & Waldherr, A. (2026). Connective action and digital repression during China’s COVID-19 protests: a computational analysis of multilingual coordinated activity on Twitter. *EPJ Data Science*, *15*, 1–25. https://doi.org/10.1140/epjds/s13688-026-00637-2
>
> [View paper](https://doi.org/10.1140/epjds/s13688-026-00637-2)

## Summary

This paper studies coordinated communication on Twitter during the "White Paper" COVID-19 protests that erupted across the People's Republic of China in late November 2022, when citizens used VPNs to bypass domestic censorship and voice dissent while opponents flooded the platform with counter-narratives. Rather than treating coordination as inherently malicious, the authors argue that coordinated amplification served both protesters and those seeking to suppress them. Combining a coordination-detection algorithm with topic modeling across simplified Chinese, traditional Chinese, and English, they classify content as supporting protest (leadership-critical, policy-critical, descriptive) or repression (government propaganda, distracting information, demoralizing content). Their central finding is that protest amplification was most efficiently coordinated in simplified Chinese, while digital repression predominantly targeted global English-speaking audiences (p. 2).

## Key Contributions

- Extends Earl et al.'s digital repression typology by identifying **demoralizing content** as a distinct, previously unnamed form of covert information channeling aimed at delegitimizing protests and deterring user engagement (p. 17).
- Introduces a methodological framework combining coordinated-behavior detection with topic modeling to separate protest- from repression-related content.
- Integrates Toepfl's theory of authoritarian publics with the concept of digital repression to analyze protest–repression dynamics across multiple languages.
- Demonstrates that digital repression can transcend national borders on global platforms, targeting international English-speaking audiences to reduce foreign support.
- Argues analytically for disentangling coordination from the lens of "inauthentic" behavior, showing it can be a tool for pro-democratic mobilization as well as suppression.

## Methods

- Collected over 12 million protest-related tweets using Twitter API v2 and the `academictwitteR` package, applying 61 keyword terms across simplified Chinese, traditional Chinese, and English from November 25 to December 19 (p. 7).
- Operationalized coordination as repetitive co-retweeting — tweets co-retweeted at least twice within 120 seconds — using the `CooRTweet` package with a minimum edge weight at the 99.5th percentile.
- Followed a Computational Grounded Theory approach, integrating BERTopic topic modeling with iterative qualitative interpretation (p. 8).
- The BERTopic model clustered 30,886 unique coordinated tweets into 161 topics, which two language-proficient authors independently tagged using representative and high-probability tweets (p. 8).
- Validated topic categorization on a 5% random sample; used the Louvain algorithm for community detection alongside dictionary-based language classification (p. 9).

## Findings

- Nine percent of tweets captured during the protests were retweets amplified by accounts engaged in coordinated behavior, with simplified Chinese being the most coordinated language (p. 10).
- Policy-critical tweets formed the largest category, reflecting coordinated efforts to amplify dissatisfaction with COVID-19 policies.
- A chi-square test confirmed that demoralizing content was strongly overrepresented in English and underrepresented in Chinese, while descriptive content was overrepresented in simplified Chinese (p. 14).
- The ten largest communities accounted for about 85.4% of all co-retweets, each centered on a single language and a single goal — either supporting protests or promoting repression.
- Accounts posting demoralizing and distracting content tended to be significantly younger than those associated with other categories.
- Distracting information had the shortest retweet delays, while demoralizing content reactivated older material during protest peaks, differing from typical commercial spam dynamics.
- Under favorable crisis conditions, typically silent leadership-critical publics surfaced and amplified critical discourse.

## Limitations

- The sample lacks deleted tweets — particularly those removed in the first three days — and may miss self-censored content.
- The analysis covers only a single platform, one segment of a fragmented communication ecology.
- Data collection used a comprehensive but non-exhaustive keyword list, potentially excluding image- or video-heavy protest tweets.
- Coordination was operationalized only through co-retweeting, overlooking URL sharing, hashtag co-use, or coordinated replies.
- The study makes no definitive claims about who organized protest or repression, speaking to effects rather than attribution.
- The focus is on tweet- and retweet-level coordination rather than systematic account-level profiling of coordinated actors.

## Connections

This paper sits within the coordinated-behavior research program but reframes coordination as goal-neutral, a move that speaks directly to method-focused work on detecting coordinated sharing such as [[Giglietto2020-9d8acdd7]], [[Nizzoli2020-cf]], and [[Luceri2025-tr]]. It extends the authors' related work on protest and repression dynamics in [[Kulichkina2025-sl09]] and connects to studies of authoritarian information control and state-aligned influence such as [[Kakavand2026-kt]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Kulichkina2026-zk.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-when-protesters-and-censors-both/id1866587707?i=1000808859489)
