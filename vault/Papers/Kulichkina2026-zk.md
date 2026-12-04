---
title: "Connective action and digital repression during China’s COVID-19 protests: a computational analysis of multilingual coordinated activity on Twitter"
aliases: ["Connective action and digital repression during China’s COVID-19 protests: a computational analysis of multilingual coordinated activity on Twitter"]
authors: ["Aytalina Kulichkina", "Paul Balluff", "Nicola Righetti", "Annie Waldherr"]
year: 2026
doi: 10.1140/epjds/s13688-026-00637-2
bibtex_key: Kulichkina2026-zk
topics: [coordinated-inauthentic-behavior, cross-national-election-studies]
citation_count: 0
open_access: false
source_url: https://doi.org/10.1140/epjds/s13688-026-00637-2
podcast_url: 
pdf_available: true
discovery_date: 2026-03-14T09:23:35.278524Z
---

# Connective action and digital repression during China’s COVID-19 protests: a computational analysis of multilingual coordinated activity on Twitter

> Kulichkina, A., Balluff, P., Righetti, N., & Waldherr, A. (2026). Connective action and digital repression during China’s COVID-19 protests: a computational analysis of multilingual coordinated activity on Twitter. *EPJ Data Science*, 1–25. https://doi.org/10.1140/epjds/s13688-026-00637-2
>
> [View paper](https://doi.org/10.1140/epjds/s13688-026-00637-2)

## Summary

This paper studies coordinated communication on Twitter during the late-November 2022 COVID-19 protests in the People's Republic of China (the "white paper" movement), when citizens used VPNs to evade domestic censorship while opponents flooded the platform with counter-narratives. Combining a coordination-detection algorithm with multilingual topic modeling, the authors identify 13,557 accounts involved in 739,819 coordinated sharing instances and categorize what they amplified across simplified Chinese, traditional Chinese, and English (PDF p. 1). Drawing on Toepfl's theory of authoritarian publics and Earl et al.'s digital repression typology, they classify protest-supporting content as leadership-critical, policy-critical, or descriptive, and repression-supporting content as government propaganda, distracting information, or demoralizing content. Their central argument is that coordination is not inherently malicious — it serves both protesters seeking amplification and repressors seeking to suppress dissent — and that while protest amplification was most efficient in simplified Chinese, digital repression chiefly targeted global English-speaking audiences (PDF p. 2).

## Key Contributions

- Extends the digital repression typology by identifying **demoralizing content** as a distinct, new form of covert information channeling aimed at delegitimizing protests and deterring user engagement, operating alongside (not replacing) existing tactics (PDF p. 17).
- Introduces a methodological framework combining coordinated behavior detection with topic modeling to classify protest- and repression-related content across languages.
- Integrates the theory of authoritarian publics with the concept of digital repression to analyze online protest–repression dynamics.
- Demonstrates that digital repression can transcend borders on global platforms, targeting international English-speaking audiences to reduce foreign support (PDF p. 17).
- Disentangles coordination from the analytical lens of inauthentic behavior, treating it as a neutral amplification mechanism available to both sides (PDF p. 6).

## Methods

The authors collected over 12.4 million protest-related tweets using Twitter API v2 and the academictwitteR package, applying 61 keyword terms across the three languages from November 25 to December 19, 2022 (PDF p. 7). Coordination was operationalized as repetitive co-retweeting: tweets co-retweeted at least twice within a 120-second window, detected with the CooRTweet package using a minimum repetition of 2 and a minimum edge weight of 3 (99.5th percentile), with detection restricted to the active protest period (Nov 25–Dec 7) (PDF p. 8). A Computational Grounded Theory approach integrated BERTopic topic modeling (via a multilingual Sentence-BERT embedding model) with iterative qualitative interpretation; the model clustered 30,886 unique coordinated tweets into 161 topics, which two language-proficient authors independently tagged (PDF p. 8). Topic categorization was validated on a 5% random sample (weighted macro F1 = 0.81), communities were detected with the Louvain algorithm, and languages were distinguished via a dictionary-based classification separating simplified from traditional Chinese (PDF p. 9).

## Findings

- Nine percent of the tweets captured during the protests were retweets amplified by coordinated accounts, with simplified Chinese the most coordinated language, followed by English (PDF p. 10).
- Policy-critical tweets formed the largest category, reflecting coordinated efforts to amplify dissatisfaction with COVID-19 policies; leadership-critical tweets surged during the countrywide protests around November 26–28 (PDF p. 11).
- Accounts posting demoralizing content and distracting information were significantly younger than those associated with other topic categories (PDF p. 12).
- A chi-square test confirmed demoralizing content was strongly overrepresented in English and underrepresented in Chinese, while descriptive content was overrepresented in simplified Chinese (PDF p. 14).
- The ten largest communities accounted for about 85.4% of all co-retweets, each centered on a single language and a single goal — supporting protests or promoting repression (PDF p. 15).
- Distracting information had the shortest retweet delays (new content promoted instantly), while demoralizing content reactivated older material during protest peaks, a pattern that diverges from typical commercial spam dynamics and hints at strategic, demand-driven use (PDF p. 13).
- Government propaganda was the least frequent category and appeared primarily in simplified Chinese, suggesting an effort to shape opinion within the PRC (PDF p. 14).

## Limitations

- The sample lacks deleted tweets, particularly those removed during the first three days of protests, and may miss self-censored content (PDF p. 18).
- The analysis is limited to a single platform, representing only one segment of a fragmented communication ecology (PDF p. 18).
- Data collection relied on a comprehensive but not exhaustive keyword list, potentially excluding protest-related tweets, especially image- or video-heavy ones (PDF p. 18).
- The operationalization focused only on co-retweeting, potentially overlooking other coordination forms such as URL sharing, hashtag co-use, or coordinated replies (PDF p. 19).
- The study makes no definitive claims about the identities of entities organizing protest or repression, speaking to effects rather than attribution (PDF p. 19).
- The analysis focuses on tweet- and retweet-level coordination rather than systematic account-level profiling of coordinated actors (PDF p. 19).

## Connections

This work sits alongside other recent efforts to detect and characterize coordinated behavior on platforms, particularly those treating coordination as a methodological problem solvable via temporal/behavioral signatures — see [[Luceri2025-tr]], [[Minici2024-tf]], and [[Mannocci2025-ig]]. Its focus on state-aligned and protest-aligned coordination in an authoritarian setting connects it to studies of geopolitically motivated influence operations such as [[Kuznetsova2025-nu]] and [[Zhao2025-ny]], while its concern with multilingual and protest-context coordination resonates with [[Graham2025-gp]] and [[Pante2025-pq]].
