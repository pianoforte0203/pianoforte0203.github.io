---
layout: tag-list
type: tag
title: Artificial Intelligence
slug: artificial-intelligence
default_sort: newest
category: computer-science
sidebar: true
description: >
    Artificial Intelligence
formulas:
  - name: "Empirical risk minimization"
    tex: |-
      \[
      \hat{f} = \operatorname*{arg\,min}_{f} \sum_i \mathcal{L}\bigl(f(x_i),y_i\bigr)
      \]
  - name: "Logistic sigmoid"
    tex: |-
      \[
      \sigma(z) = \frac{1}{1+e^{-z}}
      \]
  - name: "Gradient descent"
    tex: |-
      \[
      \theta_{t+1} = \theta_t - \eta\grad \mathcal{L}(\theta_t)
      \]
  - name: "Softmax"
    tex: |-
      \[
      p_i = \frac{e^{z_i}}{\sum_j e^{z_j}}
      \]
  - name: "Categorical cross-entropy"
    tex: |-
      \[
      \mathcal{L}(\b{y},\b{p}) = -\sum_i y_i\log p_i
      \]
---
