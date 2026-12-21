---
layout: post
title: "Integer Quotients and Remainders"
classification: "2.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Division Algorithm

Let $a,b\in\mathbb{Z}$ with $b\ne0$. There exist unique integers $q$ and $r$ satisfying

\\[
a=bq+r,\qquad 0\le r<\abs{b}.
\\]

The integer $q$ is the **Euclidean quotient** and $r$ is the **remainder**. The theorem constructs both from integer multiplication, subtraction, and order.

<!--more-->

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
By the [size bound on divisors](/mathematics/divisibility.html#basic-properties), a nonzero multiple of $b$ has absolute value at least $b$. Hence $r=r^{\prime}$, and cancellation of $b$ gives $q=q^{\prime}$.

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
