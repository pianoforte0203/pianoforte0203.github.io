---
layout: post
title: "Power Series"
subtitle: "cal6.4"
classification: "Calculus 6.4"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Radius and Interval of Convergence

Let $a\in\mathbb{R}$ and let $(c\_n)\_{n\ge0}$ be a sequence of real coefficients. A **power series centered at $a$** is a series of the form

\\[
\sum\_{n=0}^{\infty}c\_n(x-a)^n=c\_0+c\_1(x-a)+c\_2(x-a)^2+\cdots.
\\]

The series always converges at $x=a$, where its sum is $c\_0$. If it converges at $x\_0\ne a$, then its terms at $x\_0$ are bounded. Choose $M$ such that $\abs{c\_n(x\_0-a)^n}\le M$ for all $n$. For $\abs{x-a}<\abs{x\_0-a}$,

\\[
\abs{c\_n(x-a)^n}\le M\left(\frac{\abs{x-a}}{\abs{x\_0-a}}\right)^n.
\\]

Thus convergence at $x\_0$ implies absolute convergence at every point closer to $a$.

The **radius of convergence** is

\\[
R=\sup\left\\{\,\abs{x-a}:\sum\_{n=0}^{\infty}c\_n(x-a)^n\text{ converges}\,\right\\}.
\\]

The series converges absolutely for $\abs{x-a}<R$ and diverges for $\abs{x-a}>R$. Hence when $R=0$, it converges only at $a$, and when $R=\infty$, it converges absolutely on $\mathbb{R}$. If $0<R<\infty$, the endpoints $a-R$ and $a+R$ must be tested separately. The set of all points of convergence is the **interval of convergence**.

### Finding the Radius

