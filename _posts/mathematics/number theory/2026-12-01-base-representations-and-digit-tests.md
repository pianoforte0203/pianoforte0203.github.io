---
layout: post
title: "Base Representations and Digit Tests"
classification: "4.4"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Representation in a Base

Fix an integer base $B\ge2$. Every positive integer $n$ can be written uniquely as

\\[
n=\sum_{i=0}^{s} d_i B^i,\qquad 0\le d_i<B,\qquad d_s\ne0.
\\]

The integers $d\_i$ are the **digits** of $n$ in base $B$. The representation for $0$ has one digit $0$. Base $2$ is **binary**, and base $10$ is **decimal**.

<!--more-->

_Proof._

Put $n\_0=n$. For as long as $n\_i>0$, [divide by $B$ in the integers](/mathematics/divisibility.html#the-division-algorithm) to obtain
\\[
n_i=B n_{i+1}+d_i,\qquad 0\le d_i<B.
\\]
The quotient is nonnegative by the quotient inequalities. Since $B\ge2$, a positive quotient satisfies $n\_{i+1}<n\_i$, and a zero quotient also satisfies this inequality. The process therefore terminates. Its last positive term $n\_s$ gives $d\_s=n\_s>0$.

Before each step the accumulated relation is
\\[
n=\sum_{i=0}^{j-1} d_i B^i+B^j n_j.
\\]
It holds at $j=0$ by the empty sum, and substituting $n\_j=B n\_{j+1}+d\_j$ proves the successor step. At termination the last quotient is zero and the formula reduces to the required expansion.

Conversely, in any permitted expansion the term $d\_0$ is the remainder of $n$ modulo $B$, and the remaining digits, with their exponents reduced by $1$, represent its quotient. These values are determined uniquely by integer division. Iterating determines every digit and the point of termination.

## Divisibility from the Digits

Let $m>0$ and $B\equiv t\pmod m$. By the [polynomial congruence law](/mathematics/congruences-and-residue-classes.html#arithmetic-of-congruences),

\\[
\sum_{i=0}^{s}d_i B^i\equiv\sum_{i=0}^{s}d_i t^i\pmod m.
\\]

This gives the following tests.

- **Trailing digits.** If $m\mid B^j$ for $j\ge1$, then $m\mid n$ if and only if $m$ divides the integer represented by its last $j$ digits, with leading zeros allowed if needed.
- **Digit sum.** If $m\mid(B-1)$, then $m\mid n$ if and only if $m\mid\sum\_{i=0}^s d\_i$.
- **Alternating digit sum.** If $m\mid(B+1)$, then $m\mid n$ if and only if $m\mid\sum\_{i=0}^s(-1)^i d\_i$.

In the first claim each term with $i\ge j$ is a multiple of $B^j$. The other claims follow by taking $t=1$ and $t=-1$, respectively.

## Binary Exponents and Modular Powers

If $n=\sum\_{i=0}^s d\_i 2^i$ with $d\_i\in\\{0,1\\}$, then the power laws give

\\[
a^n=\prod_{i:\ d_i=1} a^{2^i}.
\\]

To obtain its remainder modulo $m>0$, one can take
\\[
u_0=\operatorname{rem}\_m(a),\qquad
u\_{i+1}=\operatorname{rem}\_m(u_i^2).
\\]

The initial value satisfies $u\_0\equiv a^{2^0}\pmod m$. If $u\_i\equiv a^{2^i}\pmod m$, then $u\_{i+1}\equiv u\_i^2\equiv a^{2^{i+1}}\pmod m$ by the congruence laws. Therefore

\\[
a^n\equiv \prod_{i:\ d_i=1}u_i\pmod m.
\\]

Each squaring and product may be followed by taking the remainder. For exponent zero the product is empty and represents $1$.
