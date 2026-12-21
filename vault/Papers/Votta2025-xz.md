---
title: "The cost of reach: Testing the role of ad delivery algorithms in online political campaigns"
aliases: ["The cost of reach: Testing the role of ad delivery algorithms in online political campaigns"]
authors: ["Fabio Votta", "Tom Dobber", "Benjamin Guinaudeau", "Natali Helberger", "Claes de Vreese"]
year: 2025
doi: 10.1080/10584609.2024.2439317
bibtex_key: Votta2025-xz
topics: [computational-political-media-influence, platform-governance-and-data-access]
citation_count: 5
open_access: false
source_url: https://doi.org/10.1080/10584609.2024.2439317
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Votta2025-xz.mp3
pdf_available: true
discovery_date: 2025-05-15T00:00:00Z
---

# The cost of reach: Testing the role of ad delivery algorithms in online political campaigns

> Votta, F., Dobber, T., Guinaudeau, B., Helberger, N., & de Vreese, C. (2025). The cost of reach: Testing the role of ad delivery algorithms in online political campaigns. *Political Communication*, *42*, 476–508. https://doi.org/10.1080/10584609.2024.2439317
>
> [View paper](https://doi.org/10.1080/10584609.2024.2439317)

## Summary

This paper audits how Meta's ad delivery algorithm — not just advertisers' targeting choices — shapes the price and reach of political advertising. In collaboration with three Dutch political parties (VVD, GroenLinks, PvdA), the authors ran 135 identical get-out-to-vote ads across nine audiences during the 2022 Dutch municipal elections, holding everything constant except the advertiser account and the target audience (p. 12). They find systematic and unequal pricing and reach across parties and demographic groups that do not consistently track vote share, issue ownership, or voter composition, raising fairness concerns for democratic competition and for citizens' equal access to election information (p. 2). The central argument is that ad delivery algorithms are an understudied but decisive mediator between campaigns and voters, and that regulating targeting alone would leave these pricing and reach disparities untouched and opaque.

## Key Contributions

- Theorizes and empirically foregrounds the role of ad *delivery* algorithms (as distinct from advertiser targeting) in political microtargeting, showing they introduce unequal treatment not explained by targeting or relevance alone (p. 27).
- Introduces a field-experiment design using real, verified political party accounts rather than researcher-created accounts, improving the external validity of ad delivery audits (p. 27). The authors describe this as the first audit of Meta's delivery algorithm using real party accounts during a nationwide multi-party election (p. 3).
- Documents concrete pricing and reach inequities between parties and across demographic groups to inform policy debates (DSA, the draft EU Regulation on Political Advertising) (p. 27).

## Methods

A pre-registered algorithm audit study placed 135 identical ads across the three parties' real Facebook and Instagram accounts, each targeting one of nine mutually exclusive audiences during the 2022 Dutch municipal elections (p. 12). All ads shared the same get-out-to-vote text and imagery, the "Reach" objective optimizing for unique users, a €2/day budget, and ran simultaneously for seven days (Feb 1–8, 2022) to hold time and competition constant (p. 13). Each party ran one campaign with ad sets containing a single ad each, to prevent Meta's internal boosting from distorting cross-ad comparisons (p. 13). Analysis used linear regression and contrast analyses with cost per 1000 users and total reach as outcomes against target audience, party account, and engagement (p. 19). Delivery bias was computed by subtracting Meta's Marketing API demographic distribution at delivery from the distribution ads actually reached, by age, gender, and region (p. 23).

## Findings

- The social democratic PvdA consistently paid the least and reached the most people — 9.24% to 10.74% less per 1000 users than GroenLinks and the VVD — despite a small vote share (p. 17).
- No support for H1: the plurality-winning party (VVD) actually paid the most to reach 1000 users (p. 20).
- Only mixed support for issue ownership (H2): GroenLinks reached environmental audiences more cheaply than VVD, but VVD did not pay less to reach economic audiences (p. 25).
- No support for H3: GroenLinks had no advantage reaching higher-educated audiences despite having the highest share of college-educated voters (p. 22).
- Lower-educated audiences were the most expensive and least reached for every party, costing roughly 5–7 cents more per 1000 users (p. 22).
- Women cost about 6 cents more to reach than men, and 18–24 year olds were the most expensive age group (19–24 cents more per 1000 users) (p. 24).
- Not targeting any specific audience produced the cheapest price and greatest reach, suggesting the algorithm locates cheap audiences on its own.

## Limitations

- Within-party audience comparisons are confounded by competitive spillovers (differing supply and demand for audiences), so differences cannot be fully attributed to the delivery algorithm; these analyses are treated as exploratory (p. 26).
- The chosen interest-based targeting criteria may not match how Meta measures relevance, and Meta is known to misassign interest audiences (p. 25).
- Only three parties were studied (n=3), limiting explanation of between-account pricing differences such as account history or tiered payment (p. 26).
- Parties ran additional ads during the study period, introducing unavoidable internal competition as a confounder (p. 26).
- The study deviated from its pre-registration (restructured hypotheses, exploratory within-party analyses, dropped delivery-share and relevance variables) following peer-review-identified issues (p. 15).

## Connections

This work extends the US-originated line of ad delivery audits to a proportional multi-party European setting, connecting to broader platform-governance research on algorithmic curation and data access such as [[Bakshy2015-rn]] and [[Gonzalez-Bailon2023-uy]]. Its normative focus on platform power and transparency over political advertising situates it alongside platform-governance scholarship like [[Rieder2025-ju]] and [[Katzenbach2026-sl2e]], while its concern with how algorithms mediate exposure to political information speaks to the computational political-media-influence work represented by [[Guess2023-ai]] and [[Eady2023-xg]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Votta2025-xz.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
