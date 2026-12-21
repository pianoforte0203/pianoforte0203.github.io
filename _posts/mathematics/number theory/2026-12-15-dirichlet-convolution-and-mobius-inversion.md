---
layout: post
title: "Dirichlet Convolution and Möbius Inversion"
classification: "6.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Dirichlet Convolution

For arithmetic functions $f,g$, their **Dirichlet convolution** is the function

\\[
(f\ast g)(n)=\sum_{ab=n} f(a)g(b)
=\sum_{d\mid n} f(d)g(n/d).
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

<details markdown="1"> <summary> Proof of the convolution laws </summary>

Swapping $a,b$ in the factor-pair sum proves commutativity. Both bracketings in the associativity law give the same sum, over positive triples with $abc=n$:
\\[
\sum_{abc=n} f(a)g(b)h(c).
\\]
In the sum for $f\ast \varepsilon$, only the factor pair $(n,1)$ contributes, giving the identity.

For coprime $m,n$, the [divisor bijection](/mathematics/divisor-counts-and-divisor-sums.html#divisors-of-a-coprime-product) writes each divisor of $mn$ as $de$ with $d\mid m$, $e\mid n$, uniquely. The factors $d,e$ are coprime, as are $m/d,n/e$. Since $f,g$ are multiplicative, the summand becomes
\\[
f(de)g\bigl((m/d)(n/e)\bigr)=f(d)g(m/d)\,f(e)g(n/e).
\\]
Summing over $d,e$ separates the sums, giving $(f\ast g)(mn)=(f\ast g)(m)(f\ast g)(n)$. At $1$ the convolution has value $f(1)g(1)=1$.

</details>

In this notation a divisor sum is convolution with $\mathbf{1}$. In particular, $\tau=\mathbf{1}\ast \mathbf{1}$ and $\sigma\_s=I\_s\ast \mathbf{1}$.

## The Möbius Function

For $n\in\mathbb{N}$, let $r$ be the number of its distinct prime divisors. The **Möbius function** is

\\[
\mu(n)=
\begin{cases}
(-1)^r,&n\text{ is squarefree},\cr
0,&n\text{ has a prime divisor of exponent at least }2.
\end{cases}
\\]

The integer $1$ is squarefree with $r=0$, so $\mu(1)=1$. For coprime $a,b$, their prime factorizations have disjoint sets of prime factors. If either contains a square, both $\mu(ab)$ and $\mu(a)\mu(b)$ vanish. Otherwise the numbers of prime factors add, giving $\mu(ab)=\mu(a)\mu(b)$. Thus $\mu$ is multiplicative.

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
f(n)=\sum_{d\mid n}\mu(d)F(n/d)\ \text{for all }n.
\\]

_Proof._

The first relation is $F=f\ast \mathbf{1}$. Convolving with $\mu$ gives
\\[
F\ast \mu=f\ast (\mathbf{1}\ast \mu)=f\ast \varepsilon=f.
\\]
Conversely, $f=F\ast \mu$ gives $f\ast \mathbf{1}=F\ast (\mu\ast \mathbf{1})=F$. Expanding $F\ast \mu$ gives the displayed formula.

As a consequence, $f$ is multiplicative if and only if its divisor-sum function $F$ is multiplicative. One implication uses convolution with $\mathbf{1}$, and the other uses convolution with $\mu$.
