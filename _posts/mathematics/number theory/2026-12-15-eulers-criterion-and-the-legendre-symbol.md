---
layout: post
title: "The Legendre Symbol"
classification: "9.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Quadratic Residues

For $n\ge2$, define the set of square unit classes by

\\[
\operatorname{QR}(n)=\lbrace X^2\mid X\in U(n)\rbrace\subseteq U(n).
\\]

For an integer $a$ coprime to $n$, the two cases are

\\[
\begin{aligned}
a\text{ is a quadratic residue modulo }n
&\quad\Longleftrightarrow\quad [a]_n\in\operatorname{QR}(n),\cr
a\text{ is a quadratic nonresidue modulo }n
&\quad\Longleftrightarrow\quad [a]_n\in U(n)\setminus\operatorname{QR}(n).
\end{aligned}
\\]

Equivalently, for such an integer $a$,

\\[
[a]_n\in\operatorname{QR}(n)
\quad\Longleftrightarrow\quad
\exists x\in\mathbb{Z},\ x^2\equiv a\pmod n.
\\]

For an odd prime $p$, Euler's criterion distinguishes the two cases by a power of $[a]\_p$.

<!--more-->

### Counting the Square Classes

Let $p$ be an odd prime. If $x$ is a nonzero class and $y^2=x^2$, then $(y-x)(y+x)=0$. Since the classes form a field, $y=x$ or $y=-x$. These two classes are distinct because $p$ is odd and $x\ne0$. Thus each nonzero square has exactly two square roots. The $p-1$ nonzero classes consequently give $\frac{p-1}{2}$ distinct squares, and there are equally many nonsquares.

## Euler's Criterion

Put $h=\frac{p-1}{2}$. For $p\nmid a$,

\\[
a^h\equiv
\begin{cases}
1\pmod p,& a\text{ is a quadratic residue},\cr
-1\pmod p,& a\text{ is a quadratic nonresidue}.
\end{cases}
\\]

_Proof._

Choose a [primitive class](/mathematics/primitive-roots-modulo-a-prime.html#primitive-roots) $G$ modulo $p$ and write $[a]\_p=G^j$. The class $G^j$ is a square exactly when $j$ is even. Indeed, the exponents of squares are the classes of $2r$ modulo $2h$.

Now $(G^h)^2=1$, while $G^h\ne1$ because the order of $G$ is $2h$. Of the two roots of $X^2-1$, the class $G^h$ must therefore be $-1$. It follows that $(G^j)^h=(-1)^j$, giving the two cases.

## The Legendre Symbol

For an odd prime $p$ and any integer $a$, define the **Legendre symbol** by

\\[
\left(\frac{a}{p}\right)=
\begin{cases}
0,&p\mid a,\cr
1,&[a]_p\in\operatorname{QR}(p),\cr
-1,&[a]_p\in U(p)\setminus\operatorname{QR}(p).
\end{cases}
\\]

Euler's criterion can now be written in a single congruence:

\\[
a^{\frac{p-1}{2}}\equiv\left(\frac{a}{p}\right)\pmod p.
\\]

If $p\mid a$, both sides are $0$ modulo $p$ because $\frac{p-1}{2}\ge1$.

### Arithmetic of the Symbol

- **Periodicity.** If $a\equiv b\pmod p$, then $\left(\frac{a}{p}\right)=\left(\frac{b}{p}\right)$.
- **Multiplicativity.** $\left(\frac{ab}{p}\right)=\left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$.
- **Sum over nonzero classes.** $\sum\_{a=1}^{p-1}\left(\frac{a}{p}\right)=0$.

Periodicity follows from the definition in terms of residue classes. For multiplicativity, Euler's criterion gives the equality modulo $p$ by $(ab)^h=a^hb^h$. The two sides are integers in $\lbrace-1,0,1\rbrace$, distinct modulo every odd prime, so they are equal. The sum vanishes because the nonzero square and nonsquare classes are equally numerous.
