---
title: "Solid, Svelte and Preact bundle-size experiment"
description: "I measured how much JavaScript different framework builds shipped while choosing what to use for this website."
featured: true
thumbnail: ./solid-v-svelte/astro-javascript-size.png
timelineSummary: >-
  While choosing a framework for this site, I built Astro pages with more and more interactive Todo components. In my tests, Svelte shipped the least JavaScript with one component, but Preact took the lead with two. Solid overtook Svelte at three.
year: 2023
category: "Data & research"
technologies: ["Solid", "Svelte", "Preact", "Astro", "TypeScript"]
repository: "https://gitlab.com/NiklasBurggraaff/solid-v-svelte"
---

After watching one of Ryan Carniato’s streams on UI frameworks, I wondered how many components it would take for a Solid build to ship less JavaScript than a Svelte build. I was trying to decide what to use for this website, so I wanted to see how the answer changed as a page grew.

I [asked about it on Twitter](https://x.com/niklas_b9/status/1610052608491950080). [Ryan replied](https://x.com/RyanCarniato/status/1610113338775830528) with his [TodoMVC bundle-size comparison](https://dev.to/playfulprogramming/javascript-framework-todomvc-size-comparison-504f), which looked at the size of both framework code and compiled components.

![Line chart on logarithmic axes showing Svelte has the smallest JavaScript size at one Todo component and Preact the smallest from two through 100 in these Astro builds.](./solid-v-svelte/astro-javascript-size.png)

I built Astro pages with increasing numbers of interactive Todo components, using Solid, Svelte or Preact. In these builds, Svelte shipped the least JavaScript with one component. Solid shipped less than Svelte from three components onward, and Preact was smallest from two components onward in the measured cases. The chart uses the JavaScript sizes recorded in my January 2023 workbook and a logarithmic scale on both axes.

The lockfile pins Astro 1.9.1, Solid 1.6.7, Svelte 3.55.0 and Preact 10.11.3 for these builds. I also ran a separate set of SolidStart tests varying pages, elements and rendering mode. The results are a snapshot of those builds and measure JavaScript size in kilobytes. They don’t measure how quickly the code runs.
