---
layout: post
title: "Gregorian Dates and Weekdays"
classification: "6.6"
categories: mathematics
tags: number-theory
---

* this unordered seed list will be replaced by the toc
{:toc}

## Counting Leap Years

Apply the Gregorian leap-year rule to the positive years. A year $Y$ is a **leap year** if $400\mid Y$, or if $4\mid Y$ and $100\nmid Y$. For a nonnegative integer $T$, the number of leap years among the years $1,\ldots,T$ is

\\[
L(T)=\left\lfloor\frac{T}{4}\right\rfloor
-\left\lfloor\frac{T}{100}\right\rfloor
+\left\lfloor\frac{T}{400}\right\rfloor.
\\]

Counting elapsed days with this correction turns weekday arithmetic into congruence modulo $7$.

<!--more-->

The first term counts years divisible by $4$. Subtracting the years divisible by $100$ removes the excluded centuries, and the last term restores those divisible by $400$. This uses the [count of positive multiples](/mathematics/the-floor-function-and-factorials.html#translation-addition-and-multiples) in an initial interval.

## Serial Day Numbers

Let $\ell(Y)$ be $1$ in a leap year and $0$ otherwise. For month $m\in\\{1,\ldots,12\\}$, let $\lambda\_m$ be its length in an ordinary year:

\\[
\lambda_m=
\begin{cases}
28,&m=2,\cr
30,&m\in\lbrace 4,6,9,11\rbrace,\cr
31,&\text{otherwise}.
\end{cases}
\\]

In a leap year February has one additional day. A valid date $(Y,m,d)$ uses a day $d$ between $1$ and the length of its month. Its **serial day number** is the number of days before it, counting from the first day of year $1$:

\\[
D(Y,m,d)=365(Y-1)+L(Y-1)
+\sum_{j=1}^{m-1}\lambda_j
+\ell(Y)\mathbf{1}_{m>2}+d-1.
\\]

Here $\mathbf{1}\_{m>2}$ is $1$ if $m>2$ and $0$ otherwise. The first two terms account for completed years. The sum and indicator account for completed months in the current year, including the extra day only when February has ended. Finally, $d-1$ counts the completed days in the current month.

## Weekdays Modulo Seven

Label consecutive weekdays by consecutive residue classes modulo $7$. If a reference date has serial day number $D\_0$ and weekday class $w\_0$, a date with serial day number $D$ has weekday class

\\[
w=w_0+[D-D_0]_7.
\\]

Each elapsed day increments the class by $[1]\_7$, so the elapsed day count determines the shift. The reference fixes the correspondence between the seven residue classes and the weekday names.

### The Four-Hundred-Year Period

The leap-year rule repeats after $400$ years. Also,

\\[
L(T+400)-L(T)=100-4+1=97
\\]

by integer translation of the floor function. A block of $400$ years therefore contains

\\[
365\cdot400+97=146097=7\cdot20871
\\]

days. Consequently, a valid date and the date with the same month and day $400$ years later have the same weekday.
