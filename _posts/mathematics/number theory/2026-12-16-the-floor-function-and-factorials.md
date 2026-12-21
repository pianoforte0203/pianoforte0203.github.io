---
layout: post
title: "The Floor Function and Prime Exponents of Factorials"
classification: "6.4"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Floor Function

The **floor** of a real number $x$ is the integer $\lfloor x\rfloor$ characterized by

\\[
\lfloor x\rfloor\le x<\lfloor x\rfloor+1.
\\]

It counts positive integers in an initial interval. Applied to multiples of prime powers, this count determines the prime exponents of a factorial.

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

For $x\ge0$ and $d\in\mathbb{N}$, the number of positive multiples of $d$ at most $x$ is $\lfloor x/d\rfloor$. They have the form $jd$ with $j\in\mathbb{N}$ and $1\le j\le x/d$.

## Prime Exponents of a Factorial

For $n\in\mathbb{N}\_0$ and a prime $p$,

\\[
v_p(n!)=\sum_{\substack{j\ge1,\,p^j\le n}}
\left\lfloor\frac{n}{p^j}\right\rfloor .
\\]

_Proof._

The [product law for prime exponents](/mathematics/prime-exponents-and-least-common-multiples.html#arithmetic-of-the-exponents) gives $v\_p(n!)=\sum\_{k=1}^n v\_p(k)$. Each $k$ contributes once for every $j\ge1$ with $p^j\mid k$, because these indices are exactly $1,\ldots,v\_p(k)$. Counting those contributions first for fixed $j$ counts the positive multiples of $p^j$ at most $n$. Their number is $\lfloor n/p^j\rfloor$. For $n=0$ the sum is empty.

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
