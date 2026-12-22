---
layout: post
title: "Quadratic Reciprocity"
classification: "9.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Quadratic Reciprocity

Let $p,q$ be distinct odd primes. Then

\\[
\left(\frac{p}{q}\right)\left(\frac{q}{p}\right)
=(-1)^{\frac{p-1}{2}\frac{q-1}{2}}.
\\]

The symbols are equal if either prime is congruent to $1$ modulo $4$. They have opposite signs if both primes are congruent to $3$ modulo $4$.

<!--more-->

The proof expresses the sign in [Gauss's lemma](/mathematics/gauss-lemma-and-the-supplementary-laws.html#gausss-lemma) as the parity of a floor sum. The two floor sums then count complementary sets of integer points.

## Gauss's Lemma in Terms of Floors

For an odd integer $a$ coprime to the odd prime $p$, put $h=\frac{p-1}{2}$. Then

\\[
\left(\frac{a}{p}\right)
=(-1)^{\sum_{i=1}^h\left\lfloor\frac{ai}{p}\right\rfloor}.
\\]

_Proof._

For $1\le i\le h$, write $ai=pq\_i+r\_i$ with $1\le r\_i\le p-1$, so that $q\_i=\left\lfloor\frac{ai}{p}\right\rfloor$. Let $t\_i$ be the signed representative of $r\_i$, and let $\nu$ count the negative $t\_i$. The identity $r\_i=t\_i+p$ holds for negative $t\_i$, and otherwise $r\_i=t\_i$. Summing the division equations gives

\\[
a\sum_{i=1}^h i
=p\sum_{i=1}^h q_i+\sum_{i=1}^h t_i+p\nu .
\\]

Reduce this equality modulo $2$. Both $a$ and $p$ are odd. Also, $t\_i$ has the same parity as $\abs{t_i}$, and the $\abs{t_i}$ permute $1,\ldots,h$. Thus $\sum q\_i+\nu$ is even. Gauss's lemma gives the desired sign.

## Counting the Integer Points

Put $h=\frac{p-1}{2}$ and $k=\frac{q-1}{2}$. Consider the $hk$ pairs satisfying $1\le i\le h$ and $1\le j\le k$. None satisfies $pj=qi$, since that would imply $p\mid i$.

For fixed $i$, the number of $j$ with $pj<qi$ is $\left\lfloor\frac{qi}{p}\right\rfloor$. The quotient is nonintegral and is less than $\frac{q}{2}$, so all counted integers lie in the required range. Likewise, for fixed $j$, the number of $i$ with $qi<pj$ is $\left\lfloor\frac{pj}{q}\right\rfloor$. The two counts partition the rectangle, giving

\\[
\sum_{i=1}^h\left\lfloor\frac{qi}{p}\right\rfloor
+\sum_{j=1}^k\left\lfloor\frac{pj}{q}\right\rfloor
=hk.
\\]

The floor formula gives the two Legendre symbols as the signs of these two sums. Their product is $(-1)^{hk}$, as claimed.

## The Symbol of Three

For an odd prime $p\ne3$,

\\[
\left(\frac{3}{p}\right)=
\begin{cases}
1,&p\equiv 1\text{ or }-1\pmod{12},\cr
-1,&p\equiv 5\text{ or }-5\pmod{12}.
\end{cases}
\\]

Indeed, reciprocity with $q=3$ gives $\left(\frac{3}{p}\right)=(-1)^{\frac{p-1}{2}}\left(\frac{p}{3}\right)$. The two units modulo $3$ have square $1$, so $\left(\frac{p}{3}\right)$ is $1$ for $p\equiv1\pmod3$ and $-1$ for $p\equiv-1\pmod3$. Combining these signs with the sign from $p$ modulo $4$ gives the four classes modulo $12$.
