---
layout: post
title: "Euler's Totient Function"
classification: "7.1"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/computing-the-totient.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## Euler's Totient Function

For $n\in\mathbb{N}$, set

\\[
R(n)=\lbrace a\in\mathbb{N}\mid 1\le a\le n,\ \gcd(a,n)=1\rbrace.
\\]

**Euler's totient function** is $\varphi(n)=\card{R(n)}$. For $n\ge2$, it counts the multiplicatively invertible residue classes modulo $n$. Its values at prime powers give a product formula for all positive integers.

<!--more-->

The definition gives $R(1)=\\{1\\}$ and $\varphi(1)=1$. For $n>1$, the integer $n$ is absent from $R(n)$, so its elements lie between $1$ and $n-1$.

### Reduced Residue Systems

A **complete residue system** modulo $n$ contains exactly one integer from each residue class. A **reduced residue system** modulo $n\ge2$ consists of one representative of each invertible residue class.

The set $R(n)$ is a reduced residue system, and every reduced residue system has $\varphi(n)$ elements.

_Proof._

If $a\equiv b\pmod n$, then $b=a+kn$ for some integer $k$. Each common divisor of $a,n$ divides $b$, and the reverse follows from $a=b-kn$. Hence $\gcd(a,n)=\gcd(b,n)$. Coprimality with $n$ is therefore a property of the residue class.

By the [inverse criterion](/mathematics/linear-congruences-and-modular-inverses.html#invertible-residue-classes), coprimality with $n$ is equivalent to invertibility of the class. The integers $1,\ldots,n$ contain one representative of each class: the representative of the zero class is $n$, and the others are their positive remainders. Selecting the integers coprime to $n$ selects exactly the invertible classes.

## Symmetry of the Reduced Residues

For $n>1$, the map $a\mapsto n-a$ permutes $R(n)$. It follows that

\\[
\sum_{a\in R(n)}a=\frac{n\varphi(n)}{2},\qquad
2\mid\varphi(n)\quad\text{if }n>2.
\\]

_Proof._

If $a\in R(n)$, then $1\le n-a<n$, and $a$ and $n-a$ have the same common divisors with $n$. Thus $n-a$ also belongs to $R(n)$. Applying the map twice returns $a$. Reindexing the sum and adding gives

\\[
2\sum_{a\in R(n)}a
=\sum_{a\in R(n)}\bigl(a+(n-a)\bigr)=n\varphi(n).
\\]

A fixed point would satisfy $n=2a$. Since then $\gcd(a,n)=a$, membership in $R(n)$ forces $a=1$ and $n=2$. For $n>2$, the permutation partitions $R(n)$ into pairs of distinct elements, so $\varphi(n)$ is even.

## The Totient of a Prime Power

For a prime $p$ and $e\ge1$,

\\[
\varphi(p^e)=p^e-p^{e-1}.
\\]

An integer is coprime to $p^e$ exactly when it is not divisible by $p$. Of the integers from $1$ to $p^e$, exactly $p^{e-1}$ are multiples of $p$.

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
