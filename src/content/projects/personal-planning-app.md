---
title: Personal planning app
description: An owner-only web app for planning meals, tracking pantry ingredients and keeping a task list.
year: 2026
category: Web apps
technologies: [Solid, TypeScript, TanStack Router, Convex, Clerk, Vite]
repository: https://github.com/NiklasBurggraaff/my-app
---

An example of the data model is a chickpea entry in the pantry, a dinner log that references it, and a task to restock. The prototype requires owner sign-in, so this example uses fictional records.

## Technical details

I started the app in May 2026 for planning on a laptop and logging on a phone. The web app uses Solid and TanStack Router with Vite. Convex stores meals, ingredients, storage and tasks, and the backend checks the signed-in Clerk identity against the configured owner.
