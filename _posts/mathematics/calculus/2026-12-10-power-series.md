---
layout: post
title: "Power Series"
classification: "6.4"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Radius and Interval of Convergence

Let $a\in\mathbb{R}$ and let $(c_n)_{n\ge0}$ be a sequence of real coefficients. A **power series centered at $a$** is a series of the form

\[
\sum_{n=0}^{\infty}c_n(x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\cdots.
\]

The series always converges at $x=a$, where its sum is $c_0$. If it converges at $x_0\ne a$, then its terms at $x_0$ are bounded. Choose $M$ such that $\abs{c_n(x_0-a)^n}\le M$ for all $n$. For $\abs{x-a}<\abs{x_0-a}$,

\[
\abs{c_n(x-a)^n}\le M\left(\frac{\abs{x-a}}{\abs{x_0-a}}\right)^n.
\]

Thus convergence at $x_0$ implies absolute convergence at every point closer to $a$.

<!--more-->

The **radius of convergence** is

\[
R=\sup\left\{\,\abs{x-a}:\sum_{n=0}^{\infty}c_n(x-a)^n\text{ converges}\,\right\}.
\]

The series converges absolutely for $\abs{x-a}<R$ and diverges for $\abs{x-a}>R$. Hence when $R=0$, it converges only at $a$, and when $R=\infty$, it converges absolutely on $\mathbb{R}$. If $0<R<\infty$, the endpoints $a-R$ and $a+R$ must be tested separately. The set of all points of convergence is the **interval of convergence**.

### Finding the Radius

The [root test](/mathematics/convergence-tests-for-series.html#root-test) gives the **Cauchy–Hadamard formula**

\[
\frac{1}{R}=\limsup_{n\to\infty}\sqrt[n]{\abs{c_n}},
\qquad \frac{1}{0}=\infty,\qquad \frac{1}{\infty}=0.
\]

Indeed, for $x\ne a$, write $L=\abs{x-a}\limsup\sqrt[n]{\abs{c_n}}$. If $L<1$, any $q$ with $L<q<1$ gives $\abs{c_n(x-a)^n}\le q^n$ eventually. If $L>1$, choosing $1<q<L$ gives $\abs{c_n(x-a)^n}>q^n$ for infinitely many $n$, hence the terms fail to tend to zero.

If $c_n\ne0$ eventually and $\lim_{n\to\infty}\abs{c_{n+1}/c_n}$ exists in $[0,\infty]$, the [ratio test](/mathematics/convergence-tests-for-series.html#ratio-test) also gives

\[
\frac{1}{R}=\lim_{n\to\infty}\abs{\frac{c_{n+1}}{c_n}}.
\]

For $\sum_{n=1}^{\infty}x^n/n$, the ratio gives $R=1$. At $x=-1$ the series is conditionally convergent, while at $x=1$ it is the divergent harmonic series. Thus its interval of convergence is $[-1,1)$.

### Uniform Convergence and Endpoints

Let $f$ be the sum of the series, and let $S_N$ be its $N$th partial sum. On every closed interval $[a-r,a+r]$ with $0<r<R$,

\[
\sup_{\abs{x-a}\le r}\abs{f(x)-S_N(x)}
\le\sum_{n=N+1}^{\infty}\abs{c_n}r^n\longrightarrow0.
\]

This is **uniform convergence** on $[a-r,a+r]$. Since the partial sums are continuous, their uniform limit is continuous there, so $f$ is continuous throughout $(a-R,a+R)$.

**Abel's theorem.** If $0<R<\infty$ and the series converges at an endpoint $b=a\pm R$, then $\lim_{x\to b} f(x)=f(b)$ from inside the interval.

<details markdown="1"> <summary> Proof </summary>

Write $x=a+t(b-a)$ with $0\le t\le1$, and put $d_n=c_n(b-a)^n$. Given $\varepsilon>0$, choose $N$ such that $\abs{D_k}<\varepsilon$ for $k\ge N$, where $D_k=\sum_{n=N}^{k}d_n$. Summation by parts gives

\[
\sum_{n=N}^{M}d_n t^n
=D_M t^M+\sum_{k=N}^{M-1} D_k(t^k-t^{k+1}).
\]

The absolute value is bounded by $\varepsilon t^N\le\varepsilon$ for every $t\in[0,1]$ and $M\ge N$. Thus convergence is uniform up to $t=1$, and continuity there gives the result.

</details>

## Algebra of Power Series

Write $h=x-a$ and suppose $f(a+h)=\sum_{n=0}^{\infty}c_n h^n$ and $g(a+h)=\sum_{n=0}^{\infty}d_n h^n$. Within both radii, addition and scalar multiplication act coefficientwise. Multiplication gives the **Cauchy product**

\[
f(a+h)g(a+h)=
\sum_{n=0}^{\infty}\left(\sum_{k=0}^{n}c_k d_{n-k}\right)h^n.
\]

The double series converges absolutely, since its sum of absolute values is $(\sum_{k\ge0}\abs{c_k h^k})(\sum_{j\ge0}\abs{d_j h^j})$. Hence the terms can be grouped by $k+j=n$. A substitution is also valid wherever the substituted argument lies in the interval of convergence. In particular, if $m\ge1$ is an integer, then

\[
f(a+\lambda h^m)=\sum_{n=0}^{\infty}c_n\lambda^n h^{mn}
\qquad (\abs{\lambda h^m}<R).
\]

### Division

If $d_0\ne0$ and both series have positive radius, the quotient has a power series near $a$. Equating coefficients in $g(f/g)=f$ determines the coefficients $(q_n)$.

\[
q_0=\frac{c_0}{d_0},
\qquad q_n=\frac{1}{d_0}\left(c_n-\sum_{k=1}^{n}d_k q_{n-k}\right)
\qquad(n\ge1).
\]

For convergence, put $E(h)=(g(a+h)-d_0)/d_0$. Choose $r>0$ inside both radii with $\rho=\sum_{n=1}^{\infty}\abs{d_n/d_0}r^n<1$. Such $r$ exists because the sum tends to $0$ as $r\to0^+$. Then

\[
\frac{1}{g(a+h)}=\frac{1}{d_0}\sum_{j=0}^{\infty}(-E(h))^j
\qquad (\abs{h}\le r).
\]

The sum of the absolute values of the expanded terms in $E(h)^j$ is at most $\rho^j$. Hence the geometric sum can be collected in powers of $h$, and multiplication by $f(a+h)$ gives the asserted quotient series.

## Differentiation and Integration

For $\abs{x-a}<R$, where $R>0$, power series can be differentiated and integrated term by term.

\[
f^{\prime}(x)=\sum_{n=1}^{\infty}n c_n(x-a)^{n-1},
\qquad
\int_a^x f(t)\,\dd{t}=\sum_{n=0}^{\infty}\frac{c_n}{n+1}(x-a)^{n+1}.
\]

Both new series have the same radius $R$, as multiplication of $c_n$ by $n$ or $1/(n+1)$ leaves the limsup of its $n$th root unchanged. The extra factor $(x-a)^{-1}$ or $(x-a)$ for $x\ne a$ also leaves convergence unchanged. The endpoints must be checked again for each new series.

<details markdown="1"> <summary> Proof </summary>

On $[a-r,a+r]\subset(a-R,a+R)$, uniform convergence implies

\[
\abs{\int_a^x(f(t)-S_N(t))\,\dd{t}}
\le r\sup_{\abs{t-a}\le r}\abs{f(t)-S_N(t)}\longrightarrow0.
\]

This proves termwise integration. Let $g$ be the sum of the derivative series. This series has radius $R$, so it can be integrated term by term and is continuous on $(a-R,a+R)$. Hence $\int_a^x g(t)\,\dd{t}=f(x)-c_0$. The fundamental theorem of calculus gives $f^{\prime}(x)=g(x)$.

</details>

### Uniqueness of the Coefficients

Repeated differentiation and evaluation at $x=a$ give

\[
f^{(n)}(a)=n!\,c_n\qquad(n\ge0).
\]

Thus a function represented by a power series near $a$ has a unique such expansion about $a$. Its coefficients are determined by its derivatives at $a$.
