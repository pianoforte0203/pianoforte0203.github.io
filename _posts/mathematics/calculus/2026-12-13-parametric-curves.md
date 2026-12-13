---
layout: post
title: "Parametric Curves"
subtitle: "cal7.1"
classification: "Calculus 7.1"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Parametrizations of Plane Curves

Let $I$ be an interval. A **parametrized plane curve** is a continuous map

\\[
\gamma:I\to\mathbb{R}^2,\qquad \gamma(t)=(x(t),y(t)).
\\]

The variable $t$ is the **parameter**, and $x=x(t)$ and $y=y(t)$ are the **parametric equations**. The image $\gamma(I)$ is the **trace** of the curve. Increasing $t$ gives an orientation and an order in which the points are visited. On $I=[a,b]$, the initial and terminal points are $\gamma(a)$ and $\gamma(b)$.

The graph of $y=f(x)$ has the parametrization $\gamma(t)=(t,f(t))$. More generally, a strictly monotone bijection $\phi:J\to I$ gives a **reparametrization** $\gamma\circ\phi$ with the same trace. An increasing $\phi$ preserves the orientation, and a decreasing $\phi$ reverses it.

### Eliminating the Parameter

To recover a Cartesian description, eliminate $t$ from the coordinate equations and retain the restrictions imposed by $I$. Conversely, introducing a parameter can turn an implicit equation into explicit formulas for both coordinates.

For instance, take $t$ to be the slope of a line through $(-1,0)$ on the unit circle. Substitution of $y=t(x+1)$ into $x^2+y^2=1$ gives

\\[
(x+1)\bigl(x-1+t^2(x+1)\bigr)=0.
\\]

The second intersection yields a rational parametrization

\\[
x(t)=\frac{1-t^2}{1+t^2},\qquad y(t)=\frac{2t}{1+t^2},
\qquad t\in\mathbb{R}.
\\]

Every point of the circle except $(-1,0)$ occurs, since its slope from $(-1,0)$ is $t=y/(x+1)$. The omitted point is approached as $\abs{t}\to\infty$. The Cartesian equation alone loses this domain restriction.

## Tangents and Second Derivatives

A $C^1$ parametrization is **regular** wherever $\gamma^{\prime}(t)\ne(0,0)$. At a regular point $\gamma(t\_0)$, the tangent line is

\\[
\gamma(t\_0)+\lambda\gamma^{\prime}(t\_0),\qquad\lambda\in\mathbb{R}.
\\]

Indeed, the secant directions are given by $(\gamma(t)-\gamma(t\_0))/(t-t\_0)$, which tends to the nonzero vector $\gamma^{\prime}(t\_0)$. The tangent is horizontal if $y^{\prime}(t\_0)=0$ and vertical if $x^{\prime}(t\_0)=0$. At a self-intersection, each parameter value gives the tangent of its own branch.

