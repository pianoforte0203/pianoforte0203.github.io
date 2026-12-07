---
layout: post
title: "Limit of the Sequence"
subtitle: "cal6.1"
classification: "Calculus 6.1"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Sequences and Their Limits

A **real sequence** is a function $a:\mathbb{N}\to\mathbb{R}$, with $\mathbb{N}=\\{1,2,\ldots\\}$. We write $a\_n=a(n)$ and denote the sequence by $(a\_n)\_{n\ge1}$. The terms may be given by a formula in $n$ or defined recursively from initial terms.

### Convergence and Divergence

The sequence **converges** to $L\in\mathbb{R}$, written $a\_n\to L$ or $\lim\_{n\to\infty} a\_n=L$, if

\\[
\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\quad
\abs{a\_n-L}<\varepsilon.
\\]

Thus a finite change of terms has no effect on convergence or the limit. The limit is unique. Indeed, if $a\_n\to L$ and $a\_n\to M$ with $L\ne M$, take $\varepsilon=\abs{L-M}/2$. For all sufficiently large $n$ the triangle inequality would give $\abs{L-M}<2\varepsilon$, a contradiction.

Every convergent sequence is bounded. Take $\varepsilon=1$ to bound its tail by $\abs{L}+1$, and enlarge this bound to include the finitely many preceding terms.

A sequence with no finite limit **diverges**. In particular, $a\_n\to+\infty$ means

\\[
\forall M>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\quad a\_n>M.
\\]

We write $a\_n\to-\infty$ when $-a\_n\to+\infty$.

### Subsequences

A **subsequence** is $(a\_{n\_k})\_{k\ge1}$ for strictly increasing positive integers $n\_1<n\_2<\cdots$. If $a\_n\to L$, then every subsequence converges to $L$, since $n\_k\ge k$ and the same $\varepsilon$ bound applies for $k\ge N$. Consequently, two distinct subsequential limits imply divergence, as with the even and odd terms of $((-1)^n)\_{n\ge1}$.

## Calculating Limits

### Limit Laws

If $a\_n\to A$, $b\_n\to B$, and $\alpha,\beta\in\mathbb{R}$, then

\\[
\lim\_{n\to\infty}(\alpha a\_n+\beta b\_n)=\alpha A+\beta B,
\qquad
\lim\_{n\to\infty}a\_n b\_n=AB.
\\]

