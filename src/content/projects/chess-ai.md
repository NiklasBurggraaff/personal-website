---
title: Chess AI
description: A from-scratch browser chess project focused on game rules, game state and testing.
year: 2019
endYear: 2021
category: Games & simulations
technologies: [TypeScript, Node.js, Jest, TypeDoc, GitLab CI]
repository: https://gitlab.com/NiklasBurggraaff/chess-ai
---

Here’s the starting position from a local build of the original browser board.

![Original Chess AI board in its starting position with circular lettered pieces](./chess-ai/starting-position.png)

To run it locally, install dependencies with `npm ci` and build with `npm run build`. Copy `node_modules/jquery/dist/jquery.min.js` to `public/build/jquery-3.5.1.js` so the original loader can find it. Run `npm start` and open `http://localhost:3000`.

## Technical details

I implemented the game state, piece-specific movement, position and move types, and the browser board separately. Later work explored reversible moves and a tree for navigating move history. The project was also a way to learn a complete development workflow, using Jest for unit tests, TypeDoc for API documentation and GitLab CI to run the build and tests.

### Modeling a move

The rules logic represents positions, pieces and moves independently of the board element. That made it possible to exercise movement in unit tests. In the later undo/redo branch, I added reversible moves and experimented with copying positions and navigating a tree of move sequences. The public board demo shows the earlier playable UI.
