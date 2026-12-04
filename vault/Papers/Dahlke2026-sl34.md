---
title: "Multi-Platform Referrers of Misinformation: A Comparative Analysis of Misinformation Visits Referred by Facebook, Twitter, Instagram, Reddit, YouTube, Snapchat, and TikTok"
aliases: ["Multi-Platform Referrers of Misinformation: A Comparative Analysis of Misinformation Visits Referred by Facebook, Twitter, Instagram, Reddit, YouTube, Snapchat, and TikTok"]
authors: ["Ross Dahlke", "Ryan C. Moore", "Danya Adib-Azpeitia", "Johan Ugander", "Jeffrey T. Hancock"]
year: 2026
doi: 10.1080/10584609.2026.2679492
bibtex_key: Dahlke2026-sl34
kind: team
submitted_by: "GiadaM. / Uniurb"
slack_permalink: https://minesmd.slack.com/archives/C0BDU82EBHQ/p1782741554133369
topics: [information-disorder-disinformation, computational-political-media-influence]
citation_count: 0
open_access: false
source_url: https://doi.org/10.1080/10584609.2026.2679492
podcast_url: 
pdf_available: true
discovery_date: 2026-06-29T16:39:38.251537Z
---

# Multi-Platform Referrers of Misinformation: A Comparative Analysis of Misinformation Visits Referred by Facebook, Twitter, Instagram, Reddit, YouTube, Snapchat, and TikTok

