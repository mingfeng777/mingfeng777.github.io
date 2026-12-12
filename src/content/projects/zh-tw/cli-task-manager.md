---
title: 終端機待辦工具
description: 在終端機裡快速管理待辦事項，支援標籤、截止日與 Git 同步。
date: 2025-08-12
category: tools
tags: [Rust, CLI, SQLite]
github: https://github.com/mingfeng777
---

> 這是範例內容，請替換成你自己的專案介紹。

## 背景

寫程式時不想切換視窗去開待辦 App。

## 我做了什麼

- 用 Rust 寫成單一執行檔，啟動時間小於 10 毫秒
- 用 SQLite 儲存資料，並可透過 Git 在多台電腦同步
- 支援標籤、截止日和模糊搜尋

```bash
todo add "寫作品集網站" --tag web --due friday
todo list --tag web
```

## 成果

在 GitHub 上獲得一些星星，也收到其他開發者的 PR。
