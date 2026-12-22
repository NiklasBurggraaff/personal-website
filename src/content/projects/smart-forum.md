---
title: Smart Forum
description: A Hack the Burgh team prototype for exploring room conditions and controls in a simulated building.
year: 2023
category: Web apps
technologies: [Next.js, TypeScript, tRPC, Prisma, Material UI]
repository: https://gitlab.com/hack-the-burgh/smart-forum
---

Select a floor and room. The dashboard shows occupancy, current and target temperature, air quality, and the state of heating, windows and lighting. A history timeline shows how conditions changed during the simulation.

## Technical details

We built Smart Forum at Hack the Burgh in March 2023. The dashboard and [building simulator](https://gitlab.com/hack-the-burgh/smartforum-sim) live in separate repositories. I worked on the dashboard and room endpoints, including automatic refresh, timestamps, and status indicators on the floor map. The web app uses tRPC queries for room state and Prisma for persistence.

### Connecting the simulator to the dashboard

The Python simulator and web app were developed as separate parts of the hackathon project. The simulator models rooms and floors. The dashboard exposes room data through tRPC, refreshes the selected room every second, and uses the floor map to show room status spatially. The room view puts the current reading alongside the target and the relevant controls, so a visitor can follow what changes during the simulation.

My contributions included room API fixes, refresh behavior, map colors and lighting indicators. The prototype was built around simulated building data.
