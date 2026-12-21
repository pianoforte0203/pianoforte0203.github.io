---
layout: post
title: "Perfect Powers and Rational Roots"
classification: "3.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Perfect Powers

Fix $k\ge1$. A positive integer $n$ is a **perfect $k$-th power** if $n=m^k$ for some positive integer $m$. Its prime exponents determine whether this is possible:

\\[
n=m^k\text{ for some }m\in\mathbb{N}
\quad\Longleftrightarrow\quad k\mid v_p(n)\text{ for every prime }p.
\\]

When it exists, the positive integer $m$ is unique.

<!--more-->

_Proof._

If $n=m^k$, the [power law for prime exponents](/mathematics/prime-exponents-and-least-common-multiples.html#arithmetic-of-the-exponents) gives $v\_p(n)=k v\_p(m)$. Conversely, suppose all the prime exponents are divisible by $k$. For each prime write $v\_p(n)=k e\_p$ with $e\_p\ge0$. The finite product $m=\prod_p p^{e_p}$ has $v\_p(m^k)=k e\_p=v\_p(n)$, so $m^k=n$. The exponents $e\_p$ are the only possible ones for $m$, giving uniqueness.

## Polynomials with Integer Coefficients

An **integer-coefficient polynomial** is specified by a finite list of integers $c\_0,\ldots,c\_s$. Lists that agree after appending zeros at the higher indices specify the same polynomial. We write

\\[
F(X)=\sum_{j=0}^{s}c_j X^j,
\\]

where $X$ denotes a formal indeterminate and $c\_j$ is the coefficient of $X^j$.

- The **zero polynomial** has all coefficients zero.
- The **degree** of a nonzero polynomial is the greatest index of a nonzero coefficient.
- The coefficient at the degree is the **leading coefficient**, and $c\_0$ is the **constant coefficient**.

For a rational number $x$, the **value** of $F$ at $x$ is obtained by substitution:
\\[
F(x)=\sum_{j=0}^{s}c_j x^j.
\\]
The sum and powers use rational arithmetic. Appending zero coefficients leaves the value unchanged, so evaluation is well-defined. A rational number $x$ with $F(x)=0$ is a **rational root**.

## Rational Roots of an Integer Polynomial

Let $F$ have degree $s\ge1$. If $x=\dfrac{a}{b}$ is a root in [reduced form](/mathematics/the-rational-numbers.html#reduced-representatives), then

- The denominator $b$ divides the leading coefficient $c\_s$.
- The numerator $a$ divides the constant coefficient $c\_0$.

_Proof._

Multiply $F(a/b)=0$ by $b^s$. By the [power laws in $\mathbb{Q}$](/mathematics/rational-arithmetic-and-division.html#powers-of-rational-numbers), the result is the integer equality

\\[
\sum_{j=0}^{s} c_j a^j b^{s-j}=0.
\\]

Every term except $c\_s a^s$ is a multiple of $b$, so $b\mid c\_s a^s$. Likewise every term except $c\_0 b^s$ is a multiple of $a$, so $a\mid c\_0 b^s$.

Coprimality of $a,b$ implies that of $a^s,b$ and of $a,b^s$. In either case, if a common positive divisor were greater than $1$, one of its prime factors would divide both $a$ and $b$ by Euclid's lemma for powers. Thus coprime cancellation gives $b\mid c\_s$ and $a\mid c\_0$.

### Integral Powers of Rational Numbers

If $x\in\mathbb{Q}$ and $x^k=n\in\mathbb{Z}$ for some $k\ge1$, then $x\in\mathbb{Z}$. Apply the denominator condition to $X^k-n$: the positive reduced denominator divides its leading coefficient $1$.

Consequently, for $n>0$, the existence of a positive rational solution of $x^k=n$ is equivalent to the prime-exponent condition for a perfect $k$-th power. The positive solution, when it exists, is the unique positive integer given by those exponents.
