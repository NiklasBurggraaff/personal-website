---
title: Native support for bag operations in SQLite
description: Dissertation research into duplicate-preserving set operations and their execution costs in SQLite.
year: 2023
endYear: 2025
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

This was my fourth-year Computer Science honours project at the University of Edinburgh. I started the implementation in 2023, developed and tested it in 2024, and documented the work in my final report, dated 2025. The main goal was to add `EXCEPT ALL` to a SQLite prototype, with `INTERSECT ALL` as the second operator. Duplicate counts matter when a query needs to reconcile repeated records or find how many copies two results have in common.

### From SQL to bytecode

I extended SQLite’s Lemon grammar and compound-query code generator. The compiler emits a bytecode program using existing SQLite virtual-machine instructions, so the change stays in the parser and code generator. I implemented the difference operation first and reused its counting machinery for intersection.

The program uses two temporary B-trees. An index maps each distinct input row to a row ID, and a table stores the mutable counters under that ID. Keeping the counters in the table makes it possible to update them with existing bytecode instructions.

- **Difference** counts the left input, then subtracts a copy for each matching right-hand row while copies remain.
- **Intersection** tracks the left and right counts separately and emits the smaller number of copies.
- Both operations finish by reading the counters and emitting each row the required number of times.

### Checking correctness and runtime

I ran both operators on **3,040 randomly generated table pairs** and compared the SQLite output with PostgreSQL, MySQL and MariaDB. The test cases varied the number of rows and columns, mixed integer, floating-point and text values, and included cases with SQL `NULL`. I compared outputs as multisets to check duplicate counts independently of row order. Both operators agreed with the comparison databases on every tested pair.

For performance, I varied input size, duplicate frequency, the balance between left and right inputs, and how much the tables overlapped. In the main size sweep, each input ranged from 500 to 10,000 rows. The Python harness measured query execution through result fetching. SQLite ran in-process, while the other databases ran in containers and were accessed through client libraries. That setup makes growth patterns more informative than absolute timings across engines.

### Findings and trade-offs

The report found approximately **O(n log n)** growth in the SQLite prototype’s table-size tests, consistent with its B-tree lookups. The comparison engines showed approximately linear growth in that experiment. Bag operations also widened the gap versus ordinary set operations in SQLite because they maintain a second B-tree for the counters.

I evaluated a Bloom filter that skips index lookups when a row is known to be absent. It improved timings for most tested inputs, while its bookkeeping could outweigh the benefit on inputs dominated by repeats. A sort-based approach would be a useful comparison for follow-up work.

*Source: “Native support for bag operations in SQLite,” University of Edinburgh fourth-year project report (2025), chapters 4–7.*
