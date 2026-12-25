---
title: "IOHunter: Graph foundation model to uncover online information operations"
aliases: ["IOHunter: Graph foundation model to uncover online information operations"]
authors: ["Marco Minici", "Luca Luceri", "Francesco Fabbri", "Emilio Ferrara"]
year: 2024
doi: 
bibtex_key: Minici2024-tf
topics: [coordinated-inauthentic-behavior, llm-assisted-content-analysis]
citation_count: 0
open_access: true
source_url: http://arxiv.org/abs/2412.14663v2
podcast_url: https://github.com/fabiogiglietto/research-radio/releases/download/audio/Minici2024-tf.mp3
pdf_available: true
discovery_date: 2024-12-15T00:00:00Z
---

# IOHunter: Graph foundation model to uncover online information operations

> Minici, M., Luceri, L., Fabbri, F., & Ferrara, E. (2024). IOHunter: Graph foundation model to uncover online information operations. *arXiv [cs.SI]*.
>
> [View paper](http://arxiv.org/abs/2412.14663v2)

## Summary

IOHunter is a Graph Foundation Model for detecting the users who orchestrate online information operations (IOs) — so-called *IO drivers* — on social media. The model fuses two complementary signals: Language Model embeddings of users' textual content and Graph Neural Network message-passing over user similarity networks, joined through a cross-attention mechanism (p. 1). The authors frame IO detection as binary node classification and argue that combining frozen LM embeddings with GNN structure, together with massive pretraining, overcomes the generalization limits of prior node2vec and content-only methods, particularly for cross-IO detection across languages and coordination strategies. Evaluated on six Twitter IO datasets (UAE, Cuba, Russia, Venezuela, Iran, China), IOHunter reaches state-of-the-art performance in supervised, data-scarce, and cross-IO generalization settings (p. 1).

## Key Contributions

- Proposes IOHunter, an architecture combining GNN message passing with LM-derived text embeddings fused via cross-attention for IO driver detection.
- Demonstrates state-of-the-art IO detection performance across six country datasets in supervised, data-scarce, and cross-IO regimes.
- Introduces a Graph Foundation Model framework that generalizes across geopolitical contexts via pretraining and minimal-data fine-tuning.
- Releases public code and datasets for reproducibility.

## Methods

- The task is framed as binary node classification over an undirected similarity network, optimizing a multi-modal projection and a probabilistic classifier with a Binary Cross-Entropy loss (p. 2).
- Five similarity networks — co-URL, co-hashtag, text similarity, co-retweet, and fast-retweet — are built from behavioral traces and merged into a single Fused Similarity Network (p. 3).
- Textual content is embedded with a frozen Sentence Transformer (SBert), averaged per user, while structural context is encoded as bucketed degree one-hot vectors (p. 3).
- Content and contextual embeddings are combined through a cross-attention mechanism and fully-connected layers, then passed to a GNN (GCN or Sage) with a logit head (p. 3).
- Six Twitter datasets are used with a 60-20-20 random split, Macro-F1 as the metric, and results averaged over five random seeds (p. 5).
- A leave-one-out cross-country strategy pretrains on five countries and tests on the held-out one, optionally fine-tuning on just 0.1% of the test country's data (p. 6).

## Findings

- IOHunter consistently beats node2vec+RF across all six datasets, with an average Macro-F1 gain of 9.25% (ranging from +1.8% on UAE to +20% on Iran) (p. 5).
- The cross-attention mechanism outperforms simple multi-modal concatenation on all six datasets and gives more stable results (p. 5).
- Under data scarcity, IOHunter stays superior at every sparsification level, reaching roughly 80% Macro-F1 with only 0.1% of training data on UAE, Cuba, and Venezuela (p. 6).
- The pretrain-only model surpasses the 0.1%-trained supervised baseline on four of six datasets, and fine-tuning on 0.1% yields over 10% average Macro-F1 improvement (p. 6).
- Ablation shows the full IOHunter outperforms variants lacking the graph, text, or cross-attention components, with text via cross-attention adding roughly 9% over the graph-only version (p. 7).

## Limitations

- With extremely sparse training data (e.g., 0.1%), results vary substantially across random seeds.
- Simple multi-modal concatenation offers limited advantage over a graph-only unimodal classifier, reflecting the known difficulty of training multi-modal classifiers that beat the best unimodal alternative.

## Connections

This paper sits in the machine-learning/network strand of coordinated-inauthentic-behavior research, extending the similarity-network and coordination-detection tradition toward foundation models. It is closely related to work on detecting and characterizing IO drivers and coordinated accounts such as [[Luceri2025-tr]], [[Mannocci2025-ig]], and [[Nizzoli2020-cf]], and to studies of coordinated behavior and state-sponsored campaigns including [[Starbird2019-qv]] and [[Keller2019-nk]].

## Podcast

A [research-radio](https://fabiogiglietto.github.io/research-radio/) episode discusses this paper: 🎧 [MP3](https://github.com/fabiogiglietto/research-radio/releases/download/audio/Minici2024-tf.mp3) · [Spotify](https://open.spotify.com/show/5V99ieB2ljNvcwPZ53EoPX)
