---
title: SQLite bag operations dissertation
description: Dissertation research into duplicate-preserving set operations and their execution costs in SQLite.
year: 2023
endYear: 2024
category: Data & research
technologies: [C, SQLite, SQL, Python, Jupyter]
---

Consider two query results. The left contains three copies of A and one B. The right contains two copies of A and one C. These are the expected outputs for the duplicate-preserving operations:

| Operation | Result |
| --- | --- |
| `INTERSECT ALL` | A, A |
| `EXCEPT ALL` | A, B |

The counts illustrate the difference between intersecting or subtracting rows with multiplicity and operating on distinct values.

## Technical details

I modified SQLite’s compound-query implementation to track counts when rows repeat, then worked on how the temporary tables and indexes support the operations. I used Python and Jupyter to check correctness and time queries while varying input overlap, row multiplicity and distribution. The experiments looked at how the input shape affects the cost of processing duplicates.
