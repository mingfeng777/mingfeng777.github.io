---
title: Attention Is All You Need
authors: Ashish Vaswani et al.
year: 2017
venue: NeurIPS
paperUrl: https://arxiv.org/abs/1706.03762
summary: 提出 Transformer，完全用注意力機制取代 RNN，成為現今大型語言模型的基礎架構。
date: 2026-11-20
tags: [Transformer, NLP, Attention]
---

> 這是範例筆記，請換成你自己的閱讀心得。

## 一句話重點

不需要循環結構，只靠自注意力（self-attention）就能建模序列，而且可以大量平行運算。

## 核心概念

- **Self-attention**：每個詞都能直接「看」到句子裡的其他詞
- **Multi-head attention**：同時從多個角度計算注意力
- **Positional encoding**：補上順序資訊

## 我的想法

（寫下你讀完的理解、疑問，或可以應用在哪裡。）
