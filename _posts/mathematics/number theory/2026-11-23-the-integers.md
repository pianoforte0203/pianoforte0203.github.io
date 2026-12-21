---
layout: post
title: "The Integers"
classification: "1.3"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Construction of the Integers

The integers are obtained from pairs of nonnegative natural numbers. The pair $(a,b)$ represents a formal difference, and pairs $(a,b)$ and $(c,d)$ represent the same integer when $a+d=c+b$. Arithmetic on these classes extends the arithmetic of $\mathbb{N}\_0$.

<!--more-->

### The Equivalence Relation

On $\mathbb{N}\_0\times\mathbb{N}\_0$, define

\\[
(a,b)\sim(c,d)\quad\Longleftrightarrow\quad a+d=c+b.
\\]

This is an equivalence relation. Its equivalence classes form the set of **integers**:

\\[
\begin{aligned}
[a,b]&=\left\\{(c,d)\in\mathbb{N}_0\times\mathbb{N}_0\mid a+d=c+b\right\\},\cr
\mathbb{Z}&=(\mathbb{N}_0\times\mathbb{N}_0)/{\sim}
=\left\\{[a,b]\mid a,b\in\mathbb{N}_0\right\\}.
\end{aligned}
\\]

_Proof._

- **Reflexivity.** $a+b=a+b$ gives $(a,b)\sim(a,b)$.
- **Symmetry.** If $a+d=c+b$, then $c+b=a+d$, giving $(c,d)\sim(a,b)$.
- **Transitivity.** Suppose $a+d=c+b$ and $c+f=e+d$. Then
  \\[
  (a+f)+d=(a+d)+f=(c+b)+f=(c+f)+b=(e+b)+d.
  \\]
  Cancellation in $\mathbb{N}\_0$ gives $a+f=e+b$, so $(a,b)\sim(e,f)$.

### Changing Representatives

A simultaneous shift preserves an equivalence class. Moreover, two equivalent pairs admit a common representative by simultaneous shifts:

\\[
[a+t,b+t]=[a,b]\quad(t\in\mathbb{N}_0),\qquad
(a+d,b+d)=(c+b,d+b)\quad\text{if }(a,b)\sim(c,d).
\\]

_Proof._

For a shift we have $(a+t)+b=a+(b+t)$. The common representative identity uses $a+d=c+b$ in the first coordinate and commutativity in the second.

## Arithmetic on the Integers

### Addition and Additive Inverses

Define **addition** and **negation** by

\\[
[a,b]+[c,d]=[a+c,b+d],\qquad -[a,b]=[b,a].
\\]

Shifting either input pair shifts both coordinates of the sum by the same amount. Swapping the entries of $(a+t,b+t)$ gives $(b+t,a+t)$, a shift of $(b,a)$. The common representative identity therefore proves that addition and negation are independent of representatives.

Their laws are as follows for $x,y,z\in\mathbb{Z}$.

- **Commutativity.** $x+y=y+x$.
- **Associativity.** $(x+y)+z=x+(y+z)$.
- **Additive identity.** $x+0\_{\mathbb{Z}}=x$, where $0\_{\mathbb{Z}}=[0,0]$.
- **Additive inverse.** $x+(-x)=0\_{\mathbb{Z}}$, and $-x$ is the unique class with this property.
- **Cancellation.** $x+z=y+z$ implies $x=y$.

<details markdown="1"> <summary> Proof of the laws </summary>

Commutativity follows from $[a+c,b+d]=[c+a,d+b]$. Associativity follows from the corresponding equality of each coordinate:

\\[
[(a+c)+e,(b+d)+f]=[a+(c+e),b+(d+f)].
\\]

For the identity, $[a+0,b+0]=[a,b]$. For the inverse, $[a,b]+[b,a]=[a+b,b+a]=[0,0]$. If $x+y=0\_{\mathbb{Z}}$, then

\\[
y=(y+x)+(-x)=0_{\mathbb{Z}}+(-x)=-x.
\\]

For cancellation, add $-z$ to each side of $x+z=y+z$ and use associativity.

</details>

### Multiplication

Define **multiplication** by

\\[
[a,b]\cdot[c,d]=[ac+bd,ad+bc].
\\]

