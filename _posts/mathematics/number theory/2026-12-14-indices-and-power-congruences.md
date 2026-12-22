---
layout: post
title: "Indices"
classification: "8.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Indices with Respect to a Primitive Root

Let $n\ge2$ admit a [primitive class](/mathematics/primitive-roots-modulo-a-prime.html#primitive-roots) $G\in U(n)$, and put $m=\varphi(n)$. Each unit is a power of $G$ with an exponent determined modulo $m$. Define the **index** of a unit with respect to $G$ by

\\[
\operatorname{ind}_G\colon U(n)\longrightarrow\mathbb{Z}/m\mathbb{Z},
\qquad
\operatorname{ind}_G(A)=[r]_m\quad\text{if }A=G^r.
\\]

Multiplying units corresponds to adding their indices.

<!--more-->

The powers of $G$ exhaust $U(n)$, so an exponent exists for each $A$. Since $G$ has order $m$, the [equality criterion for powers](/mathematics/multiplicative-order.html#the-return-to-the-identity) gives

\\[
G^r=G^s\quad\Longleftrightarrow\quad [r]_m=[s]_m.
\\]

This proves that $\operatorname{ind}\_G$ is well-defined and that the assignment $[r]\_m\mapsto G^r$ is its inverse.

## Laws of Indices

For $A,B\in U(n)$ and $k\in\mathbb{Z}$,

\\[
\begin{aligned}
\operatorname{ind}_G(AB)&=\operatorname{ind}_G(A)+\operatorname{ind}_G(B),\cr
\operatorname{ind}_G(A^k)&=k\operatorname{ind}_G(A),\cr
\operatorname{ind}_G(A^{-1})&=-\operatorname{ind}_G(A).
\end{aligned}
\\]

If $A=G^r$ and $B=G^s$, then $AB=G^{r+s}$, and the first identity follows by taking the class of the exponent. Likewise, $A^k=G^{kr}$, and the inverse is the case $k=-1$.

### Changing the Primitive Class

If $H=G^h$ is also primitive, then $\gcd(h,m)=1$ by the order formula. The two indices satisfy

\\[
\operatorname{ind}_G(A)=[h]\_m\,\operatorname{ind}_H(A).
\\]

Indeed, writing $A=H^s$ gives $A=G^{hs}$. Since $\gcd(h,m)=1$, coprime cancellation shows that multiplication by $[h]\_m$ permutes the exponent classes.

## Power Congruences Among Units

Let $k\in\mathbb{Z}$ and $B\in U(n)$, and put $d=\gcd(k,m)$. The equation $A^k=B$ in $U(n)$ has exactly $d$ solutions if

\\[
B^{\frac{m}{d}}=1,
\\]

and no solutions otherwise.

_Proof._

In exponent classes, the equation is $k[r]\_m=\operatorname{ind}\_G(B)$. Write $B=G^s$. The [criterion for a linear congruence](/mathematics/linear-congruences-and-modular-inverses.html#a-single-linear-congruence) says that there are exactly $d$ exponent classes satisfying $kr\equiv s\pmod m$ if $d\mid s$, and none otherwise. Also,

\\[
B^{\frac{m}{d}}=1
\quad\Longleftrightarrow\quad
m\mid s\frac{m}{d}
\quad\Longleftrightarrow\quad d\mid s,
\\]

by the order criterion and cancellation of the positive integer $\frac{m}{d}$. The bijection from exponent classes to units gives the claimed count.

In particular, the $k$-th powers comprise exactly $\frac{m}{d}$ unit classes. Each class in the image has $d$ preimages, and there are $m$ units in total.
