---
title: Infi Advent of Code 2022
description: A Dutch-language puzzle solver that visualizes the result of a set of drawing rules.
year: 2022
category: Games & simulations
technologies: [Vue, TypeScript, Vite, Canvas, TanStack Query]
demo: https://infi-aoc2022.vercel.app/
repository: https://gitlab.com/NiklasBurggraaff/infi-aoc2022
---

Paste the example puzzle input and compare the diagram with the computed result. The app validates the drawing rules and turn angle before processing them.

![Infi puzzle solver displaying the drawing and results for the example input](./infi-advent-of-code/example-data.webp)

## Technical details

I built the app in December 2022 to learn Vue 3 while solving Infi’s Advent of Code challenge. A TypeScript parser reads the rules and numeric parameters, and HTML Canvas draws the resulting path. Vue manages the input form, validation messages and result view.
