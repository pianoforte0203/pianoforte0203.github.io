---
layout: post
title: "Conic Sections"
subtitle: "cal7.3"
classification: "Calculus 7.3"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Plane Sections of a Cone

A **conic section** is the intersection of a plane with a double right circular cone. For a plane away from the vertex, the section is an ellipse if the plane cuts one half in a bounded curve, a parabola if the plane is parallel to exactly one generator direction, and a hyperbola if the plane cuts both halves. The ellipse is a circle when the plane is perpendicular to the axis. A plane through the vertex gives a degenerate section.

<details markdown="1"> <summary> Derivation from the cone equation </summary>

Write the cone as $X^2+Y^2=k^2Z^2$ with $k>0$. By rotation about its axis, the cutting plane can be written in orthonormal coordinates $(u,v)$ as

\\[
(X,Y,Z)=(u\cos\alpha-h\sin\alpha,\ v,\ u\sin\alpha+h\cos\alpha),
\qquad 0\le\alpha\le\frac{\pi}{2}.
\\]

Here $h$ is the signed distance of the plane from the vertex. Substituting in the cone equation gives

\\[
Au^2+v^2-2h(1+k^2)\sin\alpha\cos\alpha\,u
+h^2(\sin^2\alpha-k^2\cos^2\alpha)=0,
\qquad A=\cos^2\alpha-k^2\sin^2\alpha.
\\]

If $A\ne0$, completing the square in $u$ gives

\\[
A(u-u\_0)^2+v^2=\frac{k^2h^2}{A},
\qquad u\_0=\frac{h(1+k^2)\sin\alpha\cos\alpha}{A}.
\\]

For $h\ne0$, this is an ellipse when $A>0$ and a hyperbola when $A<0$. The ellipse is a circle at $\alpha=0$. When $A=0$ and $h\ne0$, the equation is linear in $u$ and quadratic in $v$, giving a parabola. Here $\tan\alpha=1/k$, so the plane is parallel to a generator in the direction of its tilt. When $h=0$, the equation reduces to $Au^2+v^2=0$, giving a point for $A>0$, a line for $A=0$, and two intersecting lines for $A<0$.

</details>

## Cartesian Forms

### Parabola

A **parabola** is the locus of points equidistant from a fixed point $F$, the **focus**, and a fixed line $D$, the **directrix**. Choose $F=(0,p)$ and $D=\left\\{y=-p\right\\}$ with $p\ne0$. For $P=(x,y)$ the defining condition is

\\[
\sqrt{x^2+(y-p)^2}=\abs{y+p}
\quad\Longleftrightarrow\quad x^2=4py.
\\]

The equivalence follows by squaring the two nonnegative distances. The vertex is $(0,0)$, the axis is the $y$-axis, and the focal length is $\abs{p}$. The sign of $p$ determines the opening direction. Interchanging the coordinates gives $y^2=4px$, with focus $(p,0)$ and directrix $x=-p$.

### Ellipse

An **ellipse** is the locus on which the sum of the distances to two foci is constant. Put $F\_\pm=(\pm c,0)$ and let the sum be $2a$, with $a>c\ge0$. If $d\_\pm=\norm{P-F\_\pm}$, then

\\[
d\_- + d\_+=2a,\qquad d\_-^2-d\_+^2=4cx.
\\]

Dividing the difference of squares by the sum gives $d\_\pm=a\mp cx/a$. Squaring $d\_+=a-cx/a$ yields

\\[
\left(1-\frac{c^2}{a^2}\right)x^2+y^2=a^2-c^2
\quad\Longleftrightarrow\quad
\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\qquad b^2=a^2-c^2.
\\]

Conversely, the Cartesian equation gives $d\_\pm^2=(a\mp cx/a)^2$. Since $\abs{x}\le a$ and $c<a$, both $a\mp cx/a$ are positive and the sum of the focal distances is $2a$.

The center is $(0,0)$. The major axis joins $(\pm a,0)$ and the minor axis joins $(0,\pm b)$, with semiaxes $a$ and $b$. When $c=0$, the foci coincide and the equation becomes $x^2+y^2=a^2$.

### Hyperbola

A **hyperbola** is the locus on which the absolute difference of the distances to two foci is constant. Keep $F\_\pm=(\pm c,0)$ and take $\abs{d\_- - d\_+}=2a$, with $0<a<c$. The sign of $d\_- - d\_+$ agrees with the sign of $x$ because $d\_-^2-d\_+^2=4cx$. On the right branch,

\\[
d\_- - d\_+=2a,\qquad d\_- + d\_+=\frac{2cx}{a}.
\\]

Thus $d\_\pm=cx/a\mp a$. Squaring the equation for $d\_+$ gives

\\[
\left(\frac{c^2}{a^2}-1\right)x^2-y^2=c^2-a^2
\quad\Longleftrightarrow\quad
\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\qquad b^2=c^2-a^2.
\\]

Conversely, the Cartesian equation gives $\abs{x}\ge a$ and $d\_\pm^2=(a\mp cx/a)^2$. On $x\ge a$ this gives $d\_- - d\_+=2a$. Reflection about the $y$-axis gives the left branch, with the same absolute difference.

The vertices $(\pm a,0)$ are the endpoints of the transverse axis. The asymptotes are $y=\pm(b/a)x$. Indeed, along either branch,

\\[
\abs{y}-\frac{b}{a}\abs{x}
=b\left(\sqrt{\frac{x^2}{a^2}-1}-\frac{\abs{x}}{a}\right)
=-\frac{b}{\sqrt{x^2/a^2-1}+\abs{x}/a}
\longrightarrow0\qquad(\abs{x}\to\infty).
\\]

### Translations and Rotations

