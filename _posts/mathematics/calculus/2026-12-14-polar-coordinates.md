---
layout: post
title: "Polar Coordinates"
classification: "7.2"
categories: mathematics
tags: calculus
description: "Polar coordinates in the plane, including equivalent representations, polar graphs, tangents, and area formulas."
hide_description: true
---

* this unordered seed list will be replaced by the toc
{:toc}

## Polar Coordinates

Fix an origin $O$, called the **pole**, and the positive $x$-axis as the **polar axis**. The polar pair $(r,\theta)$ represents the point

\[
\Phi(r,\theta)=r(\cos\theta,\sin\theta).
\]

Here $\theta$ is measured in radians counterclockwise from the polar axis. For $r<0$, the point lies a distance $\abs{r}$ from $O$ on the opposite ray. For $r\ne0$, all pairs representing the same point are

\[
(r,\theta+2k\pi),\qquad (-r,\theta+(2k+1)\pi),\qquad k\in\mathbb{Z}.
\]

Indeed, the distance to $O$ fixes $\abs{r}$, and reversing the sign of $r$ requires reversing the direction of the ray. The pairs $(0,\theta)$ all represent $O$.

<!--more-->

The conversion formulas are

\[
x=r\cos\theta,\qquad y=r\sin\theta,\qquad r^2=x^2+y^2.
\]

For $(x,y)\ne(0,0)$, choosing $r=\sqrt{x^2+y^2}$ fixes $\theta$ modulo $2\pi$ by $(\cos\theta,\sin\theta)=(x/r,y/r)$. The ratio $\tan\theta=y/x$ when $x\ne0$ gives the angle modulo $\pi$, with the quadrant determined by the signs of $x$ and $y$.

A fixed positive radius gives a circle centered at the pole. A fixed angle gives a ray when $r\ge0$ and a line when $r\in\mathbb{R}$. More generally, $r\cos(\theta-\alpha)=d$ is the line $x\cos\alpha+y\sin\alpha=d$, with normal direction $(\cos\alpha,\sin\alpha)$.

## Polar Graphs

The graph of a polar equation consists of the points $\Phi(r,\theta)$ represented by its solutions. In particular, $r=f(\theta)$ gives the parametrization $\gamma(\theta)=\Phi(f(\theta),\theta)$. To sketch the graph, locate the zeros of $f$, follow the sign and magnitude of $r$ between the zeros, and determine the interval on which each arc is traced once.

### Symmetry

Reflection about the line through the pole at angle $\alpha$ sends $(r,\theta)$ to $(r,2\alpha-\theta)$. Rotation by $\pi$ about the pole sends it to $(r,\theta+\pi)$. These follow from the corresponding transformations of the direction $(\cos\theta,\sin\theta)$.

| Symmetry | Equivalent representations of the transformed point |
| :---: | :---: |
| About the polar axis | $(r,-\theta)$ or $(-r,\pi-\theta)$ |
| About the $y$-axis | $(r,\pi-\theta)$ or $(-r,-\theta)$ |
| About the pole | $(r,\theta+\pi)$ or $(-r,\theta)$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

A symmetry holds if each transformed point has a representation satisfying the equation and its domain. Invariance under any one of its substitutions therefore suffices. If a substitution fails, another representation of the transformed point may still satisfy the equation.

### Tangents

