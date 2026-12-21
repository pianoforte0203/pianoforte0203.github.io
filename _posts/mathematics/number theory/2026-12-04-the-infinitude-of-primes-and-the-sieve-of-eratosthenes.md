---
layout: post
title: "The Infinitude of Primes and the Sieve of Eratosthenes"
classification: "3.4"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Infinitely Many Primes

Every finite list of primes omits a prime. A prime divisor of one plus their product lies outside the list.

<!--more-->

_Proof._

For a finite list $p\_1,\ldots,p\_k$, set
\\[
M=1+\prod_{i=1}^k p_i.
\\]
We have $M>1$, so [prime factorization](/mathematics/prime-factorization.html#the-fundamental-theorem-of-arithmetic) gives a prime divisor of $M$. Each $p\_i$ divides $M-1$. If it also divided $M$, it would divide $M-(M-1)=1$, which contradicts $p\_i>1$. Thus the prime divisor of $M$ is absent from the list.

For a fixed bound $N$, the set of positive integers at most $N$ is finite, so it contains only finitely many primes. The statement above therefore implies that primes are unbounded.

## Small Prime Divisors

If $n>1$ is composite, its least prime divisor $p$ satisfies

\\[
p^2\le n.
\\]

_Proof._

Write $n=ab$ with $1<a\le b$. Then $a^2\le n$. A prime divisor $q$ of $a$ satisfies $q\le a$ by the size bound for divisibility. Since $q\mid n$, minimality of $p$ gives $p\le q$. Thus $p^2\le q^2\le a^2\le n$.

## The Sieve of Eratosthenes

Let $N\ge2$. To list the primes at most $N$, use the following procedure.

1. Start with the unmarked integers $2,\ldots,N$ and visit them in increasing order.
2. At an unmarked entry $p$ with $p^2\le N$, mark
   \\[
   p^2,\ p^2+p,\ p^2+2p,\ \ldots
   \\]
   through the last multiple at most $N$.
3. Stop when the next unmarked entry has square greater than $N$, or when the entries are exhausted. The unmarked entries are exactly the primes at most $N$.

_Proof._

A marked integer is at least $p^2$ and divisible by $p\ge2$, so it is composite. In particular, every prime stays unmarked.

For any composite $n\le N$, let $p$ be its least prime divisor. By the small-divisor bound, $p^2\le n\le N$. The procedure therefore reaches the unmarked prime $p$ before stopping. Since $n$ is a multiple of $p$ at least $p^2$, it is marked at that step.

Starting at $p^2$ avoids repeating all smaller composite multiples. If $2\le k<p$, choose a prime divisor $q$ of $k$. Then $q<p$, and $kp$ is divisible by $q$ and at least $q^2$. Whenever $kp\le N$, the earlier step at $q$ has already marked it.
