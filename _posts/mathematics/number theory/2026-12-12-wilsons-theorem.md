---
layout: post
title: "Wilson's Theorem"
classification: "5.4"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Wilson's Theorem

For every integer $n>1$,

\\[
n\text{ is prime}\quad\Longleftrightarrow\quad (n-1)!\equiv-1\pmod n.
\\]

The forward direction follows by pairing nonzero residue classes with their multiplicative inverses. The reverse direction uses a proper divisor of a composite integer.

<!--more-->

### Inverse Pairs

For a prime $p$, a nonzero class $[a]\_p$ is its own inverse exactly when

\\[
a\equiv 1\pmod p\quad\text{or}\quad a\equiv-1\pmod p.
\\]

Indeed, a class is its own inverse when $a^2\equiv1\pmod p$. Factoring $a^2-1=(a-1)(a+1)$ and using [Euclid's lemma](/mathematics/prime-factorization.html#euclids-lemma) gives the two possibilities. Each has square $1$.

_Proof._

**Prime modulus.** Suppose $n=p$ is prime. By the [inverse criterion](/mathematics/linear-congruences-and-modular-inverses.html#invertible-residue-classes), each nonzero class has a unique inverse, and the inverse of that inverse is the original class. The classes other than $[1]\_p$ and $[-1]\_p$ therefore partition into pairs with product $[1]\_p$. If $p$ is odd, the two remaining classes are distinct and their product is $[-1]\_p$. If $p=2$, the sole nonzero class is both $[1]\_p$ and $[-1]\_p$. In either case, the product of all nonzero classes is $[-1]\_p$.

**Converse.** If $n$ is composite, choose a proper divisor $d$ with $1<d<n$. Then $d$ divides $(n-1)!$ because it is one of the factors. If $(n-1)!\equiv-1\pmod n$, then $n\mid((n-1)!+1)$, and hence $d\mid((n-1)!+1)$. Subtracting gives $d\mid1$, a contradiction.

## Square Roots of Minus One

For an odd prime $p$, the following equivalence holds:

\\[
\exists x\in\mathbb{Z},\quad x^2\equiv-1\pmod p
\qquad\Longleftrightarrow\qquad p\equiv1\pmod4.
\\]

_Proof._

Write $p=2k+1$. Pair the factors $j$ and $p-j$ in $(p-1)!$ for $j=1,\ldots,k$. This gives

\\[
(p-1)!\equiv (-1)^k(k!)^2\pmod p.
\\]

By Wilson's theorem, $(k!)^2\equiv(-1)^{k+1}\pmod p$. If $p\equiv1\pmod4$, then $k$ is even and the class of $k!$ gives a square root of $-1$.

If $p\equiv3\pmod4$, then $k$ is odd. Suppose $x^2\equiv-1\pmod p$. Its class is nonzero, so [Fermat's little theorem](/mathematics/fermats-little-theorem.html) gives $x^{p-1}\equiv1\pmod p$. But $x^{p-1}=(x^2)^k\equiv(-1)^k=-1\pmod p$, a contradiction for odd $p$.
