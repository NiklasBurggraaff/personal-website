---
title: Svelte Runia
description: A headless Svelte component library for building accessible UI with Svelte 5 runes.
year: 2024
category: Developer tools
technologies: [Svelte, TypeScript, Astro, Playwright]
demo: https://svelte-runia.vercel.app/
repository: https://github.com/NiklasBurggraaff/svelte-runia
---

Try the accordion or radio group in the docs. The accordion examples let you compare single and multiple panels and see how the open state can be controlled. Try navigating the examples with the keyboard.

## Technical details

I used Svelte context to share state across the parts of each component, leaving markup and styling choices to the caller. The docs pair live examples with the component API, keyboard behavior and ARIA attributes. The pnpm workspace keeps the component package separate from the Astro documentation site. Playwright specs exercise component behavior in the browser.
