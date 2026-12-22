---
layout: post
title: "Fibonacci Numbers"
classification: "10.4"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Fibonacci Sequence

The [sequence](/mathematics/order-and-induction-on-the-natural-numbers.html#sequences) of **Fibonacci numbers** $F\colon\mathbb{N}_0\to\mathbb{N}_0$ is defined by

\\[
F_0=0,\qquad F_1=1,\qquad F_{n+2}=F_{n+1}+F_n
\qquad(n\in\mathbb{N}_0).
\\]

The pair $(F\_n,F\_{n+1})$ determines the next pair by the rule $(a,b)\mapsto(b,a+b)$. In particular, two successive initial values determine the entire sequence.

<!--more-->

For $n\ge1$, $F_n$ is positive. For $n\ge2$, the recurrence gives $F_{n+1}\ge F_n+1$, so the terms with indices at least $2$ are strictly increasing and unbounded.

## A Closed Formula

Using the usual real arithmetic, set

\\[
\alpha=\frac{1+\sqrt{5}}{2},\qquad
\beta=\frac{1-\sqrt{5}}{2}.
\\]

Both numbers satisfy $t^2=t+1$. Thus $\alpha^n$ and $\beta^n$ satisfy the same recurrence as $F_n$. Their difference divided by $\sqrt5$ has values $0$ and $1$ at indices $0$ and $1$. By uniqueness of the recurrence, this gives **Binet's formula**

\\[
F_n=\frac{\alpha^n-\beta^n}{\sqrt{5}}\qquad(n\in\mathbb{N}_0).
\\]

## Addition and Cassini's Identity

For $m\ge1$ and $n\ge0$,

\\[
F_{m+n}=F_mF_{n+1}+F_{m-1}F_n.
\\]

With $m$ fixed, both sides follow the Fibonacci recurrence as functions of $n$. At $n=0$ both are $F_m$, and at $n=1$ both are $F_{m+1}=F_m+F_{m-1}$. This proves the identity.

**Cassini's identity** is

\\[
F_{n+1}F_{n-1}-F_n^2=(-1)^n\qquad(n\ge1).
\\]

If the left side is $D_n$, then $D_1=-1$, and the recurrence gives

\\[
D_{n+1}
=F_{n+2}F_n-F_{n+1}^2
=F_n^2-F_{n+1}(F_{n+1}-F_n)
=-D_n.
\\]

Induction therefore gives the sign in the identity.

## Greatest Common Divisors

The sequence satisfies

\\[
\gcd(F_m,F_n)=F_{\gcd(m,n)}
\qquad(m,n\in\mathbb{N}_0).
\\]

_Proof._

Consecutive terms are coprime because $\gcd(F_{j+1},F_j)=\gcd(F_j,F_{j-1})$ for $j\ge1$, and $\gcd(F_1,F_0)=1$. For $m\ge1$, the addition formula gives

\\[
\gcd(F_m,F_{m+n})
=\gcd(F_m,F_{m-1}F_n)
=\gcd(F_m,F_n).
\\]

For the last equality, any common divisor of $F_m$ and $F_{m-1}F_n$ is coprime to $F_{m-1}$, hence divides $F_n$ by coprime cancellation. The reverse inclusion of common divisors follows by multiplication.

Subtracting the smaller positive index from the larger preserves both the greatest common divisor of the indices and the greatest common divisor of the terms. The sum of the indices decreases, so the process ends at $(d,0)$ up to order, where $d=\gcd(m,n)$. Since $\gcd(F_d,F_0)=F_d$, the formula follows, also when an index is initially zero.

In particular, $m\mid n$ with $m\ge1$ implies $F_m\mid F_n$. For $m\ge3$ the reverse implication also holds, since $F_m=F_{\gcd(m,n)}$ then forces $\gcd(m,n)=m$.

## Zeckendorf's Theorem

Each positive integer $N$ can be written uniquely as a sum of Fibonacci terms with distinct, nonconsecutive indices at least $2$. In symbols,

\\[
N=\sum_{i=1}^r F_{k_i},
\qquad
k_1\ge2,\qquad k_{i+1}\ge k_i+2.
\\]

_Proof of existence._

Choose the greatest $k\ge2$ with $F_k\le N$. Since $N<F_{k+1}$, the remainder satisfies

\\[
0\le N-F_k<F_{k+1}-F_k=F_{k-1}.
\\]

When the remainder is zero, the representation is complete. Otherwise strong induction on $N$ gives a representation of the positive remainder, and all its indices are at most $k-2$. Adding $F_k$ preserves the required gaps.

_Proof of uniqueness._

A sum of nonconsecutive terms with indices between $2$ and $j$ is at most $F_{j+1}-1$. This holds for $j=1$ and $j=2$. If a sum omits $F_j$, induction gives the stronger bound $F_j-1$. If it includes $F_j$, all other indices are at most $j-2$, so the bound is $F_j+F_{j-1}-1=F_{j+1}-1$.

If two representations differ, let $k$ be the greatest index present in exactly one of them. Cancel the common terms with greater indices. One remaining sum is at least $F_k$, while the other uses only indices at most $k-1$ and is therefore at most $F_k-1$. This is impossible.
