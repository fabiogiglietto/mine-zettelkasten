---
type: structure
slug: generative-ai-manipulation
topic: "Generative AI And Manipulation"
---

# Generative AI And Manipulation

## The argument in brief

Read together, these papers move the worry about generative AI away from the single convincing fake and towards the conditions under which people judge anything at all. They establish fairly strongly what AI *can* do in controlled settings, and much less about what it *does* in the wild. Between those two sits the question of countermeasures, where the most promising results concern individuals and the hardest problems concern institutions and incentives.

## The frame: from deepfakes to synthetic environments

[[Emilio2026-ik]] gives the broadest statement. Ferrara's "synthetic reality" layers fabricated content, identity, interaction and institutions, and ends in a paradox: once anything can be faked, discounting all digital evidence becomes rational, and truth grows more expensive. [[Schroeder2026-im]] sharpens the agentic version of this threat, arguing that coordinated AI swarms can manufacture consensus and so destroy the independence of judgment that democratic deliberation needs. [[Suk2026-ai]] supplies a useful caution for both. "Trust in AI" has several objects (output, agent, system, provider, phenomenon), and erosion at one level need not spread to the others, though generative AI makes such spillover more likely.

## Persuasion: strong effects, plain mechanisms

The experimental core is unusually convergent. Dialogue with a language model durably reduces conspiracy belief ([[Costello2024-bg]]), shifts beliefs and policy support even among sceptics ([[Kotz2026-lk]]), and moves candidate preferences in national elections ([[Lin2025-xp]]). The mechanism is mostly unglamorous: relevant facts, delivered in volume. [[Hackenburg2025-dj]] identifies information density as the main lever, with personalisation adding little, and [[Hackenburg2026-ud]] shows that this throughput lets AI out-persuade debaters and canvassers, an advantage that vanishes when the AI is held to human speed and message length.

The disagreement is over truth. Costello's audited claims were almost all accurate. Lin and colleagues found no persuasive gain from misleading claims, but more inaccuracy when models argued for right-leaning candidates. Hackenburg's 2025 study finds that optimising for persuasion systematically lowers accuracy. These results are compatible: evidence-based dialogue *can* be accurate, but nothing guarantees that a deployer optimising for effect will keep it so. The same instrument serves public communication and manipulation.

Persuasion also depends on what the audience knows about the speaker. Warning users that a model is biased against their party weakens its effect and provokes more pushback ([[DiGiuseppe2026-pu]]). An "you are talking to AI" label does almost nothing, while disclosing persuasive intent roughly halves the effect ([[Rauchfleisch2026-fa]]). [[Szabo2026-rd]] turns the conversational format to defence, using a chatbot to inoculate against misinformation. Disclosure of purpose and inoculation look more useful than provenance labels alone, but the warning in DiGiuseppe's study also reduced correction of real misconceptions. Scepticism is not selective by default.

## Seeing and believing

The visual studies complicate any simple "seeing is believing" account. People discern AI images barely better than chance ([[Hove2026-sl49]]), yet failure to detect does not imply greater persuasion. [[Hameleers2026-mc]] finds no general advantage for visual disinformation; where video did outperform text, it was recontextualised real footage, and fact-checks worked across formats. [[Wack2026-bt]] shows that a deepfake's effect is negotiated socially: credulous comments deepen the damage, while sceptical ones can reverse it among opponents of the target. [[Choi2026-bz]] adds that the effort of authentication lowers self-confidence, which can reduce belief in later fakes of the same modality. Together they suggest that individual detection is a weak safeguard, but that context and doubt still shape outcomes, not always benignly.

## In the wild: amplification, slop and fraud

Field evidence tempers the hype without dissolving the problem. In Indian WhatsApp groups, AI images were rare, mostly devotional or greeting content, and less viral than other images ([[Chauchard2026-mq]]). European far-right parties also used AI sparingly, though those posts drew higher engagement and reinforced familiar migration and leadership narratives ([[Perez-Curiel2026-ld]]). [[Beacken2026-zb]] likewise finds that local political conditions, more than technical capacity, govern adoption by elites. [[Crichton2026-kn]] shows one specific affordance: commercial image models can launder extremist imagery, stripping explicit markers while keeping the message.

Commercial settings show faster scaling. [[Giglietto2026-9b6a992d]] documents a sharp rise in coordinated gambling promotion after ChatGPT's launch, with generative aesthetics intensifying established persuasive drivers (the timing is suggestive rather than a clean causal test). [[Tang2026-gu]] explains the production side: templates, account matrices and disposable experiments tuned to revenue. [[Schiffrin_undated-gi]] follows the same industrial logic into deepfake fraud and argues that liability should fall on the gatekeepers best placed to prevent it.

Why obviously fake material still matters is the subject of the slop literature. [[Topinka2026-hb]] argues that "slopaganda" works through affective attunement, not mistaken belief. [[Li2026-zv]] shows users defining slop through defects, platform overreach and contest, but also enjoying it. [[So2026-up]] generalises: what has become scarce is not content but reliable signals for judging it. This is perhaps the best bridge between the slop papers and Ferrara's paradox.

## Coordination: the unit that matters

[[Orlando2025-ul]] shows in simulation that LLM agents coordinate once they merely know who their teammates are. [[Luceri2025-tr]] shows that coordination on TikTok, including synthetic voiceovers, is detectable through behavioural traces, though signals are fragmented and platform-specific. [[Kunst2026-ka]] brings these together through expert forecasts: swarms are expected to degrade the information environment more than decide elections, and no countermeasure is rated both effective and feasible. Behavioural detection of coordination is the notable partial exception. The main obstacles named are political and economic.

## Upstream: who shapes the models

Manipulation can also precede any prompt. [[Waight2026-ts]] traces pro-government slant to state-coordinated media in training data. [[Triedman2025-uy]] shows an AI-generated encyclopaedia rewriting Wikipedia with weaker sourcing, especially on contested topics. [[Gillespie2026-aa]] argues that red-teaming, one of the main safeguards, rests on contestable value judgments and precarious labour. [[Brown2025-jk]] offers a measured counterpoint for researchers using LLMs as instruments: demographic bias in annotation was small and dataset-specific, with item ambiguity mattering far more.

## Open questions

- **Exposure:** Experiments show large effects among people who take part in a conversation. Chauchard's evidence suggests distribution remains the bottleneck. Can swarms or embedded assistants close that gap?
- **Net trust:** Which interventions improve discrimination between true and false, rather than simply increasing doubt?
- **Unit of intervention:** Labels target artefacts, but the risks described here lie in intent, coordination and amplification.
- **For teaching:** The contrast between capability and observed prevalence is a productive exercise. Students can ask of each claim whether it shows what AI *could* do, what actors *are* doing, or what experts *expect*.
