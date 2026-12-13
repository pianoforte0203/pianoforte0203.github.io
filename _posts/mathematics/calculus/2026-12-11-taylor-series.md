---
layout: post
title: "Taylor Series"
subtitle: "cal6.5"
classification: "Calculus 6.5"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Taylor Polynomials and Taylor Series

Suppose $f$ has derivatives through order $n$ at $a$. The polynomial of degree at most $n$ whose derivatives agree with those of $f$ through order $n$ at $a$ is

\\[
T\_n(x)=\sum\_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k,
\qquad f^{(0)}=f.
\\]

Indeed, the $k$th derivative of $\sum\_{j=0}^{n}c\_j(x-a)^j$ at $a$ is $k!\,c\_k$. Thus $T\_n$ is uniquely determined and is called the **Taylor polynomial of order $n$**. In particular, $T\_1$ is the linearization and $T\_2$ is the quadratic approximation.

If $f$ is infinitely differentiable near $a$, its **Taylor series** at $a$ is

\\[
\sum\_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n.
\\]

At $a=0$, it is called the **Maclaurin series**. By [uniqueness of power series coefficients](/mathematics/power-series.html#uniqueness-of-the-coefficients), any power series that represents $f$ near $a$ is its Taylor series at $a$.

## Taylor's Theorem and Convergence

### The Lagrange Remainder

Suppose $f^{(k)}$ is continuous on the closed interval between $a$ and $x\ne a$ for $0\le k\le n$, and $f^{(n+1)}$ exists on its interior. Then for some $\xi$ strictly between $a$ and $x$,

\\[
f(x)=T\_n(x)+R\_n(x),
\qquad
R\_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}.
\\]

For $n=0$ this is the mean value theorem.

_Proof._
Put $C=(f(x)-T\_n(x))/(x-a)^{n+1}$ and define $G(t)=f(t)-T\_n(t)-C(t-a)^{n+1}$. Then $G(a)=G(x)=0$ and $G^{(k)}(a)=0$ for $1\le k\le n$. Applying Rolle's theorem successively to $G,G^{\prime},\dots,G^{(n)}$ gives $G^{(n+1)}(\xi)=0$ at some interior point $\xi$. Hence $(n+1)!\,C=f^{(n+1)}(\xi)$.

---

### Error Bounds and Representation

If $\abs{f^{(n+1)}(t)}\le M\_{n+1}$ between $a$ and $x$, then

\\[
\abs{f(x)-T\_n(x)}\le\frac{M\_{n+1}}{(n+1)!}\abs{x-a}^{n+1}.
\\]

The Taylor series represents $f$ at $x$ exactly when $R\_n(x)\to0$. In particular, if the bound holds on $\abs{t-a}\le r$ and $M\_{n+1}r^{n+1}/(n+1)!\to0$, the Taylor polynomials converge to $f$ uniformly there.

An infinitely differentiable function can have a convergent Taylor series with a different sum. For $f(0)=0$ and $f(x)=e^{-1/x^2}$ when $x\ne0$, each derivative away from zero has the form $P(1/x)e^{-1/x^2}$ for a polynomial $P$. Each such expression divided by $x$ still tends to $0$ at $0$, so induction on the difference quotient gives $f^{(n)}(0)=0$ for every $n$. Its Maclaurin series is identically zero, while $f(x)>0$ for $x\ne0$.

## Standard Maclaurin Expansions

### Exponential and Trigonometric Functions

The derivatives of $e^x$ are bounded by $e^{\abs{x}}$ between $0$ and $x$, and all derivatives of $\sin x$ and $\cos x$ have magnitude at most $1$. For fixed $x$, $\abs{x}^{n+1}/(n+1)!\to0$. Evaluating the derivatives at $0$ gives, for all $x\in\mathbb{R}$,

\\[
e^x=\sum\_{n=0}^{\infty}\frac{x^n}{n!},
\qquad
\cos x=\sum\_{n=0}^{\infty}\frac{(-1)^n x^{2n}}{(2n)!},
\qquad
\sin x=\sum\_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{(2n+1)!}.
\\]

The exponential series also converges absolutely for complex arguments and defines $e^z$ for $z\in\mathbb{C}$. At $z=ix$, its even and odd parts give $e^{ix}=\cos x+i\sin x$.

### Geometric, Logarithmic, and Arctangent Series

For $\abs{x}<1$, the geometric series gives $(1-x)^{-1}=\sum\_{n=0}^{\infty}x^n$. By substituting $-x$ or $-x^2$ and integrating from $0$ to $x$, we obtain

