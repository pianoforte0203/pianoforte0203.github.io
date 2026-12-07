---
layout: post
title: "Relative Rates of Growth"
subtitle: "cal5.4"
classification: "Calculus 5.4"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Growth Rates of Functions

Let $f$ and $g$ be real functions on a common domain unbounded above. All comparisons are as $x\to+\infty$ through that domain.

If $f$ and $g$ are positive for sufficiently large $x$, compare the limit of $f(x)/g(x)$.

* If the limit is $0$, then $f$ grows more slowly than $g$.
* If the limit is a number $L$ with $0<L<\infty$, then $f$ and $g$ grow at the same rate.
* If the limit is $+\infty$, then $f$ grows faster than $g$.

## Little-o and Big-O

We write $f(x)=O(g(x))$, called **Big-O**, if

\\[
\exists C>0,\ \exists A,\quad
x>A\implies\abs{f(x)}\le C\abs{g(x)}.
\\]

We write $f(x)=o(g(x))$, called **Little-o**, if

\\[
\forall\varepsilon>0,\ \exists A,\quad
x>A\implies\abs{f(x)}\le\varepsilon\abs{g(x)}.
\\]

If $g$ is eventually nonzero, Little-o is equivalent to $f(x)/g(x)\to0$. Little-o implies Big-O by taking $\varepsilon=1$.

### Comparing Functions of the Same Order

Write $f=\Theta(g)$ if $f=O(g)$ and $g=O(f)$. A finite nonzero limit of $f/g$ implies these two bounds. Define **asymptotic equivalence** by

\\[
f\sim g\quad\Longleftrightarrow\quad
\lim\_{x\to\infty}\frac{f(x)}{g(x)}=1.
\\]

If $f=o(g)$ and $g$ is eventually nonzero, then $(f+g)/g=1+f/g\to1$, so $f+g\sim g$. Thus if $P$ and $Q$ are nonzero polynomials of degrees $m$ and $n$ with leading coefficients $a$ and $b$, respectively,

\\[
\frac{P(x)}{Q(x)}\sim \frac{a}{b}x^{m-n}.
\\]

Also, $\log\_a x=(\ln x)/(\ln a)$ for $a>1$, so all such logarithms are of the same order. For $1<a<b$, the exponential rates are distinct because $a^x/b^x=(a/b)^x\to0$.

## Hierarchy of Growth

The table orders standard positive scales from smaller to larger. Each entry is Little-o of the next. The parameters are fixed with $p,q>0$, $0<r<1<s$, $0<\alpha<1<\beta$, and $a>1$.

| Scale | Representative |
|:--:|:--:|
| Exponential decay | $a^{-x}$ |
| Power decay | $x^{-p}$ |
| Logarithmic decay | $(\ln x)^{-q}$ |
| Constant | $1$ |
| Iterated logarithm | $\ln\ln x$ |
| Logarithmic powers | $(\ln x)^q$ |
| Sublinear powers | $x^r$ |
| Linear | $x$ |
| Linear times logarithmic | $x\ln x$ |
| Superlinear powers | $x^s$ |
| Stretched exponential | $e^{x^\alpha}$ |
| Exponential | $a^x$ |
| Variable power | $x^x$ |
| Exponential of a higher power | $e^{x^\beta}$ |
| Double exponential | $e^{e^x}$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

For any $u<v$, taking the ratio gives $x^u=o(x^v)$. The same comparison applies to powers of $\ln x$.

### Proof of the Comparisons

For every $\lambda>0$, [L'Hôpital's rule](/mathematics/lhopitals-rule.html) gives

\\[
\lim\_{x\to\infty}\frac{\ln x}{x^\lambda}
=\lim\_{x\to\infty}\frac{1}{\lambda x^\lambda}=0.
\\]

Taking $\lambda=p/q$ and raising the quotient to the power $q$ gives $(\ln x)^q=o(x^p)$. Applying the same limit with $\ln x$ in place of $x$ gives $\ln\ln x=o((\ln x)^q)$.

For every $\varepsilon>0$,

\\[
\frac{x}{x\ln x}=\frac1{\ln x}\longrightarrow0,
\qquad
\frac{x\ln x}{x^{1+\varepsilon}}=\frac{\ln x}{x^\varepsilon}\longrightarrow0.
\\]

Thus $x\ln x$ grows faster than $x$ and more slowly than every $x^{1+\varepsilon}$ for $\varepsilon>0$. On integer inputs this is the $n\log n$ scale in the [FFT time bound](/computer-science/fast-fourier-transform.html#complexity).

For positive functions $u$ and $v$, a logarithmic difference $\ln u-\ln v\to-\infty$ gives $u/v\to0$. In particular,

\\[
\ln\frac{x^p}{a^x}=p\ln x-x\ln a\longrightarrow-\infty.
\\]

For the entries from $x^s$ through $e^{e^x}$, the logarithms are

\\[
s\ln x,\quad x^\alpha,\quad x\ln a,\quad x\ln x,\quad x^\beta,\quad e^x.
\\]

Each is Little-o of the next by the logarithm, power, and exponential comparisons above. Since every larger logarithm tends to infinity, the difference of each successive pair, smaller minus larger, tends to $-\infty$. Finally, taking reciprocals reverses the order among positive scales and gives the decay rows.

## Trigonometric and Hyperbolic Functions

The [principal branches and hyperbolic formulas](/mathematics/derivatives-and-antiderivatives-of-trigonometric-and-hyperbolic-functions.html) give the following comparisons at $+\infty$.

| Functions | Behavior as $x\to+\infty$ |
|:--:|:--:|
| $\sin x,\ \cos x$ | Bounded and oscillatory, $O(1)$ |
| $\tan x,\ \cot x,\ \sec x,\ \csc x$ | Poles at arbitrarily large arguments |
| $\tan^{-1}x,\ \sec^{-1}x$ | Limit $\pi/2$ |
| $\cot^{-1}x,\ \csc^{-1}x$ | Asymptotic to $1/x$ |
| $\sinh x,\ \cosh x$ | Asymptotic to $e^x/2$ |
| $\tanh x,\ \coth x$ | Limit $1$ |
| $\sech x,\ \csch x$ | Asymptotic to $2e^{-x}$ |
| $\sinh^{-1}x,\ \cosh^{-1}x$ | Asymptotic to $\ln x$ |
| $\coth^{-1}x,\ \csch^{-1}x$ | Asymptotic to $1/x$ |
| $\sin^{-1}x,\ \cos^{-1}x,\ \tanh^{-1}x,\ \sech^{-1}x$ | Bounded domains |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

The hyperbolic rates follow from $e^{-x}/e^x\to0$. The inverse hyperbolic sine and cosine have logarithmic forms because

\\[
\ln\bigl(x+\sqrt{x^2\pm1}\bigr)
=\ln x+\ln\bigl(1+\sqrt{1\pm x^{-2}}\bigr).
\\]

The second term tends to $\ln2$. The inverse cotangent, cosecant, hyperbolic cotangent, and hyperbolic cosecant are obtained for large positive $x$ by evaluating their respective inverse tangent, sine, hyperbolic tangent, and hyperbolic sine at $1/x$. Each of these four inverse functions vanishes at zero and has derivative $1$ there, giving the rate $1/x$.

For the periodic functions with poles, a comparison with a positive continuous scale on the full tail fails even when the poles themselves are excluded from the common domain. Near any sufficiently large pole the scale stays bounded, while the magnitude of the trigonometric function is unbounded.
