---
title: "Countimation"
description: "A desktop experiment in estimating text length from counts of common letters and words."
year: 2021
category: "Developer tools"
technologies: ["Python"]
---

I think this started with Vsauce’s [The Zipf Mystery](https://www.youtube.com/watch?v=fCn8zs912OE) and its look at how often different words appear. I wanted to try the idea in reverse: given a count for a few common letters or words, could I estimate the length of a whole text? For example, if you count 60 instances of “the” and expect it to make up 6% of the words, you’d estimate about 1,000 words. The estimate depends on how well the reference frequencies match the text.
