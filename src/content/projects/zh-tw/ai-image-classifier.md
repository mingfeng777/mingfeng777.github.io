---
title: AI 垃圾分類辨識
description: 拍一張照片就能判斷垃圾該丟哪一類，模型在手機上離線執行。
date: 2026-06-15
category: ai
tags: [PyTorch, MobileNet, ONNX, Python]
github: https://github.com/mingfeng777
featured: true
---

> 這是範例內容，請替換成你自己的專案介紹。

## 背景

資源回收分類規則複雜，很多人不確定東西該丟哪裡。

## 我做了什麼

- 自行收集並標註約 5,000 張照片，分成 6 類
- 以 MobileNetV3 做遷移學習，再轉成 ONNX 在手機上執行
- 用資料增強處理光線和角度差異

## 成果

測試集準確率 92%，單張推論時間小於 50 毫秒。
