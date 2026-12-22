---
layout: post
title: "Totient Identities and Coprime Pairs"
classification: "7.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Divisor Sum of the Totient

For every $n\in\mathbb{N}$,

\\[
\sum_{d\mid n}\varphi(d)=n.
\\]

The divisor sum is multiplicative, and its values at prime powers determine it.

<!--more-->

_Proof._

Write $F=\varphi\ast\mathbf{1}$. The [totient](/mathematics/eulers-totient-function.html#multiplicativity) and $\mathbf{1}$ are both multiplicative, so the [convolution law](/mathematics/dirichlet-convolution-and-mobius-inversion.html#dirichlet-convolution) makes $F$ multiplicative. For a prime $p$ and $e\ge1$,

\\[
F(p^e)=\sum_{j=0}^e\varphi(p^j)
=1+\sum_{j=1}^e\bigl(p^j-p^{j-1}\bigr)
=p^e.
\\]

The sum telescopes. Also, $F(1)=\varphi(1)=1$. Therefore $F$ agrees with the multiplicative function $I\_1(n)=n$ at $1$ and at every prime power. By [determination at prime powers](/mathematics/multiplicative-arithmetic-functions.html#values-at-prime-powers), they agree everywhere.

### Möbius Inversion of the Identity

By [Möbius inversion](/mathematics/dirichlet-convolution-and-mobius-inversion.html#möbius-inversion),

\\[
\varphi(n)=\sum_{d\mid n}\mu(d)\frac{n}{d}
=n\sum_{d\mid n}\frac{\mu(d)}{d}.
\\]

In convolution notation, the divisor sum says $\varphi\ast \mathbf{1}=I\_1$, so $\varphi=I\_1\ast \mu$. Only squarefree divisors contribute to the last sum. For each prime divisor $p$ of $n$, the choice to omit $p$ contributes $1$ and the choice to include it contributes $-1/p$. Thus the sum factors as $\prod\_{p\mid n}(1-1/p)$, giving the prime product formula again.

## Counting Coprime Pairs

Let $C(N)$ be the number of ordered pairs $(a,b)$ with $1\le a,b\le N$ and $\gcd(a,b)=1$. Then

\\[
C(N)=2\sum_{n=1}^{N}\varphi(n)-1
=\sum_{d=1}^{N}\mu(d)\left\lfloor\frac{N}{d}\right\rfloor^2.
\\]

_Proof._

For each second coordinate $b$, there are $\varphi(b)$ coprime pairs with $1\le a\le b$. Interchanging the coordinates counts the other half of the square. The overlap consists of the single diagonal pair $(1,1)$, since $\gcd(a,a)=a$. This proves the first equality.

For the second equality, the sum $\sum\_{d\mid\gcd(a,b)}\mu(d)$ is $1$ when the pair is coprime and $0$ otherwise. Sum this identity over the square and group the contributions by $d$. For fixed $d$, both coordinates must be multiples of $d$ at most $N$. There are $\left\lfloor\frac{N}{d}\right\rfloor^2$ such pairs, giving the second formula.
