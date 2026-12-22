---
layout: post
title: "Pythagorean Triples"
classification: "10.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Primitive Pythagorean Triples

A **Pythagorean triple** is a triple $(x,y,z)\in\mathbb{N}^3$ satisfying $x^2+y^2=z^2$. It is **primitive** if $\gcd(x,y,z)=1$, where $\gcd(x,y,z)=\gcd(\gcd(x,y),z)$. Every triple is a positive integer multiple of a primitive one.

<!--more-->

If a prime divides two coordinates, the equation forces it to divide the square of the third, hence the third coordinate. Thus the coordinates of a primitive triple are pairwise coprime. The squares modulo $4$ are $0$ and $1$, so the two legs cannot both be odd. They cannot both be even by coprimality. Exactly one leg is therefore even, and $z$ is odd.

## Parametrization

After exchanging the two legs if necessary, every primitive triple is given uniquely by

\\[
(x,y,z)=(u^2-v^2,\ 2uv,\ u^2+v^2),
\qquad
u>v\ge1,\quad \gcd(u,v)=1,\quad u\not\equiv v\pmod2.
\\]

_Proof._

Put the even leg in the position of $y$. Since $x,z$ are odd, set

\\[
A=\frac{z+x}{2},\qquad B=\frac{z-x}{2},\qquad
AB=\left(\frac{y}{2}\right)^2.
\\]

These are positive integers with $A>B$. Every common divisor of $A,B$ divides $A+B=z$ and $A-B=x$, so $\gcd(A,B)=1$. In a coprime product that is a square, each factor is a square by the [criterion for perfect powers](/mathematics/prime-exponents-and-least-common-multiples.html#perfect-powers). Hence $A=u^2$, $B=v^2$ with $u>v\ge1$. The definitions recover $x$, $y$, and $z$ as displayed. The two square roots are unique and coprime, and $z=u^2+v^2$ is odd, so $u,v$ have opposite parity.

Conversely, the displayed formulas give $x^2+y^2=z^2$ by expansion. Any prime dividing all three coordinates would be odd since $x,z$ are odd. By adding and subtracting $x,z$, it would divide $2u^2$ and $2v^2$, contrary to $\gcd(u,v)=1$. Thus the triple is primitive. Scaling by a positive integer gives all remaining triples, since dividing an arbitrary triple by its greatest common divisor preserves the equation.

## Fermat's Descent

The equation

\\[
x^4+y^4=z^2
\\]

has no solution in positive integers. The proof is by **infinite descent**. A solution with the least positive $z$ would produce another with a smaller value.

_Proof._

Suppose $(x,y,z)$ is such a solution. If $d=\gcd(x,y)>1$, then $d^4\mid z^2$, which gives $d^2\mid z$ by comparing prime exponents. Dividing $x,y$ by $d$ and $z$ by $d^2$ would contradict minimality. Therefore $x,y$ are coprime and $(x^2,y^2,z)$ is primitive.

Take $y$ even. The parametrization gives coprime integers $u>v\ge1$ with

\\[
x^2=u^2-v^2,\qquad y^2=2uv,\qquad z=u^2+v^2.
\\]

If $u$ were even and $v$ odd, then $x^2\equiv-1\pmod4$. Thus $u$ is odd and $v=2w$ is even. Now $\left(\frac{y}{2}\right)^2=uw$, and $\gcd(u,w)=1$. Hence $u=a^2$ and $w=b^2$ for positive $a,b$.

The equation $x^2+v^2=u^2$ gives another primitive Pythagorean triple with even leg $v$. Applying the parametrization again, find coprime $s>t\ge1$ with

\\[
v=2st,\qquad u=s^2+t^2.
\\]

Since $v=2b^2$, the coprime product $st=b^2$ is a square. Write $s=c^2$ and $t=d^2$. Then $c^4+d^4=a^2$ is a solution with $a<z$, since $a^2=u$ and $u<z$. This contradicts the minimum.

## Fermat's Last Theorem

For every integer $n>2$, Fermat's last theorem asserts

\\[
x^n+y^n\ne z^n\qquad(x,y,z\in\mathbb{N}).
\\]

The descent proves the case $n=4$ by taking the right-hand side as $(z^2)^2$. If $4\mid n$, a solution at $n$ would yield one at $4$ by raising the three variables to the power $\frac{n}{4}$. Otherwise $n>2$ has an odd prime divisor $p$, and the same argument with $\frac{n}{p}$ reduces to exponent $p$. This explains why the exponent $4$ and the odd prime exponents suffice. The theorem in full follows from Wiles's work with Taylor.
