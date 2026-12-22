---
layout: post
title: "Multiplicative Functions and Divisor Sums"
classification: "6.1"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/divisor-counts-and-divisor-sums.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## Arithmetic Functions

An **arithmetic function** is a complex-valued sequence indexed by the positive integers.

\\[
f\colon\mathbb{N}\to\mathbb{C}.
\\]

Up to this point we have constructed the rational numbers. We use the familiar real and complex numbers and their usual arithmetic as background here. Divisibility singles out functions whose values at prime powers determine all their values. Divisor counts and sums of divisor powers have this property.

<!--more-->

### Multiplicativity

An arithmetic function $f$ is **multiplicative** if

\\[
f(1)=1,\qquad f(ab)=f(a)f(b)\quad\text{whenever }\gcd(a,b)=1.
\\]

It is **completely multiplicative** if $f(1)=1$ and the product identity holds for all positive integers $a,b$.

For every integer $s$, the power function $I\_s(n)=n^s$ is completely multiplicative by the [laws of integer exponents](/mathematics/rational-arithmetic-and-division.html#laws-of-integer-exponents). Its values lie in $\mathbb{Q}\subseteq\mathbb{C}$.

### Pointwise Constructions

Let $f$ and $g$ be multiplicative. Each of the following gives another multiplicative function.

- **Product.** $h(n)=f(n)g(n)$.
- **Quotient.** $h(n)=f(n)/g(n)$ if $g(n)\ne0$ for every $n$.
- **Complex conjugation.** $h(n)=\overline{f(n)}$.
- **Absolute value.** $h(n)=\abs{f(n)}$.

For coprime $a,b$, substitute $f(ab)=f(a)f(b)$ and $g(ab)=g(a)g(b)$. Products and quotients can then be grouped by argument, giving $h(ab)=h(a)h(b)$. Conjugation and absolute value preserve products in $\mathbb{C}$, giving the same conclusion for the last two constructions. In every case $h(1)=1$. These arguments also preserve complete multiplicativity.

## Values at Prime Powers

Suppose

\\[
n=\prod_{i=1}^{r}p_i^{e_i},\qquad e_i\ge1,
\\]

is the prime factorization of $n$, with distinct primes $p\_i$. For a multiplicative function,

\\[
f(n)=\prod_{i=1}^{r} f(p_i^{e_i}).
\\]

Conversely, arbitrary complex values at positive powers of primes determine a unique multiplicative function by this formula and $f(1)=1$.

_Proof._

The prime-power factors are pairwise coprime. Start with the empty product, where the formula is $f(1)=1$. Appending $p\_i^{e_i}$ multiplies the value by $f(p\_i^{e_i})$, since $p\_i$ is absent from the earlier prime factors. This gives the formula by induction on $r$.

For the converse, assign the proposed values at prime powers and use the displayed product for every positive integer. Unique factorization makes the result well-defined. If $a$ and $b$ are coprime, their sets of prime factors are disjoint. The product defining $f(ab)$ then splits into the products for $a$ and $b$. Thus the function is multiplicative, and the first part proves that the extension is unique.

### Values at Primes in the Complete Case

For a completely multiplicative function,

\\[
f(p^e)=f(p)^e\qquad(e\in\mathbb{N}_0).
\\]

At $e=0$ this is the normalization. At a successor it follows from $f(p^{e+1})=f(p^e)f(p)$ and the induction hypothesis. Conversely, assigning values at the primes and extending by these powers gives a completely multiplicative function, since the prime exponents of a product add.

## Positive Divisors

For $n\in\mathbb{N}$, let

\\[
D(n)=\lbrace d\in\mathbb{N}\mid d\mid n\rbrace.
\\]

The factorization of $n$ determines $D(n)$ by bounding the exponent of each prime. This gives product formulas for both the number of divisors and the sum of their powers.

If $n=\prod\_{i=1}^r p\_i^{e_i}$ with distinct $p\_i$ and $e\_i>0$, then

\\[
D(n)=\left\lbrace \prod_{i=1}^r p_i^{j_i}\ \middle|\ 0\le j_i\le e_i,\ j_i\in\mathbb{Z}\right\rbrace.
\\]

This follows from the [prime-exponent criterion for divisibility](/mathematics/prime-exponents-and-least-common-multiples.html#arithmetic-of-the-exponents). Every prime outside the displayed factorization has exponent zero in a divisor. Each allowed exponent tuple gives a different divisor by uniqueness of factorization.

### Divisors of a Coprime Product

If $\gcd(a,b)=1$, multiplication gives a bijection

\\[
D(a)\times D(b)\longrightarrow D(ab),\qquad(d,e)\longmapsto de.
\\]

Indeed, the prime factors of $a$ and $b$ are disjoint. Every divisor of $ab$ splits uniquely by putting its prime powers from $a$ in the first factor and those from $b$ in the second.

## Counting and Summing Divisors

For $s\in\mathbb{Z}$, define

\\[
\sigma_s(n)=\sum_{d\mid n}d^s,\qquad
\tau(n)=\sigma_0(n),\qquad \sigma(n)=\sigma_1(n).
\\]

Here and below, a sum indexed by $d\mid n$ ranges over the positive divisors of $n$. Thus $\tau(n)$ is the number of positive divisors and $\sigma(n)$ is their sum.

For the prime factorization above,

\\[
\tau(n)=\prod_{i=1}^r(e_i+1),\qquad
\sigma_s(n)=\prod_{i=1}^r\left(\sum_{j=0}^{e_i}p_i^{sj}\right).
\\]

Both products equal $1$ when $n=1$. The formula for $\tau$ counts the independent choices $0,\ldots,e\_i$. For $\sigma\_s$, raising a divisor to exponent $s$ gives the product $\prod\_{i=1}^r p\_i^{s j_i}$. Expanding the product of sums gives exactly one such term for each divisor.

### Prime-Power Sums

For a prime $p$ and $e\in\mathbb{N}\_0$,

\\[
\sigma_s(p^e)=
\begin{cases}
e+1,&s=0,\cr
\frac{p^{s(e+1)}-1}{p^s-1},&s\ne0.
\end{cases}
\\]

For $s\ne0$, we have $p^s\ne1$. A positive power of $p>1$ exceeds $1$, and the reciprocal of such a power lies between $0$ and $1$. Multiplying $1+p^s+\cdots+p^{se}$ by $p^s-1$ cancels the intermediate powers and leaves $p^{s(e+1)}-1$.

### Multiplicativity of the Divisor Sums

Each $\sigma\_s$ is multiplicative, and hence so are $\tau$ and $\sigma$. For coprime $a,b$, the divisor bijection gives

\\[
\sigma_s(ab)
=\sum_{d\mid a}\sum_{e\mid b}(de)^s
=\left(\sum_{d\mid a}d^s\right)\left(\sum_{e\mid b}e^s\right).
\\]

The normalization is $\sigma\_s(1)=1$.