Shifting $(a,b)$ by $t$ changes the product pair to

\\[
\bigl(ac+bd+t(c+d),\,ad+bc+t(c+d)\bigr).
\\]

Shifting $(c,d)$ by $t$ changes both coordinates by $t(a+b)$. Hence the class stays the same under both kinds of shifts. Since equivalent pairs can be shifted to a common representative, the product is well-defined.

Its laws are as follows for $x,y,z\in\mathbb{Z}$.

- **Commutativity.** $xy=yx$.
- **Associativity.** $(xy)z=x(yz)$.
- **Multiplicative identity.** $x1\_{\mathbb{Z}}=x$, where $1\_{\mathbb{Z}}=[1,0]$.
- **Distributivity.** $x(y+z)=xy+xz$ and $(x+y)z=xz+yz$.
- **Zero and negation.** $0\_{\mathbb{Z}}y=0\_{\mathbb{Z}}$ and $(-x)y=x(-y)=-(xy)$.

<details markdown="1"> <summary> Proof of the laws </summary>

**Commutativity and identity.** The laws in $\mathbb{N}\_0$ give

\\[
[ac+bd,ad+bc]=[ca+db,cb+da],\qquad
[a\cdot1+b\cdot0,a\cdot0+b\cdot1]=[a,b].
\\]

**Associativity.** Put $x=[a,b]$, $y=[c,d]$, and $z=[e,f]$. The two products are

\\[
\begin{aligned}
(xy)z&=[(ac+bd)e+(ad+bc)f,\ (ac+bd)f+(ad+bc)e],\cr
x(yz)&=[a(ce+df)+b(cf+de),\ a(cf+de)+b(ce+df)].
\end{aligned}
\\]

Expanding and reordering the first coordinates gives $ace+adf+bcf+bde$ in each. Expanding and reordering the second coordinates gives $acf+ade+bce+bdf$ in each. Thus the two products agree.

**Distributivity.** With the same representatives, distribute in each coordinate in $\mathbb{N}\_0$:

\\[
\begin{aligned}
x(y+z)
&=[a(c+e)+b(d+f),\ a(d+f)+b(c+e)]\cr
&=[(ac+bd)+(ae+bf),\ (ad+bc)+(af+be)]\cr
&=xy+xz.
\end{aligned}
\\]

Commutativity gives $(x+y)z=z(x+y)=zx+zy=xz+yz$.

**Zero and negation.** Distributivity gives $0\_{\mathbb{Z}}y=0\_{\mathbb{Z}}y+0\_{\mathbb{Z}}y$, so additive cancellation gives $0\_{\mathbb{Z}}y=0\_{\mathbb{Z}}$. Also $xy+(-x)y=(x+(-x))y=0\_{\mathbb{Z}}$, so uniqueness of the additive inverse gives $(-x)y=-(xy)$. Commutativity gives $x(-y)=-(xy)$.

</details>

### Subtraction

Define **subtraction** using addition and the additive inverse:

\\[
x-y=x+(-y),\qquad [a,b]-[c,d]=[a+d,b+c].
\\]

Subtraction is well-defined by the well-definedness of addition and negation. The class $x-y$ is the unique solution of $w+y=x$, since $(x-y)+y=x$ and adding $-y$ to $w+y=x$ gives $w=x-y$.

## Embedding and Signed Notation

The map $\iota\colon\mathbb{N}\_0\to\mathbb{Z}$ embeds the natural numbers in the integers.

\\[
\iota(a)=[a,0],\qquad
\iota(a+b)=\iota(a)+\iota(b),\qquad
\iota(ab)=\iota(a)\iota(b).
\\]

It preserves $0$ and $1$. The two identities follow by setting the second coordinates to zero in the operation formulas. If $[a,0]=[b,0]$, then $a+0=b+0$ and $a=b$, proving injectivity. We identify $a$ with $\iota(a)$ and write $[a,b]=a-b$.

Every class has a unique representative of one of the following forms:

- $[0,0]$, denoted by $0$.
- $[k,0]$ with $k\in\mathbb{N}$, denoted by $k$.
- $[0,k]$ with $k\in\mathbb{N}$, denoted by $-k$.

_Proof._

