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

The puzzle was straightforward enough that I could spend time making the result interesting to look at. I knew Infi used Vue and wanted an excuse to try it myself. Seeing the route on screen also made it easier to check the answer along the way. A TypeScript parser reads the rules and HTML Canvas draws the path. Winning one of the prizes was a nice bonus. Infi also featured the app in [Infi’s roundup](https://infi.nl/nieuws/advent-of-code-oplossingen-uitgelicht/).
