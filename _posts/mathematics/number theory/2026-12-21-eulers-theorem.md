---
layout: post
title: "Euler's Theorem and Exponent Reduction"
classification: "7.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Euler's Theorem

Let $n\ge2$ and $a\in\mathbb{Z}$ with $\gcd(a,n)=1$. Then

\\[
a^{\varphi(n)}\equiv1\pmod n.
\\]

The exponent is the number of invertible residue classes. Multiplication by the class of $a$ permutes these classes.

<!--more-->

_Proof._

Let $r\_1,\ldots,r\_k$ be a [reduced residue system](/mathematics/eulers-totient-function.html#reduced-residue-systems) modulo $n$, where $k=\varphi(n)$. Since the class of $a$ has an inverse, multiplying by it is a bijection on the invertible classes. Consequently, $ar\_1,\ldots,ar\_k$ represent the same classes in another order. Taking their products gives

\\[
a^k\prod_{i=1}^k r_i\equiv\prod_{i=1}^k r_i\pmod n.
\\]

The product of the classes of the $r\_i$ is invertible, since each class has an inverse. Cancelling that class gives $a^k\equiv1\pmod n$.

For $n=p$ prime, $\varphi(p)=p-1$, so the theorem gives the nonzero-residue form of Fermat's little theorem.

## Integer Powers of an Invertible Class

Let $A$ be an invertible class modulo $n$. For any $k\in\mathbb{Z}$, write $k=r-s$ with $r,s\in\mathbb{N}\_0$ and put

\\[
A^k=A^r(A^s)^{-1}.
\\]

If also $k=u-v$, then $r+v=u+s$ and $A^rA^v=A^uA^s$. Multiplying by the inverses of $A^s,A^v$ proves well-definedness. Taking $r=0$ gives $A^{-s}=(A^s)^{-1}$ for $s>0$. The [integer-exponent laws](/mathematics/rational-arithmetic-and-division.html#laws-of-integer-exponents) apply by the same product and inverse identities.

### Reduction of Exponents

For an invertible class $A$ modulo $n$ and integers $k,\ell$,

\\[
k\equiv\ell\pmod{\varphi(n)}
\quad\Longrightarrow\quad A^k=A^\ell.
\\]

Indeed, write $k-\ell=t\varphi(n)$. By Euler's theorem,
\\[
A^k=A^\ell(A^{\varphi(n)})^t=A^\ell.
\\]

In particular, if $r$ is the nonnegative remainder of $k$ upon division by $\varphi(n)$, then $A^k=A^r$. Taking $k=-1$ gives $A^{-1}=A^{\varphi(n)-1}$.
