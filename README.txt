DATA STRUCTURES LAB — UNIVERSITY OF LAYYAH
Faculty of Computing & Engineering | BS Artificial Intelligence

RUN
Extract the ZIP, then open index.html in Chrome, Edge or Firefox.
No installation, server, internet, or external dependencies are required.

USE
Choose a topic in the left navigation. Enter comma-separated integers
(up to 30, range -9999 to 9999). Set target, operation, index or graph edges
as applicable. Prepare / Run creates a trace. Play, pause, step, scrub and
change speed. Reset regenerates the trace from the current inputs.
Graph vertices are indexed from zero; edges are undirected. BFS/DFS visit
only the component reachable from the chosen start vertex. Binary search
sorts a copy first and reports an index in that sorted copy.
Tree is an unbalanced binary search tree; duplicate values are ignored.
Stack top is at the end of input; queue front is at the beginning.

METRICS
Comparison and swap counts are algorithm-specific. Merge sort uses writes
rather than swaps; its swap count is zero. Binary search preprocessing
is excluded from comparison counts. Trace build time includes snapshot
creation and (for binary search) sorting; it is not pure algorithm time.
Benchmark uses unanimated algorithm runs with instrumentation, and compares
searches on the same sorted data. Timings are approximate and may be noisy.
Complexity cards give conventional algorithm bounds; the visualizer adds
snapshot storage and rendering overhead. Queue uses JavaScript array
shift, which can take O(n), unlike an ideal linked queue. Tree traversal
uses O(h) recursion; the visualization stores additional snapshots.

FILES
index.html - interface
style.css - responsive styling
app.js - algorithms, structures, animation and benchmark
university.jpg / faculty.jpg - supplied logos
