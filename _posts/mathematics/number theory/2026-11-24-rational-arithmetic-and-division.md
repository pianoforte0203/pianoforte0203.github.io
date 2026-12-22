---
layout: post
title: "Rational Arithmetic"
classification: "2.4"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/perfect-powers-and-rational-roots.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## Operations on Fractions

The rational numbers carry addition and multiplication that extend the corresponding integer operations. A nonzero rational number has a multiplicative inverse. These operations define division and let us evaluate integer-coefficient polynomials at rational numbers.

<!--more-->

Let $x=[a,b]$ and $y=[c,d]$, with $b,d\ne0$. Define

\\[
\begin{aligned}
x+y&=[ad+bc,bd], & xy&=[ac,bd],\cr
-x&=[-a,b], & x^{-1}&=[b,a]\quad(x\ne0).
\end{aligned}
\\]

**Well-definedness.**

The denominator $bd$ is nonzero by integer cancellation, and $x\ne0$ means $a\ne0$, so the inverse also has nonzero denominator. For the sum and product, scaling either input pair by $k\ne0$ scales the output pair by $k$. Scaling the input to negation or inversion scales its output in the same way. Since any two equivalent pairs scale to a common pair by [the scaling identity](/mathematics/the-rational-numbers.html#scaling-representatives), each formula is independent of the representatives used.

### Arithmetic Laws

For $x,y,z\in\mathbb{Q}$,

- **Commutativity.** $x+y=y+x$ and $xy=yx$.
- **Associativity.** $(x+y)+z=x+(y+z)$ and $(xy)z=x(yz)$.
- **Identities.** $x+0=x$ and $x\cdot1=x$.
- **Distributivity.** $x(y+z)=xy+xz$ and $(x+y)z=xz+yz$.
- **Inverses.** $x+(-x)=0$. If $x\ne0$, then $xx^{-1}=1$. The inverses are unique.

Thus $\mathbb{Q}$ is a **field**. The embedding $a\mapsto[a,1]$ preserves $0$, $1$, addition, and multiplication.

<details markdown="1"> <summary> Proof </summary>

Commutativity follows from the operation formulas and the integer laws. Write $z=[e,f]$. The two bracketings of the sum give the same pair
\\[
[adf+bcf+bde,bdf],
\\]
and the two bracketings of the product both give $[ace,bdf]$. Substituting $[0,1]$ and $[1,1]$ proves the identity laws. Substituting denominators $1$ for both inputs gives $[a,1]+[c,1]=[a+c,1]$ and $[a,1][c,1]=[ac,1]$, as required for the embedding.

For distributivity,
\\[
\begin{aligned}
x(y+z)&=[a(cf+de),bdf],\cr
xy+xz&=[ac(bf)+ae(bd),(bd)(bf)]\cr
     &=[ba(cf+de),b(bdf)].
\end{aligned}
\\]
These represent the same class by scaling by $b$. Commutativity gives distributivity on the other side.

The inverse formulas give $x+(-x)=[0,b^2]=[0,1]$ and $xx^{-1}=[ab,ab]=[1,1]$ for $x\ne0$. If $x+u=0$, then $u=u+(x+(-x))=(u+x)+(-x)=-x$. If $xu=1$, then $u=u(xx^{-1})=(ux)x^{-1}=x^{-1}$.

</details>

Finite sums and products of rationals use the [same recursions](/mathematics/finite-sums-products-and-powers.html#finite-sums-and-products), with rational addition and multiplication.

## Subtraction and Division

Define **subtraction** and **division** by

\\[
\begin{aligned}
x-y&=x+(-y)=[ad-bc,bd],\cr
\frac{x}{y}&=xy^{-1}=[ad,bc]\qquad(y\ne0).
\end{aligned}
\\]

Both operations are well-defined as compositions of the already defined operations. The quotient is characterized by the equation

\\[
q=\frac{x}{y}\quad\Longleftrightarrow\quad qy=x
\qquad(y\ne0).
\\]

Multiplying $xy^{-1}$ by $y$ gives $x$. Conversely, multiplying $qy=x$ by $y^{-1}$ gives the specified quotient. In particular, the quotient of the embedded integers $a,b$ is $[a,1][1,b]=[a,b]$. Rational division by $0$ is undefined, since $[0,1]$ has no multiplicative inverse.

### Relation to Integer Division

For integers $a,b$ with $b\ne0$, let $q,r$ be the [Euclidean quotient and remainder](/mathematics/divisibility.html#the-division-algorithm). The equality $a=bq+r$ gives

\\[
\frac{a}{b}=q+\frac{r}{b},\qquad
\frac{a}{b}\in\mathbb{Z}\quad\Longleftrightarrow\quad b\mid a
\quad\Longleftrightarrow\quad r=0.
\\]

If $\frac{a}{b}$ is an integer, multiplication by $b$ makes it an exact integer quotient by the injectivity of the embedding. Conversely, the existence of an exact integer quotient gives the same value in $\mathbb{Q}$.

## Powers of Rational Numbers

The [power recursion](/mathematics/finite-sums-products-and-powers.html#nonnegative-integer-powers) extends to $x\in\mathbb{Q}$. For $n\in\mathbb{N}\_0$,

\\[
x^0=1,\qquad x^{n+1}=x^nx,\qquad
\left(\frac{a}{b}\right)^n=\frac{a^n}{b^n}.
\\]

The fraction identity holds at $n=0$. If it holds at $n$, multiplying $\frac{a^n}{b^n}$ by $\frac{a}{b}$ yields $\frac{a^{n+1}}{b^{n+1}}$. The denominators are nonzero because $b\ne0$. The same recursion proofs give the nonnegative-exponent laws in $\mathbb{Q}$.

### Integer Exponents

Let $x\in\mathbb{Q}\setminus\\{0\\}$. Every integer $n$ can be written as $n=r-s$ with $r,s\in\mathbb{N}\_0$. Define the **power with integer exponent $n$** by

\\[
x^n=\frac{x^r}{x^s}\qquad(n=r-s).
\\]

The powers in the quotient use nonnegative exponents. They are nonzero because $x\ne0$. If also $n=u-v$ with $u,v\in\mathbb{N}\_0$, then $r+v=u+s$. The nonnegative power law gives $x^r x^v=x^u x^s$. The two quotients are therefore equal, proving well-definedness.

Taking $s=0$ recovers the existing power for $n\ge0$. For a negative exponent $-k$ with $k>0$, take $r=0$ and $s=k$:

\\[
x^{-k}=\frac{1}{x^k}=(x^{-1})^k.
\\]

The second equality follows from $(x^{-1})^k x^k=(x^{-1}x)^k=1$. In particular, exponent $-1$ gives the multiplicative inverse. Negative powers require a nonzero base.

### Laws of Integer Exponents

For $x,y\in\mathbb{Q}\setminus\\{0\\}$ and $m,n\in\mathbb{Z}$,

- **Product and quotient of powers.** $x^m x^n=x^{m+n}$ and $x^m/x^n=x^{m-n}$.
- **Power of a power.** $(x^m)^n=x^{mn}$.
- **Power of a product.** $(xy)^n=x^ny^n$.

<details markdown="1"> <summary> Proof of the exponent laws </summary>

Write $m=r-s$ and $n=u-v$ with nonnegative $r,s,u,v$. Multiplying the defining quotients gives

\\[
x^m x^n=\frac{x^{r+u}}{x^{s+v}}=x^{m+n}.
\\]

In particular, $x^n x^{-n}=x^0=1$. Thus $x^{-n}$ is the inverse of $x^n$ for every integer $n$, giving the quotient law.

For the power of a power, fix $m$ and induct on $n\ge0$. At $n=0$ both sides equal $1$. The successor step is
\\[
(x^m)^{n+1}=(x^m)^n x^m=x^{mn}x^m=x^{m(n+1)}.
\\]
At $n=-k<0$, invert the identity at $k$ to obtain $(x^m)^{-k}=x^{-mk}$.

Finally, the nonnegative power laws and the quotient definition give
\\[
(xy)^n=\frac{(xy)^u}{(xy)^v}
=\frac{x^u y^u}{x^v y^v}
=x^ny^n.
\\]

</details>

## The Rational Order

Call a rational number **positive** if its reduced representative has positive numerator. Define $x<y$ when $y-x$ is positive. Equivalently, for $b,d>0$,

\\[
\frac{a}{b}<\frac{c}{d}\quad\Longleftrightarrow\quad ad<bc.
\\]

_Proof._

If $[a,b]=[c,d]$ with $b,d>0$, then $ad=bc$. Multiplication by positive integers preserves sign, so $a$ and $c$ have the same sign. Positivity is thus well-defined. Since $y-x=[cb-da,bd]$, the comparison formula follows.

Each nonzero fraction has exactly one sign, and negation changes it, so the order satisfies trichotomy. The sum and product of positive fractions are positive by the operation formulas with positive denominators. Since $z-x=(z-y)+(y-x)$, closure under addition gives transitivity. Translation preserves the difference, and multiplication by a positive number preserves its sign by closure under multiplication. The comparison formula with denominators $1$ shows that the order restricts to the integer order.

## Polynomials with Integer Coefficients

An **integer-coefficient polynomial** is a list of integer coefficients considered up to appending zeros. More precisely, let $P=\bigcup_{s\ge0}\mathbb{Z}^{s+1}$ and extend each list by $c_j=0$ beyond its last index. Define

\\[
(c_0,\ldots,c_s)\sim(d_0,\ldots,d_t)
\quad\Longleftrightarrow\quad c_j=d_j\text{ for every }j\in\mathbb{N}_0.
\\]

This is an equivalence relation because equality holds coefficient by coefficient. The set $\mathbb{Z}[X]=P/{\sim}$ is the set of all such polynomials. For the class of $(c_0,\ldots,c_s)$, write

\\[
F(X)=\sum_{j=0}^{s}c_j X^j,
\\]

where $X$ denotes a formal indeterminate and $c\_j$ is the coefficient of $X^j$.

- The **zero polynomial** has all coefficients zero.
- The **degree** of a nonzero polynomial is the greatest index of a nonzero coefficient.
- The coefficient at the degree is the **leading coefficient**, and $c\_0$ is the **constant coefficient**.

For a rational number $x$, define the **value** of $F$ at $x$ by
\\[
F(x)=\sum_{j=0}^{s}c_j x^j.
\\]
The sum and powers use rational arithmetic. Appending zero coefficients leaves the value unchanged, so evaluation is well-defined. A rational number $x$ with $F(x)=0$ is a **rational root**.

## Rational Roots of an Integer Polynomial

Let $F$ have degree $s\ge1$. If $\frac{a}{b}$ is a root in [reduced form](/mathematics/the-rational-numbers.html#reduced-representatives), then

\\[
F\left(\frac{a}{b}\right)=0,\quad \gcd(a,b)=1,\quad b>0
\quad\Longrightarrow\quad b\mid c_s\quad\text{and}\quad a\mid c_0.
\\]

_Proof._

Multiplying the evaluation by $b^s$ and applying the power laws gives the integer equality

\\[
\sum_{j=0}^{s} c_j a^j b^{s-j}=0.
\\]

All terms except $c\_s a^s$ are multiples of $b$, so $b\mid c\_s a^s$. Likewise, all terms except $c\_0 b^s$ are multiples of $a$, so $a\mid c\_0 b^s$. Since $\gcd(a,b)=1$, [coprime cancellation](/mathematics/greatest-common-divisors-and-bezouts-identity.html#coprimality-and-cancellation) removes the $s$ factors of $a$ from the first divisibility and the $s$ factors of $b$ from the second.

### Integral Powers of Rational Numbers

In a **monic polynomial**, the leading coefficient is $1$. Every rational root of a monic integer-coefficient polynomial is an integer, since its positive reduced denominator divides $1$. In particular,

\\[
x\in\mathbb Q,\quad k\in\mathbb N,\quad x^k\in\mathbb Z
\qquad\Longrightarrow\qquad x\in\mathbb Z.
\\]

Apply the denominator condition to $X^k-x^k$, whose constant coefficient is an integer by hypothesis.
