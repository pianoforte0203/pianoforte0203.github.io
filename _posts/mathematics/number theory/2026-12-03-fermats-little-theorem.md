---
layout: post
title: "Fermat's Little Theorem"
classification: "5.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Fermat's Little Theorem

Let $p$ be prime and $a\in\mathbb{Z}$. Then

\\[
a^p\equiv a\pmod p.
\\]

If $p\nmid a$, the equivalent form for the invertible class of $a$ is

\\[
a^{p-1}\equiv1\pmod p.
\\]

Thus the exponent $p-1$ has the same effect on every nonzero residue class modulo $p$.

<!--more-->

### Proof by Binomial Coefficients

First let $a$ range over $\mathbb{N}\_0$. The equality at $a=0$ holds because $p>0$. If $a^p\equiv a\pmod p$, the [binomial congruence](/mathematics/counting-and-the-binomial-theorem.html#binomial-coefficients-modulo-a-prime) gives
\\[
(a+1)^p\equiv a^p+1^p\equiv a+1\pmod p.
\\]
Induction gives the assertion for every nonnegative integer. For an arbitrary integer $a$, let $r$ be its nonnegative remainder modulo $p$. Then $a^p\equiv r^p\equiv r\equiv a\pmod p$, giving the result for every integer.

If $p\nmid a$, its class is invertible, so cancelling $a$ in $a\cdot a^{p-1}\equiv a\pmod p$ gives the second form.

### Proof by Permuting the Nonzero Classes

Suppose $p\nmid a$. Multiplication by $[a]\_p$ permutes the nonzero residue classes because its inverse map is multiplication by $[a]\_p^{-1}$. Taking products over the nonzero classes therefore gives
\\[
a^{p-1}(p-1)!\equiv(p-1)!\pmod p.
\\]
Each factor $1,\ldots,p-1$ is coprime to $p$, so Euclid's lemma gives $p\nmid(p-1)!$. Cancelling the factorial yields $a^{p-1}\equiv1$. Multiplying by $a$ gives $a^p\equiv a$. If $p\mid a$, both $a^p$ and $a$ have class $[0]\_p$.

## Reducing Exponents

Let $p\nmid a$ and $n\in\mathbb{N}\_0$. Write $n=(p-1)q+r$ with $0\le r<p-1$ by integer division. Then

\\[
a^n\equiv a^r\pmod p.
\\]

In fact, the power laws give $a^n=(a^{p-1})^q a^r$, and $a^{p-1}\equiv1$ gives the reduction. More generally, nonnegative exponents that are congruent modulo $p-1$ give equal powers of a nonzero class modulo $p$.
