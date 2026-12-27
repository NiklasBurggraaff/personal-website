---
title: Svelte Runia
description: A headless Svelte component library for building accessible UI with Svelte 5 runes.
featured: true
thumbnail: ./svelte-runia/thumbnail.svg
timelineSummary: >-
  I built a library of accessible components to try out Svelte 5 runes. The components handle state and keyboard interaction while leaving the markup and styling up to you.
year: 2024
category: Developer tools
technologies: [Svelte, Solid, TypeScript, Astro, Playwright]
demo: https://svelte-runia.vercel.app/
repository: https://github.com/NiklasBurggraaff/svelte-runia
---

Try the accordion or radio group in the docs. The accordion examples let you compare single and multiple panels and see how the open state can be controlled. Try navigating the examples with the keyboard.

## Why I built it

I was excited to try Svelte 5 and its new runes, and a component library gave me a reason to use them. I wanted reusable pieces for building the components and a way to keep their documentation useful as the library changed.

I also tried the same accordion idea in Solid. The Solid prototype used shared context and a signal to track which items were open. It belongs to the same exploration of how to make a component from smaller parts.

## Technical details

I used Svelte context to share state across the parts of each component, leaving markup and styling choices to the caller. The docs pair live examples with the component API, keyboard behavior and ARIA attributes. The pnpm workspace keeps the component package separate from the Astro documentation site. Playwright specs exercise component behavior in the browser.

### Component behavior

The accordion separates the root, item, header, trigger and content into composable parts. It supports controlled state when an application needs to own the selection, plus default state for simpler usage. The trigger exposes its expanded state through `aria-expanded`; the root handles arrow keys and Home/End for navigation between triggers.

### Documenting the contract

I built interactive examples for single and multiple panels, controlled state and animation. The documentation keeps those examples next to the API and accessibility notes. Browser tests check that toggling a panel updates the expanded state as well as the rendered content. These examples helped me think through what people would need to understand and how to keep those explanations close to the component API. I didn’t finish the library, but building it taught me a lot about both accessibility and Svelte.
