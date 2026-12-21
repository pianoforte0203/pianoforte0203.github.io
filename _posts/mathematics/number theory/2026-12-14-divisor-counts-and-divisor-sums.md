---
layout: post
title: "Divisor Counts and Divisor Sums"
classification: "6.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Positive Divisors

For $n\in\mathbb{N}$, let

\\[
D(n)=\lbrace d\in\mathbb{N}\mid d\mid n\rbrace.
\\]

The factorization of $n$ determines $D(n)$ by bounding the exponent of each prime. This gives product formulas for both the number of divisors and the sum of their powers.

<!--more-->

If $n=\prod\_{i=1}^r p\_i^{e_i}$ with distinct $p\_i$ and $e\_i>0$, then

\\[
D(n)=\left\lbrace \prod_{i=1}^r p_i^{j_i}\ \middle|\ 0\le j_i\le e_i,\ j_i\in\mathbb{Z}\right\rbrace.
\\]

This follows from the [prime-exponent criterion for divisibility](/mathematics/prime-exponents-and-least-common-multiples.html#arithmetic-of-the-exponents). Every prime outside the displayed factorization has exponent zero in a divisor. Each allowed exponent tuple gives a different divisor by uniqueness of factorization.

### Divisors of a Coprime Product

If $\gcd(a,b)=1$, multiplication gives a bijection

\\[
D(a)\times D(b)\longrightarrow D(ab),\qquad(d,e)\longmapsto de.
\\]

Indeed, the prime factors of $a$ and $b$ are disjoint. Every divisor of $ab$ splits uniquely by putting its prime powers from $a$ in the first factor and those from $b$ in the second.

## Counting and Summing Divisors

For $s\in\mathbb{Z}$, define

\\[
\sigma_s(n)=\sum_{d\mid n}d^s,\qquad
\tau(n)=\sigma_0(n),\qquad \sigma(n)=\sigma_1(n).
\\]

Here and below, a sum indexed by $d\mid n$ ranges over the positive divisors of $n$. Thus $\tau(n)$ is the number of positive divisors and $\sigma(n)$ is their sum.

For the prime factorization above,

\\[
\tau(n)=\prod_{i=1}^r(e_i+1),\qquad
\sigma_s(n)=\prod_{i=1}^r\left(\sum_{j=0}^{e_i}p_i^{sj}\right).
\\]

Both products equal $1$ when $n=1$. The formula for $\tau$ counts the independent choices $0,\ldots,e\_i$. For $\sigma\_s$, raising a divisor to exponent $s$ gives the product $\prod\_{i=1}^r p\_i^{s j_i}$. Expanding the product of sums gives exactly one such term for each divisor.

### Prime-Power Sums

For a prime $p$ and $e\in\mathbb{N}\_0$,

\\[
\sigma_s(p^e)=
\begin{cases}
e+1,&s=0,\cr
\dfrac{p^{s(e+1)}-1}{p^s-1},&s\ne0.
\end{cases}
\\]

For $s\ne0$, we have $p^s\ne1$. A positive power of $p>1$ exceeds $1$, and the reciprocal of such a power lies between $0$ and $1$. Multiplying $1+p^s+\cdots+p^{se}$ by $p^s-1$ cancels the intermediate powers and leaves $p^{s(e+1)}-1$.

### Multiplicativity

Each $\sigma\_s$ is multiplicative, and hence so are $\tau$ and $\sigma$. For coprime $a,b$, the divisor bijection gives

\\[
\sigma_s(ab)
=\sum_{d\mid a}\sum_{e\mid b}(de)^s
=\left(\sum_{d\mid a}d^s\right)\left(\sum_{e\mid b}e^s\right).
\\]

The normalization is $\sigma\_s(1)=1$.
