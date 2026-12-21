---
layout: post
title: "Summatory Divisor Identities"
classification: "6.5"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Summing a Divisor Sum

Let $f$ be an arithmetic function and put $F(n)=\sum\_{d\mid n} f(d)$. For a positive integer $N$,

\\[
\sum_{n=1}^{N}F(n)
=\sum_{d=1}^{N} f(d)\left\lfloor\frac{N}{d}\right\rfloor .
\\]

On the left, contributions are grouped by the integer $n$. On the right, they are grouped by a divisor common to all its multiples up to $N$.

<!--more-->

_Proof._

Each term $f(d)$ on the left comes from a pair $(n,d)$ with $d\mid n$ and $1\le n\le N$. Writing $n=dk$ identifies these pairs with positive pairs $(d,k)$ satisfying $dk\le N$. Thus

\\[
\begin{aligned}
\sum_{n=1}^{N}\sum_{d\mid n}f(d)
&=\sum_{\substack{d,k\in\mathbb{N},\,dk\le N}}f(d)\cr
&=\sum_{d=1}^{N} f(d)\left\lfloor\frac{N}{d}\right\rfloor.
\end{aligned}
\\]

The last equality counts the allowed $k$ for fixed $d$.

### Divisor Counts, Divisor Powers, and Möbius Sums

Applying the identity to $I\_s(d)=d^s$, and then to $\mu$, gives

\\[
\begin{aligned}
\sum_{n=1}^{N}\sigma_s(n)
 &=\sum_{d=1}^{N}d^s\left\lfloor\frac{N}{d}\right\rfloor,\cr
\sum_{d=1}^{N}\mu(d)\left\lfloor\frac{N}{d}\right\rfloor
 &=1.
\end{aligned}
\\]

The first formula includes the summatory functions of $\tau$ and $\sigma$ at $s=0$ and $s=1$, respectively. For the second, the [divisor sum of $\mu$](/mathematics/dirichlet-convolution-and-mobius-inversion.html#the-möbius-function) equals $\varepsilon(n)$, whose sum from $1$ to $N$ is $1$.

## Pairing Below the Hyperbola

Let $r$ be the greatest nonnegative integer with $r^2\le N$. Then

\\[
\sum_{n=1}^{N}\tau(n)=
2\sum_{d=1}^{r}\left\lfloor\frac{N}{d}\right\rfloor-r^2.
\\]

_Proof._

The left side counts positive pairs $(d,k)$ with $dk\le N$. Since $(r+1)^2>N$, each pair has $d\le r$ or $k\le r$. The number with $d\le r$ is $\sum\_{d=1}^r\lfloor N/d\rfloor$, and symmetry gives the same count when $k\le r$. The overlap consists of all $r^2$ pairs in the square $1\le d,k\le r$, because $dk\le r^2\le N$. Subtracting this overlap gives the formula.
