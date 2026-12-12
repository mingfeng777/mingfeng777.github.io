---
title: 文件問答助理
description: 上傳 PDF 後就能用自然語言提問，AI 會引用原文段落回答。
date: 2026-10-10
category: ai
tags: [LLM, RAG, FastAPI, Vector DB]
github: https://github.com/mingfeng777
featured: true
---

> 這是範例內容，請替換成你自己的專案介紹。

## 背景

讀長篇技術文件時常常找不到需要的段落。

## 我做了什麼

- 把 PDF 切段後建立向量索引
- 用檢索增強生成（RAG）讓模型根據原文回答
- 每個回答都附上來源頁碼，方便查證
- 後端用 FastAPI，前端是簡單的聊天介面

## 成果

在 200 頁的規格書上測試，大部分問題都能在 3 秒內找到正確出處。
