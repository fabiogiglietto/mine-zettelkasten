---
title: "So Long Twitter, and Thanks for All the Tweets"
aliases: ["So Long Twitter, and Thanks for All the Tweets"]
authors: ["Marco Bastos"]
year: 2026
doi: 10.4324/9781003359524-28
bibtex_key: Bastos2026-qs
supersedes: Bastos2025-ya
topics: [platform-data-access]
citation_count: 0
open_access: false
source_url: https://doi.org/10.4324/9781003359524-28
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Bastos2026-qs.mp3
pdf_available: true
discovery_date: 2026-12-04T01:50:45.564150Z
---

# So Long Twitter, and Thanks for All the Tweets

> Bastos, M. (2026). So Long Twitter, and Thanks for All the Tweets. *The Routledge Companion to Social Media and Politics*. https://doi.org/10.4324/9781003359524-28
>
> [View paper](https://doi.org/10.4324/9781003359524-28)

## Summary

This chapter is a historical and conceptual retrospective on Twitter as a data source for social science and political communication research, covering the platform from its 2006 launch to Elon Musk's 2022 acquisition and 2023 rebranding as X. Bastos argues that it was Twitter's relatively open and transparent data-access regime — more than its user base — that made it the dominant, indeed over-represented, source of social media data in the early 21st century, giving rise to a body of work often called "Twitter studies" (p. 2). The chapter catalogues the company's suite of APIs and curated databases, documents how Musk's acquisition dismantled this generous access regime, and assesses whether research approaches built on Twitter transfer to the so-called "post-API era," considering alternatives like Bluesky, Mastodon, and the EU Digital Services Act (p. 16).

## Key Contributions

- Provides a consolidated historical account and technical typology of Twitter's APIs — REST, Search, Streaming, Academic, and Compliance — and their respective affordances and limitations for research (p. 7).
- Documents the Twitter Moderation Research Consortium (TMRC) and its influence-operation datasets as an irreplaceable resource for content-moderation and disinformation research (p. 12).
- Reconceptualizes the "Post API Age" as a "post-research-API access age," clarifying that APIs remain central to the web even as researcher access has been curtailed (p. 17).
- Assesses successor platforms (Bluesky, Mastodon) and regulatory mechanisms (DSA Article 40) as partial remedies for lost data access (p. 18).

## Methods

The paper is a historical and conceptual review rather than an empirical study (p. 1). It situates "Twitter studies" within political communication traditions — networked publics, connective action, gatewatching, and choreographies of assembly — and then catalogues and compares the technical characteristics, rate limits, and limitations of each Twitter API endpoint (p. 7). It also describes the curated TMRC databases and their influence-operation holdings (p. 12).

## Findings

- The initial 2006 Developer API offered near-unlimited access, later constrained by rate limits such as 20,000 requests per hour from whitelisted services (p. 6).
- The REST API capped access at a user's 3,200 most recent tweets, limiting research on prolific or long-standing accounts (p. 7).
- The Streaming API used persistent HTTP connections and returned matching tweets provided queries stayed under 1% of the public stream (spritzer), with higher tiers at 10% (gardenhose/decahose) and 100% (firehose) (p. 9).
- The Academic API, via API v2, uniquely allowed access to the full archive of historical tweets, enabling nearly complete datasets (p. 10).
- The Compliance API provided a rolling record of deleted, blocked, suspended, or withheld content, offering unique insight into content moderation and a tweet-deletion (decay) rate that exceeded 15% of the public stream (p. 11).
- The final TMRC dataset included 115,474 unique accounts, millions of tweets, and over a terabyte of removed media linked to 57 influence operations across many countries (p. 13).
- In February 2023, Twitter ceased free access to its v2 and v1.1 APIs, introducing paid tiers that rendered many research use cases financially prohibitive (p. 15).
- Musk's takeover was associated with increased engagement with contentious posts and growing influence of right-wing actors (p. 16).
- Bluesky revives an open-API ethos with a firehose of content, though it cannot currently be filtered by keyword, hashtag, bounding box, or username as Twitter's Streaming API could (p. 18).

## Limitations

- The Academic API's retrospective collection suffered from orphaned and deleted data, since it could only return content still present on the platform at the time of the request (p. 10).
- The Search API's indexing was incomplete, limited to roughly the past seven days with unreliable sampling (p. 7).
- Deleted and modified posts could not be retrieved or detected through the REST API, and rehydration was time-consuming due to rate limits (p. 8).
- The chapter is deliberately circumscribed to the period before the X Corp acquisition and refers to the company throughout as Twitter (p. 2).

## Connections

This chapter speaks directly to the platform-data-access-governance literature, complementing work on the collapse and reconstruction of researcher access and on the DSA Article 40 vetted-researcher regime discussed in [[McNally2025-dn]], Davidson2026-unknown notwithstanding. Its reframing of the "post-API era" and its account of scraping as a poor substitute connect to foundational data-access arguments echoed across the register's governance work, while its treatment of influence-operation datasets ties it to disinformation and coordinated-inauthentic-behaviour research such as [[Giglietto2022-b30e8b4e]] and [[Righetti2025-sl2a]]. The assessment of Bluesky and Mastodon as successor data sources overlaps with platform-migration and alternative-platform studies in this register.

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Bastos2026-qs.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX) · [Apple Podcasts](https://podcasts.apple.com/us/podcast/fgs-research-radio-how-twitters-api-shaped-a-decade/id1866587707?i=1000805887188)