By [trichotomy on $\mathbb{N}\_0$](/mathematics/order-and-induction-on-the-natural-numbers.html#order-properties), either $a=b+k$ or $b=a+k$ for some $k\in\mathbb{N}\_0$. The pair $(a,b)$ is then a shift of $(k,0)$ or $(0,k)$, respectively. Within either family, equality of classes forces equality of $k$. An equality $[k,0]=[0,\ell]$ forces $k+\ell=0$, hence $k=\ell=0$. Thus the displayed forms are disjoint and unique.

In signed notation the set is

\\[
\mathbb{Z}=-\mathbb{N}\ \cup\ \\{0\\}\ \cup\ \mathbb{N},
\qquad -\mathbb{N}=\left\\{-n\mid n\in\mathbb{N}\right\\}.
\\]

## Order and Absolute Value

### Order on the Integers

Call $k$ **positive** and $-k$ **negative** for $k\in\mathbb{N}$. Define the strict order on $\mathbb{Z}$ by

\\[
x<y\quad\Longleftrightarrow\quad y-x\in\mathbb{N}.
\\]

We write $x\le y$ if $x<y$ or $x=y$. This order has the following properties.

- **Representatives.** $[a,b]<[c,d]$ if and only if $a+d<c+b$.
- **Trichotomy and transitivity.** Exactly one of $x<y$, $x=y$, and $y<x$ holds. If $x<y$ and $y<z$, then $x<z$.
- **Compatibility.** If $x<y$, then $x+u<y+u$. If also $u>0$, then $xu<yu$.

_Proof._

The relation is well-defined because subtraction and membership in $\mathbb{N}\subseteq\mathbb{Z}$ are well-defined. For $x=[a,b]$ and $y=[c,d]$, the class $y-x=[c+b,d+a]$ is positive exactly when $c+b=(d+a)+k$ with $k>0$. This is the first claim and also shows that $\iota$ preserves order.

The three sign possibilities for $y-x$ give trichotomy. If $x<y<z$, the identity $z-x=(z-y)+(y-x)$ expresses $z-x$ as a sum of positives, which is positive by the natural addition laws. Translation preserves $y-x$, and for $u>0$ the difference $yu-xu=(y-x)u$ is a product of positives. Both operations therefore preserve the stated inequalities.

Every nonempty subset of $\mathbb{Z}$ bounded below has a least element. If $L$ is an integer lower bound, translation by $-L$ sends the subset into $\mathbb{N}\_0$ and preserves its order. Apply well-ordering there and translate the least element back.

### Absolute Value and Units

The **absolute value** is the map $\abs{\cdot}\colon\mathbb{Z}\to\mathbb{N}\_0$ defined by

\\[
\abs{x}=
\begin{cases}
x,& x\ge0,\cr
-x,& x<0.
\end{cases}
\\]

For all $x,y,u\in\mathbb{Z}$,

- **Product.** $\abs{xy}=\abs{x}\abs{y}$.
- **Multiplicative cancellation.** If $xu=yu$ and $u\ne0$, then $x=y$.
- **Units.** An integer has a multiplicative inverse in $\mathbb{Z}$ exactly when it is $1$ or $-1$. Each is its own inverse.

<details markdown="1"> <summary> Proof </summary>

From the negation laws, $(-x)(-y)=xy$. If both factors are nonzero, write $x=\epsilon\abs{x}$ and $y=\delta\abs{y}$ with $\epsilon,\delta\in\\{-1,1\\}$. Then $xy=\epsilon\delta\abs{x}\abs{y}$ and $\abs{x}\abs{y}>0$, giving $\abs{xy}=\abs{x}\abs{y}$. If either factor is zero, both sides are zero.

If $xu=yu$, then $\abs{x-y}\abs{u}=\abs{(x-y)u}=0$. The zero-product property in $\mathbb{N}\_0$ gives $x=y$ when $u\ne0$.

If $xy=1$, then $\abs{x}\abs{y}=1$. Both absolute values are at least $1$, so $1\ge\abs{x}$ and $1\ge\abs{y}$ by compatibility of multiplication with order. Thus $x,y\in\\{-1,1\\}$. Finally, $1\cdot1=(-1)(-1)=1$.

</details>
