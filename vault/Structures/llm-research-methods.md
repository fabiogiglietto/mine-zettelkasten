---
type: structure
slug: llm-research-methods
topic: "LLMs And Computational Methods"
---

# LLMs And Computational Methods

## From automation to measurement

The papers here start from a shared promise, that machines can read political and social content at a scale human coders cannot. They increasingly converge on a harder question: under what conditions does the machine's output count as a measurement? [[Tan2024-vl]] maps the optimistic terrain of LLM annotation generation, assessment and use, while flagging hallucination and model collapse. [[Balluff2026-if]] answers that adoption in communication research has outrun reflection, and asks researchers to use the least resource-intensive method that can handle the task, preferably an open one. Much of the rest can be read as working out what that bargain between capability and control requires.

The case for capability is substantial. [[Le-Mens2025-qz]] shows that asking instruction-tuned models for scores and averaging them positions political texts in close agreement with expert, crowd and roll-call benchmarks, often beating supervised classifiers. [[DiGiuseppe2025-es]] scales open-ended survey answers through pairwise comparisons and a Bradley-Terry model, finding this more consistent across models than direct 0–10 ratings and better at carrying uncertainty forward. The two differ on how best to elicit a continuous score, though they test different material. [[Lee2026-je]] pushes further, inferring partisan alignment even from non-political talk, which turns a research instrument into a privacy risk. [[Lai2024-to]] offers an earlier route to the same goal, deriving video ideology from Reddit sharing patterns and training a BERT model to generalise it.

## Small, open, specialised, or frontier?

A second line disputes whether bigger is better. [[Carammia2024-sl90]] and [[Meher2025-qb]] show that fine-tuned open models running on modest hardware can deliver large gains, with the former matching or exceeding ChatGPT-4 on its tasks. [[Bailard2024-pj]] shows what a fine-tuned classifier makes possible substantively, linking Proud Boys grievance and motivational framing to offline events. [[Altoe2026-wu]] finds a distilled modular pipeline ahead of a zero-shot frontier model on check-worthiness, at far lower cost. The counter-evidence concerns particular tasks: [[Achmann-Denkler2026-lx]] finds GPT-4o clearly superior to specialised vision tools on campaign imagery, and [[Giglietto2024-cbeb3f70]] finds a proprietary embedding model producing more coherent clusters of Italian news than UmBERTo, with coherence itself rated by a fine-tuned GPT model.

[[DeVerna2025-dl]] shifts the question from model size to evidence. Reasoning adds little to political fact-checking and web search helps only moderately, whereas curated retrieval transforms performance. That result depends on a fact-check already existing, which is the gap [[Altoe2026-wu]] tries to address upstream through triage. [[Paci2025-ag]] marks another limit: implicatures and presuppositions in Italian political speech remain difficult for every model tested, although chain-of-thought prompting helps somewhat.

## Frames, narratives and modalities

Framing is where construct definition bites hardest. [[Sarmiento2025-as]] works without supervision, treating salient collocations within community topic models as frames. [[Arora2025-tx]] and [[Hu2026-sl26]] extend detection across text, image and audio. Both show that modality matters, but Hu finds only a modest multimodal gain over text alone, weaker performance when modalities diverge, and a model that assigns more frames than humans do.

[[Gomez-Zara2026-as]] treats such divergence as productive: model justifications expose tacit coding rules and force codebooks to become explicit. [[Farjam2026-zg]] reaches a complementary position from a reliability-oriented design, where decomposed instructions, required quotations and a judge agent raise agreement, yet an abstract construct like efficacy stays stubborn. [[Ober2026-vd]] likewise keeps human codes as the theoretical anchor around clustering and LLM labelling, and [[Marino2024-2fbc690f]] argues that each LLM step needs its own expert validation.

Narrative work sharpens the unit of analysis. [[Waight2025-al]] asks whether two texts make the same claims about the same events, and shows that text reuse misses most such matches. [[Elfes2026-jb]] instead codes actors' roles, finding that YouTube comments soften the videos' surface polarisation while deeper motifs stay partisan. [[Arminio2025-tw]] brings a similar concern for meaning to images, clustering generated descriptions to recover connotation. [[Fan2025-ut]] adds a warning for all similarity-based work: source and language can contaminate embeddings, and linear erasure can remove much of that signal.

## What validation leaves out

Agreement with humans is not a single target. [[Brown2025-jk]] finds demographic biases small and dataset-specific, while human disagreement about an item strongly predicts model disagreement. [[Messing2026-sl63]] shows that even careful pipelines understate uncertainty when they ignore judge and prompt variance. This qualifies the appeal of adding a judge, as in [[Farjam2026-zg]]: an extra model may improve agreement while remaining a source of variation that should be sampled and reported. [[Osman2026-slc6]] finds prompt sensitivity again when models themselves are the object, with political stances often shifting across elicitation methods.

Validity also reaches beyond the model. [[Hinck2026-yj]] shows that survey respondents often understand questions differently from their authors, and uses a chatbot to test this at scale. [[Cerulli2026-sl75]] finds that dark traits predict self-reported incivility but not measured toxicity, cautioning against reading personality off language. [[UnknownUnknown-db]] uses Claude to infer occupations and concerns from Claude users' own responses, an example where inferred attributes and sample selection both deserve scrutiny. [[Hillygus2026-rd]] places synthetic respondents within survey research's longer history of technological adaptation, weighing real risks against opportunities. [[Alizadeh2026-es]] extends oversight to coding agents: they reproduce many findings, but access to the paper or confirmatory prompting can compromise their independence.

## Behaviour, coordination and access

Not all the computational methods here are about reading content. [[Bruns2025-fz]] maps similarities in users' practices to untangle uninterpretable networks, and [[Fan2026-af]] preserves the temporal order that aggregation discards. In coordination research, [[Mannocci2025-ig]] and [[Iannucci2025-eg]] both argue for keeping modalities as distinct layers, the latter adding time. [[Zeng2026-mw]] proposes modelling how narrative and network structure co-evolve. [[Iannucci2026-my]] challenges the clustering paradigm more fundamentally: a dense group is not evidence of coordination without an explicit null model, and the choice of null determines what is detectable.

All of this depends on data. [[Freelon2018-ao]] warned that API-dependent methods could vanish overnight. [[Bruns2026-pn]] shows that clean rooms restore some access while restricting tools, longitudinal work and cross-platform comparison. This creates a tension across the collection: many of its methods assume freedom to move data and choose models, which such environments may not allow. Open, validated and locally runnable pipelines help, but they cannot by themselves secure independent research.
