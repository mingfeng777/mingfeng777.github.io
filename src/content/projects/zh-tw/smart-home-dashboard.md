---
title: 智慧家庭監控面板
description: 用 ESP32 收集家中溫濕度與用電資料，即時顯示在網頁儀表板上。
date: 2026-09-01
category: iot
tags: [ESP32, MQTT, React, InfluxDB]
github: https://github.com/mingfeng777
featured: true
---

> 這是範例內容，請替換成你自己的專案介紹。

## 背景

想知道家裡哪個時段最耗電、哪個房間最潮濕，但市售產品太貴又不夠彈性。

## 我做了什麼

- 用 ESP32 搭配 DHT22 和電流感測器收集資料
- 透過 MQTT 傳到樹莓派上的 InfluxDB
- 用 React 做即時儀表板，可以看歷史趨勢

## 成果

連續運作超過 3 個月，找出冷氣在半夜的異常耗電，每月電費省下約 15%。
