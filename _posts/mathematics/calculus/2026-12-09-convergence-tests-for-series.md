---
layout: post
title: "Convergence Tests for Series"
classification: "6.3"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

Throughout, write $S_N=\sum_{n=1}^{N}a_n$ and, when $S_N\to S$, write $R_N=S-S_N=\sum_{n=N+1}^{\infty}a_n$ for the **remainder**. The hypotheses of each test need only hold from some index onward, since removing finitely many terms preserves convergence.

## The Integral Test

Let $f$ be continuous, nonnegative, and nonincreasing on $[m,\infty)$, where $m$ is a positive integer. Suppose that $a_n=f(n)$ for all $n\ge m$. Then $\sum a_n$ and $\int_m^\infty f(x)\,\dd{x}$ either both converge or both diverge.

<!--more-->

_Proof._
For $n\ge m$ and $x\in[n,n+1]$, we have $f(n+1)\le f(x)\le f(n)$. Integrating over each interval and summing gives

\[
\int_m^{N+1}f(x)\,\dd{x}
\le \sum_{n=m}^{N}a_n
\le a_m+\int_m^N f(x)\,\dd{x}.
\]

Both the partial sums and the integrals increase with $N$. The inequalities show that either one is bounded above exactly when the other is bounded above.

---

### The $p$-Series

