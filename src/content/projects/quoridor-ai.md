---
title: "Quoridor AI in Haskell"
description: "A prize-winning university project about teaching a computer to weigh routes and walls in Quoridor."
featured: true
thumbnail: ./quoridor-ai/thumbnail.svg
timelineSummary: >-
  Should you move closer to the finish or put a wall in your opponent’s way? I taught a Haskell program to weigh up both routes. It won first prize in our university course’s Quoridor competition.
year: 2021
category: "Games & simulations"
technologies: ["Haskell", "Minimax", "Alpha-beta pruning"]
---

I built this for the Reasoning and Agents course at the University of Edinburgh. In Quoridor, you can move toward the opposite side of the board or spend a turn placing a wall. A wall can slow the other player down, but it can also make your own route worse. The challenge was teaching the computer to weigh those two options. My submission won first prize in the course’s Quoridor AI Master competition.

## Making a better player

I started with minimax and used alpha-beta pruning to skip branches that could no longer affect the choice. I then wrote an A* search for the shortest route to a goal and used it in a richer position evaluation for the advanced player. I also extended the rules so players could jump an opponent and a wall could never cut off their last route.

## Making a board cheaper to check

Profiling pointed to a different problem: the program spent most of its time checking whether a step was legal. I tried replacing the graph representation with a grid where four bits per cell recorded which directions were open. In my submission notes, I recorded that the move check went from nearly 80% of the profiled runtime to just over 10%. Those figures describe its share of runtime in my profiles. I kept that representation as a separate variant because the original tests depended on the graph.

The submitted program could run from the terminal with a human or an AI on either side. My submission README records the extensions, build commands, and the switches for comparing the two board representations.

Here’s an opening from the original terminal program. I moved from **e1** to **e2** as X, and the baseline computer player moved from **e9** to **d9**.

```text
Player X's turn. (turn 1)
Move (('e',1),('e',2))
Player Y's turn. (turn 1)
Move (('e',9),('d',9))
Player X's turn. (turn 2)
```
