---
layout: post
title: "Limit of the Sequence"
classification: "6.1"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Sequences and Their Limits

A **real sequence** is a function $a:\mathbb{N}\to\mathbb{R}$, with $\mathbb{N}=\{1,2,\ldots\}$. We write $a_n=a(n)$ and denote the sequence by $(a_n)_{n\ge1}$. The terms may be given by a formula in $n$ or defined recursively from initial terms.

### Convergence and Divergence

The sequence **converges** to $L\in\mathbb{R}$, written $a_n\to L$ or $\lim_{n\to\infty} a_n=L$, if

\[
\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\quad
\abs{a_n-L}<\varepsilon.
\]

<!--more-->

Thus a finite change of terms has no effect on convergence or the limit. The limit is unique. Indeed, if $a_n\to L$ and $a_n\to M$ with $L\ne M$, take $\varepsilon=\abs{L-M}/2$. For all sufficiently large $n$ the triangle inequality would give $\abs{L-M}<2\varepsilon$, a contradiction.

Every convergent sequence is bounded. Take $\varepsilon=1$ to bound its tail by $\abs{L}+1$, and enlarge this bound to include the finitely many preceding terms.

A sequence with no finite limit **diverges**. In particular, $a_n\to+\infty$ means

\[
\forall M>0,\ \exists N\in\mathbb{N},\ \forall n\ge N,\quad a_n>M.
\]

We write $a_n\to-\infty$ when $-a_n\to+\infty$.

### Subsequences

A **subsequence** is $(a_{n_k})_{k\ge1}$ for strictly increasing positive integers $n_1<n_2<\cdots$. If $a_n\to L$, then every subsequence converges to $L$, since $n_k\ge k$ and the same $\varepsilon$ bound applies for $k\ge N$. Consequently, two distinct subsequential limits imply divergence, as with the even and odd terms of $((-1)^n)_{n\ge1}$.

## Calculating Limits

### Limit Laws

If $a_n\to A$, $b_n\to B$, and $\alpha,\beta\in\mathbb{R}$, then

\[
\lim_{n\to\infty}(\alpha a_n+\beta b_n)=\alpha A+\beta B,
\qquad
\lim_{n\to\infty}a_n b_n=AB.
\]

If $B\ne0$, then $b_n$ is eventually nonzero and $\lim_{n\to\infty} a_n/b_n=A/B$. The estimates in the [limit laws for functions](/mathematics/a-limit-of-a-function.html#limit-laws) apply to the tails of the sequences. For the product, for instance, boundedness of $(a_n)$ gives $\abs{a_n}\le M$ for some $M$, so

\[
\abs{a_n b_n-AB}
\le M\abs{b_n-B}+\abs{B}\abs{a_n-A}\longrightarrow0.
\]

### Sandwich Theorem

Suppose $a_n\le b_n\le c_n$ for all sufficiently large $n$. The **Sandwich Theorem** gives, for $L\in\mathbb{R}$,

\[
\lim_{n\to\infty}a_n=\lim_{n\to\infty}c_n=L
\implies \lim_{n\to\infty}b_n=L.
\]

For every $\varepsilon>0$, both bounds eventually lie in $(L-\varepsilon,L+\varepsilon)$, so $b_n$ lies there as well.

### Using Functions to Find Limits

If $f$ is continuous at $L$ and $a_n\to L$, then $f(a_n)\to f(L)$, provided $f$ is defined at the terms in the tail. Indeed, choose $\delta$ from continuity for a given $\varepsilon$, then choose $N$ so that $\abs{a_n-L}<\delta$ for $n\ge N$.

If $a_n=f(n)$ for all sufficiently large $n$ and $\lim_{x\to\infty}f(x)=L$, then $a_n\to L$, since the limit bound for all large real $x$ also holds at large integers. This lets us apply L'Hôpital's rule to a differentiable function extending the formula for the terms.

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

For the last limit, put $b_n=\abs{r}^n/n!$. Choose $N$ such that $\abs{r}/(n+1)\le1/2$ for $n\ge N$. Then

\[
b_{n+1}=\frac{\abs{r}}{n+1}b_n\le\frac12 b_n,
\qquad
0\le b_{N+k}\le 2^{-k}b_N.
\]

The Sandwich Theorem gives $b_n\to0$, and therefore $r^n/n!\to0$.

## Bounded Monotone Sequences

A sequence is **nondecreasing** if $a_n\le a_{n+1}$ for all $n$, and **nonincreasing** if $a_n\ge a_{n+1}$ for all $n$. A sequence is **monotone** if it satisfies either condition. It is bounded above if some $M$ satisfies $a_n\le M$ for all $n$, and bounded below if some $m$ satisfies $m\le a_n$ for all $n$.

### Monotone Sequence Theorem

A nondecreasing sequence bounded above converges to $\sup_{n\ge1}a_n$. A nonincreasing sequence bounded below converges to $\inf_{n\ge1}a_n$.

_Proof._
In the nondecreasing case, let $L=\sup_{n\ge1}a_n$, which exists by completeness of $\mathbb{R}$. For every $\varepsilon>0$, $L-\varepsilon$ fails to be an upper bound, so there is some $N$ with $a_N>L-\varepsilon$. For all $n\ge N$,

\[
L-\varepsilon<a_N\le a_n\le L.
\]

Hence $a_n\to L$. Apply this argument to $(-a_n)$ in the nonincreasing case.

If a nondecreasing sequence is unbounded above, it tends to $+\infty$, since every threshold is exceeded by some term and then by all later terms. The nonincreasing case is analogous. Each assertion also applies if monotonicity starts at some finite index.

### Recursively Defined Sequences

Suppose $a_{n+1}=F(a_n)$ and $a_n\to L$, with $F$ continuous at $L$. The shifted sequence $(a_{n+1})$ also tends to $L$, so

\[
L=F(L).
\]

This equation determines candidates for the limit of a recursive sequence. Monotonicity and boundedness can establish convergence before taking the limit.

For $c>0$ and $a_1>0$, consider

\[
a_{n+1}=\frac12\left(a_n+\frac{c}{a_n}\right).
\]

The terms are positive, and

\[
a_{n+1}-\sqrt{c}=\frac{(a_n-\sqrt{c})^2}{2a_n}\ge0.
\]

Thus $a_n\ge\sqrt{c}$ for $n\ge2$. For these indices, $a_{n+1}-a_n=(c-a_n^2)/(2a_n)\le0$. The tail is nonincreasing and bounded below, so it converges to some $L\ge\sqrt{c}$. The equation $L=(L+c/L)/2$ gives $L^2=c$, hence $L=\sqrt{c}$.
