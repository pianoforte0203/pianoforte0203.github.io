---
layout: post
title: "Fermat Congruences and Pseudoprimes"
classification: "5.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Pseudoprimes

For $n>1$ and $\gcd(a,n)=1$, consider the congruence

\\[
a^{n-1}\equiv1\pmod n.
\\]

[Fermat's little theorem](/mathematics/fermats-little-theorem.html) gives this congruence for every coprime base when $n$ is prime. A composite $n$ satisfying it is a **Fermat pseudoprime to base $a$**.

<!--more-->

The congruence depends only on the residue class of $a$. Its invertible solution classes contain $[1]\_n$ and are closed under multiplication and inversion. The product law follows from $(ab)^{n-1}=a^{n-1}b^{n-1}$. If $au\equiv1$ and $a^{n-1}\equiv1$, then

\\[
u^{n-1}\equiv a^{n-1}u^{n-1}\equiv(au)^{n-1}\equiv1\pmod n.
\\]

## Carmichael Numbers

A **Carmichael number** is a composite integer $n>1$ such that

\\[
a^{n-1}\equiv1\pmod n\qquad\text{whenever }\gcd(a,n)=1.
\\]

A positive integer is **squarefree** if no square of a prime divides it. A sufficient condition for a composite $n$ to be a Carmichael number is

\\[
n=p_1\cdots p_k\text{ with distinct primes }p_i,\qquad
p_i-1\mid n-1\quad(1\le i\le k).
\\]

_Proof._

For $\gcd(a,n)=1$, every $p\_i$ is coprime to $a$. Write $n-1=(p\_i-1)t\_i$ with $t\_i\in\mathbb{N}$. Fermat's little theorem gives

\\[
a^{n-1}=(a^{p_i-1})^{t_i}\equiv1\pmod{p_i}.
\\]

Since the $p\_i$ are pairwise coprime, these congruences combine by the [Chinese remainder theorem](/mathematics/the-chinese-remainder-theorem.html) to give $a^{n-1}\equiv1\pmod n$.

### Squarefreeness and the All-Base Form

Every Carmichael number is squarefree. Moreover, for composite $n>1$ the Carmichael property is equivalent to

\\[
a^n\equiv a\pmod n\qquad\text{for every }a\in\mathbb{Z}.
\\]

<details markdown="1"> <summary> Proof </summary>

**Squarefreeness.** Suppose $n$ is Carmichael and $p^2\mid n$ for some prime $p$. Write $n=pw$. Then $p\mid w$, so $n\mid w^2$. Every prime divisor of $n$ divides $w$, by $p\mid w$ and Euclid's lemma. Thus $1+w$ is coprime to $n$. The binomial theorem gives
\\[
(1+w)^{n-1}\equiv 1+(n-1)w\pmod n
\\]
because all terms of degree at least two in $w$ are multiples of $n$. The Carmichael property would give $pw\mid(n-1)w$, hence $p\mid n-1$ by cancellation. This contradicts $p\mid n$.

**All-base congruence.** Now suppose $n$ is Carmichael, so it is a product of distinct primes. Fix any integer $a$ and any prime $p\mid n$. If $p\mid a$, then $a^n\equiv a\equiv0\pmod p$. If $p\nmid a$, the Chinese remainder theorem gives an integer $u$ congruent to $a$ modulo $p$ and to $1$ modulo every other prime divisor of $n$. Then $u$ is coprime to $n$, so $u^n\equiv u\pmod n$. Reducing modulo $p$ shows $a^n\equiv a\pmod p$. Combining the congruences over the distinct prime divisors gives $a^n\equiv a\pmod n$.

**Converse.** If the all-base congruence holds and $\gcd(a,n)=1$, then the class of $a$ is invertible. Cancelling it gives $a^{n-1}\equiv1\pmod n$.

</details>
