---
title: AI Waste Sorting Classifier
description: Snap a photo to find out which recycling bin an item belongs in — the model runs offline on the phone.
date: 2026-06-15
category: ai
tags: [PyTorch, MobileNet, ONNX, Python]
github: https://github.com/mingfeng777
featured: true
---

> This is sample content. Replace it with your own project write-up.

## Background

Recycling rules are complicated, and many people are unsure where things should go.

## What I built

- Collected and labeled about 5,000 photos across 6 classes
- Fine-tuned MobileNetV3 and exported it to ONNX for on-device inference
- Used data augmentation to handle lighting and angle differences

## Results

92% accuracy on the test set, with under 50 ms inference per image.
