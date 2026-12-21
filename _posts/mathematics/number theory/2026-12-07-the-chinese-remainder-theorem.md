---
layout: post
title: "Systems of Congruences and the Chinese Remainder Theorem"
classification: "4.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Chinese Remainder Theorem

Let $m\_1,\ldots,m\_k$ be pairwise coprime positive integers with $m\_i\ge2$, and put $M=\prod\_{i=1}^k m\_i$. For any integers $a\_i$, the system

\\[
x\equiv a_i\pmod{m_i}\qquad (1\le i\le k)
\\]

has exactly one solution class modulo $M$.

<!--more-->

### Constructing the Solution

For each $i$, put $M\_i=\prod\_{j\ne i}m\_j$. Choose an integer $u\_i$ with $M\_i u\_i\equiv1\pmod{m\_i}$. Then a solution is

\\[
x_0=\sum_{i=1}^k a_i M_i u_i.
\\]

_Proof._

If a prime divided both $m\_i$ and $M\_i$, it would divide some $m\_j$ with $j\ne i$ by Euclid's lemma, contrary to pairwise coprimality. Thus $\gcd(M\_i,m\_i)=1$, and the [modular inverse criterion](/mathematics/linear-congruences-and-modular-inverses.html#invertible-residue-classes) gives $u\_i$.

For fixed $j$, every term with $i\ne j$ is divisible by $m\_j$, since $m\_j\mid M\_i$. The term with $i=j$ has remainder class $[a\_j]\_{m\_j}$ by the defining property of $u\_j$, so $x\_0$ is a solution.

If $x$ and $y$ are two solutions, each $m\_i$ divides $x-y$. The prime exponents of $M$ come from disjoint sets of primes, so the [divisibility criterion for exponents](/mathematics/prime-exponents-and-least-common-multiples.html#arithmetic-of-the-exponents) gives $M\mid(x-y)$ when $x\ne y$. This also holds if $x=y$. Conversely, adding a multiple of $M$ preserves every congruence.

### Product of Residue Classes

The theorem says that the map

\\[
[x]\_M\longmapsto \bigl([x]\_{m_1},\ldots,[x]\_{m_k}\bigr)
\\]

is a bijection from $\mathbb{Z}/M\mathbb{Z}$ to the product of the residue-class sets $\mathbb{Z}/m\_i\mathbb{Z}$. It is well-defined because every $m\_i$ divides $M$, and it preserves addition and multiplication in each coordinate by the definitions of those operations on classes.

## Two Moduli with a Common Divisor

Let $m,n>0$ and consider

\\[
x\equiv a\pmod m,\qquad x\equiv b\pmod n.
\\]

- **Compatibility.** The system is solvable if and only if $\gcd(m,n)\mid(b-a)$.
- **All solutions.** When compatible, the solution set is a single residue class modulo $\operatorname{lcm}(m,n)$.

_Proof._

A solution has the form $x=a+mu=b+nv$. Thus the system is solvable exactly when the integer linear equation
\\[
mu-nv=b-a
\\]
is solvable. By the [criterion for linear Diophantine equations](/mathematics/the-euclidean-algorithm.html#linear-diophantine-equations), this holds exactly when $\gcd(m,n)\mid(b-a)$.

If $x\_0$ is a solution, then $x$ also solves the system if and only if both $m$ and $n$ divide $x-x\_0$. This is equivalent to $\operatorname{lcm}(m,n)\mid(x-x\_0)$ by the common-multiple characterization.
