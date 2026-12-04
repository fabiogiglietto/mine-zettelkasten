---
title: "So Long Twitter, and Thanks for All the Tweets"
aliases: ["So Long Twitter, and Thanks for All the Tweets"]
authors: ["Marco Bastos"]
year: 2026
doi: 10.4324/9781003359524-28
bibtex_key: Bastos2026-qs
topics: [platform-data-access-governance, meta-science-of-misinformation-research]
citation_count: 0
open_access: false
source_url: https://doi.org/10.4324/9781003359524-28
podcast_url: 
pdf_available: true
discovery_date: 2026-12-04T01:50:45.564150Z
supersedes: Bastos2025-ya
---

# So Long Twitter, and Thanks for All the Tweets

> Bastos, M. (2026). So Long Twitter, and Thanks for All the Tweets. *The Routledge Companion to Social Media and Politics*. https://doi.org/10.4324/9781003359524-28
>
> [View paper](https://doi.org/10.4324/9781003359524-28)

## Summary

This chapter offers a retrospective on Twitter's outsized role in social science and political communication research during its 2006–2023 lifespan, before Elon Musk's 2022 acquisition and the February 2023 termination of free API access. Bastos argues that Twitter's disproportionate influence on social media scholarship stemmed less from its user base than from its unusually open and transparent data-access regime — a suite of public APIs plus curated moderation datasets. He documents how this openness gave rise to a distinct subfield of "Twitter studies" and assesses how transferable those research designs are to the restricted environment that followed. Rather than accepting the fashionable "post-API age" framing, Bastos refines it into a "post-research-API access age," since APIs remain foundational to the social web — what ended was *scholarly* access. He closes by arguing that regulatory frameworks, notably Article 40 of the EU's Digital Services Act, may partially restore researcher data access.

## Key Contributions

- Consolidated historical and technical account of Twitter's data-access infrastructure and its formative role in shaping a generation of social media scholarship.
- A detailed reference catalogue and comparison of Twitter's APIs (REST, Search, Streaming tiers, Academic v2, Compliance) and curated research databases (TMRC, Elections Integrity).
- Conceptual refinement of the "post-API age" into the more precise "post-research-API access age."
- An assessment of whether Twitter-era methods transfer to successor platforms (Mastodon, Bluesky), situated within emerging data-access regulation.

## Methods

Historical and conceptual review of political communication and internet research spanning 2006–2023, combined with technical documentation and comparison of Twitter's endpoints and their constraints. The chapter reviews Twitter-curated research databases — especially the Twitter Moderation Research Consortium (TMRC) and the Elections Integrity initiative — and comparatively analyses the data architectures of successor platforms: Mastodon's ActivityPub federation and Bluesky's AT Protocol firehose/Jetstream.

## Findings

- Each Twitter API carried distinct limits: REST capped at a user's 3,200 most recent tweets, Search limited to ~7 days with incomplete indexing, and Streaming offering near-real-time data at 1%/10%/100% sampling tiers.
- Shared tweet IDs ("snowflake") enabled dataset "rehydration," but deleted, modified, or orphaned data could not be recovered, undermining reproducibility.
- The short-lived Compliance API (during COVID-19) revealed tweet deletion/decay rates exceeding 15% of the public stream.
- The TMRC's final release included 115,474 unique accounts, over a terabyte of removed media, and 57 influence operations — including PRC campaigns of over 200,000 accounts alongside Russian, Iranian, and Venezuelan operations modeled on the IRA.
- Both API and TMRC access were terminated after Musk's acquisition, which research links to increased engagement for contentious posts and the growth of right-leaning actors.
- Successor platforms diverge sharply: Mastodon's federation restricts data, while Bluesky offers a radically open but unfiltered firehose requiring self-hosting of terabytes daily.

## Connections

This chapter is a cornerstone contribution to the platform data-access governance literature, pairing naturally with work on the DSA's Article 40 and researcher data-access rights such as [[Katzenbach2026-sl2e]] and [[Vertesi2026-lv]], and with other retrospectives on the end of open APIs like [[Freelon2018-ao]] and [[Freelon2024-sc]]. Its documentation of influence-operation datasets connects to coordinated-inauthentic-behavior and disinformation scholarship including [[Giglietto2025-1765bb4f]] and [[Tonneau2025-bv]], while its account of Twitter's over-representation in research speaks to meta-scientific critiques of the misinformation field such as [[Munger2025-cz]] and [[Budak2024-ef]]. Bastos's own Bastos2025-ya is a closely related companion in this web.
