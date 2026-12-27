---
title: Formula 1 Elo
description: A Python experiment that replays past Formula 1 seasons to estimate how driver ratings evolve from race to race.
timelineSummary: >-
  I wondered how Formula 1 drivers would rank if I rated them like chess players. I replayed every season from 1980 through 2021, updating each driver’s Elo after each race.
year: 2022
category: Data & research
technologies: [Python, NumPy, Matplotlib]
---

I was into chess at the time and wondered what would happen if I used Elo to rate Formula 1 drivers. In the runs I tried back then, Lewis Hamilton always ended up first. I’d be curious to see where he lands if I run it again with the races since 2021.

This sample runs the original rating model over six fictional races with eight evenly rated drivers. Drivers A, B and C trade wins. The other drivers are shown in gray. Each driver starts at 1,500, then gains or loses rating as their finishing share differs from the expected share.

![Line chart showing three highlighted drivers gaining rating over six synthetic races, starting level at 1500](./formula-1-elo/synthetic-races.png)

## Technical details

I worked on the experiment from March to May 2022. The script walks seasons from 1980 through 2021, starts new drivers at 1,500, and compares each driver against the rest of the field using pairwise rating differences. NumPy calculates expected scores. Matplotlib plots the resulting rating histories over successive events.

### From race position to a rating

The model estimates each driver’s expected share of a race by comparing their rating with each other driver’s rating. It converts finishing positions into relative score shares and updates ratings by the gap between observed and expected shares. The update is scaled by the number of opponents in the race.

The model treats finishing position as its observation. The curves combine driver results with influences such as team performance and reliability. The chart above uses fictional races to isolate how the update itself works.
