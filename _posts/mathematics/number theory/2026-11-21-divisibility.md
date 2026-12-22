---
layout: post
title: "Divisibility and Remainders"
classification: "2.1"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/the-division-algorithm.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## Divisors and Multiples

For $a,b\in\mathbb{Z}$, we say that $a$ **divides** $b$, or that $b$ is a **multiple** of $a$, if

\\[
a\mid b\quad\Longleftrightarrow\quad \exists k\in\mathbb{Z},\quad b=ak.
\\]

The division algorithm gives an integer quotient and remainder for any nonzero divisor. Divisibility is the case in which the remainder is zero.

<!--more-->

### Basic Properties

For integers $a,b,c$,

- **Reflexivity and transitivity.** $a\mid a$. If $a\mid b$ and $b\mid c$, then $a\mid c$.
- **Zero.** $a\mid0$ for every $a$. Also $0\mid b$ if and only if $b=0$.
- **Signs.** $a\mid b$ if and only if $\abs{a}\mid\abs{b}$.
- **Size.** If $a\mid b$ and $b\ne0$, then $\abs{a}\le\abs{b}$.
- **Cancellation.** For $k\ne0$, $ka\mid kb$ if and only if $a\mid b$.

<details markdown="1"> <summary> Proof </summary>

Reflexivity follows from $a=a\cdot1$. If $b=au$ and $c=bv$, substitution gives $c=a(uv)$, proving transitivity. The zero claims follow from $a\cdot0=0$ and $0\cdot k=0$.

Changing either sign changes only the sign of the multiplier. For the size bound, write $b=ak$. Since $b\ne0$, we have $\abs{k}\ge1$, giving $\abs{b}=\abs{a}\abs{k}\ge\abs{a}$ by the [integer order laws](/mathematics/the-integers.html#order-on-the-integers). Finally, $kb=(ka)t$ implies $b=at$ by cancellation of nonzero $k$. The converse follows by multiplying $b=at$ by $k$.

</details>

It follows that every nonzero integer has finitely many positive divisors. Also, on the positive integers, divisibility is a **partial order**. If $a\mid b$ and $b\mid a$ with $a,b>0$, the size bound gives $a=b$.

## Sets of Multiples

The set of multiples of $a$ and its relation to divisibility are

\\[
a\mathbb{Z}=\left\\{ak\mid k\in\mathbb{Z}\right\\},\qquad
a\mid b\quad\Longleftrightarrow\quad b\mathbb{Z}\subseteq a\mathbb{Z}.
\\]

If $a\mid b$, transitivity puts every multiple of $b$ in $a\mathbb{Z}$. Conversely, $b\in b\mathbb{Z}$, so the inclusion implies $b\in a\mathbb{Z}$.

A set $a\mathbb{Z}$ is closed under sums, additive inverses, and multiplication by any integer. In particular, if $d\mid a$ and $d\mid b$, then

\\[
d\mid(ax+by)\qquad\text{for all }x,y\in\mathbb{Z}.
\\]

An expression $ax+by$ is an **integer linear combination** of $a$ and $b$. If $a=du$ and $b=dv$, then $ax+by=d(ux+vy)$.

## The Division Algorithm

Let $a,b\in\mathbb{Z}$ with $b\ne0$. There exist unique integers $q$ and $r$ satisfying

\\[
a=bq+r,\qquad 0\le r<\abs{b}.
\\]

The integer $q$ is the **Euclidean quotient** and $r$ is the **remainder**. The theorem constructs both from integer multiplication, subtraction, and order.

_Proof._

**Existence for positive divisor.** Suppose $b>0$. The set
\\[
A=\left\\{a-bk\mid k\in\mathbb{Z},\ a-bk\ge0\right\\}
\\]
contains $a+b\abs{a}$ by taking $k=-\abs{a}$. This value is nonnegative because $b\ge1$, hence $b\abs{a}\ge\abs{a}\ge-a$. By [well-ordering](/mathematics/order-and-induction-on-the-natural-numbers.html#well-ordering), let $r=a-bq$ be the least element of $A$. If $r\ge b$, then $r-b=a-b(q+1)$ is a smaller member of $A$. Thus $0\le r<b$.

**Uniqueness for positive divisor.** If $a=bq+r=bq^{\prime}+r^{\prime}$ with both remainders in the required range, then
\\[
b(q-q^{\prime})=r^{\prime}-r,\qquad \abs{r^{\prime}-r}<b.
\\]
By the size bound on divisors, a nonzero multiple of $b$ has absolute value at least $b$. Hence $r=r^{\prime}$, and cancellation of $b$ gives $q=q^{\prime}$.

**Negative divisor.** Apply the positive-divisor case to $-b$ and negate its quotient. A second representation for $b$ would give a second representation for $-b$ by the same sign change, so uniqueness holds.

### Exact Integer Quotients

When $b\ne0$, the remainder is zero exactly when $b\mid a$. In that case the **exact integer quotient** is the unique integer $q$ such that $a=bq$.

Indeed, a representation $a=bk$ satisfies the theorem with remainder zero, and a remainder of zero is itself a witness for divisibility. For $b>0$, the Euclidean quotient, whether exact or otherwise, is characterized by

\\[
bq\le a<b(q+1).
\\]

This follows by adding $bq$ to the inequalities on $r$. Conversely, the displayed inequalities put $a-bq$ in the required range.

## Classification by Remainder

For $b>0$, write $\operatorname{rem}_b(a)$ for the unique remainder of $a$ upon division by $b$. The set of integers with remainder $r$ is

\\[
r+b\mathbb{Z}=\left\\{r+bk\mid k\in\mathbb{Z}\right\\},
\qquad 0\le r<b.
\\]

These sets partition $\mathbb{Z}$. Also, for integers $a,c$,

\\[
\operatorname{rem}_b(a)=\operatorname{rem}_b(c)
\quad\Longleftrightarrow\quad b\mid(a-c).
\\]

_Proof._

Every integer lies in the set indexed by its remainder, and uniqueness makes these sets disjoint. If $a=bq+r$ and $c=bt+s$, then $a-c=b(q-t)+(r-s)$. Equal remainders give a multiple of $b$. Conversely, if $b\mid(a-c)$, then $b\mid(r-s)$. Since $\abs{r-s}<b$, this forces $r=s$.

## Common Divisors under a Remainder Step

For every integer $q$, the pairs $(a,b)$ and $(b,a-qb)$ have the same common divisors:

\\[
\bigl(d\mid a\ \land\ d\mid b\bigr)
\quad\Longleftrightarrow\quad
\bigl(d\mid b\ \land\ d\mid(a-qb)\bigr).
\\]

The forward implication uses $a-qb$ as a linear combination of $a,b$. The reverse implication uses $a=(a-qb)+qb$.
