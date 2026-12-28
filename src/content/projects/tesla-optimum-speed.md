---
title: "Optimum velocity to drive a Tesla Model S"
description: "An IB Mathematics HL internal assessment on minimizing driving and charging time between Superchargers."
year: 2017
category: "Data & research"
technologies: ["Desmos", "Calculus"]
---

On a road trip in a Tesla Model S 60, I noticed that driving faster used more energy and that charging slowed as the battery filled. For my IB Mathematics HL internal assessment, I asked what steady speed would minimize the combined time spent charging and driving on a leg between two Superchargers.

[Read the original internal assessment (PDF)](/projects/tesla-optimum-speed/tesla-maths-ia.pdf)

## Modelling driving and charging

I fitted a power model to published range data using aerodynamic drag, rolling resistance and a constant electrical load. At three Supercharger stops, I recorded the charging power at different battery levels and fitted an exponential curve to those measurements. I integrated the reciprocal of that curve to estimate the time needed to replenish the energy used on each leg. Then I used Desmos to minimize charging time plus driving time, with enough energy left to arrive at 8% battery.

## What the model predicted

Across 18 legs on two routes through Germany, the modelled optimum ranged from **115 to 163 km/h**. For the 229 km leg from Süderholz to Braak, the minimum was at **115 km/h**. Shorter legs generally had higher modelled optima because they required less charging at the slower end of the charging curve.

The model assumed constant speed and used range data from 80 to 140 km/h, so higher estimates relied on extrapolation. The charging curve was fitted to measurements between 27% and 79% battery, and the essay noted that it underestimated charging time near a full battery.
