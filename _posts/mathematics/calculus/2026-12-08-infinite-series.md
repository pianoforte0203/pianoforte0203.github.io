---
layout: post
title: "Infinite Series"
classification: "6.2"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Infinite Series and Partial Sums

Let $(a_n)_{n\ge m}$ be a real sequence. The expression $\sum_{n=m}^{\infty}a_n$ is called an **infinite series**, and the sequence

\[
S_N=\sum_{n=m}^{N}a_n\qquad (N\ge m)
\]

is its sequence of **partial sums**. The series **converges** if $(S_N)$ has a finite limit $S$, in which case

\[
\sum_{n=m}^{\infty}a_n=\lim_{N\to\infty} S_N=S.
\]

Otherwise, the series **diverges**. If $a_n\ge0$ for all $n\ge m$, then $S_{N+1}-S_N=a_{N+1}\ge0$. By the [monotone sequence theorem](/mathematics/limit-of-the-sequence.html#monotone-sequence-theorem), such a series converges exactly when its partial sums are bounded above.

<!--more-->

## Geometric Series

Let $a,r\in\mathbb{R}$. In the **geometric series** $\sum_{n=0}^{\infty}ar^n$, each term after the first is obtained by multiplying the preceding term by $r$. Subtracting $rS_N$ from $S_N$ gives $(1-r)S_N=a-ar^{N+1}$. For $r\ne1$,

\[
S_N=\sum_{n=0}^{N}ar^n=\frac{a(1-r^{N+1})}{1-r}.
\]

For $r=1$, we have $S_N=(N+1)a$. If $\abs{r}<1$, then $r^{N+1}\to0$, hence

\[
\sum_{n=0}^{\infty}ar^n=\frac{a}{1-r},
\qquad
\sum_{n=N+1}^{\infty}ar^n=\frac{ar^{N+1}}{1-r}.
\]

If $a\ne0$ and $\abs{r}\ge1$, the terms do not tend to zero, so the series diverges by the [test below](#the-nth-term-test-for-divergence). For $a=0$, every partial sum is zero.

For a repeating decimal $0.\overline{d_1\cdots d_k}$, let $B$ be the integer represented by its repeating block of $k$ digits. Then

\[
0.\overline{d_1\cdots d_k}
=\sum_{j=1}^{\infty}B\,10^{-kj}=\frac{B}{10^k-1}.
\]

## Telescoping Series

A series **telescopes** if its partial sums reduce by cancellation. In particular, if $a_n=b_n-b_{n+1}$, then

\[
\sum_{n=m}^{N}(b_n-b_{n+1})=b_m-b_{N+1}.
\]

Thus the series converges exactly when $b_n$ has a finite limit $B$, and its sum is $b_m-B$. For instance,

\[
\sum_{n=1}^{N}\frac{1}{n(n+1)}
=\sum_{n=1}^{N}\left(\frac{1}{n}-\frac{1}{n+1}\right)
=1-\frac{1}{N+1}\longrightarrow 1.
\]

## The nth-Term Test for Divergence

If $\sum a_n$ converges, then $\lim_{n\to\infty}a_n=0$.

_Proof._
Let $S=\lim_{n\to\infty}S_n$. Since $S_{n-1}\to S$ as well,

\[
\lim_{n\to\infty}a_n
=\lim_{n\to\infty}(S_n-S_{n-1})=S-S=0.
\]

---

Equivalently, if $a_n$ fails to tend to $0$, then $\sum a_n$ diverges. The converse fails for the **harmonic series** $\sum_{n=1}^{\infty}1/n$. For $j\ge0$, the block $2^j<n\le 2^{j+1}$ contains $2^j$ terms, each at least $2^{-j-1}$. Hence

\[
S_{2^m}=1+\sum_{j=0}^{m-1}\sum_{n=2^j+1}^{2^{j+1}}\frac{1}{n}
\ge 1+\frac{m}{2}.
\]

Therefore $S_N\to+\infty$ although $1/n\to0$.

## Algebra of Series

If $\sum_{n=m}^{\infty}a_n=A$ and $\sum_{n=m}^{\infty}b_n=B$, then for $\alpha,\beta\in\mathbb{R}$,

\[
\sum_{n=m}^{\infty}(\alpha a_n+\beta b_n)=\alpha A+\beta B.
\]

This follows by applying the limit laws to the finite partial sums. In particular, multiplying a divergent series by a nonzero scalar or adding a convergent series to a divergent series gives a divergent series. Otherwise, the inverse operation would give a convergent series.

Removing, adding, or changing finitely many terms preserves convergence, since beyond those terms the partial sums differ by a constant. For any $k>m$,

\[
\sum_{n=k}^{\infty}a_n
=\sum_{n=m}^{\infty}a_n-\sum_{n=m}^{k-1}a_n
\]

whenever the series converges. Changing the starting index while keeping the same ordered terms also preserves the sum. For every integer $h$,

\[
\sum_{n=m}^{\infty}a_n=\sum_{j=m+h}^{\infty}a_{j-h}
\]

whenever either side converges.

## Absolute and Conditional Convergence

A series $\sum a_n$ **converges absolutely** if $\sum\abs{a_n}$ converges. It **converges conditionally** if $\sum a_n$ converges and $\sum\abs{a_n}$ diverges.

**Absolute convergence implies convergence.** To see this, write

\[
a_n^+=\max(a_n,0),\qquad a_n^-=\max(-a_n,0),
\qquad a_n=a_n^+-a_n^-,\qquad \abs{a_n}=a_n^++a_n^-.
\]

The partial sums of $\sum a_n^+$ and $\sum a_n^-$ increase and are bounded above by the sum of $\sum\abs{a_n}$. Thus both series converge, and so does their difference $\sum a_n$.

The [alternating harmonic series](/mathematics/convergence-tests-for-series.html#the-alternating-harmonic-series) converges conditionally, since taking absolute values gives the harmonic series.
