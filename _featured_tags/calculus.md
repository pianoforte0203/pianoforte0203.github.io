---
layout: tag-list
type: tag
title: Calculus
slug: calculus
default_sort: toc
category: mathematics
sidebar: true
description: >
    calculus
formulas:
  - name: "Fundamental theorem of calculus"
    tex: |-
      \[
      \odv{}{x}\int_a^x f(t)\dd{t}=f(x)
      \]
  - name: "Taylor polynomial"
    tex: |-
      \[
      T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k
      \]
  - name: "Chain rule"
    tex: |-
      \[
      (f \circ g)'(x) = f'(g(x)) \cdot g'(x)
      \]
  - name: "Integration by parts"
    tex: |-
      \[
      \int u\dd{v} = uv - \int v\dd{u}
      \]
  - name: "Arc length of a graph"
    tex: |-
      \[
      L = \int_a^b \sqrt{1+[f^\prime(x)]^2}\dd{x}
      \]
  - name: "Finite geometric series (r ≠ 1)"
    tex: |-
      \[
      \sum_{n=0}^{N} ar^n = \frac{a(1-r^{N+1})}{1-r}
      \]
---
