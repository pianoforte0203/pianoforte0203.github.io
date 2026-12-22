---
layout: post
title: "Square Congruences"
classification: "9.5"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Local Square Conditions

For $\gcd(a,n)=1$, the congruence $x^2\equiv a\pmod n$ concerns only invertible classes. A prime dividing both $x$ and $n$ would also divide $a$. The conditions at the prime powers in the factorization of $n$ determine the number of square roots modulo $n$.

<!--more-->

Write $R_a(n)$ for the number of residue classes satisfying $x^2\equiv a\pmod n$. We use $R_a(1)=1$, since modulo $1$ there is one class.

## Odd Prime Powers

Let $p$ be an odd prime and $p\nmid a$. For every $e\ge1$,

\\[
R_a(p^e)=1+\left(\frac{a}{p}\right).
\\]

Thus each root modulo $p$ has exactly one compatible root class at every higher power $p^e$.

_Proof._

There are two roots modulo $p$ when $a$ is a nonzero square and none otherwise. Suppose $x$ represents a root modulo $p^r$, and write $x^2-a=c p^r$. The classes modulo $p^{r+1}$ reducing to $x$ have representatives $x+t p^r$ for $0\le t<p$. Modulo $p^{r+1}$,

\\[
(x+t p^r)^2-a\equiv(c+2xt)p^r.
\\]

Thus a class above $x$ is a root exactly when $c+2xt\equiv0\pmod p$. The coefficient $2x$ is coprime to $p$, since $p$ is odd and $x^2\equiv a\pmod p$ with $p\nmid a$. There is exactly one such class of $t$ by the criterion for a linear congruence. This gives the count at every higher power by induction.

## Powers of Two

Let $a$ be odd. The number of root classes is

\\[
\begin{aligned}
R_a(2)&=1,\cr
R_a(4)&=
\begin{cases}
2,&a\equiv1\pmod4,\cr
0,&\text{otherwise},
\end{cases}\cr
R_a(2^e)&=
\begin{cases}
4,&a\equiv1\pmod8,\cr
0,&\text{otherwise}
\end{cases}
\qquad(e\ge3).
\end{aligned}
\\]

_Proof._

Every root is odd. All odd numbers have square $1$ modulo $8$, which settles the counts for moduli $2$, $4$, and $8$. It also gives necessity of $a\equiv1\pmod8$ for larger powers.

Assume $a\equiv1\pmod8$ and let $r\ge3$. Pair the root classes modulo $2^r$ by the shift $x\mapsto x+2^{r-1}$. This preserves the square modulo $2^r$ and has no fixed class. Moreover, for odd $x$,

\\[
(x+2^{r-1})^2-x^2
=2^r x+2^{2r-2}\equiv2^r\pmod{2^{r+1}}.
\\]

Thus exactly one class of each pair has square $a$ modulo $2^{r+1}$. In passing from a class modulo $2^r$ to the two classes above it modulo $2^{r+1}$, the two representatives differ by $2^r$ and their squares agree modulo $2^{r+1}$. Each pair of roots modulo $2^r$ therefore gives two roots modulo $2^{r+1}$. The count stays four.

## Counting Roots for a Factored Modulus

Suppose $n=2^{e_0}\prod_{i=1}^r p_i^{e_i}$, with distinct odd primes $p_i$ and $\gcd(a,n)=1$. Then

\\[
R_a(n)=
R_a(2^{e_0})\prod_{i=1}^r
\left(1+\left(\frac{a}{p_i}\right)\right).
\\]

The [Chinese remainder map](/mathematics/the-chinese-remainder-theorem.html#product-of-residue-classes) preserves squares and is bijective. A class has square $a$ precisely when each component has square $a$ in its prime-power modulus. The choices of component classes are independent, so their counts multiply. Thus a root exists exactly when every prime-power count is positive.
