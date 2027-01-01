---
title: "Facts or Feelings? Leveraging Emotionality as a Fact-Checking Strategy on Social Media in the United States"
aliases: ["Facts or Feelings? Leveraging Emotionality as a Fact-Checking Strategy on Social Media in the United States"]
authors: ["Haoning Xue", "Jingwen Zhang", "Xinzhi Zhang"]
year: 2025
doi: 10.1177/20563051251318172
bibtex_key: Xue2025-bp
topics: [information-disorder, audience-engagement]
citation_count: 4
open_access: false
source_url: https://doi.org/10.1177/20563051251318172
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Xue2025-bp.mp3
pdf_available: true
discovery_date: 2026-12-04T01:50:45.563943Z
---

# Facts or Feelings? Leveraging Emotionality as a Fact-Checking Strategy on Social Media in the United States

> Xue, H., Zhang, J., & Zhang, X. (2025). Facts or Feelings? Leveraging Emotionality as a Fact-Checking Strategy on Social Media in the United States. *Social Media + Society*, *11*, 20563051251318172. https://doi.org/10.1177/20563051251318172
>
> [View paper](https://doi.org/10.1177/20563051251318172)

## Summary

This study investigates how emotional language—"emotionality"—is used in fact-checking posts on social media and what effects it has on audience engagement and public sentiment toward the entities being fact-checked. Drawing on emotional contagion theory, affective processing, and the negativity-bias literature, the authors analyze 49,270 fact-checking posts and 525,604 comments from 10 U.S. IFCN-verified fact-checking organizations on Facebook between 2017 and 2022. They find that emotionality boosts engagement but is negatively associated with public sentiment toward fact-checked targets—even when the checked claims are verified as true. The paper frames this as a tension between an engagement-driven "emotional turn" in journalism and the core objective of fact-checking, warning that emotionality may increase visibility at the cost of effectiveness through a spillover effect (p. 1).

## Key Contributions

- Assembles a large fact-checking dataset combining posts and comments across five years and 10 organizations.
- Introduces entity-targeted sentiment analysis to measure public sentiment toward specific fact-checked targets rather than overall comment tone.
- Documents an "emotional turn" and a negativity bias in fact-checking language, extending journalism theory into the fact-checking context.
- Reveals an unintended spillover effect: emotionality lowers sentiment even toward truthful claims, carrying implications for both practice and policy.

## Methods

The authors collected fact-checking posts via CrowdTangle for 10 U.S. IFCN-verified organizations on Facebook, filtering by URL keywords to identify fact-checking content from October 2017 to October 2022 (p. 4). Up to the top 25 most relevant comments per post were scraped with Facepager, yielding 525,604 comments (p. 6). Emotionality was operationalized as sentiment magnitude (0 to positive infinity, regardless of valence) computed via the Google Cloud Natural Language API. Fact-checking labels and topic hashtags were scraped with Beautiful Soup and annotated by two trained research assistants with acceptable intercoder reliability (p. 6). Public sentiment toward targets was measured with entity-targeted sentiment analysis, defining targets as entities appearing in both posts and their comments (p. 7). Negative binomial regression modeled engagement, while linear regression models tested sentiment and emotionality–veracity relations, controlling for post length, posting time, and follower count (p. 8).

## Findings

- Emotionality in fact-checking posts rose roughly 13.5% over the study period, with spikes around elections and the COVID-19 outbreak (p. 8).
- Editorial fact-checkers used higher emotionality than independent fact-checkers (p. 9).
- Emotionality was positively associated with overall engagement and with nearly all nine individual engagement metrics (p. 9).
- Emotionality was negatively associated with public sentiment toward fact-checked targets across models (p. 9).
- Fact-checked false information carried more emotionality than true, mixture, or unknown information, reflecting a negativity bias (p. 9).
- The negative sentiment association held for both true and false information; emotionality was positively associated with sentiment only for information labeled unknown (p. 9).

## Limitations

- Engagement is captured only through Facebook reception-oriented metrics, omitting production-oriented engagement.
- Entity-targeted sentiment scores do not fully capture attitudinal nuance or contextual meaning in comments.
- The data distribution is imbalanced, with findings driven largely by independent organizations such as Snopes.com and by skewed veracity-label counts.
- The study is observational and correlational, not causal; experiments are needed to establish causal effects.

## Connections

This paper speaks to work on how fact-checking and corrections operate and sometimes backfire on social media, such as [[DeVerna2025-dl]] and the correction-focused strands of [[van-der-Linden2026-jt]] and [[Lewandowsky2026-ob]]. Its use of automated sentiment and entity-level annotation also connects it to computational content-analysis efforts under the information-disorder topic. The emphasis on emotional and negativity-driven amplification resonates with research on affect and virality in disinformation spread.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Xue2025-bp.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-when-fact-checkers-lean-into-feelings/id1866587707?i=1000806623550)
