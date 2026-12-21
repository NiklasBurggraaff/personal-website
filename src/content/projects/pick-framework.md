---
title: Pick Framework
description: A decision tree that suggests web frameworks based on the kind of site or app you want to build.
year: 2023
category: Developer tools
technologies: [Astro, TypeScript]
demo: https://pick-framework.vercel.app/
repository: https://github.com/NiklasBurggraaff/pick-framework
---

Start with a website or an application, then follow questions about interactivity, rendering and backend needs. Each path leads to one or more options. The recommendations reflect the framework landscape in January 2023.

## Technical details

I modeled the branches as Astro routes. Reusable question, choice and recommendation components keep each step consistent, and framework descriptions are shared across paths. Each decision has a URL, so it can be bookmarked and navigated with the browser’s back button.
