---
title: Smart Home Dashboard
description: ESP32 sensors collect temperature, humidity and power usage at home and stream it to a live web dashboard.
date: 2026-09-01
category: iot
tags: [ESP32, MQTT, React, InfluxDB]
github: https://github.com/mingfeng777
featured: true
---

> This is sample content. Replace it with your own project write-up.

## Background

I wanted to know when my home uses the most power and which room is the most humid, but off-the-shelf products were expensive and inflexible.

## What I built

- ESP32 boards with DHT22 and current sensors to collect data
- MQTT to ship readings to InfluxDB on a Raspberry Pi
- A React dashboard with live readings and historical trends

## Results

Running for over 3 months. It revealed abnormal overnight AC usage and cut the monthly bill by about 15%.
