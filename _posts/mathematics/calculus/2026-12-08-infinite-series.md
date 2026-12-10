---
layout: post
title: "Infinite Series"
subtitle: "cal6.2"
classification: "Calculus 6.2"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Infinite Series and Partial Sums

Let $(a\_n)\_{n\ge m}$ be a real sequence. The expression $\sum\_{n=m}^{\infty}a\_n$ is called an **infinite series**, and the sequence

\\[
S\_N=\sum\_{n=m}^{N}a\_n\qquad (N\ge m)
\\]

is its sequence of **partial sums**. The series **converges** if $(S\_N)$ has a finite limit $S$, in which case

\\[
\sum\_{n=m}^{\infty}a\_n=\lim\_{N\to\infty} S\_N=S.
\\]

Otherwise, the series **diverges**. If $a\_n\ge0$ for all $n\ge m$, then $S\_{N+1}-S\_N=a\_{N+1}\ge0$. By the [monotone sequence theorem](/mathematics/limit-of-the-sequence.html#monotone-sequence-theorem), such a series converges exactly when its partial sums are bounded above.

## Geometric Series

Let $a,r\in\mathbb{R}$. In the **geometric series** $\sum\_{n=0}^{\infty}ar^n$, each term after the first is obtained by multiplying the preceding term by $r$. Subtracting $rS\_N$ from $S\_N$ gives $(1-r)S\_N=a-ar^{N+1}$. For $r\ne1$,

\\[
S\_N=\sum\_{n=0}^{N}ar^n=\frac{a(1-r^{N+1})}{1-r}.
\\]

For $r=1$, we have $S\_N=(N+1)a$. If $\abs{r}<1$, then $r^{N+1}\to0$, hence

\\[
\sum\_{n=0}^{\infty}ar^n=\frac{a}{1-r},
\qquad
\sum\_{n=N+1}^{\infty}ar^n=\frac{ar^{N+1}}{1-r}.
\\]

If $a\ne0$ and $\abs{r}\ge1$, the terms do not tend to zero, so the series diverges by the [test below](#the-nth-term-test-for-divergence). For $a=0$, every partial sum is zero.

For a repeating decimal $0.\overline{d\_1\cdots d\_k}$, let $B$ be the integer represented by its repeating block of $k$ digits. Then

\\[
0.\overline{d\_1\cdots d\_k}
=\sum\_{j=1}^{\infty}B\,10^{-kj}=\frac{B}{10^k-1}.
\\]

## Telescoping Series

A series **telescopes** if its partial sums reduce by cancellation. In particular, if $a\_n=b\_n-b\_{n+1}$, then

\\[
\sum\_{n=m}^{N}(b\_n-b\_{n+1})=b\_m-b\_{N+1}.
\\]

Thus the series converges exactly when $b\_n$ has a finite limit $B$, and its sum is $b\_m-B$. For instance,

\\[
\sum\_{n=1}^{N}\frac{1}{n(n+1)}
=\sum\_{n=1}^{N}\left(\frac{1}{n}-\frac{1}{n+1}\right)
=1-\frac{1}{N+1}\longrightarrow 1.
\\]

## The nth-Term Test for Divergence

If $\sum a\_n$ converges, then $\lim\_{n\to\infty}a\_n=0$.

_Proof._
Let $S=\lim\_{n\to\infty}S\_n$. Since $S\_{n-1}\to S$ as well,

\\[
\lim\_{n\to\infty}a\_n
=\lim\_{n\to\infty}(S\_n-S\_{n-1})=S-S=0.
\\]

---

Equivalently, if $a\_n$ fails to tend to $0$, then $\sum a\_n$ diverges. The converse fails for the **harmonic series** $\sum\_{n=1}^{\infty}1/n$. For $j\ge0$, the block $2^j<n\le 2^{j+1}$ contains $2^j$ terms, each at least $2^{-j-1}$. Hence

\\[
S\_{2^m}=1+\sum\_{j=0}^{m-1}\sum\_{n=2^j+1}^{2^{j+1}}\frac{1}{n}
\ge 1+\frac{m}{2}.
\\]

Therefore $S\_N\to+\infty$ although $1/n\to0$.

## Algebra of Series

If $\sum\_{n=m}^{\infty}a\_n=A$ and $\sum\_{n=m}^{\infty}b\_n=B$, then for $\alpha,\beta\in\mathbb{R}$,

\\[
\sum\_{n=m}^{\infty}(\alpha a\_n+\beta b\_n)=\alpha A+\beta B.
\\]

This follows by applying the limit laws to the finite partial sums. In particular, multiplying a divergent series by a nonzero scalar or adding a convergent series to a divergent series gives a divergent series. Otherwise, the inverse operation would give a convergent series.

Removing, adding, or changing finitely many terms preserves convergence, since beyond those terms the partial sums differ by a constant. For any $k>m$,

\\[
\sum\_{n=k}^{\infty}a\_n
=\sum\_{n=m}^{\infty}a\_n-\sum\_{n=m}^{k-1}a\_n
\\]

whenever the series converges. Changing the starting index while keeping the same ordered terms also preserves the sum. For every integer $h$,

\\[
\sum\_{n=m}^{\infty}a\_n=\sum\_{j=m+h}^{\infty}a\_{j-h}
\\]

whenever either side converges.

## Absolute and Conditional Convergence

A series $\sum a\_n$ **converges absolutely** if $\sum\abs{a\_n}$ converges. It **converges conditionally** if $\sum a\_n$ converges and $\sum\abs{a\_n}$ diverges.

**Absolute convergence implies convergence.** To see this, write

\\[
a\_n^+=\max(a\_n,0),\qquad a\_n^-=\max(-a\_n,0),
\qquad a\_n=a\_n^+-a\_n^-,\qquad \abs{a\_n}=a\_n^++a\_n^-.
\\]

The partial sums of $\sum a\_n^+$ and $\sum a\_n^-$ increase and are bounded above by the sum of $\sum\abs{a\_n}$. Thus both series converge, and so does their difference $\sum a\_n$.

The [alternating harmonic series](/mathematics/convergence-tests-for-series.html#the-alternating-harmonic-series) converges conditionally, since taking absolute values gives the harmonic series.
