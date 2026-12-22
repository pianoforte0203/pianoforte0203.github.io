---
layout: post
title: "Multiplicative Order"
classification: "8.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Units and Their Orders

For $n\ge2$, let

\\[
U(n)=\lbrace [a]\_n\mid a\in\mathbb{Z},\ \gcd(a,n)=1\rbrace
\\]

be the [set of invertible residue classes](/mathematics/linear-congruences-and-modular-inverses.html#invertible-residue-classes). Its identity is the class of $1$, which we write simply as $1$ in equations between classes. The **order** of $A\in U(n)$ is

\\[
\operatorname{ord}_n(A)=\min\lbrace d\in\mathbb{N}\mid A^d=1\rbrace.
\\]

For a unit $A=[a]\_n$, we also write $\operatorname{ord}\_n(a)$ for its order. The order determines when a power of $A$ returns to $1$ and when two powers of $A$ coincide.

<!--more-->

The minimum exists because [Euler's theorem](/mathematics/eulers-theorem.html) gives $A^{\varphi(n)}=1$.

## The Return to the Identity

Let $d=\operatorname{ord}\_n(A)$. For all integers $k,\ell$,

- **Return to the identity.** $A^k=1$ if and only if $d\mid k$.
- **Equality of powers.** $A^k=A^\ell$ if and only if $k\equiv\ell\pmod d$.
- **Divisibility of the order.** $d\mid\varphi(n)$.

_Proof._

Use integer division to write $k=dq+r$ with $0\le r<d$. The [laws for integer powers of units](/mathematics/eulers-theorem.html#integer-powers-of-an-invertible-class) give $A^k=(A^d)^q A^r=A^r$. If $A^k=1$, the minimality of $d$ forces $r=0$. Conversely, $r=0$ gives $A^k=1$.

Multiplying $A^k=A^\ell$ by $A^{-\ell}$ reduces the equality to $A^{k-\ell}=1$, giving the second property. The last property follows by applying the first to Euler's identity $A^{\varphi(n)}=1$.

Consequently, the set of all powers of $A$ consists of the $d$ distinct classes $1,A,\ldots,A^{d-1}$.

## The Order of a Power

For $r\in\mathbb{Z}$ and $d=\operatorname{ord}\_n(A)$,

\\[
\operatorname{ord}_n(A^r)=\frac{d}{\gcd(d,r)}.
\\]

_Proof._

Let $g=\gcd(d,r)$ and write $d=gd_0$ and $r=gr_0$. For a positive integer $k$,

\\[
(A^r)^k=1
\quad\Longleftrightarrow\quad
d\mid rk
\quad\Longleftrightarrow\quad
d_0\mid r_0k.
\\]

Since $\gcd(d\_0,r\_0)=1$, coprime cancellation makes the last condition equivalent to $d\_0\mid k$. Its least positive solution is $d\_0$.

## Orders of Products

Let $A,B\in U(n)$ have orders $s$ and $t$. Then

\\[
\operatorname{ord}_n(AB)\mid\operatorname{lcm}(s,t).
\\]

If $\gcd(s,t)=1$, then $\operatorname{ord}\_n(AB)=st$.

_Proof._

The class powers commute. If both $s$ and $t$ divide $k$, then $(AB)^k=A^kB^k=1$. Taking $k=\operatorname{lcm}(s,t)$ gives the divisibility.

Suppose $s,t$ are coprime and $(AB)^k=1$. Raising to power $t$ gives $A^{kt}=1$, so $s\mid kt$ and coprime cancellation gives $s\mid k$. Raising to power $s$ likewise gives $t\mid k$. Thus $st\mid k$, and the least positive such $k$ is $st$.

## Orders in the Chinese Remainder Theorem

Let $u,v\ge2$ be coprime. Under the [Chinese remainder map](/mathematics/the-chinese-remainder-theorem.html#product-of-residue-classes), let $A\in U(uv)$ correspond to the pair $(B,C)$ of units modulo $u$ and $v$. If $B$ and $C$ have orders $r$ and $s$, respectively, then

\\[
\operatorname{ord}_{uv}(A)=\operatorname{lcm}(r,s).
\\]

_Proof._

The Chinese remainder map preserves multiplication and the identity, so the image of a unit has invertible components. Conversely, lift a pair of units and the pair of their inverses to two classes modulo $uv$. Their product maps to $(1,1)$, so injectivity makes them inverses.

For every positive integer $j$, we have $A^j=1$ exactly when $B^j=C^j=1$. The order criterion says this holds exactly when $r\mid j$ and $s\mid j$. Their least positive common multiple is $\operatorname{lcm}(r,s)$.
