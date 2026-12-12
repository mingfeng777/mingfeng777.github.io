---
title: Deep Residual Learning for Image Recognition
authors: Kaiming He et al.
year: 2016
venue: CVPR
paperUrl: https://arxiv.org/abs/1512.03385
summary: 用殘差連接（skip connection）解決深層網路難以訓練的問題，讓上百層的模型成為可能。
date: 2026-10-28
tags: [CNN, Computer Vision, ResNet]
---

> 這是範例筆記，請換成你自己的閱讀心得。

## 一句話重點

讓每一層學「殘差」而不是完整的映射，梯度就能順利往回傳。

## 核心概念

- **Residual block**：輸出 = F(x) + x
- 網路越深，準確率不再下降（解決 degradation 問題）

## 我的想法

（寫下你讀完的理解、疑問，或可以應用在哪裡。）
