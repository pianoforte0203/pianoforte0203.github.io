---
layout: post
title: "Order and Well-Ordering of the Natural Numbers"
classification: "1.2"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Order on the Natural Numbers

For $a,b\in\mathbb{N}\_0$, define

\\[
\begin{aligned}
a\le b &\Longleftrightarrow b=a+k\text{ for some }k\in\mathbb{N}_0,\cr
a<b &\Longleftrightarrow b=a+k\text{ for some }k\in\mathbb{N}.
\end{aligned}
\\]

The relation $<$ is a discrete strict total order. Its well-ordering property gives a proof of [strong induction](/mathematics/defining-the-natural-numbers.html#strong-induction) by a least counterexample.

<!--more-->

### Order Properties

For all $a,b,c\in\mathbb{N}\_0$,

- **Irreflexivity.** $a<a$ never holds.
- **Transitivity.** If $a<b$ and $b<c$, then $a<c$.
- **Trichotomy.** Exactly one of $a<b$, $a=b$, and $b<a$ holds.
- **Discreteness.** $a<S(b)$ if and only if $a\le b$. Thus $S(b)$ is the least number greater than $b$.
- **Compatibility.** If $a<b$, then $a+c<b+c$. If also $c>0$, then $ac<bc$.

<details markdown="1"> <summary> Proof </summary>

We use the [arithmetic laws on $\mathbb{N}\_0$](/mathematics/defining-the-natural-numbers.html#arithmetic-on-the-natural-numbers). If $a=a+k$, cancellation gives $k=0$. If $b=a+k$ and $c=b+\ell$ for positive $k,\ell$, then $c=a+(k+\ell)$ and $k+\ell>0$. This proves irreflexivity and transitivity.

Fix $a$, and induct on $b$ to prove comparability.

- **Base case.** If $a=0$, there is equality. If $a\ne0$, then $a=0+a$ gives $0<a$.
- **Inductive step.** Suppose $a,b$ are comparable. If $a\le b$, write $b=a+k$. Then $S(b)=a+S(k)$ and $a<S(b)$. If $b<a$, write $a=b+S(k)=S(b)+k$. For $k=0$ this gives $a=S(b)$, and otherwise it gives $S(b)<a$.

Transitivity and irreflexivity make the three possibilities mutually exclusive. For discreteness, $S(b)=a+S(k)=S(a+k)$ gives $b=a+k$ by injectivity. The reverse implication follows by taking successors in $b=a+k$. In particular, $0$ is least and $1$ is the least positive element.

Finally, if $b=a+k$ with $k>0$, then $b+c=(a+c)+k$. If $c>0$, we also have $bc=ac+kc$ with $kc>0$ by the zero-product property.

</details>

## Well-Ordering

The **well-ordering principle** states that every nonempty subset $A\subseteq\mathbb{N}\_0$ contains a least element:

\\[
\exists a\in A\quad\forall b\in A,\quad a\le b.
\\]

_Proof._

Suppose $A$ has no least element. Let $P(n)$ assert that no element of $A$ is at most $n$.

- **Base case.** Since $A$ has no least element and $0$ is least in $\mathbb{N}\_0$, we have $0\notin A$. Thus $P(0)$ holds.
- **Inductive step.** Assume $P(n)$. Any element strictly below $S(n)$ is at most $n$, so none belongs to $A$. If $S(n)$ belonged to $A$, it would be least. Thus $P(S(n))$ holds.

Weak induction gives $P(n)$ for every $n$, whence $A=\varnothing$.

## Sequences

A **sequence in $X$** is a function from the positive natural numbers to a set $X$. We write

\\[
a\colon\mathbb{N}\to X,\qquad a\_n=a(n),\qquad (a\_n)\_{n\ge1}
\\]

for the function, its $n$-th term, and the indexed sequence, respectively. Its range is the set $\lbrace a\_n\mid n\in\mathbb{N}\rbrace$ of values it takes. Repeated values can occur at different indices.

The terminology follows the range of the sequence.

- A sequence whose terms are natural numbers is a **sequence of natural numbers**.
- A sequence whose terms are integers or rationals is **integer-valued** or **rational-valued**, respectively.
- A sequence whose terms are real or complex numbers is **real-valued** or **complex-valued**, respectively.
- A sequence whose terms are vectors is **vector-valued**.

For indexing that starts at $0$, use $\mathbb{N}\_0$ as the domain. The successor map identifies this indexing with indexing by $\mathbb{N}$. A **finite sequence of length $N$** has domain $\lbrace n\in\mathbb{N}\mid n\le N\rbrace$, which is empty when $N=0$.

### Decreasing Sequences

A sequence in an ordered set is **strictly decreasing** if $a\_{n+1}<a\_n$ at every index. There is no infinite strictly decreasing sequence in $\mathbb{N}\_0$. Indeed, the range of such a sequence would have a least element $a\_j$ by well-ordering, whereas $a\_{j+1}<a\_j$.

## The Least-Counterexample Principle

Fix $n\_0\in\mathbb{N}\_0$. If a proposition $P(n)$ satisfies

\\[
\forall n\ge n_0,\qquad
\bigl(\forall m\text{ with }n_0\le m<n,\ P(m)\bigr)\ \Longrightarrow\ P(n),
\\]

then it holds for every $n\ge n\_0$.

_Proof._

If counterexamples exist, let $n$ be the least one. All $m$ with $n\_0\le m<n$ satisfy $P(m)$, so the implication gives $P(n)$, a contradiction.

Taking $n\_0=0$ gives strong induction. Together with the equivalence in [the preceding post](/mathematics/defining-the-natural-numbers.html#equivalence-of-weak-and-strong-induction), this proves that weak induction, strong induction, and well-ordering are equivalent.
