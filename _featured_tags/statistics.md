---
layout: tag-list
type: tag
title: Statistics
slug: statistics
default_sort: toc
category: mathematics
sidebar: true
description: >
    statistics
formulas:
  - name: "Central limit theorem"
    tex: |-
      \[
      \frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} \mathcal{N}(0,1)
      \]
  - name: "Variance from moments"
    tex: |-
      \[
      \mathrm{Var}(X) = \mathrm{E}[X^2] - \mathrm{E}[X]^2
      \]
  - name: "Bayes’ rule"
    tex: |-
      \[
      P(A \mid B) = \frac{P(B \mid A) P(A)}{P(B)}
      \]
  - name: "Law of total expectation"
    tex: |-
      \[
      \mathrm{E}[X] = \mathrm{E}[\mathrm{E}[X \mid Y]]
      \]
  - name: "Pearson correlation coefficient"
    tex: |-
      \[
      \rho_{X,Y} = \frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}
      \]
  - name: "Moment-generating function"
    tex: |-
      \[
      M_X(t) = \mathrm{E}[e^{tX}]
      \]
  - name: "Weak law of large numbers"
    tex: |-
      \[
      \bar{X}_n \xrightarrow{p} \mu
      \]
---
