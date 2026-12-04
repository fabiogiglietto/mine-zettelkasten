---
title: "The Elite Effect: Blocking Political Leaders on X Decreases Misinformation Susceptibility and Low-credibility Content Sharing"
aliases: ["The Elite Effect: Blocking Political Leaders on X Decreases Misinformation Susceptibility and Low-credibility Content Sharing"]
authors: ["Kokil Jaidka", "Yphtach Lelkes", "Subhayan Mukerjee", "Harshit Aneja"]
year: 2026
doi: 10.21203/rs.3.rs-9347980/v1
bibtex_key: Jaidka2026-sl34
kind: team
submitted_by: "GiadaM. / Uniurb"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1782741616256159
topics: [computational-political-media-influence, information-disorder-disinformation]
citation_count: 0
open_access: false
source_url: https://doi.org/10.21203/rs.3.rs-9347980/v1
podcast_url: 
pdf_available: true
discovery_date: 2026-06-29T14:16:49.161905Z
---

# The Elite Effect: Blocking Political Leaders on X Decreases Misinformation Susceptibility and Low-credibility Content Sharing

> Jaidka, K., Lelkes, Y., Mukerjee, S., & Aneja, H. (2026). The Elite Effect: Blocking Political Leaders on X Decreases Misinformation Susceptibility and Low-credibility Content Sharing. https://doi.org/10.21203/rs.3.rs-9347980/v1
>
> [View paper](https://doi.org/10.21203/rs.3.rs-9347980/v1)

## Summary

This preregistered field experiment (September–December 2024) tests whether reducing the visibility of political elites in users' X feeds improves belief accuracy. The authors built a custom mobile X client, "Twilly," that let them manipulate consenting participants' live timelines while preserving their follow networks and ordinary scrolling experience (PDF p. 2). Participants were randomly assigned to a Control condition, **Elite Blocking** (hiding posts authored by political elites), or **Elite Scrubbing** (additionally removing posts that mention elites) — a design that separates elites-as-creators from the broader stream of elite-referential discourse (PDF p. 3). Both interventions reduced exposure to and resharing of low-credibility and highly partisan content, lowered misinformation susceptibility, and improved factual knowledge. The authors argue that elite visibility is a consequential, actionable content-moderation design lever, reframing misinformation as a problem of **exposure architecture** rather than individual belief or motivation (PDF p. 11).

## Key Contributions

- Provides causal field-experimental evidence that reducing elite visibility, while holding follow networks fixed, lowers misinformation susceptibility and improves factual knowledge (PDF p. 2).
- Distinguishes elite-as-creator exposure (blocking) from elite-referential discourse (scrubbing), isolating distinct exposure channels and showing that scrubbing adds leverage beyond blocking (PDF p. 4).
- Reframes misinformation as a problem of exposure architecture and identifies elite visibility as an actionable design lever for platform moderation (PDF p. 11).
- Demonstrates the feasibility of platform-independent field experiments that manipulate live feeds via a custom client without platform consent, amid restricted API access (PDF p. 11).

## Methods

A preregistered field experiment used the Twilly custom X client to mute elite accounts or elite-related keywords at the client level, invisible to the platform (PDF p. 3). Participants were recruited through CloudResearch in three phases over four weeks; eligibility required being a US citizen and an active X user, yielding a baseline sample of 1,214 (who installed the app) and an endline sample of 648 (PDF p. 11, PDF p. 13). Elites were defined as elected officials, content creators, and prominent public figures whose ideology was inferred from network affiliation and audience engagement, following prior classifications (PDF p. 13). Behavioral engagement was modeled with a linear regression predicting the mean proportion of political content consumed by engagement type — Viewed, Favorited, Retweeted, Clicked (PDF p. 14). Survey outcomes were estimated on pre–post difference scores using linear regression adjusting for demographic and cognitive covariates (PDF p. 15). Robustness was tested with instrumental-variable (2SLS) models using randomized assignment as an instrument for feed exposure to identify local average treatment effects among compliers (PDF p. 9).

## Findings

- Both interventions substantially reduced overall feed volume (e.g., left-leaning daily tweets fell from 586 to 433 under Blocking and 350 under Scrubbing) while leaving the political-content share largely unchanged (PDF p. 6).
- Treatment effects were concentrated in first-degree exposure (posts from followed accounts) rather than second-degree exposure via linked domains (PDF p. 6).
- Elite Scrubbing produced larger reductions in low-credibility exposure from followed accounts than Elite Blocking (a 3.2 percentage-point difference), consistent with a role for elite-referential amplification (PDF p. 6).
- Viewed low-credibility tweets fell by 5.92 pp under Elite Blocking and 5.75 pp under Elite Scrubbing (PDF p. 6).
- Reductions were far larger for partisan content: viewed partisan tweets fell by about 13.68 and 14.02 pp, and retweeting of partisan content dropped by roughly 20 pp (PDF p. 7).
- Both interventions increased factual knowledge: Elite Blocking raised international news knowledge by 0.479 SD and national news knowledge by 0.282 SD (PDF p. 8).
- Misinformation susceptibility declined across formats, with the largest effects for multimodal misinformation (about −0.655 to −0.679 SD) (PDF p. 9).
- Neither intervention significantly affected affective polarization, political attitudes, institutional trust, media trust, or news avoidance (PDF p. 9).
- Participant awareness of the feed modifications was low across all conditions (PDF p. 14).

## Limitations

- The intervention targeted a specific set of elite accounts and keywords, not the full universe of politically salient actors and narratives (PDF p. 11).
- Compliance was incomplete, so treatment effects are conservative estimates (PDF p. 11).
- The study captures only short-run behavioral responses; longer-term user or platform adaptation remains uncertain (PDF p. 11).
- Filtering operated at the client level, so the study cannot speak directly to how platform-side ranking or moderation policies would produce these effects (PDF p. 11).
- The sample skewed younger and leaned Democratic, and the two elite-suppression arms were not recruited contemporaneously with the full control sample (PDF p. 11, PDF p. 13).

## Connections

This paper sits in the strand of research arguing that a small set of elite and hyperpartisan accounts drive a disproportionate share of low-credibility content, complementing audit and exposure work such as [[Gonzalez-Bailon2024-rq]] on structural amplification of political content and [[DeVerna2025-dl]] on influencer-driven misinformation. Its finding that reduced exposure improves knowledge without shifting affective polarization engages the platform field-experiment tradition exemplified by [[Guess2023-ai]] and [[Guess2023-ur]], and its reframing of misinformation as exposure architecture rather than individual susceptibility contrasts with the inoculation and prebunking approaches of [[van-der-Linden2026-jt]] and [[Pennycook2021-jq]]. It also builds on established accounts of elite and selective-exposure dynamics in [[Osmundsen2021-et]], [[Barbera2015-fw]], and [[Flaxman2016-lm]].
