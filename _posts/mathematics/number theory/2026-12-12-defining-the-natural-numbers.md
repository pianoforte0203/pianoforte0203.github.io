---
layout: post
title: "Defining the Natural Numbers; Peano's Axioms"
subtitle: "nt1.3"
classification: "Number Theory 1.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Introduction

The natural numbers abstract the process of counting. To describe them axiomatically, we begin with a first number and an operation that assigns a successor to each number.

<!--more-->

> **“God made the integers, all else is the work of man.”** — [Leopold Kronecker](https://old.maa.org/press/periodicals/convergence/quotations/kronecker-leopold-1823-1891)
{:.lead}

## Peano's Axioms

A **Peano system** is a triple $(N,1,S)$ consisting of a set $N$, a distinguished element $1\in N$, and a successor map $S\colon N\to N$ satisfying the following axioms.

1. $1\notin S(N)$.
2. $S$ is injective. Thus $S(m)=S(n)$ implies $m=n$.
3. If $A\subseteq N$, $1\in A$, and $S(A)\subseteq A$, then $A=N$.

The third axiom is the **principle of mathematical induction**. Given a property $P(n)$, apply it to the set of $n\in N$ satisfying $P(n)$. It suffices to prove $P(1)$ and to show that $P(n)$ implies $P(S(n))$ for each $n\in N$.

In particular, apply induction to $A=\\{1\\}\cup S(N)$. The set contains $1$ and is closed under $S$, so every element other than $1$ has a predecessor. That predecessor is unique by injectivity.

## Recursion

Let $x\_1\in X$ and $g\colon N\times X\to X$. There is a unique map $f\colon N\to X$ satisfying

\\[
f(1)=x\_1,\qquad f(S(n))=g(n,f(n))\quad(n\in N).
\\]

<details markdown="1"> <summary> Proof </summary>

Let $G$ be the intersection of all subsets of $N\times X$ containing $(1,x\_1)$ and closed under $(n,x)\mapsto(S(n),g(n,x))$. Then $G$ has both properties. Every pair in $G$ is either $(1,x\_1)$ or obtained by applying this map to a pair in $G$. Indeed, the set of these pairs is itself closed under the map and contains $(1,x\_1)$, so it equals $G$ by minimality.

The only pair in $G$ with first coordinate $1$ is $(1,x\_1)$, since $1\notin S(N)$. If $(n,x)$ is the unique pair with first coordinate $n$, then by injectivity of $S$ the unique pair with first coordinate $S(n)$ is $(S(n),g(n,x))$. By induction, $G$ is the graph of a function on all of $N$. Two functions satisfying the recursion agree at $1$ and at each successor whenever they agree at its predecessor, so they coincide by induction.

</details>

## Existence and Uniqueness

In set theory, take $0=\varnothing$ and define $S(x)=x\cup\\{x\\}$. By the axiom of infinity there is a set containing $0$ and closed under $S$. The intersection of its subsets with those two properties is the least such subset, denoted by $\omega$.

Every successor is nonempty. Moreover, if $S(x)=S(y)$ and $x\ne y$, then $x\in y$ and $y\in x$, contrary to foundation. Hence $S$ is injective. Take $1=S(0)$ and $N=\omega\setminus\\{0\\}$. Then $S$ maps $N$ into $N$, and $1\notin S(N)$. If $A\subseteq N$ contains $1$ and is closed under $S$, then $A\cup\\{0\\}$ contains $0$ and is closed under $S$. By the minimality of $\omega$, $A=N$.

Any two Peano systems $(N,1,S)$ and $(N^{\prime},1^{\prime},S^{\prime})$ are **uniquely isomorphic**. Recursion gives a unique $f\colon N\to N^{\prime}$ satisfying

\\[
f(1)=1^{\prime},\qquad f(S(n))=S^{\prime}(f(n)).
\\]

The analogous map from $N^{\prime}$ to $N$ is its inverse, since each composition fixes the first element and commutes with the successor, as does the identity map. We write $\mathbb{N}$ for the system beginning at $1$ and $\mathbb{N}\_0$ when $0$ is included.

## Arithmetic and Order

For fixed $m\in\mathbb{N}$, recursion defines addition and then multiplication by

\\[
m+1=S(m),\qquad m+S(n)=S(m+n),
\\]

\\[
m\cdot1=m,\qquad m\cdot S(n)=m\cdot n+m.
\\]

Define $m<n$ if $n=m+k$ for some $k\in\mathbb{N}$, and $m\le n$ if $m<n$ or $m=n$. In particular, $m<S(m)$.

<details markdown="1"> <summary> Proof that this is a strict total order </summary>

Induction on $k$ in the addition recursion gives $1+k=S(k)$ and $S(m)+k=S(m+k)$. Induction on the last summand gives associativity of addition, so $<$ is transitive. Also $m+k\ne m$ for all $m,k\in\mathbb{N}$. For $m=1$ this is $S(k)\ne1$, and the induction step follows from $S(m)+k=S(m+k)$ and injectivity of $S$. Thus $<$ is irreflexive.

For fixed $m$, compare $m$ with $n$ by induction on $n$. At $n=1$, either $m=1$ or $m=S(k)=1+k$ for some $k$. At the induction step, if $m\le n$, then $m<S(n)$. If $m>n$, write $m=n+k$. For $k=1$, this gives $m=S(n)$. Otherwise, $k=S(j)$ for some $j$, so $m=S(n+j)=S(n)+j>S(n)$. This proves comparability.

</details>

### Well-Ordering and Strong Induction

Every nonempty subset $A\subseteq\mathbb{N}$ has a least element. To see this, suppose $A$ has none. Then $1\notin A$. If $A$ has no element at most $n$, it cannot contain $S(n)$ either, since every number less than $S(n)$ is at most $n$. Indeed, if $S(n)=m+k$, then either $k=1$ and $m=n$, or $k=S(j)$ and injectivity gives $n=m+j$. Thus induction would give $A=\varnothing$.

The **principle of strong induction** follows. If for every $n\in\mathbb{N}$ the truth of $P(m)$ for all $m<n$ implies $P(n)$, then $P$ holds on $\mathbb{N}$. Otherwise, the least counterexample would satisfy the hypothesis and hence could not be a counterexample.

