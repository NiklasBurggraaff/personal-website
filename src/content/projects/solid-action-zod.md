---
title: "Solid actions with Zod"
description: "An experiment in getting Solid server functions to infer and validate their inputs from a Zod schema."
year: 2023
category: "Developer tools"
technologies: ["Solid", "TypeScript", "Zod"]
---

I wanted to use Zod with Solid’s server functions and have the schema tell TypeScript what the function accepts. That took a few tries. I eventually got a schema and handler to work together so the schema supplies the handler’s input type and validates the actual value on the server.
