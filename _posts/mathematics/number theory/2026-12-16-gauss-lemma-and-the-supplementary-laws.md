---
layout: post
title: "Gauss's Lemma"
classification: "9.2"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/primes-in-certain-residue-classes.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## Signed Representatives

For an odd prime $p$, put $h=\frac{p-1}{2}$. Each class modulo $p$ has a unique representative in the interval $[-h,h]$. We call it the **signed representative**. The sign of the product of suitable signed representatives determines a Legendre symbol.

<!--more-->

Let $a$ be coprime to $p$, and let $r\_j$ be the signed representative of $aj$ for $1\le j\le h$. None of the $r\_j$ is zero. Their absolute values form a permutation of $1,\ldots,h$.

Indeed, if $\abs{r_i}=\abs{r_j}$, then $ai\equiv aj$ or $ai\equiv-aj\pmod p$. Cancelling $a$ gives $i\equiv j$ or $i\equiv-j$. The first implies $i=j$. The second is impossible since $2\le i+j\le p-1$. Hence the $h$ absolute values are distinct and lie between $1$ and $h$.

## Gauss's Lemma

For $p\nmid a$, let $\nu$ be the number of negative representatives among the $r\_j$ above. Then

\\[
\left(\frac{a}{p}\right)=(-1)^\nu.
\\]

_Proof._

Multiplying the congruences $aj\equiv r\_j\pmod p$ and using the permutation of absolute values gives

\\[
a^h h!\equiv\prod_{j=1}^h r_j=(-1)^\nu h!\pmod p.
\\]

The class of $h!$ is invertible because each factor is coprime to $p$. Cancelling it gives $a^h\equiv(-1)^\nu\pmod p$. By [Euler's criterion](/mathematics/eulers-criterion-and-the-legendre-symbol.html#eulers-criterion), the two signs represent the same residue class. Since $p$ is odd, the signs are equal.

## The Supplementary Laws

For every odd prime $p$,

\\[
\left(\frac{-1}{p}\right)=(-1)^{\frac{p-1}{2}},
\qquad
\left(\frac{2}{p}\right)=(-1)^{\frac{p^2-1}{8}}.
\\]

The numerator $p^2-1=(p-1)(p+1)$ is a multiple of $8$, so the second exponent is an integer.

### The Symbol of Minus One

For $a=-1$, the signed representatives are $-1,\ldots,-h$, all negative. Gauss's lemma gives $(-1)^h$, so $-1$ is a square modulo $p$ exactly when $p\equiv1\pmod4$.

### The Symbol of Two

For $a=2$, the integers $2j$ with $1\le j\le h$ lie between $1$ and $p-1$. Their signed representatives are negative exactly when $j>\frac{p}{4}$. Thus

\\[
\nu=h-\left\lfloor\frac{p}{4}\right\rfloor.
\\]

Write $p=8q+r$ with $r\in\lbrace1,3,5,7\rbrace$. The parity of $\nu$ is the parity of $\frac{r-1}{2}-\left\lfloor\frac{r}{4}\right\rfloor$. The parity of $\frac{p^2-1}{8}$ is that of $\frac{r^2-1}{8}$. For $r=1,3,5,7$, both expressions have parities $0,1,1,0$, respectively. Hence Gauss's lemma gives the stated exponent. In particular, $2$ is a square exactly when $p\equiv1$ or $7\pmod8$.

## Primes in Certain Residue Classes

The supplementary laws constrain the prime divisors of suitable integers. To prove infinitude in a residue class, start with any finite list of its primes and let $M$ be their product, with $M=1$ for the empty list.

### Primes Congruent to One Modulo Four

Take $N=(2M)^2+1$. For every prime $p\mid N$, the class of $2M$ has square $-1$ modulo $p$. Since $N$ is odd, the first supplementary law gives $p\equiv1\pmod4$. Each prime in the list divides $M$, so $N$ is $1$ modulo that prime. Thus $p$ lies outside the list.

### Primes Congruent to Minus One Modulo Four

Take $N=4M-1$. If every prime divisor were $1$ modulo $4$, their product with multiplicity would make $N\equiv1\pmod4$. Hence some prime divisor is $-1$ modulo $4$. It lies outside the list because $N\equiv-1$ modulo each prime dividing $M$.

### Primes Congruent to Minus One Modulo Eight

Take $N=8M^2-1$. If $p\mid N$, then $2(2M)^2\equiv1\pmod p$. Thus $2$ is the square of the inverse class of $2M$. The second supplementary law gives $p\equiv\pm1\pmod8$. Since $N\equiv-1\pmod8$, at least one prime divisor has sign $-1$. This prime again lies outside the list.

### The Class One Modulo a Power of Two

For every $k\ge3$, there are infinitely many primes congruent to $1$ modulo $2^k$. For a finite list in that class, put

\\[
N=(2M)^{2^{k-1}}+1.
\\]

For any prime $p\mid N$, the unit $[2M]\_p$ raised to $2^{k-1}$ equals $-1$, which is distinct from $1$ since $p$ is odd. Its order divides $2^k$ and does not divide $2^{k-1}$, so the order equals $2^k$. By [divisibility of the order](/mathematics/multiplicative-order.html#the-return-to-the-identity), $2^k\mid p-1$. As $N\equiv1$ modulo each prime in the list, $p$ is a new prime in that class.
