---
layout: post
title: "Prime Powers and the Totient Product Formula"
classification: "7.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Totient of a Prime Power

For a prime $p$ and $e\ge1$,

\\[
\varphi(p^e)=p^e-p^{e-1}.
\\]

An integer is coprime to $p^e$ exactly when it is not divisible by $p$. Of the integers from $1$ to $p^e$, exactly $p^{e-1}$ are multiples of $p$.

<!--more-->

## Multiplicativity

The totient is a [multiplicative arithmetic function](/mathematics/multiplicative-arithmetic-functions.html#multiplicativity):

\\[
\varphi(1)=1,\qquad
\varphi(mn)=\varphi(m)\varphi(n)\quad\text{if }\gcd(m,n)=1.
\\]

_Proof._

The formula holds if either modulus is $1$, so take coprime $m,n\ge2$. The [Chinese remainder theorem](/mathematics/the-chinese-remainder-theorem.html#product-of-residue-classes) identifies the residue classes modulo $mn$ with pairs of classes modulo $m$ and $n$, preserving multiplication and the identity.

If a class modulo $mn$ is invertible, its inverse gives inverses in both coordinates. Conversely, if both coordinates are invertible, the pair of their inverses has a preimage by the Chinese remainder theorem. Multiplying by that preimage gives the identity in both coordinates and hence in the original residue-class set. Thus invertible classes correspond exactly to pairs of invertible classes. Their numbers are $\varphi(mn)$ and $\varphi(m)\varphi(n)$, respectively.

## The Product Formula

Let $n=\prod\_{i=1}^r p\_i^{e_i}$ be the prime factorization of $n$. The prime-power formula and multiplicativity give

\\[
\varphi(n)
=\prod_{i=1}^{r}(p_i^{e_i}-p_i^{e_i-1})
=n\prod_{p\mid n}\left(1-\frac{1}{p}\right).
\\]

The last product runs over the distinct prime divisors. At $n=1$ it is the empty product, giving $\varphi(1)=1$.

### Products with Common Prime Divisors

For positive $m,n$ and $d=\gcd(m,n)$,

\\[
\varphi(mn)=\varphi(m)\varphi(n)\frac{d}{\varphi(d)}.
\\]

In $\varphi(m)\varphi(n)$, the factor $1-1/p$ occurs twice exactly for the primes common to $m$ and $n$. In $\varphi(mn)$ it occurs once for each prime of the product. The ratio of the two expressions is therefore
\\[
\frac{\varphi(m)\varphi(n)}{\varphi(mn)}
=\prod_{p\mid d}\left(1-\frac{1}{p}\right)
=\frac{\varphi(d)}{d}.
\\]
The denominators are nonzero because $1$ is counted by the totient of every positive integer.