If $x^{\prime}(t\_0)\ne0$, then $x$ has a [differentiable local inverse](/mathematics/inverse-functions-and-their-derivatives.html#derivatives-of-inverse-functions), and the curve is locally the graph of $y\circ x^{-1}$. The chain rule gives

\\[
\left.\odv{y}{x}\right|\_{t=t\_0}
=\frac{y^{\prime}(t\_0)}{x^{\prime}(t\_0)}.
\\]

If $x$ and $y$ are twice differentiable near $t\_0$, the same rule applied to the slope, followed by the quotient rule, gives

\\[
\frac{\d^2 y}{\d x^2}
=\frac{1}{x^{\prime}(t)}\odv{}{t}\left(\frac{y^{\prime}(t)}{x^{\prime}(t)}\right)
=\frac{x^{\prime}(t)y^{\prime\prime}(t)-y^{\prime}(t)x^{\prime\prime}(t)}
{\bigl(x^{\prime}(t)\bigr)^3}.
\\]

At a point with $\gamma^{\prime}(t\_0)=(0,0)$, a tangent can still exist. If the first nonzero derivative of a smooth parametrization at $t\_0$ has order $k\ge2$, [Taylor's formula](/mathematics/taylor-series.html#the-lagrange-remainder) gives

\\[
\gamma(t\_0+h)-\gamma(t\_0)=\frac{h^k}{k!}\gamma^{(k)}(t\_0)+o(h^k).
\\]

Thus $\gamma^{(k)}(t\_0)$ gives the tangent direction.

## Areas from Parametric Equations

Suppose $\gamma(t)=(x(t),y(t))$ is $C^1$ on $[a,b]$ and $x$ is strictly increasing. Then $y(t)=f(x(t))$ for a continuous $f$ on $[x(a),x(b)]$. Substitution gives the signed area

\\[
\int\_{x(a)}^{x(b)} f(u)\,\dd{u}
=\int\_a^b y(t)x^{\prime}(t)\,\dd{t}.
\\]

For either direction of strict monotonicity, the area between the graph and the $x$-axis is $\int\_a^b \abs{y(t)x^{\prime}(t)}\,\dd{t}$. Interchanging $x$ and $y$ gives the corresponding formula for a graph over the $y$-axis.

For a simple closed boundary given by an upper and a lower graph over the same $x$-interval, take a piecewise $C^1$ parametrization that goes once counterclockwise. The lower graph is traversed toward increasing $x$, and the upper graph toward decreasing $x$. Vertical end segments contribute zero. Subtracting the two graph integrals gives

\\[
A=-\int\_a^b y(t)x^{\prime}(t)\,\dd{t}
=\frac12\int\_a^b\bigl(x(t)y^{\prime}(t)-y(t)x^{\prime}(t)\bigr)\,\dd{t}.
\\]

The second equality follows by integrating $(xy)^{\prime}$ around the closed curve.

## Arc Length and Surfaces of Revolution

### Arc Length

Let $\gamma$ be $C^1$ on $[a,b]$. For a partition $P=(t\_0,\ldots,t\_n)$, write $\Delta t\_i=t\_i-t\_{i-1}$ and $\ell\_i=\norm{\gamma(t\_i)-\gamma(t\_{i-1})}$. The length of the parametrized path is

\\[
L=\sup\_P\sum\_{i=1}^{n}\ell\_i
=\int\_a^b v(t)\,\dd{t},
\qquad v(t)=\sqrt{x^{\prime}(t)^2+y^{\prime}(t)^2}.
\\]

<details markdown="1"> <summary> Proof </summary>

Applying the mean value theorem to each coordinate gives $\ell\_i/\Delta t\_i=\norm{(x^{\prime}(\xi\_i),y^{\prime}(\eta\_i))}$ for some $\xi\_i,\eta\_i\in[t\_{i-1},t\_i]$. Given $\varepsilon>0$, uniform continuity of the two derivatives and the reverse triangle inequality give

\\[
\abs{\ell\_i-v(\tau\_i)\Delta t\_i}\le\varepsilon\Delta t\_i
\\]

for any tag $\tau\_i\in[t\_{i-1},t\_i]$ once the mesh is small enough. Thus the polygonal lengths tend to the Riemann integral of $v$. Refining a partition can only increase the polygonal length, and every partition has refinements of arbitrarily small mesh. Hence this limit equals the supremum.

</details>

The **arc length function** measured from $a$ is $s(t)=\int\_a^t v(u)\,\dd{u}$, so $\d s=v(t)\,\d t$. For a graph $\gamma(t)=(t,f(t))$, this reduces to $\d s=\sqrt{1+f^{\prime}(t)^2}\,\d t$. A strictly monotone reparametrization preserves length because it carries partitions to partitions. If the path retraces an arc, the integral counts each traversal.

For a uniform arc of positive length, [the centroid formula](/mathematics/volumes-arc-length-and-centroids.html#plane-regions-and-arcs) gives $(\bar x,\bar y)=L^{-1}\int\_a^b (x(t),y(t))v(t)\,\dd{t}$.

### Surface Area of Revolution

Suppose a $C^1$ curve is traced once without self-intersections, allowing a common initial and terminal point. Let it lie on one side of a line in its plane and write $r(t)$ for its distance to that line. The surface obtained by rotating the curve about the line has area

\\[
S=2\pi\int\_a^b r(t)v(t)\,\dd{t}.
\\]

In particular, the radii of revolution about the $x$- and $y$-axes are $\abs{y(t)}$ and $\abs{x(t)}$, respectively.

_Proof._
Rotating the chord of length $\ell\_i$ gives a frustum with lateral area $\pi\bigl(r(t\_{i-1})+r(t\_i)\bigr)\ell\_i$. This formula also gives the area of a cylinder or planar annulus when the chord is parallel or perpendicular to the axis. As the mesh tends to zero, the average of the endpoint radii approaches $r(\tau\_i)$ uniformly, and the arc length estimate gives $\ell\_i=v(\tau\_i)\Delta t\_i+o(\Delta t\_i)$ uniformly. The sum of frustum areas therefore tends to the stated Riemann integral.

## One Arch of the Cycloid

Let a circle of radius $r>0$ roll to the right along the $x$-axis, starting with a marked point at the origin. After a clockwise rotation through $t$ radians, rolling without slipping puts the center at $(rt,r)$. The radius vector to the marked point is $(-r\sin t,-r\cos t)$. Thus the **cycloid** has the parametrization

\\[
x(t)=r(t-\sin t),\qquad y(t)=r(1-\cos t).
\\]

For one arch, $0\le t\le2\pi$. In the interior $x^{\prime}(t)>0$ and the slope is $\sin t/(1-\cos t)=\cot(t/2)$. Both derivatives vanish at $t=0$, but the expansion

\\[
\gamma(t)=\left(\frac{r}{6}t^3+O(t^5),\frac{r}{2}t^2+O(t^4)\right)
\\]

shows a vertical tangent there. In the full cycloid the two branches at the cusp approach the same vertical ray from opposite sides. The endpoints of each arch are related by a horizontal translation of $2\pi r$.

The identity $(1-\cos t)^2+\sin^2 t=4\sin^2(t/2)$ gives $v(t)=2r\sin(t/2)$ on the arch. Since $x^{\prime}(t)=y(t)$, its length and the area under it are

\\[
L=2r\int\_0^{2\pi}\sin(t/2)\,\dd{t}=8r,\qquad
A=r^2\int\_0^{2\pi}(1-\cos t)^2\,\dd{t}=3\pi r^2.
\\]

### Brachistochrone and Tautochrone

Take $y$ to measure depth downward. Under constant gravity $g$, conservation of energy gives a speed of $\sqrt{2g(y-y\_0)}$ for a bead released from rest at depth $y\_0$. Its travel time is $\int \dd{s}/\sqrt{2g(y-y\_0)}$.

For the **tautochrone** property, measure arc length $s$ from the bottom $t=\pi$ back along this half-arch. Then

\\[
s=4r\cos(t/2),\qquad 2r-y=\frac{s^2}{8r}.
\\]

If released at distance $s\_0>0$ from the bottom, the bead takes time

\\[
T=\sqrt{\frac{4r}{g}}\int\_0^{s\_0}\frac{\dd{s}}{\sqrt{s\_0^2-s^2}}
=\pi\sqrt{\frac{r}{g}}
\\]

to reach the bottom, independently of $s\_0$.

Taking $s\_0=4r$ gives the travel time from the origin. This half-arch is also a **brachistochrone**. It minimizes travel time among piecewise $C^1$ paths from $(0,0)$ to $(\pi r,2r)$ that stay at positive depth after departure.

<details markdown="1"> <summary> Proof </summary>

Let $D$ be the maximum depth of a competing path and set $w(y)=\sqrt{1/y-1/D}$. Up to the first point of depth $D$, Cauchy–Schwarz gives

\\[
\frac{\sqrt{x^{\prime}(t)^2+y^{\prime}(t)^2}}{\sqrt{y(t)}}
\ge \frac{x^{\prime}(t)}{\sqrt D}+w(y(t))y^{\prime}(t).
\\]

On the rest of the path the left side is at least $x^{\prime}(t)/\sqrt D$. Integrating the horizontal term gives $\pi r/\sqrt D$. The depth term integrates to $\int\_0^D w(y)\,\dd{y}=\pi\sqrt D/2$ by the substitution $y=D\sin^2\theta$. The integral at depth zero is understood as an improper limit. Thus

\\[
\sqrt{2g}\,T\ge\frac{\pi r}{\sqrt D}+\frac{\pi\sqrt D}{2}
\ge\pi\sqrt{2r}.
\\]

The last inequality is the arithmetic–geometric mean inequality. The cycloid attains this lower bound.

</details>
