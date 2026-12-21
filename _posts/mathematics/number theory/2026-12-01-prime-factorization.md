---
layout: post
title: "Primes and Unique Factorization"
classification: "3.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Prime and Composite Numbers

For an integer $n>1$,

- $n$ is **prime** if its only positive divisors are $1$ and $n$.
- $n$ is **composite** if it has a positive divisor strictly between $1$ and $n$.

The distinction leads to a description of every positive integer as a finite product of primes.

<!--more-->

Equivalently, $n$ is composite if and only if it has a factorization

\\[
n=ab,\qquad 1<a,b<n.
\\]

A proper divisor $a>1$ gives an exact positive integer quotient $b$ by [integer division](/mathematics/the-division-algorithm.html#exact-integer-quotients). Since $a<n$, the quotient is greater than $1$, and $a>1$ gives $b<n$. The reverse implication uses $a$ as a proper divisor.

## Euclid's Lemma

Let $p$ be prime and $a,b\in\mathbb{Z}$. Then

\\[
p\mid ab\quad\Longrightarrow\quad p\mid a\ \lor\ p\mid b.
\\]

More generally, if a prime divides a nonempty finite product, it divides a factor of the product.

_Proof._

If $p\nmid a$, the primality of $p$ gives $\gcd(p,a)=1$. By [coprime cancellation](/mathematics/greatest-common-divisors-and-bezouts-identity.html#coprimality-and-cancellation), $p\mid ab$ then implies $p\mid b$.

For the general statement, induct on the number of factors. With one factor the statement is immediate. In the successor step, write the product as the product of the earlier factors times the final factor. The two-factor lemma either gives divisibility of the final factor or gives divisibility of the earlier product, to which the induction hypothesis applies.

## The Fundamental Theorem of Arithmetic

Every positive integer is a finite product of primes. The product is unique up to the order of its factors. The empty product represents $1$.

_Proof._

We use [strong induction](/mathematics/defining-the-natural-numbers.html#strong-induction) on $n\ge1$.

**Existence.** For $n=1$ use the empty product. For prime $n$ use the one-factor product. If $n$ is composite, write $n=ab$ with $1<a,b<n$. The induction hypothesis supplies prime factorizations of both $a$ and $b$, and concatenating them gives one of $n$.

**Uniqueness.** A nonempty product of primes is at least $2$, so the factorization of $1$ is unique. For $n>1$, suppose two prime products both equal $n$. Choose a prime $p$ from the first product. Euclid's lemma makes $p$ a divisor of a prime factor in the second product, so that factor also equals $p$. After cancelling $p$, both remaining products equal the same positive integer smaller than $n$. By the induction hypothesis their factors agree up to order. Restoring $p$ proves uniqueness.

For $n\ne0$, the sign and the prime factorization of $\abs{n}$ determine $n$. In particular, the units $1$ and $-1$ have no prime factors.
