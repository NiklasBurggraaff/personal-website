---
title: Smart Forum
description: A Hack the Burgh team prototype for exploring room conditions and controls in a simulated building.
timelineSummary: >-
  An open window above a running radiator gave our hackathon team an idea. We built a dashboard for a simulated university building, and I worked on the interactive floor map and room controls.
year: 2023
category: Web apps
technologies: [Next.js, TypeScript, tRPC, Prisma, Material UI]
repository: https://gitlab.com/hack-the-burgh/smart-forum
---

Select a floor and a room to see its occupancy, temperature, air quality and which lights, windows or radiators are on or open. A history timeline shows how conditions changed during the simulation.

We built Smart Forum at Hack the Burgh in March 2023. We started with a familiar sight in Edinburgh’s Appleton Tower: an open window while the radiator was still running. We used a simulation of the university’s Informatics Forum to show what it might look like to monitor and control rooms from one dashboard. The project won Most Creative Use of Twilio. [Hackathon submission](https://devpost.com/software/smartforum).

## Building the floor map

I worked mostly on the front end. I hadn’t done much 3D work before, and the interactive floor map was the part I most enjoyed figuring out. I worked on the colours and indicators that show a room’s state, as well as the room panel that refreshes every second and puts current readings next to targets and controls. I was still working through 3D issues at the end, and the map didn’t behave quite the way I wanted during the live demo.

The [building simulator](https://gitlab.com/hack-the-burgh/smartforum-sim) models the rooms and floors separately from the dashboard. The web app fetches room data through tRPC and uses Prisma for persistence.
