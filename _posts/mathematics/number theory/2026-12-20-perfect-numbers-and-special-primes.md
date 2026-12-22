---
layout: post
title: "Perfect Numbers and Special Primes"
classification: "10.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Perfect Numbers

A positive integer $n$ is **perfect** if the sum of its positive proper divisors equals $n$. In terms of the [divisor sum](/mathematics/multiplicative-arithmetic-functions.html#counting-and-summing-divisors), this is equivalent to

\\[
\sum_{d\mid n,\ d<n}d=n
\quad\Longleftrightarrow\quad
\sigma_1(n)=2n.
\\]

The multiplicativity of $\sigma\_1$ determines the structure of every even perfect number.

<!--more-->

## Mersenne Numbers

The **Mersenne numbers** are

\\[
M_n=2^n-1\qquad(n\in\mathbb{N}_0).
\\]

A prime of this form is a **Mersenne prime**. The exponents inherit a divisibility relation from the Euclidean algorithm:

\\[
\gcd(M_m,M_n)=M_{\gcd(m,n)}\qquad(m,n\in\mathbb{N}_0).
\\]

_Proof._

For $m>0$, write $n=mq+r$ with $0\le r<m$. Since $2^m\equiv1\pmod{M_m}$, we have $M_n\equiv M_r\pmod{M_m}$. Hence $\gcd(M_m,M_n)=\gcd(M_m,M_r)$. Iterating through the [Euclidean algorithm](/mathematics/greatest-common-divisors-and-bezouts-identity.html#the-euclidean-algorithm) ends at $\gcd(M_d,M_0)=M_d$, where $d=\gcd(m,n)$. The formula also holds when one of the starting indices is zero.

In particular, $m\mid n$ implies $M_m\mid M_n$. If $n=ab$ with $1<a<n$, then $1<M_a<M_n$, so $M_n$ is composite. Thus $M_n$ can be prime only when $n$ is prime.

## Even Perfect Numbers

**Euclid–Euler theorem.** An even positive integer $n$ is perfect if and only if

\\[
n=2^{k-1}(2^k-1)
\quad\text{for some }k\ge2\text{ with }2^k-1\text{ prime}.
\\]

_Proof._

If $p=2^k-1$ is prime, then $p$ is odd. Multiplicativity and the prime-power divisor sum give

\\[
\sigma_1(2^{k-1}p)=(2^k-1)(p+1)=2^kp=2(2^{k-1}p).
\\]

Conversely, write an even perfect number as $n=2^{k-1}m$, with $k\ge2$ and $m$ odd. Its divisor-sum identity becomes

\\[
(2^k-1)\sigma_1(m)=2^km.
\\]

Since $2^k-1$ and $2^k$ are coprime, $m=(2^k-1)t$ for some positive integer $t$. The equality gives $\sigma\_1(m)=2^kt=m+t$. If $t>1$, then $1$, $t$, and $m$ are distinct positive divisors of $m$, forcing $\sigma\_1(m)\ge1+t+m$. Thus $t=1$. Now $m=2^k-1>1$ and $\sigma\_1(m)=m+1$, so $m$ is prime.

## Fermat Numbers

The **Fermat numbers** are

\\[
F_j=2^{2^j}+1\qquad(j\in\mathbb{N}_0).
\\]

These are the candidates for primes of the form $2^n+1$ with $n\ge1$. Write $n=2^j q$ with $q$ odd. If $q>1$, reduction modulo $2^{2^j}+1$ gives $2^n+1\equiv(-1)^q+1=0$. The divisor is strictly between $1$ and $2^n+1$, so primality forces $q=1$.

The Fermat numbers satisfy

\\[
\prod_{j=0}^{k-1}F_j=F_k-2\qquad(k\in\mathbb{N}_0).
\\]

For $k=0$, both sides equal $1$. The step follows by multiplying by $F_k$ and using

\\[
(F_k-2)F_k
=(2^{2^k}-1)(2^{2^k}+1)
=2^{2^{k+1}}-1=F_{k+1}-2.
\\]

For $i<k$, this implies $F_k\equiv2\pmod{F_i}$. Since $F_i$ is odd, $\gcd(F_i,F_k)=1$.
