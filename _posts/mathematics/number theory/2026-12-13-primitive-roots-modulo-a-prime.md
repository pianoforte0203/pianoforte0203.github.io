---
layout: post
title: "Primitive Roots"
classification: "8.2"
categories: mathematics
tags: number-theory
redirect_from:
  - /mathematics/primitive-roots-modulo-prime-powers.html
  - /mathematics/which-moduli-have-primitive-roots.html
---

* this unordered seed list will be replaced by the toc
{:toc}

## Primitive Roots

An integer $g$ is a **primitive root modulo $n\ge2$** if $G=[g]\_n$ is a unit and

\\[
\operatorname{ord}_n(G)=\varphi(n).
\\]

We also call $G$ a primitive class. There are $\varphi(n)$ unit classes, so the [order criterion](/mathematics/multiplicative-order.html#the-return-to-the-identity) makes $G$ primitive exactly when the powers $G^0,\ldots,G^{\varphi(n)-1}$ exhaust $U(n)$.

<!--more-->

### Counting Primitive Roots

Let $G$ be a primitive class and put $m=\varphi(n)$. The [order of a power](/mathematics/multiplicative-order.html#the-order-of-a-power) gives

\\[
G^j\text{ is primitive}
\quad\Longleftrightarrow\quad \frac{m}{\gcd(m,j)}=m
\quad\Longleftrightarrow\quad \gcd(m,j)=1.
\\]

The exponents $0,\ldots,m-1$ represent all classes modulo $m$ once. Exactly $\varphi(m)$ of them are coprime to $m$, so there are $\varphi(\varphi(n))$ primitive classes whenever one exists.

## Prime Moduli

### A Bound on the Number of Roots

Let $p$ be prime. A nonzero polynomial of degree $d$ over the field $\mathbb{Z}/p\mathbb{Z}$ has at most $d$ distinct roots in that field.

Here a polynomial over a field uses the same finite coefficient-list definition, degree, and evaluation as an [integer-coefficient polynomial](/mathematics/rational-arithmetic-and-division.html#polynomials-with-integer-coefficients), with the coefficients and values taken in the field.

_Proof._

Induct on $d$. A nonzero constant has no roots. If $F$ of degree $d\ge1$ has no roots, the bound holds. Otherwise take a root $a$ and use the polynomial identity

\\[
X^j-a^j=(X-a)\sum_{t=0}^{j-1}X^{j-1-t}a^t\qquad(j\ge1)
\\]

on each term of $F(X)-F(a)$. This gives $F(X)=(X-a)Q(X)$, where $Q$ has degree $d-1$ and the same leading coefficient as $F$. Every root $b$ distinct from $a$ is a root of $Q$, since the nonzero element $b-a$ is invertible. By induction there are at most $d-1$ such roots.

### Orders Modulo a Prime

Let $p$ be prime and $d\mid(p-1)$. Exactly $\varphi(d)$ nonzero classes modulo $p$ have order $d$. In particular, the classes of order $p-1$ are primitive.

_Proof._

Suppose first that some class $A$ has order $d$. Its $d$ distinct powers with exponents $0,\ldots,d-1$ are roots of $X^d-1$. The root bound says there are at most $d$ roots, so these powers are all of them. Every class of order $d$ is among these powers. Exactly $\varphi(d)$ of them have order $d$, by the order-of-a-power formula.

Let $N(d)$ be the number of classes of order $d$. Thus $N(d)$ is either $0$ or $\varphi(d)$. Every nonzero class has order dividing $p-1$, by Fermat's little theorem and the order criterion. Therefore

\\[
p-1=\sum_{d\mid p-1}N(d)
\le\sum_{d\mid p-1}\varphi(d)=p-1.
\\]

The final equality is the [divisor sum of the totient](/mathematics/totient-identities-and-coprime-pairs.html#the-divisor-sum-of-the-totient). Since each summand on the left is at most its corresponding summand on the right, equality forces $N(d)=\varphi(d)$ for every divisor $d$.

## Prime Powers

### Odd Prime Powers

Let $p$ be an odd prime. There is a primitive root modulo every $p^k$ with $k\ge1$. In fact, a primitive root $g$ modulo $p$ with

\\[
g^{p-1}\not\equiv1\pmod{p^2}
\\]

is primitive modulo each $p^k$.

<details markdown="1"> <summary> Proof </summary>

**Choice modulo $p^2$.**

Take a primitive root modulo $p$. The representatives $g$ and $g+p$ have the same order modulo $p$. If $g^{p-1}\equiv1\pmod{p^2}$, then

\\[
(g+p)^{p-1}\equiv
g^{p-1}+p(p-1)g^{p-2}\pmod{p^2}.
\\]

The second term is divisible by $p$ only once, since $p\nmid(p-1)g^{p-2}$. Thus $g+p$ satisfies the required congruence. In either case a suitable representative exists.

**Raising to the $p$-th power.**

For $t\ge1$ and $p\nmid c$,

\\[
(1+cp^t)^p\equiv1+cp^{t+1}\pmod{p^{t+2}}.
\\]

In the binomial expansion, a term with exponent $j$ between $2$ and $p-1$ has a factor $p^{jt+1}$, since [its binomial coefficient is divisible by $p$](/mathematics/counting-and-the-binomial-theorem.html#binomial-coefficients-modulo-a-prime). This is divisible by $p^{t+2}$. The last term has a factor $p^{pt}$, where $pt\ge t+2$ for odd $p$. Consequently, if $x-1$ has prime exponent $t$, then $x^p-1$ has prime exponent $t+1$.

**Order modulo $p^k$.**

For the representative $g$ chosen above, Fermat's little theorem and the choice modulo $p^2$ give $v\_p(g^{p-1}-1)=1$. Applying the preceding calculation inductively gives

\\[
v_p\bigl(g^{(p-1)p^j}-1\bigr)=j+1\qquad(j\in\mathbb{N}_0).
\\]

Let $d=\operatorname{ord}\_{p^k}(g)$. Reduction modulo $p$ shows that $p-1\mid d$, because $g^d\equiv1\pmod p$. Euler's theorem gives $d\mid(p-1)p^{k-1}$. Thus $d=(p-1)p^j$ for some $0\le j\le k-1$. By the exponent formula, the first such power congruent to $1$ modulo $p^k$ occurs at $j=k-1$. Hence $d=\varphi(p^k)$.

</details>

### Powers of Two

The modulus $2$ has one unit class, and $-1$ has order $2=\varphi(4)$ modulo $4$. For $k\ge3$, the modulus $2^k$ has no primitive root.

_Proof._

Every odd integer $a=2u+1$ has $a^2-1=4u(u+1)$ divisible by $8$. Also, if $x=1+2^k t$, then $x^2-1=2^{k+1}t+2^{2k}t^2$ is divisible by $2^{k+1}$. Induction on $k$ therefore gives

\\[
a^{2^{k-2}}\equiv1\pmod{2^k}\qquad(k\ge3).
\\]

Every unit order divides $2^{k-2}$, which is smaller than $\varphi(2^k)=2^{k-1}$.

## The Classification

An integer $n\ge2$ has a primitive root exactly for the moduli

\\[
2,\qquad 4,\qquad p^e,\qquad 2p^e
\qquad(p\text{ an odd prime},\ e\ge1).
\\]

### Twice an Odd Prime Power

The prime-power cases give primitive roots modulo $2$, $4$, and $p^e$. For an odd prime $p$, pair a primitive class modulo $p^e$ with the identity modulo $2$. The [order formula for coprime moduli](/mathematics/multiplicative-order.html#orders-in-the-chinese-remainder-theorem) gives order $\varphi(p^e)$ for the corresponding class modulo $2p^e$. Since $\varphi(2)=1$, multiplicativity gives $\varphi(2p^e)=\varphi(p^e)$, so the resulting class is primitive.

### Excluding the Other Moduli

If $u,v>2$ are coprime, then both $\varphi(u)$ and $\varphi(v)$ are even by [symmetry of the reduced residues](/mathematics/eulers-totient-function.html#symmetry-of-the-reduced-residues). The order of any unit modulo $uv$ divides their least common multiple, and

\\[
\operatorname{lcm}(\varphi(u),\varphi(v))
=\frac{\varphi(u)\varphi(v)}{\gcd(\varphi(u),\varphi(v))}
\le \frac{\varphi(uv)}{2}.
\\]

Thus $uv$ has no primitive root. When $n$ has two distinct odd prime factors, one full odd prime power and the product of the remaining factors are coprime and both exceed $2$. The same holds for the power of $2$ and the odd part when $4\mid n$ and the odd part is greater than $1$. These cases and the powers of $2$ already considered exhaust the classification.
