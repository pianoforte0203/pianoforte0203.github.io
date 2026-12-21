---
layout: post
title: "Finite Counting and the Binomial Theorem"
classification: "5.1"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/powers-counting-and-the-binomial-theorem.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## Factorials and the Product Rule

Factorials count arrangements of distinct objects. Dividing these counts by the number of orderings gives the binomial coefficients, which occur in the expansion of a power of a sum.

<!--more-->

The **factorial** is defined on $\mathbb{N}\_0$ by

\\[
0!=1,\qquad (n+1)!=(n+1)n!.
\\]

Its initial value is the empty product, and successive application of the recursion gives $n!=\prod\_{i=1}^n i$.

The **product rule** counts sequential choices. If each partial choice through stage $i-1$ has $m\_i$ extensions to stage $i$, the number of complete choices is

\\[
\prod_{i=1}^r m_i.
\\]

The empty choice gives the initial count $1$. At stage $i$, each partial choice extends in $m\_i$ distinct ways. Thus the count satisfies the product recursion.

## Ordered and Unordered Selections

### Ordered Selections

For $n,r\in\mathbb{N}\_0$,

- A **permutation of $r$ distinct objects** chosen from $n$ distinct objects is an ordered selection without repetition. For $0\le r\le n$, its count is
  \\[
  {}\_nP_r=\prod\_{i=1}^r (n-i+1)=\frac{n!}{(n-r)!}.
  \\]
- An **ordered selection with repetition** has count $n^r$.

Without repetition there are $n-i+1$ choices at position $i$. The factors in the resulting product are precisely the factors of $n!$ after removing $(n-r)!$, giving the exact quotient above. With repetition there are $n$ choices at every position. Taking $r=n$ in the first count gives $n!$ arrangements of all $n$ objects.

### Combinations

A **combination** of $r$ objects chosen from $n$ distinct objects is an $r$-element subset. Its count is the **binomial coefficient**

\\[
{}_nC_r=\binom{n}{r}=\frac{ {}_nP_r}{r!}
=\frac{n!}{r!(n-r)!},\qquad 0\le r\le n.
\\]

Every such subset has $r!$ orderings, so dividing the ordered count by $r!$ gives the formula. Set $\binom nr=0$ for $r<0$ or $r>n$. The binomial coefficients satisfy

- **Symmetry.** $\binom nr=\binom n{n-r}$.
- **Pascal's identity.** For $n\ge1$,
  \\[
  \binom nr=\binom{n-1}{r-1}+\binom{n-1}{r}.
  \\]

Taking complements gives symmetry. For Pascal's identity, fix an object and partition the subsets according to whether they contain it. Those that contain it choose their remaining $r-1$ objects from the other $n-1$, while the others choose all $r$ from those $n-1$ objects.

### Combinations with Repetition

For $n\ge1$ and $r\ge0$, a **combination with repetition** of $r$ objects from $n$ types is a tuple of multiplicities with

\\[
x_1,\ldots,x_n\in\mathbb{N}_0,\qquad x_1+\cdots+x_n=r.
\\]

The number of such tuples is

\\[
{}_nH_r=\binom{n+r-1}{n-1}=\binom{n+r-1}{r}.
\\]

_Proof._

Represent the multiplicities by $r$ stars separated into $n$ groups by $n-1$ bars. The $i$-th group has $x\_i$ stars, and empty groups are allowed. Each string yields just one tuple, and each tuple yields just one string. Choosing the bar positions gives the count.

### Arrangements with Prescribed Multiplicities

Let $m\_1,\ldots,m\_s\in\mathbb{N}\_0$ have sum $n$. The number of arrangements containing $m\_i$ copies of symbol $i$ is the **multinomial coefficient**,

\\[
\binom{n}{m_1,\ldots,m_s}=\frac{n!}{m_1!\cdots m_s!}.
\\]

There are $n!$ arrangements of labelled copies, and each unlabelled arrangement admits $m\_1!\cdots m\_s!$ labellings. The labels can be assigned to the occurrences of each symbol independently.

## The Binomial Theorem

For $a,b\in\mathbb{Z}$ and $n\ge0$,

\\[
(a+b)^n=\sum_{r=0}^n \binom nr a^{n-r}b^r.
\\]

_Proof._

Distribute the product of $n$ copies of $(a+b)$. Each term chooses one summand from each factor. A term with $r$ choices of $b$ equals $a^{n-r}b^r$, and its $r$ positions can be chosen in $\binom nr$ ways. The empty choice for $n=0$ gives $1$.

### Binomial Coefficients Modulo a Prime

For a prime $p$ and $0<r<p$,

\\[
p\mid\binom{p}{r}.
\\]

Consequently, for all $a,b\in\mathbb{Z}$,

\\[
(a+b)^p\equiv a^p+b^p\pmod p.
\\]

_Proof._

The factorial formula gives $r\binom{p}{r}=p\binom{p-1}{r-1}$. Since $p\nmid r$, [Euclid's lemma](/mathematics/prime-factorization.html#euclids-lemma) gives $p\mid\binom{p}{r}$. In the binomial expansion with exponent $p$, all terms except the two endpoints therefore vanish modulo $p$. The endpoints are $a^p$ and $b^p$.