The [root test](/mathematics/convergence-tests-for-series.html#root-test) gives the **Cauchy–Hadamard formula**

\\[
\frac{1}{R}=\limsup\_{n\to\infty}\sqrt[n]{\abs{c\_n}},
\qquad \frac{1}{0}=\infty,\qquad \frac{1}{\infty}=0.
\\]

Indeed, for $x\ne a$, write $L=\abs{x-a}\limsup\sqrt[n]{\abs{c\_n}}$. If $L<1$, any $q$ with $L<q<1$ gives $\abs{c\_n(x-a)^n}\le q^n$ eventually. If $L>1$, choosing $1<q<L$ gives $\abs{c\_n(x-a)^n}>q^n$ for infinitely many $n$, hence the terms fail to tend to zero.

If $c\_n\ne0$ eventually and $\lim\_{n\to\infty}\abs{c\_{n+1}/c\_n}$ exists in $[0,\infty]$, the [ratio test](/mathematics/convergence-tests-for-series.html#ratio-test) also gives

\\[
\frac{1}{R}=\lim\_{n\to\infty}\abs{\frac{c\_{n+1}}{c\_n}}.
\\]

For $\sum\_{n=1}^{\infty}x^n/n$, the ratio gives $R=1$. At $x=-1$ the series is conditionally convergent, while at $x=1$ it is the divergent harmonic series. Thus its interval of convergence is $[-1,1)$.

### Uniform Convergence and Endpoints

Let $f$ be the sum of the series, and let $S\_N$ be its $N$th partial sum. On every closed interval $[a-r,a+r]$ with $0<r<R$,

\\[
\sup\_{\abs{x-a}\le r}\abs{f(x)-S\_N(x)}
\le\sum\_{n=N+1}^{\infty}\abs{c\_n}r^n\longrightarrow0.
\\]

This is **uniform convergence** on $[a-r,a+r]$. Since the partial sums are continuous, their uniform limit is continuous there, so $f$ is continuous throughout $(a-R,a+R)$.

**Abel's theorem.** If $0<R<\infty$ and the series converges at an endpoint $b=a\pm R$, then $\lim\_{x\to b} f(x)=f(b)$ from inside the interval.

<details markdown="1"> <summary> Proof </summary>

Write $x=a+t(b-a)$ with $0\le t\le1$, and put $d\_n=c\_n(b-a)^n$. Given $\varepsilon>0$, choose $N$ such that $\abs{D\_k}<\varepsilon$ for $k\ge N$, where $D\_k=\sum\_{n=N}^{k}d\_n$. Summation by parts gives

\\[
\sum\_{n=N}^{M}d\_n t^n
=D\_M t^M+\sum\_{k=N}^{M-1} D\_k(t^k-t^{k+1}).
\\]

The absolute value is bounded by $\varepsilon t^N\le\varepsilon$ for every $t\in[0,1]$ and $M\ge N$. Thus convergence is uniform up to $t=1$, and continuity there gives the result.

</details>

## Algebra of Power Series

Write $h=x-a$ and suppose $f(a+h)=\sum\_{n=0}^{\infty}c\_n h^n$ and $g(a+h)=\sum\_{n=0}^{\infty}d\_n h^n$. Within both radii, addition and scalar multiplication act coefficientwise. Multiplication gives the **Cauchy product**

\\[
f(a+h)g(a+h)=
\sum\_{n=0}^{\infty}\left(\sum\_{k=0}^{n}c\_k d\_{n-k}\right)h^n.
\\]

The double series converges absolutely, since its sum of absolute values is $(\sum\_{k\ge0}\abs{c\_k h^k})(\sum\_{j\ge0}\abs{d\_j h^j})$. Hence the terms can be grouped by $k+j=n$. A substitution is also valid wherever the substituted argument lies in the interval of convergence. In particular, if $m\ge1$ is an integer, then

\\[
f(a+\lambda h^m)=\sum\_{n=0}^{\infty}c\_n\lambda^n h^{mn}
\qquad (\abs{\lambda h^m}<R).
\\]

### Division

If $d\_0\ne0$ and both series have positive radius, the quotient has a power series near $a$. Equating coefficients in $g(f/g)=f$ determines the coefficients $(q\_n)$.

\\[
q\_0=\frac{c\_0}{d\_0},
\qquad q\_n=\frac{1}{d\_0}\left(c\_n-\sum\_{k=1}^{n}d\_k q\_{n-k}\right)
\qquad(n\ge1).
\\]

For convergence, put $E(h)=(g(a+h)-d\_0)/d\_0$. Choose $r>0$ inside both radii with $\rho=\sum\_{n=1}^{\infty}\abs{d\_n/d\_0}r^n<1$. Such $r$ exists because the sum tends to $0$ as $r\to0^+$. Then

\\[
\frac{1}{g(a+h)}=\frac{1}{d\_0}\sum\_{j=0}^{\infty}(-E(h))^j
\qquad (\abs{h}\le r).
\\]

The sum of the absolute values of the expanded terms in $E(h)^j$ is at most $\rho^j$. Hence the geometric sum can be collected in powers of $h$, and multiplication by $f(a+h)$ gives the asserted quotient series.

## Differentiation and Integration

For $\abs{x-a}<R$, where $R>0$, power series can be differentiated and integrated term by term.

\\[
f^{\prime}(x)=\sum\_{n=1}^{\infty}n c\_n(x-a)^{n-1},
\qquad
\int\_a^x f(t)\,\dd{t}=\sum\_{n=0}^{\infty}\frac{c\_n}{n+1}(x-a)^{n+1}.
\\]

Both new series have the same radius $R$, as multiplication of $c\_n$ by $n$ or $1/(n+1)$ leaves the limsup of its $n$th root unchanged. The extra factor $(x-a)^{-1}$ or $(x-a)$ for $x\ne a$ also leaves convergence unchanged. The endpoints must be checked again for each new series.

<details markdown="1"> <summary> Proof </summary>

On $[a-r,a+r]\subset(a-R,a+R)$, uniform convergence implies

\\[
\abs{\int\_a^x(f(t)-S\_N(t))\,\dd{t}}
\le r\sup\_{\abs{t-a}\le r}\abs{f(t)-S\_N(t)}\longrightarrow0.
\\]

This proves termwise integration. Let $g$ be the sum of the derivative series. This series has radius $R$, so it can be integrated term by term and is continuous on $(a-R,a+R)$. Hence $\int\_a^x g(t)\,\dd{t}=f(x)-c\_0$. The fundamental theorem of calculus gives $f^{\prime}(x)=g(x)$.

</details>

### Uniqueness of the Coefficients

Repeated differentiation and evaluation at $x=a$ give

\\[
f^{(n)}(a)=n!\,c\_n\qquad(n\ge0).
\\]

Thus a function represented by a power series near $a$ has a unique such expansion about $a$. Its coefficients are determined by its derivatives at $a$.