To place the center or vertex at $(h,k)$, use $x-h$ and $y-k$ in the corresponding centered equation. Interchanging the two coordinates exchanges the horizontal and vertical forms. More generally, in axes rotated through $\varphi$ about $(h,k)$, the coordinates of a point are

\\[
u=(x-h)\cos\varphi+(y-k)\sin\varphi,\qquad
v=-(x-h)\sin\varphi+(y-k)\cos\varphi.
\\]

The focal definitions use only distances, so the standard forms apply in these coordinates. For an axis-aligned equation given in expanded form, completing squares recovers the center or vertex.

### Reflection Properties

Let $T$ be a unit tangent and $u\_\pm=(P-F\_\pm)/d\_\pm$ the unit directions from the foci to $P$. Differentiating the focal distances along the curve gives $\odv{d\_\pm}{s}=u\_\pm\cdot T$, where $s$ is arc length. Thus $u\_- + u\_+$ is normal to an ellipse, and $u\_- - u\_+$ is normal to either branch of a hyperbola.

Two unit directions whose difference is a nonzero normal vector are reflections across the tangent line. On an ellipse, this takes the incoming direction $u\_-$ to $-u\_+$, toward the other focus. On a hyperbola, it takes $-u\_-$ to $-u\_+$, so a ray aimed toward one focus is reflected toward the other.

For the upward-opening parabola, the focal distance is $y+p$. Writing $u=(P-F)/\norm{P-F}$, differentiation gives $(u-(0,1))\cdot T=0$. Thus the downward axial direction $(0,-1)$ reflects to $-u$, toward the focus.

## Eccentricity and Directrices

For the ellipse and hyperbola, the **eccentricity** is $e=c/a$. When $e>0$, the directrix corresponding to $F\_\pm$ is $D\_\pm=\left\\{x=\pm a/e\right\\}$. The distance formulas above take the common form

\\[
\norm{P-F\_\pm}=\abs{a\mp ex}=e\,\operatorname{dist}(P,D\_\pm).
\\]

For the right focus, for example, the identity follows from $e\abs{x-a/e}=\abs{ex-a}$. The parabola satisfies the same focus–directrix relation with $e=1$. A circle has eccentricity zero by the ellipse formula with $c=0$.

Conversely, fix a focus $F$ and a directrix $D$ at positive distance $d$ from it, and let $e>0$. With $F=(0,0)$ and $D=\left\\{x=d\right\\}$, the locus

\\[
\norm{P-F}=e\,\operatorname{dist}(P,D)
\\]

has equation $x^2+y^2=e^2(x-d)^2$. For $e\ne1$, completing the square gives

\\[
(1-e^2)\left(x+\frac{e^2d}{1-e^2}\right)^2+y^2
=\frac{e^2d^2}{1-e^2}.
\\]

It is an ellipse for $0<e<1$ and a hyperbola for $e>1$. For $e=1$, the equation reduces to $y^2=-2d(x-d/2)$, a parabola. Thus the ratio of the two distances determines the type.

## Polar Forms

Place the focus at the pole. Write the directrix as $x\cos\varphi+y\sin\varphi=d$, where $d>0$ and $\varphi$ is the direction of the perpendicular from the focus to the directrix. By the [polar conversion formulas](/mathematics/polar-coordinates.html#polar-coordinates), its distance from $P=(r\cos\theta,r\sin\theta)$ is $\abs{d-r\cos(\theta-\varphi)}$. Thus the focus–directrix condition is

\\[
\abs{r}=e\abs{d-r\cos(\theta-\varphi)}.
\\]

### Positive Radii and the Two Branches

For $r\ge0$, on the side of the directrix containing the focus, the equation reduces to $r=e(d-r\cos(\theta-\varphi))$. Solving gives

\\[
r=\frac{\ell}{1+e\cos(\theta-\varphi)},\qquad \ell=ed,
\\]

where $1+e\cos(\theta-\varphi)>0$. On the other side, $r=e(r\cos(\theta-\varphi)-d)$, so

\\[
r=\frac{\ell}{e\cos(\theta-\varphi)-1},
\qquad e\cos(\theta-\varphi)>1.
\\]

The latter inequality is possible only for $e>1$ and gives the second branch of a hyperbola. Each denominator condition ensures that the point lies on the side of the directrix used in its derivation. Equivalently, allowing signed radii, the first rational formula describes both branches. Replacing a negative pair $(r,\theta)$ by $(-r,\theta+\pi)$ gives the positive-radius formula for the second branch.

The directrices $x=\pm d$ give denominators $1\pm e\cos\theta$ and $y=\pm d$ give $1\pm e\sin\theta$. The radius along either ray perpendicular to the focal axis is $\ell$, the **semilatus rectum**. In the centered ellipse and hyperbola, moving the pole to a focus gives $d=\abs{a/e-c}$ and hence $\ell=b^2/a$. For a parabola with focal length $\abs{p}$, $\ell=2\abs{p}$.

### Lines and Circles

Projecting $(r\cos\theta,r\sin\theta)$ onto the unit normal $(\cos\varphi,\sin\varphi)$ gives the polar equation $r\cos(\theta-\varphi)=d$ of a line.

For a circle of radius $R$ centered at the point with polar coordinates $(r\_0,\theta\_0)$, the squared distance from $(r,\theta)$ to that center gives

\\[
r^2-2rr\_0\cos(\theta-\theta\_0)+r\_0^2=R^2.
\\]

If the center is the pole, we may take $r=R$. This also follows from the focus-based polar form by keeping $\ell=R$ fixed and letting $e\to0$. If the circle passes through the pole and $r\_0=R>0$, the equation factors as $r(r-2r\_0\cos(\theta-\theta\_0))=0$. The circle is traced by $r=2r\_0\cos(\theta-\theta\_0)$, including the pole where the cosine vanishes.
