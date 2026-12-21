---
layout: post
title: "Congruences and Residue Classes"
classification: "4.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Congruence Modulo an Integer

Let $m\in\mathbb{N}$. The integers $a,b$ are **congruent modulo $m$** if

\\[
a\equiv b\pmod m\quad\Longleftrightarrow\quad m\mid(a-b).
\\]

Congruence identifies integers with equal remainders. Addition and multiplication descend to the resulting equivalence classes.

<!--more-->

Congruence modulo $m$ is an equivalence relation:

- **Reflexivity.** $m\mid(a-a)$ because $a-a=0$.
- **Symmetry.** If $m\mid(a-b)$, then $m\mid(b-a)$ because the difference changes sign.
- **Transitivity.** If $m\mid(a-b)$ and $m\mid(b-c)$, then $m\mid(a-c)$ since $a-c=(a-b)+(b-c)$.

By [classification by remainder](/mathematics/the-division-algorithm.html#classification-by-remainder),

\\[
a\equiv b\pmod m
\quad\Longleftrightarrow\quad
\operatorname{rem}_m(a)=\operatorname{rem}_m(b).
\\]

## Arithmetic of Congruences

If $a\equiv a^{\prime}\pmod m$ and $b\equiv b^{\prime}\pmod m$, then

- **Addition and subtraction.**
  \\[
  a+b\equiv a^{\prime}+b^{\prime}\pmod m,\qquad
  a-b\equiv a^{\prime}-b^{\prime}\pmod m.
  \\]
- **Multiplication.** $ab\equiv a^{\prime}b^{\prime}\pmod m$.
- **Powers.** For each $n\in\mathbb{N}\_0$, $a^n\equiv(a^{\prime})^n\pmod m$.

_Proof._

The differences in the addition and subtraction identities are $(a-a^{\prime})\pm(b-b^{\prime})$, both multiples of $m$. For multiplication the difference is
\\[
ab-a^{\prime}b^{\prime}=a(b-b^{\prime})+b^{\prime}(a-a^{\prime}),
\\]
again a multiple of $m$. At exponent zero both powers equal $1$. If the power congruence holds at $n$, multiplication by the congruent bases gives $a^n a\equiv(a^{\prime})^n a^{\prime}\pmod m$, which is the claim at $n+1$.

Consequently, for an [integer-coefficient polynomial](/mathematics/perfect-powers-and-rational-roots.html#polynomials-with-integer-coefficients) $F$,

\\[
a\equiv b\pmod m\quad\Longrightarrow\quad F(a)\equiv F(b)\pmod m.
\\]

Each term respects congruence by the power and product laws. Induction on the number of summands then gives the polynomial congruence.

## Residue Classes

The **residue class** of $a$ is the set of integers congruent to $a$:

\\[
[a]_m=a+m\mathbb{Z}=\left\\{a+mk\mid k\in\mathbb{Z}\right\\}.
\\]

The set of all residue classes is

\\[
\mathbb{Z}/m\mathbb{Z}=\left\\{[0]_m,[1]_m,\ldots,[m-1]_m\right\\}.
\\]

The displayed classes are distinct, and each integer belongs to the class of its unique remainder. On this set define

\\[
[a]_m+[b]_m=[a+b]_m,\qquad
-[a]_m=[-a]_m,\qquad
[a]_m[b]_m=[ab]_m.
\\]

These definitions are well-defined by the congruence laws. Associativity, commutativity, and distributivity follow from the corresponding integer equalities by taking residue classes. The additive and multiplicative identities are $[0]\_m$ and $[1]\_m$, respectively.

Powers of a class $A$ are defined by $A^0=[1]\_m$ and $A^{n+1}=A^n A$. In particular,

\\[
([a]_m)^n=[a^n]_m.
\\]

This holds at $n=0$ by the identity class, and multiplying $[a^n]\_m$ by $[a]\_m$ gives $[a^{n+1}]\_m$.
