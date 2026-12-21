---
layout: post
title: "The Rational Numbers"
classification: "2.5"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Construction of the Rationals

A rational number is represented by an integer numerator and a nonzero integer denominator. Equality of rational numbers is defined by cross multiplication in $\mathbb{Z}$. The greatest common divisor gives each class a unique reduced representative with positive denominator.

<!--more-->

On the set

\\[
T=\left\\{(a,b)\in\mathbb{Z}\times\mathbb{Z}\mid b\ne0\right\\},
\\]

define

\\[
(a,b)\sim(c,d)\quad\Longleftrightarrow\quad ad=bc.
\\]

This is an equivalence relation. Its classes form the set of **rational numbers**:

\\[
[a,b]=\left\\{(c,d)\in T\mid ad=bc\right\\},\qquad
\mathbb{Q}=T/{\sim}=\left\\{[a,b]\mid(a,b)\in T\right\\}.
\\]

We write $\dfrac{a}{b}$ for $[a,b]$ when $a,b$ are integers and $b\ne0$.

_Proof._

Reflexivity follows from $ab=ba$, and symmetry from $ad=bc$ implying $cb=da$. For transitivity, suppose $ad=bc$ and $cf=de$. Then
\\[
d(af)=(ad)f=(bc)f=b(cf)=b(de)=d(be).
\\]
Since $d\ne0$, cancellation in $\mathbb{Z}$ gives $af=be$, so $(a,b)\sim(e,f)$.

### Scaling Representatives

For $k\in\mathbb{Z}$ with $k\ne0$,

\\[
[ka,kb]=[a,b].
\\]

If $(a,b)\sim(c,d)$, scaling the first pair by $d$ and the second by $b$ gives the same pair:

\\[
(da,db)=(bc,bd).
\\]

Indeed, $kb\ne0$ and $a(kb)=b(ka)$ prove the first identity. The second is precisely $ad=bc$ in the first coordinate and commutativity in the second. In particular, a representative whose denominator is negative can be scaled by $-1$ to one with positive denominator.

## Reduced Representatives

A fraction $\dfrac{a}{b}$ is **reduced with positive denominator** if $b>0$ and $\gcd(a,b)=1$. Every $x\in\mathbb{Q}$ has exactly one representative of this form.

_Proof._

**Existence.** Start with $(a,b)$ with $b>0$. Let $g=\gcd(a,b)>0$ and let $u,v$ be the exact integer quotients given by $a=gu$, $b=gv$. Since $g,b>0$, the sign laws give $v>0$. By [coprime reduction](/mathematics/greatest-common-divisors-and-bezouts-identity.html#coprimality-and-cancellation), $\gcd(u,v)=1$. Scaling by $g$ shows that $(u,v)$ represents the original class.

**Uniqueness.** Suppose $(u,v)$ and $(u^{\prime},v^{\prime})$ are reduced with positive denominators and represent the same class. Then
\\[
uv^{\prime}=u^{\prime}v.
\\]
Since $v\mid uv^{\prime}$ and $\gcd(u,v)=1$, coprime cancellation gives $v\mid v^{\prime}$. Interchanging the two pairs gives $v^{\prime}\mid v$. The denominators are positive, so $v=v^{\prime}$ by antisymmetry of divisibility. Cancelling this nonzero denominator gives $u=u^{\prime}$.

### Integers in the Rationals

The map

\\[
\iota\colon\mathbb{Z}\longrightarrow\mathbb{Q},\qquad \iota(a)=[a,1],
\\]

is injective, since $[a,1]=[c,1]$ implies $a=c$. We identify $a$ with its image. In particular,

- $[a,b]=0$ if and only if $a=0$.
- The reduced representative of any embedded integer $a$ is $(a,1)$.

The first assertion follows by comparing $[a,b]$ with $[0,1]$, and the second from $\gcd(a,1)=1$.
