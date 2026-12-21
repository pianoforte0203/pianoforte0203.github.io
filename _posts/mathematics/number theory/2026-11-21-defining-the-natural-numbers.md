---
layout: post
title: "Defining the Natural Numbers; Peano's Axioms"
classification: "1.1"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Introduction

A natural number system consists of an initial element $0$ and a successor map $S$. The induction axiom gives a method of proof on this system, and recursion gives a method of definition. We use them to construct addition and multiplication, prove their laws, and relate the two forms of induction.

<!--more-->

> **“God made the integers, all else is the work of man.”** — [Leopold Kronecker](https://old.maa.org/press/periodicals/convergence/quotations/kronecker-leopold-1823-1891)
{:.lead}

## Peano's Axioms

A **Peano system** is a triple $(N,0,S)$, where $N$ is a set, $0\in N$, and $S\colon N\to N$ satisfies the following axioms.

1. **Initial element.** $S(n)\ne0$ for every $n\in N$.
2. **Injectivity.** $S(m)=S(n)$ implies $m=n$.
3. **Induction.** For every $A\subseteq N$,

   \\[
   \bigl(0\in A\ \land\ S(A)\subseteq A\bigr)\ \Longrightarrow\ A=N.
   \\]

The set of all finite iterates of $S$ at $0$ contains $0$ and is closed under $S$, so it equals $N$. These iterates are distinct. An equality of two iterates with different numbers of applications of $S$ would, by injectivity, give a positive iterate equal to $0$.

## Weak Induction

Let $P(n)$ be a proposition for each $n\in N$. The **principle of weak induction**, also called ordinary induction, states that $P(n)$ holds for every $n$ if the following two conditions hold.

1. **Base case.** $P(0)$ holds.
2. **Inductive step.** For each $n\in N$, $P(n)$ implies $P(S(n))$. Here $P(n)$ is the **induction hypothesis**.

_Proof._

Let $A=\left\\{n\in N\mid P(n)\right\\}$. The base case gives $0\in A$. If $n\in A$, then $P(n)$ holds, so the inductive step gives $P(S(n))$ and hence $S(n)\in A$. The induction axiom gives $A=N$.

Every nonzero element is the successor of a unique element. We write

\\[
\mathbb{N}_0=N,\qquad \mathbb{N}=N\setminus\\{0\\},\qquad 1=S(0).
\\]

_Proof._

Let $P(n)$ be the proposition that $n=0$ or $n\in S(N)$.

- **Base case.** $P(0)$ holds by its first alternative.
- **Inductive step.** Assume $P(n)$. Since $n\in N$, we have $S(n)\in S(N)$, giving the second alternative of $P(S(n))$.

Thus $N=\\{0\\}\cup S(N)$. Injectivity of $S$ gives uniqueness of a predecessor when it exists.

The positive part $\mathbb{N}$ has the same axioms with initial element $1$. In fact, $S(n)=1$ forces $n=0$. If $A\subseteq\mathbb{N}$ contains $1$ and is successor-closed, then $A\cup\\{0\\}$ contains $0$ and is successor-closed, so $A=\mathbb{N}$.

## Recursion

Let $x\_0\in X$ and $g\colon N\times X\to X$. The **recursion theorem** gives a unique map $f\colon N\to X$ satisfying

\\[
f(0)=x_0,\qquad f(S(n))=g(n,f(n))\quad(n\in N).
\\]

_Proof._

Set $T(n,x)=(S(n),g(n,x))$. Let $G$ be the intersection of all subsets of $N\times X$ that contain $(0,x\_0)$ and are closed under $T$. The full product is one such subset, and $G$ has both properties. Set $H=\\{(0,x\_0)\\}\cup T(G)$. We have $H\subseteq G$, so $T(H)\subseteq T(G)\subseteq H$. Minimality of $G$ gives $H=G$.

Let $P(n)$ state that exactly one pair of $G$ has first coordinate $n$.

- **Base case.** The pair $(0,x\_0)$ belongs to $G$. Every pair in $T(G)$ has first coordinate in $S(N)$, so $G=H$ gives uniqueness at $0$.
- **Inductive step.** Suppose $(n,x)$ is the unique pair of $G$ with first coordinate $n$. The pair $T(n,x)$ belongs to $G$. Every pair with first coordinate $S(n)$ lies in $T(G)$, since $S(n)\ne0$. Injectivity of $S$ forces its preimage in $G$ to have first coordinate $n$, hence to be $(n,x)$.

Thus $G$ is the graph of a function on $N$. The initial pair and closure under $T$ give the two equations. For uniqueness, let $f,h$ both satisfy them. The proposition $f(n)=h(n)$ holds at $0$ by the first equation. If it holds at $n$, then $g(n,f(n))=g(n,h(n))$, so it holds at $S(n)$. Induction gives $f=h$.

## Existence and Uniqueness

There exists a Peano system, and any two Peano systems are uniquely isomorphic by a map preserving their initial elements and successor maps.

_Proof._

In set theory, put $0=\varnothing$ and $S(x)=x\cup\\{x\\}$. The axiom of infinity gives a set containing $0$ and closed under $S$. Its least subset with these two properties is the intersection of all such subsets, denoted by $\omega$. Its minimality gives induction. Every successor is nonempty. If $S(x)=S(y)$ for distinct $x,y$, then $x\in y$ and $y\in x$, contrary to foundation. Thus $(\omega,0,S)$ satisfies all the axioms.

For Peano systems $(N,0,S)$ and $(N^{\prime},0^{\prime},S^{\prime})$, recursion gives unique maps in both directions preserving the initial element and successor. In each direction the composed map satisfies the same recursion as the identity. Thus the maps are inverses.

## Arithmetic on the Natural Numbers

### Addition

For each $a\in\mathbb{N}\_0$, apply recursion with initial value $a$ and update $x\mapsto S(x)$. The resulting functions $b\mapsto a+b$ define **addition** on $\mathbb{N}\_0$.

\\[
a+0=a,\qquad a+S(b)=S(a+b).
\\]

In particular, $a+1=S(a)$ by taking $b=0$ in the successor equation.

### Laws of Addition

For all $a,b,c\in\mathbb{N}\_0$,

- **Identity.** $a+0=0+a=a$.
- **Commutativity.** $a+b=b+a$.
- **Associativity.** $(a+b)+c=a+(b+c)$.
- **Cancellation.** $a+c=b+c$ implies $a=b$.
- **Zero sum.** $a+b=0$ implies $a=b=0$.

<details markdown="1"> <summary> Proof of the addition laws </summary>

**Left identity.** Induct on $b$ in $0+b=b$. The base case is $0+0=0$. If $0+b=b$, then $0+S(b)=S(0+b)=S(b)$.

**Successor in the left argument.** Fix $a$ and induct on $b$ in $S(a)+b=S(a+b)$. At $b=0$ both sides equal $S(a)$. If the equality holds at $b$, then

\\[
S(a)+S(b)=S(S(a)+b)=S(S(a+b))=S(a+S(b)).
\\]

**Commutativity.** Fix $a$ and induct on $b$ in $a+b=b+a$. The base case uses the two identity laws. The inductive step uses the successor equations in both arguments:

\\[
a+S(b)=S(a+b)=S(b+a)=S(b)+a.
\\]

**Associativity.** Fix $a,b$ and induct on $c$. At $c=0$ both sides are $a+b$. If $(a+b)+c=a+(b+c)$, then

\\[
(a+b)+S(c)=S((a+b)+c)=S(a+(b+c))=a+(b+S(c)).
\\]

**Cancellation.** Fix $a,b$ and induct on $c$ in the implication $a+c=b+c\Rightarrow a=b$. At $c=0$ the premise is $a=b$. If $a+S(c)=b+S(c)$, the recursion and injectivity give $a+c=b+c$, so the induction hypothesis gives $a=b$.

**Zero sum.** If $b=S(c)$, then $a+b=S(a+c)\ne0$. Hence $a+b=0$ forces $b=0$, and then $a=0$ by the right identity.

</details>

### Multiplication

For each $a\in\mathbb{N}\_0$, apply recursion with initial value $0$ and update $x\mapsto x+a$. The resulting functions $b\mapsto ab$ define **multiplication** on $\mathbb{N}\_0$.

\\[
a\cdot 0=0,\qquad a\cdot S(b)=ab+a.
\\]

### Laws of Multiplication

For all $a,b,c\in\mathbb{N}\_0$,

- **Zero and identity.** $a\cdot0=0\cdot a=0$ and $a\cdot1=1\cdot a=a$.
- **Commutativity.** $ab=ba$.
- **Associativity.** $(ab)c=a(bc)$.
- **Distributivity.** $a(b+c)=ab+ac$ and $(a+b)c=ac+bc$.
- **Zero product.** $ab=0$ implies $a=0$ or $b=0$.

<details markdown="1"> <summary> Proof of the multiplication laws </summary>

**Left zero.** Induct on $b$ in $0b=0$. The base case is $0\cdot0=0$. If $0b=0$, then $0S(b)=0b+0=0$.

**Successor in the left argument.** Fix $a$ and induct on $b$ in $S(a)b=ab+b$. Both sides are $0$ at $b=0$. If the equality holds at $b$, then the addition laws give

\\[
\begin{aligned}
S(a)S(b)&=S(a)b+S(a)=(ab+b)+(a+1)\cr
&=(ab+a)+(b+1)=aS(b)+S(b).
\end{aligned}
\\]

**Commutativity and identity.** Fix $a$ and induct on $b$ in $ab=ba$. At $b=0$ both products vanish. If $ab=ba$, then

\\[
aS(b)=ab+a=ba+a=S(b)a.
\\]

Taking $b=0$ in the defining successor equation gives $a\cdot1=0+a=a$. Commutativity gives $1\cdot a=a$.

**Distributivity.** Fix $a,b$ and induct on $c$ in $a(b+c)=ab+ac$. Both sides equal $ab$ at $c=0$. If the equality holds at $c$, then

\\[
a(b+S(c))=aS(b+c)=a(b+c)+a=(ab+ac)+a=ab+aS(c).
\\]

Commutativity of multiplication gives $(a+b)c=c(a+b)=ca+cb=ac+bc$.

**Associativity.** Fix $a,b$ and induct on $c$. Both $(ab)c$ and $a(bc)$ vanish at $c=0$. If $(ab)c=a(bc)$, then

\\[
(ab)S(c)=(ab)c+ab=a(bc)+ab=a(bc+b)=a(bS(c)).
\\]

**Zero product.** Suppose $a\ne0$ and $b\ne0$. Write $b=S(c)$. Then $ab=ac+a$, and this sum is nonzero by the zero-sum property.

</details>

## Strong Induction

For the comparison of induction principles, we use the relations

\\[
m\le n\ \Longleftrightarrow\ n=m+k\text{ for some }k\in\mathbb{N}_0,\qquad
m<n\ \Longleftrightarrow\ n=m+k\text{ for some }k\in\mathbb{N}.
\\]

In particular, $m\le n$ means $m<n$ or $m=n$. The two facts needed here are

- **Initial element.** No $m$ satisfies $m<0$, and $m\le0$ forces $m=0$.
- **Successor.** $m<S(n)$ if and only if $m\le n$.

_Proof._

The first fact follows from the zero-sum property. For the second, if $m<S(n)$, write $S(n)=m+S(k)=S(m+k)$. Injectivity gives $n=m+k$. Conversely, $n=m+k$ gives $S(n)=m+S(k)$, hence $m<S(n)$.

The **principle of strong induction** states that $P(n)$ holds for every $n\in\mathbb{N}\_0$ if

\\[
\forall n\in\mathbb{N}_0,\qquad
\bigl(\forall m<n,\ P(m)\bigr)\ \Longrightarrow\ P(n).
\\]

The hypothesis at $n$ gives every earlier case. At $n=0$ the hypothesis is vacuous, so the implication must establish $P(0)$.

### Equivalence of Weak and Strong Induction

**Weak induction implies strong induction.**

Assume the premise of strong induction and put $Q(n)\iff\forall m\le n,\ P(m)$.

- **Base case.** The premise at $0$ gives $P(0)$. Since $m\le0$ forces $m=0$, this gives $Q(0)$.
- **Inductive step.** Assume $Q(n)$. Every $m<S(n)$ satisfies $m\le n$, so $P(m)$ holds for all $m<S(n)$. The premise gives $P(S(n))$. Together these cases give $Q(S(n))$.

Weak induction gives $Q(n)$ for every $n$, and $n\le n$ gives $P(n)$.

**Strong induction implies weak induction.**

Assume $P(0)$ and $P(k)\Rightarrow P(S(k))$ for every $k$. Fix $n$ and suppose $P(m)$ holds for all $m<n$. If $n=0$, use the base case. If $n\ne0$, write $n=S(k)=k+1$, so $k<n$. Then $P(k)$ holds by the hypothesis and the successor step gives $P(n)$. Strong induction now gives $P(n)$ for all $n$.

The well-ordering principle provides a third formulation once the natural order is established.

## First-Order Peano Arithmetic

**Peano arithmetic** ($\mathrm{PA}$) is a first-order theory with equality. Its language has the following nonlogical symbols.

- A constant $0$.
- A unary function symbol $S$.
- Binary function symbols $+$ and $\cdot$.

Its basic axioms are the universal closures of

\\[
\begin{gathered}
S(x)\ne0,\qquad S(x)=S(y)\Longrightarrow x=y,\cr
x+0=x,\qquad x+S(y)=S(x+y),\cr
x\cdot0=0,\qquad x\cdot S(y)=x\cdot y+x.
\end{gathered}
\\]

For each formula $\varphi(x,\bar y)$ with free variables among $x$ and $\bar y$, $\mathrm{PA}$ includes the following induction axiom.

\\[
\forall\bar y\,\Bigl[
\bigl(\varphi(0,\bar y)\land
\forall x\,(\varphi(x,\bar y)\Longrightarrow\varphi(S(x),\bar y))\bigr)
\Longrightarrow\forall x\,\varphi(x,\bar y)
\Bigr].
\\]

This family of axioms is the **induction schema**. The parameters $\bar y$ are held fixed in the base case and successor step. Each instance concerns the subset defined by $\varphi$ with those parameters. The set-based Peano axiom ranges over all subsets.

The natural numbers with the operations constructed above form the **standard model** of $\mathrm{PA}$. The theory also has models with elements distinct from every numeral.

<details markdown="1"> <summary> Proof by compactness </summary>

Add a constant $c$ and the sentences $c\ne\overline{n}$ for each ordinary natural number $n$, where $\overline{n}$ is the numeral with $n$ successors applied to $0$. In any finite subset of this theory, only finitely many such sentences occur. The standard model can interpret $c$ outside the excluded values and thus satisfies that finite subset. By compactness the entire theory has a model. After forgetting the name $c$, its value remains distinct from every numeral. The set of numeral values is a proper successor-closed subset containing $0$.

</details>

