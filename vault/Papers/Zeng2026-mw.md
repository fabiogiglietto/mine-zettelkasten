---
title: "Detecting coordinated inauthentic behavior via behavioral language modeling of narrative-structural co-evolution"
aliases: ["Detecting coordinated inauthentic behavior via behavioral language modeling of narrative-structural co-evolution"]
authors: ["Yuanyuan Zeng", "Dan Shao", "Yang Xu"]
year: 2026
doi: 10.1109/tcss.2026.3758239
bibtex_key: Zeng2026-mw
topics: [coordinated-inauthentic-behavior, llm-assisted-content-analysis]
citation_count: 0
open_access: false
source_url: https://doi.org/10.1109/tcss.2026.3758239
podcast_url: 
pdf_available: false
discovery_date: 2026-12-22T07:50:05.422168Z
---

# Detecting coordinated inauthentic behavior via behavioral language modeling of narrative-structural co-evolution

> Zeng, Y., Shao, D., & Xu, Y. (2026). Detecting coordinated inauthentic behavior via behavioral language modeling of narrative-structural co-evolution. *IEEE Transactions on Computational Social Systems*, *PP*, 1–15. https://doi.org/10.1109/tcss.2026.3758239
>
> [View paper](https://doi.org/10.1109/tcss.2026.3758239)

## Summary

This paper proposes **TempGT-LLM** (Temporal Graph-Text LLM), a behavioral language modeling framework for detecting coordinated inauthentic behavior (CIB) on social platforms. The central argument is that coordinated campaigns leave a distinctive trace: a systematic, unnatural misalignment in how narrative content and network structure *co-evolve* over time. By jointly modeling the graph (who connects to and interacts with whom) and the text (what is said) as they change together, the framework treats these misalignments as temporal-dynamics-aware discriminative features. The design explicitly targets two persistent obstacles in CIB detection — adversarial evasion tactics that defeat conventional detectors, and the scarcity of reliable ground-truth labels.

## Key Contributions

- Introduces TempGT-LLM, a behavioral language modeling framework that combines temporal graph modeling with LLM-based text modeling for CIB detection.
- Reframes **narrative-structural co-evolution misalignment** as a discriminative signal that is campaign-specific, unnatural, and systematic.
- Addresses the label-scarcity problem through a positive-guided learning strategy.

## Methods

- Proposes the Temporal Graph-Text LLM (TempGT-LLM) framework, uniting temporal graph representation and large language model text modeling.
- Models campaign-specific narrative-structural co-evolution as temporal-dynamics-aware features, capturing how content and structure drift apart in coordinated activity.
- Adopts a positive-guided learning strategy to reduce reliance on scarce labeled negatives (methodological details are truncated in the available abstract).

## Findings

- The available abstract does not report concrete empirical results; the paper is positioned primarily as a methodological contribution asserting that co-evolution misalignment is a usable discriminative feature.

## Limitations

- Conventional supervised detection is constrained by the scarcity of ground-truth labels; while the positive-guided approach is intended to mitigate this, label scarcity reflects a broader, enduring difficulty of the task.

## Connections

This work sits in the network-and-behavior strand of CIB detection, complementing coordination-detection approaches such as [[Minici2024-tf]], [[Luceri2025-tr]], [[Nizzoli2020-cf]] and [[Starbird2019-qv]]. Its fusion of temporal graph structure with LLM-based narrative modeling bridges that literature with the LLM-assisted content-analysis topic, relating to efforts like [[Gerard2025-br]] and [[Yang2025-iv]] that analyze coordinated or inauthentic content at scale.
