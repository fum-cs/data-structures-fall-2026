---
title: Course Overview
description: Course information, learning outcomes, schedule, assessment, and references.
---


Course materials for **Data Structures (22213407-2)**, a three-credit undergraduate course offered by the Faculty of Mathematical Sciences.

This repository is intended to collect lecture notes, explanations, worked examples, and practice materials that support the course. Topics follow the course syllabus, from asymptotic analysis and elementary data structures to advanced trees and sorting algorithms.

**Repository:** [fum-cs/data-structures](https://github.com/fum-cs/data-structures)

## Course Information

| Item | Details |
|---|---|
| Course | Data Structures |
| Course code | 22213407-2 |
| Credits | 3 |
| Instructor | Mahdieh Eghdami |
| Faculty | Faculty of Mathematical Sciences |
| Course type | Compulsory |
| Academic term | 1405-1 (Solar Hijri calendar) |

## Class Schedule

The course is scheduled to meet as follows. Times are local to the university.

| Meeting | Day and time | Frequency | Location / schedule |
|---|---|---|---|
| First meeting | Saturday, 18:00–20:00 | Every week | Classroom 4 |
| Second meeting | Monday, 16:00–18:00 | Every other week | Classroom 11; even-week schedule |

## Course Overview

The course develops students' ability to solve computational problems efficiently and to reason about the theoretical foundations of data structures. Students study how to analyze running time and memory usage, compare the advantages and limitations of alternative data structures, and select suitable structures for a given problem.

Mathematical analysis is an important part of the course. Students will work with asymptotic notation, recurrence relations, inductive arguments, and techniques for analyzing algorithmic performance. The course also emphasizes implementation, problem solving, and the relationship between theoretical properties and practical use.

## Learning Outcomes

By the end of the course, students should be able to:

- Analyze algorithm running times using growth functions and asymptotic notation.
- Solve recurrence relations using substitution, recursion trees, and the Master Theorem.
- Implement and use linear data structures, including arrays, singly linked lists, doubly linked lists, circular linked lists, stacks, queues, and deques.
- Apply linear data structures to problems such as expression processing and memory management, including garbage collection.
- Explain general tree concepts, tree representations, structural induction, expression trees, and tree traversal methods.
- Implement binary search trees and balanced search trees, including AVL trees.
- Analyze hash tables and hash functions, and apply chaining, open addressing, and universal hashing.
- Analyze and compare sorting algorithms, including Heapsort, Quicksort, Counting Sort, and Radix Sort.
- Explain lower bounds for comparison sorting and use decision trees to reason about them.
- Apply advanced data structures, including Red-Black Trees, order-statistic trees, interval trees, B-Trees, and disjoint-set structures, to more complex computational problems.
- Evaluate data structures in terms of their time and space costs and choose appropriate structures for specific tasks.

## Teaching Approach

The course combines conceptual instruction with mathematical analysis and practical problem solving. Teaching activities may include:

- Explanations and derivations using the board and/or slides.
- In-class questions and discussion to check understanding.
- Problem-solving activities and short quizzes.
- Regular problem-solving sessions focused on challenging topics such as recurrences, inductive proofs, and asymptotic analysis.
- Written assignments and implementation assignments.

## Student Responsibilities

Students are expected to:

- Participate actively in class discussions and attempt in-class problems.
- Take part in short in-class quizzes.
- Complete and submit written and programming assignments.
- Attend and take the midterm and final examinations.
- Review lecture materials and practice solving problems independently.

## Assessment

The final grade is calculated using the following weights:

| Component | Weight |
|---|---:|
| Final examination | 50% |
| Midterm examination | 20% |
| Class activities | 20% |
| Assignments | 10% |
| **Total** | **100%** |

## Course Schedule and Topics

Dates are given in the **Solar Hijri calendar**, as listed in the course plan. The schedule may be updated during the semester.

| # | Date | Topic |
|---:|---|---|
| 1 | 1405/07/04 | Growth of Functions and Asymptotic Notations |
| 2 | 1405/07/11 | Step Counting and Running-Time Analysis |
| 3 | 1405/07/13 | Recurrence Relations I: Guessing, Induction, and Substitution |
| 4 | 1405/07/18 | Recurrence Relations II: Recursion Trees and the Master Theorem |
| 5 | 1405/07/25 | Amortized Analysis |
| 6 | 1405/07/27 | Linked Lists: Singly, Doubly, and Circular Lists |
| 7 | 1405/08/02 | Stacks, Queues, and Deques |
| 8 | 1405/08/09 | Applications of Lists: Expression Processing and Garbage Collection |
| 9 | 1405/08/11 | Merge Sort on Linked Lists and Memory Management |
| 10 | 1405/08/16 | Basic Tree Concepts, Representations, and Traversals |
| 11 | 1405/08/23 | Expression Trees and Conversion Between Expression Forms |
| 12 | 1405/08/25 | Binary Search Trees (BSTs): Properties and Operations |
| 13 | 1405/08/30 | Balanced Search Trees and AVL Trees |
| 14 | 1405/09/07 | Direct-Address Tables and Hashing with Chaining |
| 15 | 1405/09/09 | Hash Functions and Universal Hashing |
| 16 | 1405/09/14 | **Midterm Examination** |
| 17 | 1405/09/21 | Open Addressing |
| 18 | 1405/09/23 | Heapsort and Priority Queues |
| 19 | 1405/09/28 | Quicksort and Running-Time Analysis |
| 20 | 1405/10/05 | Lower Bounds for Comparison Sorting and Decision Trees |
| 21 | 1405/10/07 | Linear-Time Sorting: Counting Sort, Radix Sort, and External Sorting |
| 22 | 1405/10/12 | Order Statistics and Linear-Time Selection |
| 23 | 1405/10/19 | Red-Black Trees, Order-Statistic Trees, and Interval Trees |
| 24 | 1405/10/21 | B-Trees and Disjoint-Set Data Structures |

## Recommended References

1. **Qudsi, Mohammad.** *Data Structures and Fundamentals of Algorithms* (داده‌ساختارها و مبانی الگوریتم‌ها), 4th edition, Fatemi Publications, 1393 (Solar Hijri calendar). *(Primary course reference.)*
2. **Cormen, Thomas H., Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein.** *Introduction to Algorithms*, 4th edition. MIT Press, 2022.
3. **Horowitz, Ellis, and Sartaj Sahni.** *Fundamentals of Data Structures*, 4th edition. CSP, 1994. Versions of this text are associated with Pascal, C, C++, and generic implementations.

## Using This Repository

Use this repository to follow the course topics and access the materials published for each topic. When reviewing a topic, it is useful to work through the examples, analyze the time and space complexity of the algorithms, and implement the relevant data structures and operations.

The repository can also serve as the source for a Jupyter Book, allowing the course notes and examples to be published as a navigable online book. The rendered book link can be added here once the Jupyter Book build and publication workflow are configured.

## Updates

The contents of this repository may evolve as lectures progress. Please check the repository for the latest versions of the course materials and any updates to the schedule.
