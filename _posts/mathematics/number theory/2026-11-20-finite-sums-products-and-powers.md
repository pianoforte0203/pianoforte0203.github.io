---
layout: post
title: "Finite Sums, Products, and Powers"
classification: "1.4"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Finite Sums and Products

The [recursion theorem](/mathematics/defining-the-natural-numbers.html#recursion) defines finite sums and products on the integers. Addition starts from $0$ and multiplication starts from $1$. A power is a finite product in which every factor is the same.

<!--more-->

For an [integer-valued sequence](/mathematics/order-and-induction-on-the-natural-numbers.html#sequences) $(x\_n)\_{n\ge1}$, define its partial sums and products by

\\[
\begin{aligned}
S_0&=0, & S_{n+1}&=S_n+x_{n+1},\cr
P_0&=1, & P_{n+1}&=P_n x_{n+1}.
\end{aligned}
\\]

We write $S\_n=\sum\_{i=1}^n x\_i$ and $P\_n=\prod\_{i=1}^n x\_i$. An arbitrary finite list is handled by the same recursion through its final index. The **empty sum** is $0$ and the **empty product** is $1$.

### Laws of Finite Sums and Products

- **Concatenation.** If a list is split into two successive blocks, its sum is the sum of the two block sums, and its product is the product of the two block products.
- **Reordering.** A permutation of the entries preserves the sum and the product.
- **Distributivity.** For each $c\in\mathbb{Z}$,
  \\[
  c\sum_{i=1}^n x_i=\sum_{i=1}^n cx_i.
  \\]

_Proof._

For concatenation, fix the first block and induct on the length of the second. With an empty second block the claim is the identity law. Appending an element adds it to the existing sum or multiplies it into the existing product. Associativity lets this operation take place in the second block, giving the induction step.

An adjacent interchange preserves the sum and the product by concatenation and commutativity applied to the two entries. Any reordering of a finite list can be obtained by adjacent interchanges, by moving the desired entries into their positions from left to right.

For distributivity, the case $n=0$ reads $c\cdot0=0$. If the identity holds at $n$, then

\\[
c(S_n+x_{n+1})=cS_n+cx_{n+1}
=\sum_{i=1}^n cx_i+cx_{n+1}
=\sum_{i=1}^{n+1}cx_i.
\\]

## Nonnegative Integer Powers

For $a\in\mathbb{Z}$, define its **powers** by

\\[
a^0=1,\qquad a^{n+1}=a^na\quad(n\in\mathbb{N}_0).
\\]

Thus $a^n$ is the product of $n$ copies of $a$, including the empty product when $n=0$. In particular, the **square** is $a^2=aa$.

### Laws of Powers

For $a,b\in\mathbb{Z}$ and $m,n\in\mathbb{N}\_0$,

\\[
a^{m+n}=a^ma^n,\qquad (a^m)^n=a^{mn},\qquad (ab)^n=a^nb^n.
\\]

Also $\abs{a^n}=(\abs{a})^n$. If $a\ne0$, then $a^n\ne0$.

<details markdown="1"> <summary> Proof </summary>

Fix $a,b,m$ and induct on $n$ in each law. At $n=0$, the three identities reduce to the identity law and the value of the empty product. For the successor steps, apply the inductive equality on each line:

\\[
\begin{aligned}
a^{m+(n+1)}&=a^{m+n}a=(a^ma^n)a=a^ma^{n+1},\cr
(a^m)^{n+1}&=(a^m)^n a^m=a^{mn}a^m=a^{mn+m},\cr
(ab)^{n+1}&=(ab)^n ab=a^nb^nab=a^{n+1}b^{n+1}.
\end{aligned}
\\]

The second line uses the first law and $m(n+1)=mn+m$. The third uses commutativity and associativity.

The absolute-value identity has both sides equal to $1$ at $n=0$. Its successor step follows from $\abs{a^{n+1}}=\abs{a^n}\abs{a}$. If $a\ne0$, the initial power is nonzero and multiplying a nonzero power by $a$ gives a nonzero successor power by [multiplicative cancellation in $\mathbb{Z}$](/mathematics/the-integers.html#absolute-value-and-units).

</details>