If $B\ne0$, then $b\_n$ is eventually nonzero and $\lim\_{n\to\infty} a\_n/b\_n=A/B$. The estimates in the [limit laws for functions](/mathematics/a-limit-of-a-function.html#limit-laws) apply to the tails of the sequences. For the product, for instance, boundedness of $(a\_n)$ gives $\abs{a\_n}\le M$ for some $M$, so

\\[
\abs{a\_n b\_n-AB}
\le M\abs{b\_n-B}+\abs{B}\abs{a\_n-A}\longrightarrow0.
\\]

### Sandwich Theorem

Suppose $a\_n\le b\_n\le c\_n$ for all sufficiently large $n$. The **Sandwich Theorem** gives, for $L\in\mathbb{R}$,

\\[
\lim\_{n\to\infty}a\_n=\lim\_{n\to\infty}c\_n=L
\implies \lim\_{n\to\infty}b\_n=L.
\\]

For every $\varepsilon>0$, both bounds eventually lie in $(L-\varepsilon,L+\varepsilon)$, so $b\_n$ lies there as well.

### Using Functions to Find Limits

If $f$ is continuous at $L$ and $a\_n\to L$, then $f(a\_n)\to f(L)$, provided $f$ is defined at the terms in the tail. Indeed, choose $\delta$ from continuity for a given $\varepsilon$, then choose $N$ so that $\abs{a\_n-L}<\delta$ for $n\ge N$.

If $a\_n=f(n)$ for all sufficiently large $n$ and $\lim\_{x\to\infty}f(x)=L$, then $a\_n\to L$, since the limit bound for all large real $x$ also holds at large integers. This lets us apply L'Hôpital's rule to a differentiable function extending the formula for the terms.

### Common Sequence Limits

| Term | Limit | Condition |
|:--:|:--:|:--:|
| $\dfrac{\ln n}{n}$ | $0$ | |
| $n^{1/n}$ | $1$ | |
| $r^{1/n}$ | $1$ | $r>0$ |
| $r^n$ | $0$ | $\abs{r}<1$ |
| $\left(1+\dfrac{r}{n}\right)^n$ | $e^r$ | $r\in\mathbb{R}$ |
| $\dfrac{r^n}{n!}$ | $0$ | $r\in\mathbb{R}$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

The first limit follows from [relative growth](/mathematics/relative-rates-of-growth.html#hierarchy-of-growth). The next two follow by writing the powers as $\exp((\ln n)/n)$ and $\exp((\ln r)/n)$. For $0<\abs{r}<1$, $\abs{r}^n=\exp(n\ln\abs{r})\to0$. The fifth limit is the [limit formula for the exponential function](/mathematics/logarithmic-and-exponential-functions.html#limit-formulas).

For the last limit, put $b\_n=\abs{r}^n/n!$. Choose $N$ such that $\abs{r}/(n+1)\le1/2$ for $n\ge N$. Then

\\[
b\_{n+1}=\frac{\abs{r}}{n+1}b\_n\le\frac12 b\_n,
\qquad
0\le b\_{N+k}\le 2^{-k}b\_N.
\\]

The Sandwich Theorem gives $b\_n\to0$, and therefore $r^n/n!\to0$.

## Bounded Monotone Sequences

A sequence is **nondecreasing** if $a\_n\le a\_{n+1}$ for all $n$, and **nonincreasing** if $a\_n\ge a\_{n+1}$ for all $n$. A sequence is **monotone** if it satisfies either condition. It is bounded above if some $M$ satisfies $a\_n\le M$ for all $n$, and bounded below if some $m$ satisfies $m\le a\_n$ for all $n$.

### Monotone Sequence Theorem

A nondecreasing sequence bounded above converges to $\sup\_{n\ge1}a\_n$. A nonincreasing sequence bounded below converges to $\inf\_{n\ge1}a\_n$.

_Proof._
In the nondecreasing case, let $L=\sup\_{n\ge1}a\_n$, which exists by completeness of $\mathbb{R}$. For every $\varepsilon>0$, $L-\varepsilon$ fails to be an upper bound, so there is some $N$ with $a\_N>L-\varepsilon$. For all $n\ge N$,

\\[
L-\varepsilon<a\_N\le a\_n\le L.
\\]

Hence $a\_n\to L$. Apply this argument to $(-a\_n)$ in the nonincreasing case.

If a nondecreasing sequence is unbounded above, it tends to $+\infty$, since every threshold is exceeded by some term and then by all later terms. The nonincreasing case is analogous. Each assertion also applies if monotonicity starts at some finite index.

### Recursively Defined Sequences

Suppose $a\_{n+1}=F(a\_n)$ and $a\_n\to L$, with $F$ continuous at $L$. The shifted sequence $(a\_{n+1})$ also tends to $L$, so

\\[
L=F(L).
\\]

This equation determines candidates for the limit of a recursive sequence. Monotonicity and boundedness can establish convergence before taking the limit.

For $c>0$ and $a\_1>0$, consider

\\[
a\_{n+1}=\frac12\left(a\_n+\frac{c}{a\_n}\right).
\\]

The terms are positive, and

\\[
a\_{n+1}-\sqrt{c}=\frac{(a\_n-\sqrt{c})^2}{2a\_n}\ge0.
\\]

Thus $a\_n\ge\sqrt{c}$ for $n\ge2$. For these indices, $a\_{n+1}-a\_n=(c-a\_n^2)/(2a\_n)\le0$. The tail is nonincreasing and bounded below, so it converges to some $L\ge\sqrt{c}$. The equation $L=(L+c/L)/2$ gives $L^2=c$, hence $L=\sqrt{c}$.
