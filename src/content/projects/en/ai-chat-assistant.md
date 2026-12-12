---
title: Document Q&A Assistant
description: Upload a PDF and ask questions in plain language — answers cite the source passages.
date: 2026-10-10
category: ai
tags: [LLM, RAG, FastAPI, Vector DB]
github: https://github.com/mingfeng777
featured: true
---

> This is sample content. Replace it with your own project write-up.

## Background

Finding the right section in long technical documents was slow and frustrating.

## What I built

- Chunked PDFs and built a vector index
- Used retrieval-augmented generation (RAG) so answers stay grounded in the source
- Every answer links back to the page it came from
- FastAPI backend with a simple chat UI

## Results

On a 200-page spec, most questions found the right source in under 3 seconds.
