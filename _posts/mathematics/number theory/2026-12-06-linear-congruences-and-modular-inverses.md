---
layout: post
title: "Linear Congruences and Modular Inverses"
classification: "4.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Invertible Residue Classes

Let $m\ge2$. An integer $u$ represents a **multiplicative inverse of $a$ modulo $m$** if

\\[
au\equiv1\pmod m.
\\]

Such an inverse exists exactly when $\gcd(a,m)=1$, and its residue class is unique. Thus the invertible elements of $\mathbb{Z}/m\mathbb{Z}$ are the classes of integers coprime to $m$.

<!--more-->

_Proof._

If $\gcd(a,m)=1$, [Bézout's identity](/mathematics/greatest-common-divisors-and-bezouts-identity.html#bézouts-identity) gives $au+mv=1$, hence $au\equiv1\pmod m$. Conversely, if $m\mid(au-1)$, then $au-mk=1$ for some $k\in\mathbb{Z}$, which implies $\gcd(a,m)=1$.

If $u,v$ both represent inverses, the congruence laws give $u\equiv u(av)\equiv(ua)v\equiv v\pmod m$. Thus both yield the same inverse class $[a]\_m^{-1}$.

For a prime modulus $p$, every nonzero class is invertible. In fact, $[a]\_p\ne[0]\_p$ means $p\nmid a$, so $\gcd(a,p)=1$. Together with the [residue-class laws](/mathematics/congruences-and-residue-classes.html#residue-classes), this makes $\mathbb{Z}/p\mathbb{Z}$ a field.

## Cancelling a Factor

Let $m>0$ and $d=\gcd(a,m)$. With $a=da\_0$ and $m=dm\_0$, we have

\\[
ax\equiv ay\pmod m\quad\Longleftrightarrow\quad x\equiv y\pmod{m_0}.
\\]

Indeed, $m\mid a(x-y)$ is equivalent by cancellation of $d$ to $m\_0\mid a\_0(x-y)$. By coprime reduction $\gcd(a\_0,m\_0)=1$, so the latter condition is equivalent to $m\_0\mid(x-y)$. In particular, a factor coprime to $m$ cancels with the modulus unchanged.

## A Single Linear Congruence

For integers $a,b$ and $m>0$, let $d=\gcd(a,m)$ and $m=dm\_0$. The linear congruence

\\[
ax\equiv b\pmod m
\\]

has the following solution criterion.

- **Existence.** A solution exists if and only if $d\mid b$.
- **All solutions.** If $x\_0$ is one solution, the integer solutions satisfy $x\equiv x\_0\pmod{m\_0}$.
- **Counting modulo $m$.** The $d$ solution classes modulo $m$ are represented by
  \\[
  x_0+jm_0,\qquad j=0,1,\ldots,d-1.
  \\]

_Proof._

If $x$ solves the congruence, then $b=ax+mk$ for some integer $k$, so $d\mid b$. If $b=dt$, choose $u,v$ with $au+mv=d$. Then $x\_0=ut$ satisfies the congruence.

Any other integer $x$ solves the congruence exactly when $ax\equiv ax\_0\pmod m$. Cancelling the common factor gives $x\equiv x\_0\pmod{m\_0}$. For two integers $j,j^{\prime}$, the corresponding values $x\_0+jm\_0$ and $x\_0+j^{\prime}m\_0$ are congruent modulo $m$ exactly when $d\mid(j-j^{\prime})$. Integer division by $d$ therefore gives the displayed list of distinct classes.

### Two Unknowns with the Same Modulus

Consider

\\[
Ax+By\equiv r\pmod m,\qquad Cx+Dy\equiv s\pmod m.
\\]

If $\Delta=AD-BC$ is coprime to $m\ge2$ and $u\Delta\equiv1\pmod m$, there is a unique pair of residue classes of solutions, given by

\\[
x\equiv u(Dr-Bs)\pmod m,\qquad y\equiv u(As-Cr)\pmod m.
\\]

_Proof._

Multiplying the first equation by $D$ and subtracting the second times $B$ gives $\Delta x\equiv Dr-Bs$. Eliminating $x$ in the other direction gives $\Delta y\equiv As-Cr$. Multiplication by $u$ makes these necessary. Substituting the displayed classes gives $u\Delta r$ for the first left side and $u\Delta s$ for the second. These are congruent to $r$ and $s$, proving existence as well.
