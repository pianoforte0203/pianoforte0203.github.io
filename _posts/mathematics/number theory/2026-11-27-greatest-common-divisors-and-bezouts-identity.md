---
layout: post
title: "Greatest Common Divisors and Bézout's Identity"
classification: "2.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Greatest Common Divisors

For $(a,b)\ne(0,0)$, the **greatest common divisor** of $a,b\in\mathbb{Z}$ is the largest positive divisor common to both:

\\[
\gcd(a,b)=\max\left\\{d\in\mathbb{N}\mid d\mid a,\ d\mid b\right\\}.
\\]

The set contains $1$ and is finite by the divisor bound for either nonzero entry. Bézout's identity identifies the greatest common divisor with the least positive integer linear combination.

<!--more-->

We set $\gcd(0,0)=0$. The definition and the [sign law for divisibility](/mathematics/divisibility.html#basic-properties) give

- $\gcd(a,b)=\gcd(b,a)=\gcd(\abs{a},\abs{b})$.
- $\gcd(a,0)=\abs{a}$.

## Bézout's Identity

Put $d=\gcd(a,b)$ and let $L$ be the set of integer linear combinations:

\\[
L=a\mathbb{Z}+b\mathbb{Z}=\left\\{ax+by\mid x,y\in\mathbb{Z}\right\\}.
\\]

- **Bézout's identity.** There are $x\_0,y\_0\in\mathbb{Z}$ such that $ax\_0+by\_0=d$. If $d>0$, it is the least positive element of $L$.
- **All linear combinations.** $L=d\mathbb{Z}$.
- **Divisibility characterization.** For every $c\in\mathbb{Z}$,
  \\[
  c\mid d\quad\Longleftrightarrow\quad c\mid a\ \land\ c\mid b.
  \\]

_Proof._

If $a=b=0$, then $L=\\{0\\}$ and the claims follow. Otherwise $L$ contains the absolute value of a nonzero entry, so it has a least positive element $e=ax\_0+by\_0$. Apply [the division algorithm](/mathematics/the-division-algorithm.html) with divisor $e$:
\\[
a=qe+r,\qquad 0\le r<e,\qquad r=a(1-qx_0)+b(-qy_0)\in L.
\\]
Minimality of $e$ gives $r=0$, so $e\mid a$. The same argument gives $e\mid b$. Conversely, every common divisor divides $e$ as a linear combination. Each positive common divisor is therefore at most $e$, proving $e=d$.

Since $d$ divides both entries, every integer linear combination is a multiple of $d$. Multiplying $d=ax\_0+by\_0$ by an arbitrary integer gives the opposite inclusion, $d\mathbb{Z}\subseteq L$. Finally, a divisor of $d$ divides both $a$ and $b$, while every common divisor divides $d$ by the identity.

## Coprimality and Cancellation

The integers $a,b$ are **coprime** if $\gcd(a,b)=1$. Bézout's identity gives the following properties.

- **Criterion.** The integers $a,b$ are coprime if and only if $ax+by=1$ for some integers $x,y$.
- **Reduction.** If $d=\gcd(a,b)>0$, write $a=da\_0$ and $b=db\_0$ using their exact integer quotients. Then $\gcd(a\_0,b\_0)=1$.
- **Coprime cancellation.** If $d\mid ab$ and $\gcd(d,a)=1$, then $d\mid b$.
- **Coprime divisors.** For coprime positive integers $a,b$, $a\mid n$ and $b\mid n$ if and only if $ab\mid n$.

_Proof._

If $a,b$ are coprime, Bézout gives a representation of $1$. Conversely, every common divisor divides $1$ if that representation exists, so the greatest common divisor is $1$.

For reduction, substitute $a=da\_0$ and $b=db\_0$ into $ax+by=d$. Cancelling $d$ yields $a\_0x+b\_0y=1$, which proves coprimality by the criterion.

For coprime cancellation, choose integers $u,v$ with $du+av=1$. Then
\\[
b=d(ub)+(ab)v
\\]
is a sum of multiples of $d$, so $d\mid b$.

Finally, if $a\mid n$ and $b\mid n$, write $n=ak$. Since $b\mid ak$ and $\gcd(b,a)=1$, coprime cancellation gives $b\mid k$, hence $ab\mid n$. The reverse follows from transitivity.
