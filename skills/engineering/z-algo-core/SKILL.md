---
name: z-algo-core
description: "Choose algorithms and data structures for membership queries, sorting, top-k streams, sliding windows and graph traversal. Compare time and space costs. Use [[z-go-performance]] to measure Go code."
---

# Choose an algorithm or data structure

Use [[z-pike-programming-rules]] when a proposed optimization lacks a demonstrated bottleneck or a clear workload bound.
Identify the required operations and their frequency. Measure the candidate structure with representative inputs.

## Complexity quick table

| Structure | Lookup | Insert | Ordered iteration | Use for |
|--|--|--|--|--|
| Array or slice | O(1) by index, O(n) membership scan | O(1) amortized append for a growable array | O(n) in storage order | indexed access, contiguous scans |
| Sorted array | O(log n) binary search | O(n) to shift elements | O(n) | repeated queries after an O(n log n) comparison sort |
| Hash map | O(1) average | O(1) average | none | membership, dedup, counting |
| Balanced tree | O(log n) | O(log n) | O(n) in order | only when ordered iteration/range queries are load-bearing |
| Heap | O(1) root, O(n) arbitrary lookup | O(log n) | none | top-k, priority scheduling |
| Graph (adjacency list) | — | — | BFS/DFS O(V+E) | dependency graphs, reachability |

## When it matters

- Start with a simple structure for bounded inputs. A scan can outperform hashing for some key types and collection sizes.
- Measure representative hit rates, mutations, and repeated queries before changing a hot path. See [[z-no-over-engineering]].

## Selection patterns

- Compare a single scan with building a map. Include index construction and updates for repeated membership tests.
- For mostly static ordered data, compare sorting once and binary search with maintaining a balanced tree.
- To retain the k largest items in a stream, maintain a min-heap of at most k items. Define a tie breaker. Sort the final heap only if ordered output is required.
- Before using a sliding window, prove skipped windows cannot contain a solution. With negative values, shrinking a sum above the target can discard a later match. For exact sums, consider prefix sums and a map.

## Graph traversal

Use breadth-first search for the fewest hops in an unweighted graph. Record each predecessor on first discovery to recover a route. Define the result for an unreachable destination.

To order tasks by dependencies, direct edges from prerequisites to dependents. Repeatedly take a task with no remaining prerequisites and remove its outgoing edges. If tasks remain when the queue empties, report a cycle. For a concrete cycle, trace a depth-first search edge back to a node on the active path. An edge to a completed node alone proves nothing.

## Complexity smells a reviewer should catch

- Estimate iteration counts before classifying nested loops. An inner loop that consumes each item once can still give linear total work.
- If the sort key and collection remain unchanged, sort once outside the loop.
- Compare repeated searches with the cost of building and maintaining an index.

## Memory locality

Compare a contiguous scan with pointer-based lookup on the target workload.
Record input size and key distribution. Cache misses can outweigh a lower operation count.

## Language mapping

- Go: `map[K]V`, `container/heap`, `slices.Sort`/`slices.BinarySearch`
- Rust: `HashMap`/`BTreeMap`, `BinaryHeap`, `Vec::sort`/`binary_search`
- C++: `std::unordered_map`/`std::map`, `std::priority_queue`, `std::sort`/`std::lower_bound`

## Check the algorithm

Test empty inputs, duplicate keys, and the largest supported input. Check ordering requirements before replacing a map, tree, or sorted slice.
Compare the time and memory costs of the existing and proposed structures on representative data.
