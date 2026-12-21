---
layout: post
title: "Euler's Totient Function and Reduced Residues"
classification: "7.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Euler's Totient Function

For $n\in\mathbb{N}$, set

\\[
R(n)=\lbrace a\in\mathbb{N}\mid 1\le a\le n,\ \gcd(a,n)=1\rbrace.
\\]

**Euler's totient function** is $\varphi(n)=\card{R(n)}$. For $n\ge2$, it counts the multiplicatively invertible residue classes modulo $n$.

<!--more-->

The definition gives $R(1)=\\{1\\}$ and $\varphi(1)=1$. For $n>1$, the integer $n$ is absent from $R(n)$, so its elements lie between $1$ and $n-1$.

### Reduced Residue Systems

A **complete residue system** modulo $n$ contains exactly one integer from each residue class. A **reduced residue system** modulo $n\ge2$ contains exactly one integer from each invertible residue class.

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
