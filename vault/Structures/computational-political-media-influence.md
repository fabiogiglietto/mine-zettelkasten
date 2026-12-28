---
type: structure
slug: computational-political-media-influence
topic: "Computational Studies of Political Media and Advertising"
---

# Computational Studies of Political Media and Advertising

## The argument in brief

These papers ask how political influence travels through digital media when much of it is undeclared, algorithmically mediated, or embedded in content that does not look political. [[F2020-6278a4aa]] offers a useful map: blurred organisational boundaries, micro-targeted advertising, and strategic competition for attention. Its warning that official channels and self-reported media diets are no longer enough explains the shared methodological turn towards behavioural traces, platform audits, computational content analysis and designs that build explicit counterfactuals.

## Measuring where actors and content stand

One thread builds the instruments. [[Barbera2015-je]] infers the ideology of elites and citizens from whom they follow on Twitter, treating homophilous ties as costly signals. [[Eady2025-vm]] moves from following to link sharing, placing news outlets, politicians and users on one scale. The shift matters because following and sharing yield different maps, and sharing captures distinctions that roll-call votes miss. [[Lai2024-to]] pushes the homophily logic down to individual YouTube videos, using Reddit link patterns as training signal for a text model that can score videos never posted there.

[[Le-Mens2025-qz]] takes a different route, asking instruction-tuned LLMs to score the text itself and averaging the answers. This loosens the dependence on network behaviour, but changes what is measured: the position expressed in a text rather than the affinities of its audience or sharers. The two need not coincide, and comparing them directly would be informative.

Framing analysis extends measurement from *where* content stands to *how* it constructs an issue. [[Arora2025-tx]] shows that news images and text often carry different frames. [[Hu2026-sl26]] reaches a compatible but more cautious conclusion for short video: multimodal models do best, yet improve only modestly on text alone, struggle when modalities diverge, and still need human judgement for abstract frames.

## Advertising: disclosure, delivery and effects

The advertising papers follow the chain from who declares an ad, to who sees it, to what it does. [[Inacio-da-Silva2026-zf]] finds that self-declaration in Brazil leaves many political ads outside Meta's Ad Library. [[Votta2025-xz]] shows that even declared, deliberately identical ads reach parties and audiences at unequal prices, so targeting rules alone cannot secure a level playing field. Together they locate two different blind spots: advertiser non-compliance and platform delivery.

On effects, [[Allcott2025-jb]] and [[Kim2026-wg]] appear to pull apart. Randomly removing political ads for six weeks in 2020 produced no detectable attitudinal or behavioural effects, although power for turnout and vote choice was limited. Measuring individual exposure in 2016, Kim and colleagues associate voter-suppression ads with lower turnout, especially among targeted non-White voters in particular battleground counties. These are not a direct contradiction. The studies differ in election, ad type, estimand and identification strategy. Randomisation gives the null stronger protection against confounding, while the suppression study argues that pooled averages can hide concentrated harm and relies on adjustment and sensitivity checks to support its interpretation.

[[Much2026-gu]] widens the question beyond paid advertising. Entertainment podcasts sort audiences by gender expression, carry incidental political content and offered candidates a route to weakly sorted listeners. Conservative exposure is associated with Trump support, but the relationship is too small to explain the whole youth gender gap.

## Visibility, capture and amplification

A further thread treats attention itself as the political resource. [[Balluff2026-bv]] uses difference-in-differences to detect patterns consistent with advertising-for-coverage in Austria: more visibility for Kurz and more negativity towards his rivals, without more favourable coverage of Kurz himself. [[Iris2026-pg]] finds the Radical Right over-represented in online news across much of its five-country sample, with Poland a partial exception. The first compares outlets and periods around an alleged intervention; the second compares mentions with electoral benchmarks. The latter documents an imbalance, but does not by itself identify its cause or show favourable treatment.

Partisan selection also shapes which experts become visible: British newspapers mention COVID-19 scientists along recognisable political lines ([[Ghezzi2023-8bebc91f]]). [[Copland2025-em]] follows a broadcaster across platforms, showing how Sky News Australia reached a US-centred right-wing audience far beyond its cable base.

Platforms add another layer. [[Huszr2022-sl94]], using a randomised chronological control group, finds greater algorithmic amplification of the mainstream right than the mainstream left in six of seven countries, and of right-leaning US news sources. It finds no general advantage for political extremes. This need not conflict with evidence of Radical Right visibility in newsrooms, since editorial attention and feed amplification are different mechanisms measured against different baselines.

[[Waight2026-ts]] carries the capture problem into language models: state-coordinated media enter training data and can shift model answers in a pro-government direction, particularly in the relevant language.

## Open tensions

- **Instruments and objects overlap.** Several studies use LLMs to classify or scale political material, while [[Waight2026-ts]] shows that training environments can tilt model outputs. This does not invalidate the validated measurements, but it suggests that validation should be repeated across languages, regimes and tasks.
- **Exposure is not persuasion.** Sharing, visibility and amplification show how political information is distributed. They do not establish what audiences believe or do as a result.
- **Averages and targets answer different questions.** Experiments with enough power to test effects within targeted subgroups would help connect the advertising results.
- **Baselines carry assumptions.** "Disproportionate" or "amplified" depends on the comparison chosen: past votes, projected votes, an outlet's earlier coverage or a chronological feed.
