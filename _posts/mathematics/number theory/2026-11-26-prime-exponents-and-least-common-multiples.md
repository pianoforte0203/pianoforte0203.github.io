---
layout: post
title: "Prime Exponents"
classification: "3.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Prime Exponents

Let $p$ be a prime and $n\in\mathbb{Z}\setminus\\{0\\}$. The **prime exponent** of $p$ in $n$ is

\\[
v_p(n)=\max\lbrace e\in\mathbb{N}_0\mid p^e\mid n\rbrace.
\\]

It is the multiplicity of $p$ in the prime factorization of $\abs{n}$. In particular, only finitely many of the exponents are positive, and

\\[
\abs{n}=\prod_{p}p^{v_p(n)}.
\\]

The product is over those primes with positive exponent. It is the empty product $1$ when none occur.

<!--more-->

_Proof of the characterization._

In the [prime factorization](/mathematics/prime-factorization.html#the-fundamental-theorem-of-arithmetic) of $\abs{n}$, let $k$ be the number of occurrences of $p$. Writing $\abs{n}=p^k u$ shows that $p^e\mid n$ for each $0\le e\le k$. Conversely, if $p^e\mid n$, then $\abs{n}=p^e b$ for some positive integer $b$. Factoring $b$ gives a prime product for $\abs{n}$ with at least $e$ copies of $p$. Uniqueness of factorization gives $e\le k$. Thus the defining set is exactly $\lbrace 0,\ldots,k\rbrace$ and its maximum is $k$.

### Arithmetic of the Exponents

For nonzero integers $a,b$ and a prime $p$,

- **Products.** $v\_p(ab)=v\_p(a)+v\_p(b)$.
- **Powers.** $v\_p(a^k)=k v\_p(a)$ for $k\in\mathbb{N}\_0$.
- **Divisibility.** $a\mid b$ if and only if $v\_p(a)\le v\_p(b)$ for every prime $p$.

<details markdown="1"> <summary> Proof </summary>

Multiplying two factorizations adds the number of occurrences of each prime. For the power law, the case $k=0$ uses $v\_p(1)=0$, and $a^{k+1}=a^ka$ gives the successor step by the product law.

If $a\mid b$, then $\abs{b}=\abs{a}c$ for some positive $c$, so $v\_p(b)=v\_p(a)+v\_p(c)$ for each $p$. Conversely, if the exponent inequalities hold, choose $c$ with prime exponents $v\_p(b)-v\_p(a)$. These exponents are nonnegative and have finite support. The products $\abs{a}c$ and $\abs{b}$ then have the same prime exponents, giving $a\mid b$.

</details>

## Least Common Multiples

For nonzero $a,b\in\mathbb{Z}$, their **least common multiple** $\operatorname{lcm}(a,b)$ is the least positive integer divisible by both. It and the greatest common divisor have exponents

\\[
\begin{aligned}
v_p(\gcd(a,b))&=\min\bigl(v_p(a),v_p(b)\bigr),\cr
v_p(\operatorname{lcm}(a,b))&=\max\bigl(v_p(a),v_p(b)\bigr).
\end{aligned}
\\]

In particular,

\\[
\gcd(a,b)\operatorname{lcm}(a,b)=\abs{ab}.
\\]

_Proof._

Taking the minimum for each prime gives a positive common divisor. Every common divisor divides it, by the divisibility criterion, so it is the greatest positive common divisor. Taking the maximum produces a positive common multiple and hence proves existence of such a multiple. This one divides every common multiple, again by the criterion, so it is the least positive one. Adding the two exponents at each prime gives $v\_p(a)+v\_p(b)$, the exponent in $\abs{ab}$.

The same characterization gives

\\[
a\mid n\ \land\ b\mid n
\quad\Longleftrightarrow\quad \operatorname{lcm}(a,b)\mid n
\\]

for every integer $n$. For $n=0$ both sides hold. In particular, the least common multiple of two coprime positive integers is their product.

## Perfect Powers

Fix $k\ge1$. A positive integer $n$ is a **perfect $k$-th power** if $n=m^k$ for some positive integer $m$. Its prime exponents determine whether this is possible:

\\[
n=m^k\text{ for some }m\in\mathbb{N}
\quad\Longleftrightarrow\quad k\mid v_p(n)\text{ for every prime }p.
\\]

When it exists, the positive integer $m$ is unique.

_Proof._

If $n=m^k$, the power law for prime exponents gives $v\_p(n)=k v\_p(m)$. Conversely, suppose all the prime exponents are divisible by $k$. For each prime write $v\_p(n)=k e\_p$ with $e\_p\ge0$. The finite product $m=\prod_p p^{e_p}$ has $v\_p(m^k)=k e\_p=v\_p(n)$, so $m^k=n$. The exponents $e\_p$ are the only possible ones for $m$, giving uniqueness.

For $n>0$, the same criterion characterizes whether $x^k=n$ has a positive rational solution. In that case $x$ must be an integer by [the rational root theorem](/mathematics/rational-arithmetic-and-division.html#integral-powers-of-rational-numbers). If $n=0$, the only solution is $0$. If $n<0$, a rational solution exists exactly when $k$ is odd and $\abs{n}$ satisfies the displayed criterion.
