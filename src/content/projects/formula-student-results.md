---
title: Formula Student UK results explorer
description: A prototype for browsing competition standings and individual Formula Student runs.
year: 2024
category: Data & research
technologies: [Next.js, React, TypeScript, Drizzle, MySQL]
---

The prototype starts with competitions by year. Open an event such as **Autocross** from a competition, browse the teams’ runs, and open a run to see its timing and completion status. The same runs can also be reached from a team page.

## Technical details

I built the prototype in February 2024. Next.js App Router routes cover competitions, teams, events and runs. A Drizzle schema models their relationships in MySQL so the standings and details can use the same data. The competition page shows a loading skeleton while its results load.
