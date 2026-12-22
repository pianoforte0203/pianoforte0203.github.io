---
layout: post
title: "The Jacobi Symbol"
classification: "9.4"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Definition

Let $n$ be a positive odd integer with prime factorization $n=\prod\_{i=1}^r p\_i^{e_i}$. For any integer $a$, the **Jacobi symbol** is

\\[
\left(\frac{a}{n}\right)
=\prod_{i=1}^r\left(\frac{a}{p_i}\right)^{e_i},
\\]

where the factors on the right are Legendre symbols. For $n=1$, the product is empty and equals $1$.

<!--more-->

The definition is independent of the order of the prime factors by unique factorization. With a prime denominator it gives the Legendre symbol itself.

## Elementary Properties

For odd positive denominators $m,n$,

- **Zero value.** $\left(\frac{a}{n}\right)=0$ exactly when $\gcd(a,n)>1$.
- **Periodicity.** If $a\equiv b\pmod n$, then $\left(\frac{a}{n}\right)=\left(\frac{b}{n}\right)$.
- **Numerator product.** $\left(\frac{ab}{n}\right)=\left(\frac{a}{n}\right)\left(\frac{b}{n}\right)$.
- **Denominator product.** $\left(\frac{a}{mn}\right)=\left(\frac{a}{m}\right)\left(\frac{a}{n}\right)$.

_Proof._

A vanishing factor is exactly a Legendre symbol at a prime dividing both $a$ and $n$. Congruence modulo $n$ implies congruence modulo each prime factor, so each factor is periodic. Multiplicativity in the numerator follows from the corresponding Legendre identity. For the product of denominators, the exponents of each prime add, giving the two products even when the denominators have common prime factors.

## Reciprocity and the Supplementary Laws

For odd positive coprime $m,n$,

\\[
\left(\frac{m}{n}\right)\left(\frac{n}{m}\right)
=(-1)^{\frac{m-1}{2}\frac{n-1}{2}}.
\\]

For odd positive $n$, the supplementary signs are

\\[
\left(\frac{-1}{n}\right)=(-1)^{\frac{n-1}{2}},
\qquad
\left(\frac{2}{n}\right)=(-1)^{\frac{n^2-1}{8}}.
\\]

_Proof._

For odd integers $a,b$, the parities satisfy

\\[
\begin{aligned}
\frac{ab-1}{2}&\equiv\frac{a-1}{2}+\frac{b-1}{2}\pmod2,\cr
\frac{a^2b^2-1}{8}&\equiv\frac{a^2-1}{8}+\frac{b^2-1}{8}\pmod2.
\end{aligned}
\\]

In the first line the difference is $\frac{(a-1)(b-1)}{2}$, which is even. In the second it is $\frac{(a^2-1)(b^2-1)}{8}$, which is even because an odd square is $1$ modulo $8$. Applying these identities to the factors of $n$ gives the supplementary signs from the prime case.

Write $m=\prod\_i p\_i$ and $n=\prod\_j q\_j$, listing primes with repetition. Coprimality means that $p\_i\ne q\_j$ for every pair. Applying [quadratic reciprocity](/mathematics/quadratic-reciprocity.html#quadratic-reciprocity) to each pair gives the sign whose exponent is

\\[
\sum_{i,j}\frac{p_i-1}{2}\frac{q_j-1}{2}
=\left(\sum_i\frac{p_i-1}{2}\right)
 \left(\sum_j\frac{q_j-1}{2}\right).
\\]

The first parity identity gives the parity of these sums as that of $\frac{m-1}{2}$ and $\frac{n-1}{2}$, respectively. This proves the reciprocity formula.

## The Local Square Conditions

If $\gcd(a,n)=1$ and $x^2\equiv a\pmod n$, then $\left(\frac{a}{p}\right)=1$ at each prime $p\mid n$, hence $\left(\frac{a}{n}\right)=1$. The Jacobi symbol records the product of the local signs. The individual Legendre symbols give the separate square conditions at the prime factors.
