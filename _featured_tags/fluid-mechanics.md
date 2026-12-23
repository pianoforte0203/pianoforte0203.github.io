---
layout: tag-list
type: tag
title: Fluid Mechanics
slug: fluid-mechanics
default_sort: toc
category: physics
sidebar: true
description: >
    Fluid mechanics
formulas:
  - name: "Continuity equation"
    tex: |-
      \[
      \pdv{\rho}{t} + \div(\rho \b{v}) = 0
      \]
  - name: "Compressible Navier–Stokes"
    tex: |-
      \[
      \rho \mdv{\b{v}} = -\grad p + \div\left[\eta\left\{\grad \b{v} + (\grad \b{v})^\top - \frac{2}{3}(\div \b{v})\b{I}\right\}\right] + \grad[\zeta(\div \b{v})] + \rho\b{a}
      \]
  - name: "Bernoulli’s equation"
    tex: |-
      \[
      h + \frac{1}{2} v^2 + \Phi = \text{const.}
      \]
  - name: "Kelvin’s circulation theorem"
    tex: |-
      \[
      \mdv{\Gamma} = 0
      \]
  - name: "Reynolds number"
    tex: |-
      \[
      \mathrm{Re} = \frac{ul}{\nu}
      \]
  - name: "Deep-water gravity waves"
    tex: |-
      \[
      \omega^2 = gk
      \]
---