By the [power integral criterion](/mathematics/improper-integrals.html#power-integrals), for real $p$,

\[
\sum_{n=1}^{\infty}\frac{1}{n^p}\text{ converges}
\quad\Longleftrightarrow\quad p>1.
\]

For $p>0$, apply the integral test to $f(x)=x^{-p}$. For $p\le0$, the terms fail to tend to zero. At $p=1$, the same integral bounds give the rate of divergence of the harmonic series. With $H_N=\sum_{n=1}^N 1/n$,

\[
\ln(N+1)\le H_N\le 1+\ln N,
\qquad
\lim_{N\to\infty}\frac{H_N}{\ln N}=1.
\]

### Remainder Estimates

Suppose the series in the integral test converges. For $N\ge m$,

\[
\int_{N+1}^{\infty}f(x)\,\dd{x}
\le R_N
\le \int_N^{\infty}f(x)\,\dd{x}.
\]

Indeed, for $n>N$, the integral over $[n,n+1]$ is at most $a_n$, and the integral over $[n-1,n]$ is at least $a_n$. Summing gives the two bounds. In particular, the remainder for a $p$-series with $p>1$ satisfies

\[
\frac{(N+1)^{1-p}}{p-1}\le R_N\le\frac{N^{1-p}}{p-1}.
\]

To make the error at most $\varepsilon$, it suffices to take $N\ge\big((p-1)\varepsilon\big)^{-1/(p-1)}$.

## Comparison Tests

### Direct Comparison Test

Suppose $0\le a_n\le b_n$ for all sufficiently large $n$. If $\sum b_n$ converges, then $\sum a_n$ converges. Equivalently, if $\sum a_n$ diverges, then $\sum b_n$ diverges.

_Proof._
Starting at an index where the inequalities hold, the partial sums of $\sum a_n$ increase and are bounded above by the corresponding partial sums of $\sum b_n$.

---

If both series converge, the same comparison on each tail gives $0\le R_N(a)\le R_N(b)$ once $N$ is sufficiently large.

### Limit Comparison Test

Suppose $a_n\ge0$ and $b_n>0$ for all sufficiently large $n$, and let $L=\lim_{n\to\infty}a_n/b_n$. Then

- If $0<L<\infty$, the two series either both converge or both diverge.
- If $L=0$ and $\sum b_n$ converges, then $\sum a_n$ converges.
- If $L=+\infty$ and $\sum b_n$ diverges, then $\sum a_n$ diverges.

_Proof._
In the first case, $\frac{L}{2}b_n\le a_n\le \frac{3L}{2}b_n$ for all sufficiently large $n$. Apply direct comparison in both directions. If $L=0$, eventually $a_n\le b_n$. If $L=+\infty$, eventually $b_n\le a_n$.

---

## Absolute Convergence, Ratio, and Root Tests

By the [absolute convergence test](/mathematics/infinite-series.html#absolute-and-conditional-convergence), convergence of $\sum\abs{a_n}$ implies convergence of $\sum a_n$. Direct and limit comparison can therefore be applied to $\abs{a_n}$. The following tests compare the magnitudes to a [geometric series](/mathematics/infinite-series.html#geometric-series).

### Ratio Test

Suppose $a_n\ne0$ for all sufficiently large $n$ and the limit

\[
L=\lim_{n\to\infty}\abs{\frac{a_{n+1}}{a_n}}
\]

exists in $[0,\infty]$. If $L<1$, then $\sum a_n$ converges absolutely. If $L>1$, then it diverges. The test is inconclusive when $L=1$.

_Proof._
If $L<1$, choose $L<q<1$ and $m$ such that $\abs{a_{n+1}}\le q\abs{a_n}$ for $n\ge m$. Iterating yields $\abs{a_{m+k}}\le\abs{a_m}q^k$ for every $k\ge0$, and direct comparison gives absolute convergence. If $L>1$, choose $1<q<L$ and $m$ such that $\abs{a_{n+1}}\ge q\abs{a_n}$ for $n\ge m$. Then $\abs{a_{m+k}}\ge\abs{a_m}q^k$, so the terms fail to tend to zero.

---

If $\abs{a_{n+1}}\le q\abs{a_n}$ for $n\ge N+1$ and $0\le q<1$, the geometric bound also gives $\abs{R_N}\le\abs{a_{N+1}}/(1-q)$.

### Root Test

Suppose the limit

\[
L=\lim_{n\to\infty}\sqrt[n]{\abs{a_n}}
\]

exists in $[0,\infty]$. If $L<1$, then $\sum a_n$ converges absolutely. If $L>1$, then it diverges. The test is inconclusive when $L=1$.

_Proof._
If $L<1$, choose $L<q<1$. Then $\abs{a_n}\le q^n$ for all sufficiently large $n$, giving absolute convergence by direct comparison. If $L>1$, choose $1<q<L$. Then $\abs{a_n}\ge q^n$ for all sufficiently large $n$, so the terms fail to tend to zero.

---

For the $p$-series, the ratio $(1+1/n)^{-p}$ and the root $n^{-p/n}$ both tend to $1$ for every fixed $p$. Thus the same test value occurs for both convergent and divergent series.

## Alternating Series and Conditional Convergence

### Alternating Series Test

An **alternating series** has the form $\sum_{n=1}^{\infty}(-1)^{n-1}b_n$ or its negative, where $b_n\ge0$. If $b_n$ is eventually nonincreasing and $b_n\to0$, then the series converges.

<details markdown="1"> <summary> Proof </summary>

For $\sum (-1)^{n-1}b_n$, assume the terms decrease from the start by discarding a finite prefix if necessary and changing the overall sign if needed. Set $S_0=0$. For $k\ge0$,

\[
S_{2k+2}-S_{2k}=b_{2k+1}-b_{2k+2}\ge0,
\qquad
S_{2k+3}-S_{2k+1}=-b_{2k+2}+b_{2k+3}\le0.
\]

Also $S_{2k+1}-S_{2k}=b_{2k+1}\ge0$. Thus the even partial sums increase and the odd partial sums decrease, with every even partial sum at most every odd partial sum. Both subsequences have limits. Since $b_{2k+1}\to0$, their limits coincide.

</details>

### Alternating Series Estimation Theorem

Once the magnitudes are nonincreasing, the sum $S$ lies between adjacent partial sums $S_N$ and $S_{N+1}$. Hence the error has magnitude at most that of the first omitted term. For $a_n=(-1)^{n-1}b_n$,

\[
0\le(-1)^N R_N\le b_{N+1}.
\]

Equivalently, the remainder is zero or has the same sign as $a_{N+1}$. Thus it suffices to take $b_{N+1}\le\varepsilon$ to make the error at most $\varepsilon$.

### The Alternating Harmonic Series

For the alternating $p$-series $\sum_{n=1}^{\infty}(-1)^{n-1}/n^p$, the alternating series test gives convergence for $p>0$, and the nth-term test gives divergence for $p\le0$. Taking absolute values gives the $p$-series, so convergence is absolute for $p>1$ and conditional for $0<p\le1$.

At $p=1$ we obtain the **alternating harmonic series**. Its sum follows by integrating the finite geometric sum on $[0,1]$.

\[
\sum_{n=1}^{N}\frac{(-1)^{n-1}}{n}
=\int_0^1\frac{1-(-x)^N}{1+x}\,\dd{x}
=\ln2-(-1)^N\int_0^1\frac{x^N}{1+x}\,\dd{x}.
\]

The last integral is at most $1/(N+1)$, so the sum is $\ln2$.

### Rearrangements

A **rearrangement** of $\sum_{n=1}^{\infty}a_n$ is a series $\sum_{n=1}^{\infty}a_{\pi(n)}$, where $\pi$ is a bijection of $\mathbb{N}$.

**Rearrangement theorem for absolutely convergent series.** Every rearrangement of an absolutely convergent series converges absolutely to the same sum.

_Proof._
Given $\varepsilon>0$, choose $m$ with $\sum_{n>m}\abs{a_n}<\varepsilon/2$. For sufficiently large $N$, the rearranged partial sum $T_N$ contains every one of $a_1,\dots,a_m$. Both $\abs{T_N-S_m}$ and $\abs{S-S_m}$ are then at most $\sum_{n>m}\abs{a_n}$, so $\abs{T_N-S}<\varepsilon$. The same argument applied to $\sum\abs{a_n}$ proves absolute convergence of the rearrangement.

---

**Riemann rearrangement theorem.** A conditionally convergent series can be rearranged to converge to any prescribed real number, to diverge to either infinity, or to oscillate.

<details markdown="1"> <summary> Proof </summary>

Set $a_n^+=\max(a_n,0)$ and $a_n^-=\max(-a_n,0)$. The partial sums of $\sum a_n^+$ and $\sum a_n^-$ both tend to $+\infty$, since

\[
\sum_{n=1}^{N}a_n^{\pm}
=\frac{1}{2}\left(\sum_{n=1}^{N}\abs{a_n}\pm S_N\right).
\]

To obtain a sum $s\in\mathbb{R}$, take the unused positive terms in their original order until the partial sum exceeds $s$, then take the unused negative terms in their original order until it falls below $s$. Repeat. Every crossing is possible. After the first pair of blocks, each subsequent pair uses at least one term of each sign, so every nonzero term eventually appears. Insert the next zero term, if any, after each pair. The distance from $s$ at each crossing is at most the magnitude of the last term used, which tends to zero. Between crossings the partial sums are monotone, so they also tend to $s$.

To obtain $+\infty$, at stage $k$ take at least one unused positive term and enough further positive terms to reach a partial sum greater than $k$, then take the next unused negative term. The partial sums at the ends of the stages tend to $+\infty$, since the negative terms tend to zero. Between these endpoints the positive terms increase the partial sum. Reversing signs gives $-\infty$. Alternately crossing $k$ and $-k$ at stage $k$, using positive and negative terms respectively, gives a divergent rearrangement with unbounded oscillation.

</details>