Write $r=f(\theta)$ and $r^{\prime}=\odv{r}{\theta}$. Differentiating the two Cartesian coordinates and using the [parametric slope formula](/mathematics/parametric-curves.html#tangents-and-second-derivatives) gives

\[
\odv{y}{x}
=\frac{r^{\prime}\sin\theta+r\cos\theta}
{r^{\prime}\cos\theta-r\sin\theta}
\]

when the denominator is nonzero. A zero numerator with nonzero denominator gives a horizontal tangent. A zero denominator with nonzero numerator gives a vertical tangent.

At $\theta=\theta_0$ with $r(\theta_0)=0$, the secant line from $O$ to a nearby point with $r(\theta)\ne0$ makes angle $\theta$ modulo $\pi$. Thus a branch approaching the pole at $\theta_0$ has the tangent line through $O$ at angle $\theta_0$, even if $r^{\prime}(\theta_0)=0$.

### Limaçons

The curves $r=a+b\cos\theta$ with $a,b>0$ are **limaçons**. Changing the sign of the cosine term or replacing it by a sine term rotates the graph. If $a<b$, the negative-radius interval gives an inner loop. On a ray at angle $\varphi$ through that loop, the inner radius is $b\cos\varphi-a$ and the outer radius is $a+b\cos\varphi$. If $a=b$, the loop collapses to a cusp at the pole and the graph is a **cardioid**.

For $a>b$, the radius is positive throughout a turn. The curve has a dimple for $b<a<2b$ and is convex for $a\ge2b$. To see the threshold, write $e_r=(\cos\theta,\sin\theta)$ and $e_\theta=(-\sin\theta,\cos\theta)$. Then

\[
\gamma^{\prime}=r^{\prime}e_r+r e_\theta,\qquad
\gamma^{\prime\prime}=(r^{\prime\prime}-r)e_r+2r^{\prime}e_\theta.
\]

If $\psi$ is a continuous tangent angle, differentiating $\gamma^{\prime}=\norm{\gamma^{\prime}}(\cos\psi,\sin\psi)$ gives $\det(\gamma^{\prime},\gamma^{\prime\prime})=\norm{\gamma^{\prime}}^2\psi^{\prime}$. Here

\[
\det(\gamma^{\prime},\gamma^{\prime\prime})
=r^2+2(r^{\prime})^2-r r^{\prime\prime}
=a^2+2b^2+3ab\cos\theta.
\]

Its minimum is $(a-b)(a-2b)$, attained at $\theta=\pi$ on the side closest to the pole. A negative minimum gives a locally inward bend there. Since the $e_\theta$ component of $\gamma^{\prime}$ is positive, the angle from $e_r$ to $\gamma^{\prime}$ stays in $(0,\pi)$ and is periodic. Thus $\psi$ increases by $2\pi$ over one traversal. If $\psi$ is nondecreasing, every tangent supports the curve, since the signed distance to that tangent first increases and then decreases back to zero.

## Area in Polar Coordinates

Let $R$ be continuous and nonnegative on $[\alpha,\beta]$, where $0\le\beta-\alpha\le2\pi$. The region swept by $0\le r\le R(\theta)$ has area

\[
A=\frac12\int_\alpha^\beta R(\theta)^2\,\dd{\theta}.
\]

_Proof._
On a subinterval of angular width $\Delta\theta_i$, let $m_i$ and $M_i$ be the minimum and maximum of $R$. The portion of the region between its two rays lies between circular sectors of areas $\frac12m_i^2\Delta\theta_i$ and $\frac12M_i^2\Delta\theta_i$. The sectors from different subintervals have disjoint interiors. Summing gives lower and upper Darboux sums for $R^2/2$, which converge to the same integral as the mesh tends to zero.

---

If $0\le R_{\mathrm{in}}(\theta)\le R_{\mathrm{out}}(\theta)$, subtract the two regions from the pole to obtain

\[
A=\frac12\int_\alpha^\beta
\bigl(R_{\mathrm{out}}(\theta)^2-R_{\mathrm{in}}(\theta)^2\bigr)\,\dd{\theta}.
\]

Both radii must be measured on the same ray. For a branch with negative $r$, replace $(r,\theta)$ by $(-r,\theta+\pi)$ before comparing it with another branch. Split the domain where the radial bounds change, and count each part of the region once.

### Intersections

For $r=f(\theta)$ and $r=g(\theta)$, a point away from the pole is common to both graphs exactly when, for some $\theta$ in the first domain, one of the equations

\[
f(\theta)=g(\theta+2k\pi),\qquad
f(\theta)=-g(\theta+(2k+1)\pi)
\]

holds with $f(\theta)\ne0$ for an integer $k$ and an allowed argument of $g$. This is the equivalence of polar pairs applied to the two graphs. The pole belongs to both whenever each radial function has a zero, possibly at different angles.

## Arc Length

If $r=f(\theta)$ is $C^1$ on $[\alpha,\beta]$, the length of the parametrized path is

\[
L=\int_\alpha^\beta \sqrt{r^2+\left(\odv{r}{\theta}\right)^2}\,\dd{\theta}.
\]

Indeed, $\gamma^{\prime}=r^{\prime}e_r+r e_\theta$, where $e_r$ and $e_\theta$ are orthonormal. Thus $\norm{\gamma^{\prime}}^2=(r^{\prime})^2+r^2$, and the [parametric arc length theorem](/mathematics/parametric-curves.html#arc-length) gives the formula. If the curve is traced more than once, the integral counts each traversal.

## Rose Curves and a Cardioid

### Petal Count and Area of a Rose

Consider $r=a\cos(n\theta)$, where $a>0$ and $n\in\mathbb{N}$. Between successive zeros of $r$, the curve traces one petal. Its midpoint in parameter is $\theta=k\pi/n$, where $r=(-1)^k a$. The physical direction of its tip is

\[
\frac{k\pi}{n}+k\pi\pmod{2\pi}.
\]

For even $n$, adding $\pi$ to the directions with odd $k$ permutes the odd multiples of $\pi/n$, so all $2n$ petals are distinct. For odd $n$, $\gamma(\theta+\pi)=\gamma(\theta)$, and the $n$ positive-radius intervals already trace all the distinct petals. Their interiors are disjoint since each petal occupies an angular interval of width $\pi/n$ about its tip direction.

Each petal has area

\[
A_{\mathrm{petal}}=\frac{a^2}{2}
\int_{-\pi/(2n)}^{\pi/(2n)}\cos^2(n\theta)\,\dd{\theta}
=\frac{\pi a^2}{4n}.
\]

Thus the total area is $\pi a^2/2$ for even $n$ and $\pi a^2/4$ for odd $n$. For odd $n$, integrating the squared radius over $[0,2\pi]$ would count each petal twice.

### A Cardioid and a Circle

Let $r=a(1-\cos\theta)$ with $a>0$. The cardioid is symmetric about the polar axis and has a cusp at the pole. As $\theta\to0$, $r\sim a\theta^2/2$, and the two branches approach $O$ from opposite sides of the positive $x$-axis with that ray as their common tangent direction.

The circle $r=a\cos\theta$ has Cartesian equation $(x-a/2)^2+y^2=(a/2)^2$. Away from the pole its points have positive-radius representatives for $-\pi/2<\theta<\pi/2$. Within this interval the intersections are at $\theta=\pm\pi/3$, where the radii agree. The pole is also common to both curves. The cardioid reaches it at $\theta=0$, and the circle at $\theta=\pm\pi/2$.

On $0\le\theta\le\pi/3$, the cardioid bounds the common region. On $\pi/3\le\theta\le\pi/2$, the circle does. By symmetry their overlap has area

\[
A_{\cap}=a^2\left(
\int_0^{\pi/3}(1-\cos\theta)^2\,\dd{\theta}
+\int_{\pi/3}^{\pi/2}\cos^2\theta\,\dd{\theta}\right)
=a^2\left(\frac{7\pi}{12}-\sqrt3\right).
\]

The cardioid is traced once over $[0,2\pi]$. Since
$(1-\cos\theta)^2+\sin^2\theta=4\sin^2(\theta/2)$, its length is

\[
L=2a\int_0^{2\pi}\sin(\theta/2)\,\dd{\theta}=8a.
\]
