---
title: Svelte Transition Explorer
description: A playground for tuning Svelte transitions and copying the code for the result.
year: 2023
category: Developer tools
technologies: [Svelte, SvelteKit, TypeScript, Tailwind CSS]
demo: https://svelte-transition-explorer.vercel.app/
repository: https://github.com/NiklasBurggraaff/svelte-transition-explorer
---

Pick a transition such as **fly**, change the offset and easing, then toggle the preview. The page generates the imports, directive and a complete example component from the selected settings.

## Technical details

I built the explorer in May 2023 with SvelteKit. A shared transition configuration drives the controls for delay, duration, easing and transition-specific values. The visual preview and copyable code read from the same settings, so changing a control updates both.
