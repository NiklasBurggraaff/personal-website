---
title: "Mandala and Sorting Visualizations"
description: "Two Haskell animations from my first year at university. One draws geometric patterns and the other shows a sort as it happens."
year: 2019
category: "Games & simulations"
technologies: ["Haskell"]
---

In my first year at Edinburgh, we were asked to make a visualization for a Haskell programming competition. The prompt reminded me of a drawing toy I used as a kid: you put a pencil through a small wheel and roll it around the inside of a larger ring. I wanted to see what kinds of patterns I could draw with code.

### Mandala

The program repeats a motif around a centre and rotates each copy. In the animation, you can watch the individual curves build up into a pattern.

<div class="media-row"><video controls playsinline preload="none" poster="/projects/mandala/mandala.png" width="440" height="440" aria-label="Mandala animation showing repeated curves forming a geometric pattern">
    <source src="/projects/mandala/mandala.mp4" type="video/mp4" />
    <a href="/projects/mandala/mandala.mp4">Download the mandala animation</a>
</video></div>

### Sorting

Sorting animations were something I’d seen around at the time. I hadn’t made one before and wanted to see how a sorting algorithm would look if I rendered its intermediate steps. Each bar represents a value, and the coloured bars help you follow which values are involved as the list changes.

<div class="media-row"><video controls playsinline preload="none" poster="/projects/mandala/sorting.png" width="350" height="350" aria-label="Sorting animation showing bars being rearranged by height">
    <source src="/projects/mandala/sorting.mp4" type="video/mp4" />
    <a href="/projects/mandala/sorting.mp4">Download the sorting animation</a>
</video></div>

I submitted both animations together, and the entry received one of the second prizes at the [University of Edinburgh’s 2019 functional programming competition](https://homepages.inf.ed.ac.uk/wadler/fp-competition-2019/).
