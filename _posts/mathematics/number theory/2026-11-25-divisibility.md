---
layout: post
title: "Divisibility and Multiples"
classification: "2.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Divisors and Multiples

For $a,b\in\mathbb{Z}$, we say that $a$ **divides** $b$, or that $b$ is a **multiple** of $a$, if

\\[
a\mid b\quad\Longleftrightarrow\quad \exists k\in\mathbb{Z},\quad b=ak.
\\]

Divisibility describes when an integer can be expressed as a product with a prescribed factor. It also determines which divisors are shared by two integers.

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

### Common Divisors under a Remainder Step

For every integer $q$, the pairs $(a,b)$ and $(b,a-qb)$ have the same common divisors:

\\[
\bigl(d\mid a\ \land\ d\mid b\bigr)
\quad\Longleftrightarrow\quad
\bigl(d\mid b\ \land\ d\mid(a-qb)\bigr).
\\]

The forward implication uses $a-qb$ as a linear combination of $a,b$. The reverse implication uses $a=(a-qb)+qb$.
