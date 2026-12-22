---
layout: post
title: "The Floor Function"
classification: "6.3"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/summatory-divisor-identities.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Floor Function

The **floor** of a real number $x$ is the integer $\lfloor x\rfloor$ characterized by

\\[
\lfloor x\rfloor\le x<\lfloor x\rfloor+1.
\\]

Counting multiples with the floor function gives both the prime exponents of a factorial and formulas for sums of divisor functions.

<!--more-->

For a rational number $x=a/b$ with $b>0$, divide $a=bq+r$ with $0\le r<b$. Then $x=q+r/b$ lies in $[q,q+1)$, so $\lfloor x\rfloor=q$.

For a real $x$, the Archimedean property gives a natural number $N$ greater than both $x$ and $-x$. The integers between $-N$ and $N$ that are at most $x$ form a nonempty finite set. Let $q$ be its largest element. Since $x<N$, if $q+1\le x$ then $q+1$ would belong to the same set, contradicting maximality. Thus $q\le x<q+1$. In either case uniqueness follows because distinct integers differ by at least $1$.

### Translation, Addition, and Multiples

For real $x,y$ and integer $k$,

\\[
\lfloor x+k\rfloor=\lfloor x\rfloor+k,\qquad
\lfloor x\rfloor+\lfloor y\rfloor
\le\lfloor x+y\rfloor
\le\lfloor x\rfloor+\lfloor y\rfloor+1.
\\]

The first identity follows by translating the defining interval by $k$. For the bounds, put $q=\lfloor x\rfloor$ and $r=\lfloor y\rfloor$. Adding the two defining intervals gives $q+r\le x+y<q+r+2$, proving both inequalities.

For $x\ge0$ and $d\in\mathbb{N}$, the number of positive multiples of $d$ at most $x$ is $\left\lfloor\frac{x}{d}\right\rfloor$. They have the form $jd$ with $j\in\mathbb{N}$ and $1\le j\le x/d$.

## Prime Exponents of a Factorial

For $n\in\mathbb{N}\_0$ and a prime $p$,

\\[
v_p(n!)=\sum_{\substack{j\ge1,\,p^j\le n}}
\left\lfloor\frac{n}{p^j}\right\rfloor .
\\]

_Proof._

The [product law for prime exponents](/mathematics/prime-exponents-and-least-common-multiples.html#arithmetic-of-the-exponents) gives $v\_p(n!)=\sum\_{k=1}^n v\_p(k)$. Each $k$ contributes once for every $j\ge1$ with $p^j\mid k$, because these indices are exactly $1,\ldots,v\_p(k)$. Counting those contributions first for fixed $j$ counts the positive multiples of $p^j$ at most $n$. Their number is $\left\lfloor\frac{n}{p^j}\right\rfloor$. For $n=0$ the sum is empty.

### Binomial Coefficients

For $0\le r\le n$, the prime exponent in a binomial coefficient is

\\[
v_p\left(\binom nr\right)=
\sum_{\substack{j\ge1,\,p^j\le n}}
\left(
\left\lfloor\frac{n}{p^j}\right\rfloor
-\left\lfloor\frac{r}{p^j}\right\rfloor
-\left\lfloor\frac{n-r}{p^j}\right\rfloor
\right).
\\]

Each summand is $0$ or $1$. This follows by applying the floor bounds to $x=r/p^j$ and $y=(n-r)/p^j$. In particular, the factorial exponent formula gives $v\_p(r!(n-r)!)\le v\_p(n!)$ for every prime. The prime-exponent criterion therefore shows directly that $r!(n-r)!$ divides $n!$. Taking prime exponents in $n!=r!(n-r)!\binom nr$ yields the formula.

## Summing a Divisor Sum

Let $f$ be an arithmetic function and put $F(n)=\sum\_{d\mid n} f(d)$. For a positive integer $N$,

\\[
\sum_{n=1}^{N}F(n)
=\sum_{d=1}^{N} f(d)\left\lfloor\frac{N}{d}\right\rfloor .
\\]

On the left, contributions are grouped by the integer $n$. On the right, they are grouped by a divisor common to all its multiples up to $N$.

_Proof._

Each term $f(d)$ on the left comes from a pair $(n,d)$ with $d\mid n$ and $1\le n\le N$. Writing $n=dk$ identifies these pairs with positive pairs $(d,k)$ satisfying $dk\le N$. Thus

\\[
\begin{aligned}
\sum_{n=1}^{N}\sum_{d\mid n}f(d)
&=\sum_{\substack{d,k\in\mathbb{N},\,dk\le N}}f(d)\cr
&=\sum_{d=1}^{N} f(d)\left\lfloor\frac{N}{d}\right\rfloor.
\end{aligned}
\\]

The last equality counts the allowed $k$ for fixed $d$.

### Divisor Counts, Divisor Powers, and Möbius Sums

Applying the identity to $I\_s(d)=d^s$, and then to $\mu$, gives

\\[
\begin{aligned}
\sum_{n=1}^{N}\sigma_s(n)
 &=\sum_{d=1}^{N}d^s\left\lfloor\frac{N}{d}\right\rfloor,\cr
\sum_{d=1}^{N}\mu(d)\left\lfloor\frac{N}{d}\right\rfloor
 &=1.
\end{aligned}
\\]

The first formula includes the summatory functions of $\tau$ and $\sigma$ at $s=0$ and $s=1$, respectively. For the second, the [divisor sum of $\mu$](/mathematics/dirichlet-convolution-and-mobius-inversion.html#the-möbius-function) equals $\varepsilon(n)$, whose sum from $1$ to $N$ is $1$.

## Pairing Below the Hyperbola

Let $r$ be the greatest nonnegative integer with $r^2\le N$. Then

\\[
\sum_{n=1}^{N}\tau(n)=
2\sum_{d=1}^{r}\left\lfloor\frac{N}{d}\right\rfloor-r^2.
\\]

_Proof._

The left side counts positive pairs $(d,k)$ with $dk\le N$. Since $(r+1)^2>N$, each pair has $d\le r$ or $k\le r$. The number with $d\le r$ is $\sum\_{d=1}^r\left\lfloor\frac{N}{d}\right\rfloor$, and symmetry gives the same count when $k\le r$. The overlap consists of all $r^2$ pairs in the square $1\le d,k\le r$, because $dk\le r^2\le N$. Subtracting this overlap gives the formula.
