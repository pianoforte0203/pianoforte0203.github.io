---
layout: post
title: "Multiplicative Arithmetic Functions"
classification: "6.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Arithmetic Functions

An **arithmetic function** is a numerical sequence indexed by the positive integers. We work with rational-valued functions

\\[
f\colon\mathbb{N}\to\mathbb{Q}.
\\]

Divisibility gives a natural product condition on such functions. A multiplicative function is determined by its values at prime powers.

<!--more-->

### Multiplicativity

An arithmetic function $f$ is **multiplicative** if

\\[
f(1)=1,\qquad f(ab)=f(a)f(b)\quad\text{whenever }\gcd(a,b)=1.
\\]

It is **completely multiplicative** if the product identity holds for all $a,b\in\mathbb{N}$ and $f(1)=1$.

For each $s\in\mathbb{Z}$, the power function $I\_s(n)=n^s$ is completely multiplicative. The identity follows from the [laws of integer exponents](/mathematics/rational-arithmetic-and-division.html#laws-of-integer-exponents), since every positive integer is a nonzero rational number. Also, the pointwise product of two multiplicative functions is multiplicative. For coprime $a,b$, the identity for the product follows by multiplying the identities for the two functions, and its value at $1$ is $1$.

## Values at Prime Powers

Suppose

\\[
n=\prod_{i=1}^{r}p_i^{e_i},\qquad e_i\ge1,
\\]

is the prime factorization of $n$, with distinct primes $p\_i$. For a multiplicative function,

\\[
f(n)=\prod_{i=1}^{r} f(p_i^{e_i}).
\\]

Conversely, arbitrary rational values at positive powers of primes determine a unique multiplicative function by this formula and $f(1)=1$.

_Proof._

The prime-power factors are pairwise coprime. Start with the empty product, where the formula is $f(1)=1$. Appending $p\_i^{e_i}$ multiplies the value by $f(p\_i^{e_i})$, since $p\_i$ is absent from the earlier prime factors. This gives the formula by induction on $r$.

For the converse, assign the proposed values at prime powers and use the displayed product for every positive integer. Unique factorization makes the result well-defined. If $a$ and $b$ are coprime, their sets of prime factors are disjoint. The product defining $f(ab)$ then splits into the products for $a$ and $b$. Thus the function is multiplicative, and the first part proves that the extension is unique.

### Values at Primes in the Complete Case

For a completely multiplicative function,

\\[
f(p^e)=f(p)^e\qquad(e\in\mathbb{N}_0).
\\]

At $e=0$ this is the normalization. At a successor it follows from $f(p^{e+1})=f(p^e)f(p)$ and the induction hypothesis. Conversely, assigning values at the primes and extending by these powers gives a completely multiplicative function, since the prime exponents of a product add.
