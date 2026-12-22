---
layout: post
title: "Sums of Squares"
classification: "10.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Representations by Squares

For $k\ge1$, let

\\[
S_k=\left\lbrace \sum_{i=1}^{k} x_i^2\ \middle|\ x_i\in\mathbb{Z}\right\rbrace.
\\]

Zero coordinates are allowed, so $S_k\subseteq S_{k+1}$. For two squares there is a criterion in terms of the prime factorization. Four squares suffice for every nonnegative integer.

<!--more-->

## Sums of Two Squares

**Fermat's two-square theorem.** For every $n>0$,

\\[
n\in S_2
\quad\Longleftrightarrow\quad
2\mid v_p(n)\quad\text{for every prime }p\equiv3\pmod4.
\\]

### Which Primes Are Sums of Two Squares?

The prime $2=1^2+1^2$ belongs to $S_2$. For odd $p\equiv1\pmod4$, the [supplementary law for $-1$](/mathematics/gauss-lemma-and-the-supplementary-laws.html#the-symbol-of-minus-one) gives $u^2\equiv-1\pmod p$ for some $u$. Let $r$ be the largest nonnegative integer with $r^2<p$. Since $p$ is prime, $(r+1)^2>p$. Thus more than $p$ pairs $(a,b)$ satisfy $0\le a,b\le r$.

Two distinct pairs give the same class $[a-ub]\_p$. Subtracting them gives integers $x,y$, at least one nonzero, with $\abs{x},\abs{y}\le r$ and $x\equiv uy\pmod p$. Consequently,

\\[
x^2+y^2\equiv0\pmod p,\qquad 0<x^2+y^2\le2r^2<2p.
\\]

The only multiple of $p$ in this range is $p$, so $p\in S_2$.

### The Criterion for Arbitrary Integers

If $p\equiv3\pmod4$ divides $x^2+y^2$, then $p\mid x$ and $p\mid y$. Indeed, if $y$ is invertible modulo $p$, the unit $[x]\_p[y]\_p^{-1}$ would square to $-1$, contrary to the supplementary law. Once $p\mid y$, the congruence gives $p\mid x$. If $n=x^2+y^2>0$, set $t=v_p(\gcd(x,y))$ and write $x=p^t x_0$, $y=p^t y_0$. The remaining sum $x_0^2+y_0^2$ is coprime to $p$ by the preceding implication, so $v_p(n)=2t$.

Conversely, every even power $p^{2t}$ is itself a square. The primes $2$ and $p\equiv1\pmod4$ belong to $S_2$, and $S_2$ is closed under products by the identity

\\[
(a^2+b^2)(c^2+d^2)=(ac-bd)^2+(ad+bc)^2.
\\]

If the displayed prime-exponent criterion holds, every prime power in $n$ belongs to $S_2$. Taking their product proves sufficiency, including $n=1$ as the empty product.

## Sums of Three Squares

**Legendre's three-square theorem.** For $n>0$,

\\[
n\in S_3
\quad\Longleftrightarrow\quad
n\ne 4^a(8b+7)\quad\text{for all }a,b\in\mathbb{N}_0.
\\]

The obstruction follows from two congruences. A square modulo $8$ is $0$, $1$, or $4$. The sum of three such residues cannot be $7$ modulo $8$. Also, if a sum of three squares is divisible by $4$, every coordinate is even, because each square contributes $0$ or $1$ modulo $4$. Dividing the coordinates by $2$ removes a factor of $4$ from the sum. Repeating this step rules out every $4^a(8b+7)$. Legendre's theorem gives the converse.

## Sums of Four Squares

**Lagrange's four-square theorem.** Every nonnegative integer belongs to $S_4$.

### Euler's Product Identity

Put $Q(x)=x_0^2+x_1^2+x_2^2+x_3^2$ for $x=(x_0,x_1,x_2,x_3)$. For integer vectors $x,y$,

\\[
\begin{aligned}
Q(x)Q(y)&=Q(z),\cr
z_0&=x_0y_0+x_1y_1+x_2y_2+x_3y_3,\cr
z_1&=x_0y_1-x_1y_0+x_2y_3-x_3y_2,\cr
z_2&=x_0y_2-x_2y_0+x_3y_1-x_1y_3,\cr
z_3&=x_0y_3-x_3y_0+x_1y_2-x_2y_1.
\end{aligned}
\\]

On expanding $Q(z)$, the cross terms cancel in pairs, and each term $x_i^2y_j^2$ occurs once. Thus $S_4$ is closed under products. It suffices to show that every prime is in $S_4$, since $0$ and $1$ are already in $S_4$.

### A Small Multiple of an Odd Prime

The prime $2$ is already in $S_2$. For an odd prime $p$, put $h=\frac{p-1}{2}$ and consider the classes of $a^2$ and of $-1-b^2$ for $0\le a,b\le h$. Each set has $h+1$ members. Indeed, if two integers in this range have equal squares modulo $p$, their difference or sum is divisible by $p$, which forces the integers to be equal. The two sets share a class because $2(h+1)=p+1$. Hence there are $a,b$ in this range with

\\[
1+a^2+b^2=mp,\qquad 1\le m<p.
\\]

Here the left-hand side is positive and at most $1+2h^2<p^2$. This gives a multiple of $p$ in $S_4$ with multiplier less than $p$.

### Descent on the Multiplier

Take the least positive $m$ with $mp=Q(x)$. We have $m<p$. If $m$ is even, the number of odd coordinates of $x$ is even. Pair the four coordinates so that each pair has the same parity. For each such pair $u,v$,

\\[
\left(\frac{u+v}{2}\right)^2+\left(\frac{u-v}{2}\right)^2
=\frac{u^2+v^2}{2}.
\\]

Doing this for both pairs gives a four-square representation of $\frac{m}{2}p$, contradicting minimality. Thus $m$ is odd.

Suppose $m>1$. Choose $y_i\equiv x_i\pmod m$ with $\abs{y_i}\le\frac{m-1}{2}$ for each coordinate. Then $Q(y)\equiv0\pmod m$ and $Q(y)\le(m-1)^2<m^2$. If $Q(y)=0$, every $x_i$ is divisible by $m$, so $m^2\mid mp$, contrary to $1<m<p$. Hence $Q(y)=mk$ with $1\le k<m$.

Apply Euler's identity to $x,y$. The first coordinate $z_0$ is congruent to $Q(x)\equiv0\pmod m$, and the other three are zero modulo $m$ because $y_i\equiv x_i\pmod m$. Dividing every $z_i$ by $m$ gives a four-square representation of $kp$, since $Q(z)=(mp)(mk)$. This contradicts the least choice of $m$. Therefore $m=1$, so $p\in S_4$.