> Dahlke, R., Moore, R. C., Adib-Azpeitia, D., Ugander, J., & Hancock, J. T. (2026). Multi-Platform Referrers of Misinformation: A Comparative Analysis of Misinformation Visits Referred by Facebook, Twitter, Instagram, Reddit, YouTube, Snapchat, and TikTok. *Political Communication*. https://doi.org/10.1080/10584609.2026.2679492
>
> [View paper](https://doi.org/10.1080/10584609.2026.2679492)

## Summary

This paper argues that the standard way of measuring social media's role in misinformation exposure — what the authors call the "direct referrer paradigm," which counts only misinformation visits immediately preceded by a social media visit — substantially understates platforms' true influence. The authors introduce the "embedded referrer paradigm," which uses counterfactual simulations of online journeys to capture both direct and indirect pathways (e.g., Facebook → blog post → misinformation, or social-media use activating goals that lead to later searches). Drawing on three months of passively tracked web browsing from 1,240 Americans (~21 million page visits) during the 2020 U.S. election, they estimate seven platforms' effects under both paradigms and find embedded estimates are 1.5 to more than 15 times larger than direct-referrer estimates (PDF p. 2). They conceptually liken the counterfactual approach to gene-knockout "ablation" studies in biology and to the shift from last-click to multi-touch attribution in marketing science (PDF p. 4).

## Key Contributions

- Introduces the **embedded referrer paradigm** as a theoretical framework accounting for both direct and indirect ways social media shapes exposure to political information (PDF p. 24).
- Develops a **simulation-based operationalization** combining experimentally derived diversion ratios and individual-level transition matrices to estimate counterfactual "worlds without a platform" (PDF p. 11).
- Provides empirical evidence that the direct referrer paradigm **systematically underestimates** social media's role across seven platforms, with variation by platform, misinformation ideology, and partisanship (PDF p. 25).
- Offers counterfactual evidence relevant to platform-ban policy, showing bans could reduce high-quality news exposure far more than misinformation exposure (PDF p. 25).

## Methods

- Analyzed ~21 million page visits (~270,000 domains) from 1,240 U.S. adults recruited via YouGov Pulse, passively tracked 24 August–7 December 2020 (PDF p. 8).
- Browsing sessions ended after 30 minutes of inactivity, yielding 395,936 sessions; domains were categorized as social media, misinformation (by ideology), low-quality, high-quality, or other (PDF p. 9).
- Misinformation domains were defined as sites rated by NewsGuard as "repeatedly publishing false content" plus fact-checker-identified sites; ideological slant used NewsGuard categories and Robertson et al. (2018) scores (PDF p. 9).
- The **direct referrer paradigm** was operationalized as the percentage of misinformation visits directly preceded by each platform (PDF p. 10).
- The **embedded referrer paradigm** diverted counterfactual paths away from each platform using experimentally derived diversion ratios from Aridor (2023), continued paths via individual-level multinomial logit transition matrices, and fit multi-level regression models — producing 3,167,488 total paths (PDF p. 11–13).
- Individual-level transition probabilities were estimated via a multinomial logit demand model so each person's counterfactual paths reflected their own browsing propensities (PDF p. 12).

## Findings

- Facebook directly preceded 9.25% of misinformation visits under the direct paradigm, but the embedded paradigm estimated 14.07% more visits in a world with Facebook than without (PDF p. 15).
- Twitter directly preceded only 2.17% of misinformation visits, but the embedded paradigm estimated 12.27% more — over five times larger (PDF p. 15).
- Reddit directly preceded under 0.2% of misinformation visits, yet the world with Reddit had about 18% more non-ideological misinformation visits than the world without it (PDF p. 15).
- Underestimation was larger for high-traffic platforms (Facebook, Twitter, YouTube); low-traffic platforms (Instagram, TikTok, Snapchat) showed statistically similar results across paradigms (PDF p. 20).
- Removing platforms would disproportionately cut high-quality news exposure: for Facebook, removal would reduce high-quality news visits by 73.3 times for every reduced misinformation visit (PDF p. 20).
- An estimated 43.5% of participants were exposed to at least one misinformation website; removing Facebook reduced this by 6.4 points to 37.1% (PDF p. 21).
- Device mattered: desktop users had higher baseline exposure (45.8% vs 31.3% mobile) and stronger platform-removal effects, while mobile-first platforms showed minimal effects, likely because app usage was uncaptured (PDF p. 20, 28).
- Partisan asymmetries emerged — Twitter removal especially affected Republicans' exposure to congenial conservative misinformation, and YouTube removal strongly affected Democrats' exposure to congenial liberal misinformation (PDF p. 15).

## Limitations

- The multinomial logit model assumes IID, IIA, and Markov properties and does not model substitution to non-social-media or offline activity, likely underestimating effects (PDF p. 27).
- The YouGov Pulse sample is subject to self-selection bias, leans Democratic, and underrepresents those without a high school diploma, limiting generalizability (PDF p. 28).
- Browser-based tracking records only new URL visits, missing standalone app activity and in-feed exposures, likely underestimating mobile-first platforms like TikTok, Instagram, and Snapchat (PDF p. 28).
- Misinformation is classified at the domain level, missing misinformation on otherwise credible sites and in emerging video formats (PDF p. 29–30).
- Data were collected during the atypical 2020 election and COVID-19 period, so patterns may not generalize to non-election or more stable periods (PDF p. 29).
- Interpreting concordance between user and outlet partisanship as selective exposure is uncertain, since participant intentions and incidental-versus-deliberate exposure cannot be known (PDF p. 29).

## Connections

This paper extends the web-browsing tradition of measuring misinformation exposure, building directly on the direct-referrer approaches it critiques — work in that lineage includes [[Allcott2017-yz]], [[Allen2020-nj]], [[Guess2020-rr]], [[Guess2019-ym]], and [[Grinberg2019-ua]]. It connects to the broader debate over social media's real-world informational impact seen in [[Allen2024-av]] and [[Gonzalez-Bailon2024-rq]], and to the platform-ban/feed-manipulation experiments it cites as future directions ([[Guess2023-ai]], [[Guess2023-ur]], [[Nyhan2023-gb]]). Its focus on diffusion and exposure pathways also situates it near [[Vosoughi2018-at]] and selective-exposure work such as [[Barbera2015-fw]] and [[Flaxman2016-lm]].
