---
title: "Teaching Web Development at AdaHack"
description: "An Edinburgh University Formula Student workshop that took people from their first HTML page to interactive React components."
year: 2024
category: "Developer tools"
technologies: ["HTML", "CSS", "JavaScript", "React", "Vite", "Next.js"]
---

I put together a web development presentation and examples for a hackathon we supported through Edinburgh University Formula Student. The examples greet people with “Hello AdaHack!”, and the deck and files date to the lead-up to [Edinburgh Hoppers’ AdaHack ’23](https://edinburgh-hoppers.github.io/adahack23/), which took place in February 2024. [The event’s challenge list](https://adahack-23.devpost.com/) includes Formula Student.

## From a button to a component

The deck starts with HTML elements, adds CSS classes and IDs, then uses JavaScript to make a button respond to a click. From there it steps back to explain what a web server sends, how a page can update, and what a framework can do for you.

[Try the original “Hello AdaHack!” page](https://niklasburggraaff.github.io/). The click handler in the first exercise was only a few lines:

```js
const button = document.getElementById("my-button");
button.addEventListener("click", () => {
    alert("Hello AdaHack!");
});
```

The later React example introduces a different task: typing into a search box filters a product list. It follows the [Thinking in React example](https://react.dev/learn/thinking-in-react) to show which values the page needs to remember and which it can derive. The deck also covers how client-side rendering, server rendering, and server components change what gets sent to the browser.
