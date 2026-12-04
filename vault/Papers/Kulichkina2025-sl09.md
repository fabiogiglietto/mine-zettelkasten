---
title: "Protest and repression on social media: Pro-Navalny and pro-government mobilization dynamics and coordination patterns on Russian Twitter"
aliases: ["Protest and repression on social media: Pro-Navalny and pro-government mobilization dynamics and coordination patterns on Russian Twitter"]
authors: ["Aytalina Kulichkina", "Nicola Righetti", "Annie Waldherr"]
year: 2025
doi: 10.1177/14614448241254126
bibtex_key: Kulichkina2025-sl09
kind: team
submitted_by: "Nicola Righetti"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1783507489409529
topics: [coordinated-inauthentic-behavior, political-polarization-partisanship]
citation_count: 8
open_access: false
source_url: https://doi.org/10.1177/14614448241254126
podcast_url: 
pdf_available: true
discovery_date: 2026-07-08T13:08:04.166497Z
---

# Protest and repression on social media: Pro-Navalny and pro-government mobilization dynamics and coordination patterns on Russian Twitter

> Kulichkina, A., Righetti, N., & Waldherr, A. (2025). Protest and repression on social media: Pro-Navalny and pro-government mobilization dynamics and coordination patterns on Russian Twitter. *New Media & Society*. https://doi.org/10.1177/14614448241254126
>
> [View paper](https://doi.org/10.1177/14614448241254126)

## Summary

This paper studies the 2021 pro-Navalny protests in Russia as they played out on Twitter, treating the platform as a site of both protest mobilization and government suppression. Using Bennett and Segerberg's connective action framework — extended here to encompass "connective counteraction" by regime supporters — the authors combine time series analysis (VAR, Granger causality, impulse response functions) with co-retweeting network analysis to characterize the two camps' dynamics and coordination. They find pro-Navalny accounts dramatically outpaced pro-government accounts in volume and coordinated within more synchronized, centralized (star-shaped) networks around opposition leaders, while pro-government accounts used preemptive tactics and coordinated in more clustered, modular networks suggestive of multiple teams. Both camps' activity fell sharply after the February protests, likely a consequence of external repression including Twitter throttling and mass arrests (PDF p. 1).

## Key Contributions

- Extends Bennett and Segerberg's connective action framework to simultaneously analyze protest *and* counteractive (repressive) networks in an authoritarian setting (PDF p. 2).
- Proposes three distinct analytical dimensions of coordinated networks — synchronization, centralization, and modularity — as indicators of mobilization strategy and organizational logic (PDF p. 4).
- Combines time series methods (VAR, Granger causality, IRF) with co-retweeting network analysis within a single framework to study protest-repression dynamics (PDF p. 2).
- Develops an R application for detecting coordinated networks from digital traces — later released as the CooRTweet package — usable for platform auditing and disinformation research beyond authoritarian contexts (PDF p. 18).

## Methods

The authors collected Russian-language tweets with protest-related hashtags via the Twitter API v2 for Academic Research, published 1 January–18 December 2021, identifying relevant hashtags by daily monitoring of Russian trending topics from Navalny's arrest onward (PDF p. 6). Hashtags were classified as pro-Navalny or pro-government by framing, yielding 729,246 pro-Navalny and 41,642 pro-government tweets (PDF p. 7). For RQ1, changepoint analysis segmented the series into nine phases, after which VAR models and wild-bootstrapped Granger causality tests (with stationarity enforced via differencing) were fit, and IRF analysis gauged the direction and strength of causal relationships (PDF p. 7). For RQ2, an R application identified coordinated accounts through co-retweeting across 15 time intervals (1 second to 1 hour) and up to ten co-retweets, measuring synchronization, degree-based centralization, and Louvain modularity (PDF p. 8).

## Findings

- Pro-Navalny accounts were 17.5 times more active in tweet volume than pro-government accounts across the movement (PDF p. 8).
- The pro-government camp sustained high *preemptive* tweeting before protest days — including the 14 February courtyard protests — during lulls in pro-Navalny activity, with top posts encouraging or threatening via messages to riot police (PDF p. 9).
- Granger tests showed pro-Navalny tweets preceded pro-government tweets during the 21 April protests (and likely 23 January), while pro-government tweets preceded pro-Navalny counteraction during 14 February (PDF p. 10).
- IRF analysis found a 1% rise in pro-Navalny tweets produced a 0.88% rise in pro-government tweets after one hour during the 23 January protests (PDF p. 11).
- Pro-Navalny networks were more synchronized, faster, and more centralized (star-shaped around figures like @teamnavalny), whereas pro-government networks were less centralized but more modular (PDF p. 12).
- Pro-government coordinated networks organized into more distinct communities, consistent with multiple teams co-retweeting, with signs of deliberately delayed co-retweeting (PDF p. 12).
- Activity in both camps declined after the February protests and stayed low before 21 April despite its nationwide scale, plausibly due to arrests and Twitter throttling from March to May (PDF pp. 9–10).

## Limitations

- Sampled data omit deleted tweets; roughly 18.7% of pro-Navalny and 22.56% of pro-government tweets were unavailable two years later due to deletions, suspensions, protected accounts, and self-censorship (PDF p. 17).
- Minor hashtag overlap (under 1%) existed between the two datasets, and some potentially irrelevant or contradictory tweets were retained (PDF p. 17).
- Twitter does not reflect the general population, so findings cannot be generalized beyond the platform (PDF p. 17).

## Connections

This paper sits at the intersection of coordinated-behavior detection and polarized protest/countermovement dynamics; it is methodologically continuous with other co-retweeting and coordinated-network detection work such as [[Giglietto2020-9d8acdd7]], [[Giglietto2019-882f1900]], [[Keller2019-nk]], and [[Nizzoli2020-cf]], whose astroturfing-team findings it echoes. Its focus on Russian digital repression and opposition mobilization connects to [[Kulichkina2026-zk]] and [[Kuznetsova2025-nu]], while its application of coordination concepts to opposing political camps relates to polarization research such as [[Osmundsen2021-et]] and [[Iyengar2019-jj]].
