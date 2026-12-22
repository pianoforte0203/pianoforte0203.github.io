---
layout: post
title: "Dirichlet Convolution and Möbius Inversion"
classification: "6.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Dirichlet Convolution

For arithmetic functions $f,g$, their **Dirichlet convolution** is the function

\\[
(f\ast g)(n)=\sum_{ab=n} f(a)g(b)
=\sum_{d\mid n} f(d)g\left(\frac{n}{d}\right).
\\]

The first sum is over ordered pairs of positive integers.

<!--more-->

Let $\mathbf{1}$ be the arithmetic function with constant value $1$, and define

\\[
\varepsilon(n)=
\begin{cases}
1,&n=1,\cr
0,&n>1.
\end{cases}
\\]

- **Commutativity.** $f\ast g=g\ast f$.
- **Associativity.** $(f\ast g)\ast h=f\ast (g\ast h)$.
- **Identity.** $f\ast \varepsilon=f$.
- **Multiplicativity.** If $f,g$ are multiplicative, then $f\ast g$ is multiplicative.

_Proof._

Swapping $a,b$ in the factor-pair sum proves commutativity. Both bracketings in the associativity law give the same sum, over positive triples with $abc=n$:
\\[
\sum_{abc=n} f(a)g(b)h(c).
\\]
In the sum for $f\ast \varepsilon$, only the factor pair $(n,1)$ contributes, giving the identity.

For coprime $m,n$, the [divisor bijection](/mathematics/multiplicative-arithmetic-functions.html#divisors-of-a-coprime-product) writes each divisor of $mn$ as $de$ with $d\mid m$, $e\mid n$, uniquely. The factors $d,e$ are coprime, as are $\frac{m}{d},\frac{n}{e}$. Since $f,g$ are multiplicative, the summand becomes
\\[
f(de)g\left(\frac{m}{d}\frac{n}{e}\right)
=f(d)g\left(\frac{m}{d}\right)f(e)g\left(\frac{n}{e}\right).
\\]
Summing over $d,e$ separates the sums, giving $(f\ast g)(mn)=(f\ast g)(m)(f\ast g)(n)$. At $1$ the convolution has value $f(1)g(1)=1$.

In this notation a divisor sum is convolution with $\mathbf{1}$. In particular, $\tau=\mathbf{1}\ast \mathbf{1}$ and $\sigma\_s=I\_s\ast \mathbf{1}$.

## Dirichlet Inverses

If $f$ is multiplicative, there is a unique arithmetic function $g$ with

\\[
f\ast g=\varepsilon.
\\]

This function is the **Dirichlet inverse** of $f$, and it is multiplicative.

_Proof._

Set $g(1)=1$. For each prime $p$, define $g$ successively at its powers by

\\[
g(p^r)=-\sum_{j=1}^{r}f(p^j)g(p^{r-j})
\qquad(r\ge1).
\\]

The right side uses only smaller exponents. Extend these values multiplicatively by the [prime-power construction](/mathematics/multiplicative-arithmetic-functions.html#values-at-prime-powers). Then $f\ast g$ is multiplicative. At $p^r$ the term $g(p^r)$ cancels the other terms in the convolution by the defining formula, and at $1$ the value is $1$. Thus $f\ast g=\varepsilon$.

If $h$ also satisfies the identity, then $h=h\ast(f\ast g)=(h\ast f)\ast g=\varepsilon\ast g=g$.

## The Möbius Function

Write $n=\prod\_{i=1}^r p\_i^{e_i}$ with distinct primes $p\_i$ and $e\_i\ge1$. The **Möbius function** $\mu\colon\mathbb{N}\to\lbrace-1,0,1\rbrace$ is

\\[
\mu(n)=
\begin{cases}
(-1)^r,& e_i=1\text{ for every }1\le i\le r,\cr
0,& e_i\ge2\text{ for some }1\le i\le r.
\end{cases}
\\]

The first case is the squarefree case. At $n=1$ the factorization is empty, so $r=0$ and $\mu(1)=1$. Equivalently, with the product over the prime divisors of $n$,

\\[
\mu(n)=\prod_{p\mid n}\mu\bigl(p^{v_p(n)}\bigr),\qquad
\mu(p^e)=
\begin{cases}
-1,& e=1,\cr
0,& e\ge2.
\end{cases}
\\]

This is the multiplicative extension of the specified prime-power values.

The divisor sum of $\mu$ is

\\[
(\mu\ast \mathbf{1})(n)=\sum_{d\mid n}\mu(d)=\varepsilon(n).
\\]

_Proof._

The convolution is multiplicative. At a prime power $p^e$ with $e\ge1$, the sum is $1-1=0$, since $\mu(p^j)=0$ for $j\ge2$. At $1$ it equals $1$. The values at prime powers therefore give the stated identity.

## Möbius Inversion

For arithmetic functions $f,F$,

\\[
F(n)=\sum_{d\mid n} f(d)\ \text{for all }n
\quad\Longleftrightarrow\quad
f(n)=\sum_{d\mid n}\mu(d)F\left(\frac{n}{d}\right)\ \text{for all }n.
\\]

_Proof._

The first relation is $F=f\ast \mathbf{1}$. Convolving with $\mu$ gives
\\[
F\ast \mu=f\ast (\mathbf{1}\ast \mu)=f\ast \varepsilon=f.
\\]
Conversely, $f=F\ast \mu$ gives $f\ast \mathbf{1}=F\ast (\mu\ast \mathbf{1})=F$. Expanding $F\ast \mu$ gives the displayed formula.

As a consequence, $f$ is multiplicative if and only if its divisor-sum function $F$ is multiplicative. One implication uses convolution with $\mathbf{1}$, and the other uses convolution with $\mu$.
