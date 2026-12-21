---
title: "Political Astroturfing on Twitter: How to Coordinate a Disinformation Campaign"
aliases: ["Political Astroturfing on Twitter: How to Coordinate a Disinformation Campaign"]
authors: ["Franziska Keller", "David Schoch", "Sebastian Stier", "JungHwan Yang"]
year: 2019
doi: 10.31235/osf.io/a5gk6
bibtex_key: Keller2019-nk
topics: [coordinated-inauthentic-behavior, information-disorder-and-disinformation-narratives]
citation_count: 7
open_access: false
source_url: https://doi.org/10.31235/osf.io/a5gk6
podcast_url: 
pdf_available: true
discovery_date: 2026-09-26T15:33:05.807293Z
---

# Political Astroturfing on Twitter: How to Coordinate a Disinformation Campaign

> Keller, F., Schoch, D., Stier, S., & Yang, J. (2019). Political Astroturfing on Twitter: How to Coordinate a Disinformation Campaign. *Political Communication*, 1–25. https://doi.org/10.31235/osf.io/a5gk6
>
> [View paper](https://doi.org/10.31235/osf.io/a5gk6)

## Summary

This paper studies *political astroturfing* — centrally coordinated disinformation campaigns whose participants masquerade as ordinary, independent citizens — using the 2012 South Korean presidential election as a rare case backed by ground-truth data. Court proceedings against the National Intelligence Service (NIS) exposed a list of 1,008 Twitter accounts operated by agents to support conservative candidate Geun-hye Park. The authors argue that astroturfing is a form of disinformation because it deceives audiences about the *identity and independence* of participants even when the content is factually truthful, and that the dominant research focus on automated bots is conceptually mismatched with such campaigns. Instead, they show that traces of *coordination* — not individual bot-like traits — best distinguish managed accounts, and they build a detection method that exploits these patterns. Despite substantial resources, the campaign had only modest measurable impact on Twitter discourse.

## Key Contributions

- An in-depth empirical characterization of one of the earliest confirmed coordinated online disinformation campaigns, anchored by offline ground-truth data linking specific accounts to the instigator.
- A theoretically grounded, relational detection method based on coordination patterns (retweet, co-tweet, and co-retweet networks), transferable because principal-agent problems make coordination traces hard to hide.
- A reframing of disinformation research away from bot detection toward group-level coordination, and a broadened concept of disinformation that includes deception about the coordinated *origin* of otherwise-truthful content.
- An empirical, multi-metric measurement of campaign influence, showing limited impact even under best-case conditions.
- A policy/data-access critique: platform deletion of implicated accounts hampers ex post research on disinformation.

## Methods

A case study of the NIS campaign, validated against 1,008 account names (716 unique) published in court proceedings as independent ground truth. The authors analyze a 10% Gardenhose stream of ~75 million Korean-language tweets (June–December 2012) from the SMAD archive, in which 702 known NIS accounts posted ~195,000 tweets. Applying principal-agent theory from economics and political science, they derive expectations about coordinated-campaign behavior and construct three message-coordination networks (retweet, co-tweet within one minute, co-retweet). An iterative threshold-based detection strategy (a 50% NIS-retweet threshold plus the largest co-tweet/co-retweet components) identifies additional suspect accounts, validated via account status, temporal activity, User ID creation timing, and content analysis (keyword frequencies, Kendall's rank correlation) against random, political-keyword, and opinion-leader baselines. Impact is assessed through followers, mentions received, and retweets received.

## Findings

- NIS accounts tweeted mainly during office hours and weekdays, dropped on weekends, and ceased abruptly after exposure on December 11, 2012 — opposite to regular users.
- Coordination was pervasive: 48% of NIS tweets were retweets (often of fellow agents), ~45,000 identical non-retweet messages were co-tweeted (over half in the same second), and co-retweeting was used by almost every agent (725 accounts).
- Network structures revealed a division of labor, with cohesive clusters and components mapping to individual agents; much campaign traffic circulated within its own network.
- The method flagged 834 additional unique suspect accounts sharing NIS temporal, account-creation, and content signatures.
- Validation was strong: <10% of suspects remained active (vs. 40% of a random sample); 96.5% of known NIS accounts were deactivated or suspended.
- NIS and suspect accounts were far more political, fixated on hardline North Korea keywords (τ≈0.61–0.66 with each other), negatively correlated with regular users and opinion leaders, and amplified right-wing pundits while ignoring popular liberal accounts.
- Despite mutually inflated follower counts (~1,800 vs. a regular mean of 431), NIS accounts received fewer mentions than ordinary users and garnered a negligible share of all retweets — ~40% of which came from within the campaign itself.
- No evidence the campaign boosted sympathetic accounts or shifted the broader agenda.

## Connections

As a foundational, ground-truth study reframing disinformation detection around coordination rather than bot-like traits, this paper is a conceptual ancestor to the broader coordinated-inauthentic-behavior literature on network-based detection, including [[Nizzoli2020-cf]], [[Luceri2025-tr]], and [[Minici2024-tf]]. Its emphasis on state-backed campaigns and the organizational dynamics of coordinated operations connects to work by [[Starbird2019-qv]] on strategic information operations, while its attention to cross-national disinformation resilience and media ecosystems relates to [[Humprecht2020-gd]] and [[Heft2021-ky]].
