---
layout: post
title: "The Chinese Remainder Theorem"
classification: "4.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Chinese Remainder Theorem

Let $m_1,\ldots,m_k$ be pairwise coprime positive integers with $m_i\ge2$, and put $M=\prod_{i=1}^k m_i$. For any integers $a_i$, the system

\[
x\equiv a_i\pmod{m_i}\qquad (1\le i\le k)
\]

has exactly one solution class modulo $M$.

<!--more-->

### Constructing the Solution

For each $i$, put $M_i=\prod_{j\ne i}m_j$. Choose an integer $u_i$ with $M_i u_i\equiv1\pmod{m_i}$. Then a solution is

\[
x_0=\sum_{i=1}^k a_i M_i u_i.
\]

_Proof._

If a prime divided both $m_i$ and $M_i$, it would divide some $m_j$ with $j\ne i$ by Euclid's lemma, contrary to pairwise coprimality. Thus $\gcd(M_i,m_i)=1$, and the [modular inverse criterion](/mathematics/linear-congruences-and-modular-inverses.html#invertible-residue-classes) gives $u_i$.

For fixed $j$, every term with $i\ne j$ is divisible by $m_j$, since $m_j\mid M_i$. The term with $i=j$ has remainder class $[a_j]_{m_j}$ by the defining property of $u_j$, so $x_0$ is a solution.

If $x$ and $y$ are two solutions, each $m_i$ divides $x-y$. The prime exponents of $M$ come from disjoint sets of primes, so the [divisibility criterion for exponents](/mathematics/prime-exponents-and-least-common-multiples.html#arithmetic-of-the-exponents) gives $M\mid(x-y)$ when $x\ne y$. This also holds if $x=y$. Conversely, adding a multiple of $M$ preserves every congruence.

### Product of Residue Classes

The theorem says that the map

\[
[x]_M\longmapsto \bigl([x]_{m_1},\ldots,[x]_{m_k}\bigr)
\]

is a bijection from $\mathbb{Z}/M\mathbb{Z}$ to the product of the residue-class sets $\mathbb{Z}/m_i\mathbb{Z}$. It is well-defined because every $m_i$ divides $M$, and it preserves addition and multiplication in each coordinate by the definitions of those operations on classes.

## Two Moduli with a Common Divisor

Let $m,n>0$ and consider

\[
x\equiv a\pmod m,\qquad x\equiv b\pmod n.
\]

- **Compatibility.** The system is solvable if and only if $\gcd(m,n)\mid(b-a)$.
- **All solutions.** When compatible, the solution set is a single residue class modulo $\operatorname{lcm}(m,n)$.

_Proof._

A solution has the form $x=a+mu=b+nv$. Thus the system is solvable exactly when the integer linear equation
\[
mu-nv=b-a
\]
is solvable. By the [criterion for linear Diophantine equations](/mathematics/greatest-common-divisors-and-bezouts-identity.html#linear-diophantine-equations), this holds exactly when $\gcd(m,n)\mid(b-a)$.

If $x_0$ is a solution, then $x$ also solves the system if and only if both $m$ and $n$ divide $x-x_0$. This is equivalent to $\operatorname{lcm}(m,n)\mid(x-x_0)$ by the common-multiple characterization.
