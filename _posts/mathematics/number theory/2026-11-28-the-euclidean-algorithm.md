---
layout: post
title: "The Euclidean Algorithm and Integer Linear Equations"
classification: "2.4"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/linear-diophantine-equations.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Euclidean Algorithm

The [common-divisor identity](/mathematics/divisibility.html#common-divisors-under-a-remainder-step) relates two successive pairs in a division:

\\[
a=bq+r\quad\Longrightarrow\quad\gcd(a,b)=\gcd(b,r).
\\]

Repeated division reaches a pair with a zero entry and determines the greatest common divisor. Keeping the same recurrences for the coefficients makes the computation constructive.

<!--more-->

### The Remainder Sequence

If both entries are nonzero, take their absolute values and order them as $A\ge B>0$.

1. Put $r\_{-1}=A$ and $r\_0=B$.
2. For each $r\_i>0$, apply integer division:
   \\[
   r_{i-1}=q_i r_i+r_{i+1},\qquad 0\le r_{i+1}<r_i.
   \\]
3. If $r\_{s+1}=0$ is the first zero remainder, then $r\_s=\gcd(A,B)$.

The nonnegative remainders decrease from $r\_0$ onward, so well-ordering gives termination. The common-divisor identity gives $\gcd(A,B)=\gcd(r\_s,0)=r\_s$. For an input with a zero entry, use $\gcd(a,0)=\abs{a}$.

### Bound on the Number of Divisions

Whenever two more divisions are performed from $r\_i>0$, their remainders satisfy $2r\_{i+2}<r\_i$. Consequently, if $2k$ divisions have been performed and $r\_{2k}>0$, then

\\[
2^k r_{2k}\le B.
\\]

_Proof._

If $2r\_{i+1}\le r\_i$, then $2r\_{i+2}<2r\_{i+1}\le r\_i$. If $2r\_{i+1}>r\_i$, the next quotient is $1$, because $r\_{i+1}<r\_i<2r\_{i+1}$. Hence $2r\_{i+2}=2(r\_i-r\_{i+1})<r\_i$. Starting from $r\_0=B$, induction on $k$ now gives the displayed bound.

### Extended Euclidean Algorithm

The extended algorithm maintains a representation

\\[
r_i=Ax_i+By_i.
\\]

Initialize and update the coefficient pairs by

\\[
\begin{aligned}
(x_{-1},y_{-1})&=(1,0),\qquad (x_0,y_0)=(0,1),\cr
(x_{i+1},y_{i+1})&=(x_{i-1},y_{i-1})-q_i(x_i,y_i).
\end{aligned}
\\]

The initial pairs represent $A$ and $B$. If the identity holds at indices $i-1$ and $i$, substituting the updates into $Ax\_{i+1}+By\_{i+1}$ gives $r\_{i-1}-q_i r\_i=r\_{i+1}$. Thus the coefficient pair for $r\_s$ is a Bézout pair for $(A,B)$. Undo the initial interchange and multiply each coefficient by the sign of its corresponding original entry to obtain a pair for $(a,b)$. When only one entry is nonzero, use its sign as its coefficient and set the other coefficient to zero.

## Linear Diophantine Equations

A **Diophantine equation** requires integer values of the unknowns. For $ax+by=c$ with $(a,b)\ne(0,0)$, write

\\[
d=\gcd(a,b),\qquad a=da_0,\qquad b=db_0.
\\]

- **Solvability.** The equation has an integer solution if and only if $d\mid c$.
- **Solution set.** Given one solution $(x\_0,y\_0)$, all solutions are
  \\[
  \left\\{(x_0+b_0t,\ y_0-a_0t)\mid t\in\mathbb{Z}\right\\}.
  \\]

_Proof._

If a solution exists, then $c=ax+by$ is a multiple of $d$. Conversely, if $c=dk$ and $au+bv=d$, then $(ku,kv)$ is a solution. The extended algorithm supplies $u,v$.

Every displayed pair is a solution because $ab\_0=ba\_0$. To prove that these are all the solutions, subtract the equation for $(x\_0,y\_0)$ from that for an arbitrary $(x,y)$ and cancel $d$:
\\[
a_0(x-x_0)=-b_0(y-y_0).
\\]
If $b\_0\ne0$, its coprimality with $a\_0$ gives $b\_0\mid(x-x\_0)$. Write $x-x\_0=b\_0t$. Substitution and cancellation of $b\_0$ give $y-y\_0=-a\_0t$. If $b\_0=0$, then $a\_0=\pm1$, so $x=x\_0$ and all integer values of $y$ are obtained by varying $t$.

When $a=b=0$, every integer pair solves the equation for $c=0$, and the solution set is empty for $c\ne0$.
