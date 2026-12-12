---
title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding'
authors: Jacob Devlin et al.
year: 2019
venue: NAACL
paperUrl: https://arxiv.org/abs/1810.04805
summary: 先在大量文字上做雙向預訓練，再針對任務微調，大幅提升多項語言理解任務的表現。
date: 2026-09-15
tags: [NLP, Pre-training, Transformer]
---

> 這是範例筆記，請換成你自己的閱讀心得。

## 一句話重點

「預訓練 + 微調」的模式：一個模型學會語言後，可以套用到很多不同任務。

## 核心概念

- **Masked Language Model**：遮住部分詞讓模型猜，學到雙向語境
- **Next Sentence Prediction**：判斷兩句話是否相連

## 我的想法

（寫下你讀完的理解、疑問，或可以應用在哪裡。）
