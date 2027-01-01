---
title: "The failed migration of academic Twitter: A case study of precocious adopters"
aliases: ["The failed migration of academic Twitter: A case study of precocious adopters"]
authors: ["Xinyu Wang", "Sai Koneru", "Sarah Rajtmajer"]
year: 2024
doi: 
bibtex_key: Wang2026-ub
topics: [platforms-audiences-and-online-communities]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2406.04005v4
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Wang2026-ub.mp3
pdf_available: true
discovery_date: 2026-03-22T08:20:48.605756Z
---

# The failed migration of academic Twitter: A case study of precocious adopters

> Wang, X., Koneru, S., & Rajtmajer, S. (2024). The failed migration of academic Twitter: A case study of precocious adopters. *arXiv [cs.SI]*.
>
> [View paper](http://arxiv.org/abs/2406.04005v4)

## Summary

This paper asks why academics' attempt to leave Twitter for Mastodon, prompted by Elon Musk's 2022 acquisition, largely failed to last. It follows 7,542 self-identified academic early adopters over one year, combining longitudinal activity data, network analysis, cross-platform comparison and survival modelling. Although this was a motivated, coordinated group that built well-connected internal networks, most members reduced their Mastodon activity or returned to Twitter. The authors argue that internal connectivity was not enough. Retention was associated with interaction across diverse servers, membership of field-specific server communities and discoverable profiles, while a large existing Twitter network was associated with a higher risk of leaving. Competition from Bluesky and Threads, along with Mastodon's decentralized approach to moderation and discoverability, contributed to a fragmented and incomplete migration.

## Key Contributions

- Offers a longitudinal case study of one professional community's coordinated migration, complementing earlier general-population studies of the move from Twitter to Mastodon.
- Introduces a measure of federated interaction diversity, the Shannon entropy of a user's interactions across target servers, and shows that it predicts retention robustly across several time windows.
- Combines longitudinal, network, cross-platform and survival analysis to identify measurable predictors of sustained engagement on a decentralized platform.
- Provides evidence that field-specific servers retain migrants better than general-purpose ones, with implications for platform design and community building.
- Separates two aspects of prior Twitter use: network size is associated with attrition from Mastodon, whereas posting history is associated with retention. This suggests that accumulated social capital can be a barrier to switching platforms.

## Methods

- **Sample:** 7,542 academic Mastodon accounts across 50 disciplines, drawn from a public GitHub repository of voluntarily listed scholars and limited to those present by November 2022.
- **Mastodon data:** Weekly profile and engagement data from November 2022 to October 2023. Replies, boosts, mentions and favorites for the same window were collected retrospectively in December 2025.
- **Cross-platform matching:** 3,131 scholars were linked to Twitter accounts through self-reported handles, with profile and recent posting data gathered via the Twitter Basic API.
- **Networks:** Follower-followee and interaction networks, aggregated by academic field and by Mastodon server.
- **User categories:** One-time visitors, short-term, long-term and persistent adopters, based on quartiles of active span.
- **Discourse:** 1,497 filtered tweets and 129 Mastodon posts about migration.
- **Survival analysis:** Cox proportional hazards models with L2 penalization, in Mastodon-centric and cross-platform variants. Sensitivity checks used 14-, 30- and 60-day windows and the first 50 interactions.

## Findings

**Attrition and incomplete migration**

- Monthly active users fell from 7,505 in November 2022 to 2,398 by October 2023, with monthly attrition of 10-20%. A brief resurgence in July 2023 coincided with Twitter's posting limits and its rebrand to X.
- About 79.7% of matched scholars remained active on Twitter. Only about 7.4% were both long-term or persistent Mastodon users and inactive or locked on Twitter.
- Of 626 scholars who mentioned Mastodon in their Twitter profiles, 308 also referenced Bluesky and 69 referenced Threads, which points to diffuse exploration rather than a concentrated move.
- Public discussion of academic migration spiked in November 2022 and then fell sharply on both platforms, with engagement remaining higher on Twitter.

**Servers and network structure**

- Information Security scholars, concentrated on infosec.exchange, had about 40.9% persistent users. This was markedly higher than in comparably sized disciplines on general-purpose servers, such as Education and Communication & Media Studies.
- The follower network had a hub structure centred on mastodon.social, which hosted 21.3% of the academics. Boosts, mentions and comments supplemented cross-server follower ties.

**Predictors of leaving Mastodon**

Hazard ratios (HR) below 1 indicate lower attrition risk, and those above 1 indicate higher risk.

| Model | Predictor | HR |
|---|---|---|
| Mastodon-centric | Multidisciplinary identity | 0.59 |
| Mastodon-centric | Initial followers | 0.72 |
| Mastodon-centric | Posts | 0.74 |
| Mastodon-centric | Topic-specific server | 0.84 |
| Mastodon-centric | 30-day interaction diversity | 0.84 |
| Mastodon-centric | Discoverable profile | 0.93 |
| Mastodon-centric | High server out-degree ratio | 1.80 |
| Cross-platform | Older Twitter account | 0.88 |
| Cross-platform | More Twitter posts | 0.92 |
| Cross-platform | More Twitter followers | 1.11 |
| Cross-platform | Larger Twitter following | 1.13 |

- The Mastodon-centric model had a concordance of 0.69.

## Connections

The paper draws on push-pull-mooring accounts of platform migration, research on Mastodon and the Fediverse, and the sociology of academic communication on Twitter. The other papers under this topic were supplied only as bibtex keys, without titles or abstracts, so no specific intellectual connection could be confirmed and none is linked here.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Wang2026-ub.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-academic-twitters-exodus-why-the/id1866587707?i=1000756565108)