\\[
\ln(1+x)=\sum\_{n=1}^{\infty}\frac{(-1)^{n-1} x^n}{n},
\qquad
\arctan x=\sum\_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{2n+1}.
\\]

The logarithm series converges at $x=1$ and diverges at $x=-1$. The arctangent series converges at both endpoints. [Abel's theorem](/mathematics/power-series.html#uniform-convergence-and-endpoints) gives the values $\ln2$ and $\arctan(\pm1)=\pm\pi/4$ at the respective endpoints. In particular,

\\[
\frac{\pi}{4}=1-\frac{1}{3}+\frac{1}{5}-\frac{1}{7}+\cdots.
\\]

### The Binomial Series

For $\alpha\in\mathbb{R}$, define $\binom{\alpha}{0}=1$ and

\\[
\binom{\alpha}{n}=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}
\qquad(n\ge1).
\\]

Then

\\[
(1+x)^\alpha=\sum\_{n=0}^{\infty}\binom{\alpha}{n}x^n
\qquad(\abs{x}<1).
\\]

_Proof._
If $\alpha\in\mathbb{N}\_0$, the series terminates and gives the binomial polynomial. Otherwise the ratio test gives radius $1$. Let $B$ be the sum and write $c\_n=\binom{\alpha}{n}$. The recurrence $(n+1)c\_{n+1}=(\alpha-n)c\_n$ gives $(1+x)B^{\prime}(x)=\alpha B(x)$. Thus $\left((1+x)^{-\alpha}B(x)\right)^{\prime}=0$, and $B(0)=1$ yields the identity.

---

For $\alpha\notin\mathbb{N}\_0$, the series converges absolutely at both endpoints if $\alpha>0$, conditionally only at $x=1$ if $-1<\alpha<0$, and diverges at both endpoints if $\alpha\le-1$. At any convergent endpoint, Abel's theorem gives the corresponding one-sided limit of $(1+x)^\alpha$.

<details markdown="1"> <summary> Proof </summary>

For large $n$, $\abs{c\_n/c\_{n-1}}=1-(\alpha+1)/n$. Taking logarithms and using $\ln(1-u)=-u+O(u^2)$ gives

\\[
\ln\abs{c\_n}=-(\alpha+1)\sum\_{k=1}^n\frac{1}{k}+O(1)
=-(\alpha+1)\ln n+O(1).
\\]

Thus $\abs{c\_n}$ lies between positive constant multiples of $n^{-(\alpha+1)}$. If $\alpha>0$, the $p$-series test gives absolute convergence at both endpoints. If $-1<\alpha<0$, the magnitudes decrease to zero and the signs of $c\_n$ eventually alternate. At $x=1$ the alternating series test applies. At $x=-1$ the terms eventually have constant sign, and comparison gives divergence. If $\alpha\le-1$, the terms fail to tend to zero at either endpoint.

</details>

With $\alpha=-1/2$ and $x$ replaced by $-x^2$, the binomial series expands $(1-x^2)^{-1/2}$. Integration gives

\\[
\arcsin x=\sum\_{n=0}^{\infty}
\frac{\binom{2n}{n}}{4^n(2n+1)}x^{2n+1}.
\\]

The coefficient bound above with $\alpha=-1/2$ gives absolute convergence at $x=\pm1$. By Abel's theorem the identity holds on $[-1,1]$.

## Applications

### Indeterminate Forms

Suppose $f(x)=A(x-a)^m+o((x-a)^m)$ and $g(x)=B(x-a)^n+o((x-a)^n)$ as $x\to a$, with $A,B\ne0$. Factoring out the first nonzero powers gives

\\[
\lim\_{x\to a}(x-a)^{n-m}\frac{f(x)}{g(x)}=\frac{A}{B}.
\\]

The Taylor remainder justifies truncating each expansion at its first nonzero coefficient. For instance, $\ln(1+x)-\sin x=-x^2/2+O(x^3)$, so $\lim\_{x\to0}(\ln(1+x)-\sin x)/x^2=-1/2$.

### Non-elementary Integrals

Substituting $-x^2$ into the exponential series and integrating term by term gives

\\[
\int\_0^b e^{-x^2}\,\dd{x}
=\sum\_{n=0}^{\infty}\frac{(-1)^n b^{2n+1}}{(2n+1)n!}.
\\]

For $0\le b\le1$, the magnitudes decrease to zero. The [alternating series estimate](/mathematics/convergence-tests-for-series.html#alternating-series-estimation-theorem) bounds the error after the term of index $N$ by $b^{2N+3}/((2N+3)(N+1)!)$.
